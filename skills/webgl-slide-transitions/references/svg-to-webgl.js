// SVG drawn as code -> Image(data URI) -> canvas texture + one particle per 3px opaque cell.
// Same timing hash in the texture shader and the particle shader, so a pixel appears exactly when its particle lands.

/* ---------- the tanker, as plain SVG code ---------- */
function css(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function tankerSVG(){
  var acc=css('--c-acc'), ink=css('--c-ink'), bg=css('--c-bg'), win=css('--c-win');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280">'+
   '<ellipse cx="330" cy="236" rx="300" ry="10" fill="'+ink+'" opacity=".18"/>'+
   '<rect x="40" y="188" width="566" height="16" rx="3" fill="'+ink+'"/>'+
   // tank
   '<rect x="160" y="66" width="440" height="122" rx="61" fill="'+acc+'"/>'+
   '<rect x="200" y="82" width="360" height="10" rx="5" fill="#FFFFFF" opacity=".28"/>'+
   '<g stroke="'+ink+'" stroke-width="3" opacity=".55"><line x1="270" y1="68" x2="270" y2="186"/><line x1="380" y1="66" x2="380" y2="188"/><line x1="490" y1="68" x2="490" y2="186"/></g>'+
   '<g fill="'+ink+'"><rect x="245" y="54" width="44" height="14" rx="3"/><rect x="358" y="52" width="44" height="14" rx="3"/><rect x="470" y="54" width="44" height="14" rx="3"/></g>'+
   '<rect x="200" y="50" width="360" height="4" rx="2" fill="'+ink+'"/>'+
   // UN placard for diesel: 1202
   '<g transform="translate(430 128) rotate(45)"><rect x="-22" y="-22" width="44" height="44" fill="#F2A23A" stroke="'+ink+'" stroke-width="2.5"/></g>'+
   '<text x="430" y="134" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="15" fill="#1A1A1A">1202</text>'+
   // ladder at the back
   '<g stroke="'+ink+'" stroke-width="3"><line x1="600" y1="92" x2="600" y2="188"/><line x1="614" y1="92" x2="614" y2="188"/>'+
   '<line x1="600" y1="110" x2="614" y2="110"/><line x1="600" y1="130" x2="614" y2="130"/><line x1="600" y1="150" x2="614" y2="150"/><line x1="600" y1="170" x2="614" y2="170"/></g>'+
   // cab
   '<path d="M40 190 V112 Q40 82 72 82 H118 L148 126 V190 Z" fill="'+ink+'"/>'+
   '<path d="M76 94 H114 L134 124 H76 Z" fill="'+win+'"/>'+
   '<rect x="30" y="176" width="22" height="16" rx="3" fill="'+ink+'"/>'+
   '<rect x="150" y="96" width="8" height="92" fill="'+ink+'"/>'+
   // wheels
   ['96','318','376','500','558'].map(function(x){ return '<circle cx="'+x+'" cy="206" r="25" fill="'+ink+'"/><circle cx="'+x+'" cy="206" r="11" fill="'+bg+'"/><circle cx="'+x+'" cy="206" r="4" fill="'+ink+'"/>'; }).join('')+
  '</svg>';
}
function loadSVG(cb){
  var img=new Image();
  img.onload=function(){ cb(img); };
  img.onerror=function(){ cb(null); };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(tankerSVG());
}

var HASH='float h1(vec2 c){ return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453); }';
// the still picture, shown cell by cell as each particle lands (or leaves)
var FS_TEX=['precision highp float; uniform sampler2D tS,tBG; uniform vec2 uRes; uniform float uP,uMode,uStep,uDpr;',HASH,
 'void main(){ vec2 uv=gl_FragCoord.xy/uRes; vec3 s=texture2D(tS,uv).rgb, b=texture2D(tBG,uv).rgb;',
 ' if(uMode>2.5){ gl_FragColor=vec4(s,1.); return; }',
 ' vec2 cell=floor(gl_FragCoord.xy/(uStep*uDpr)); float ux=(cell.x+.5)*uStep*uDpr/uRes.x; float d=.55*ux+.25*h1(cell); float k=clamp((uP-d)/.2,0.,1.);',
 ' float show=uMode<.5?step(.999,k):1.-step(.001,k); gl_FragColor=vec4(mix(b,s,show),1.); }'].join('\n');
// one particle per 3px cell of the drawing: same timing formula as above, so a pixel appears exactly when its particle arrives
var VS_PT=['attribute vec2 aC; attribute vec3 aCol; uniform vec2 uCss; uniform float uP,uMode,uStep,uDpr; varying vec3 vC; varying float vA;',HASH,
 'void main(){ vec2 tgt=(aC+.5)*uStep; float h=h1(aC); float d=.55*tgt.x/uCss.x+.25*h; float k=clamp((uP-d)/.2,0.,1.);',
 ' vec2 r=vec2(h1(aC+7.3),h1(aC+1.9)); vec2 pos; float sz=1.;',
 ' if(uMode<.5){ float e=1.-pow(1.-k,3.); vec2 st=r*uCss; vec2 dirv=normalize(tgt-st+vec2(1e-3)); vec2 perp=vec2(-dirv.y,dirv.x);',
 '   pos=mix(st,tgt,e)+perp*sin(e*3.14159)*70.*(r.x-.5); vA=k<.999?(.55+.45*e):0.; }',
 ' else { float e=k*k; pos=tgt+vec2(e*uCss.x*.5*(.5+r.x),e*uCss.y*.3*(r.y-.2))+vec2(0.,sin(k*6.+h*20.)*10.*k); vA=k>.001?1.-k:0.; sz=1.-.5*k; }',
 ' gl_Position=vec4(pos/uCss*2.-1.,0.,1.); gl_PointSize=uStep*uDpr*1.05*sz; vC=aCol; }'].join('\n');
var FS_PT='precision mediump float; varying vec3 vC; varying float vA; void main(){ if(vA<=0.||length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(vC,vA); }';

/* ---------- build textures + particles from the SVG ---------- */
var img=null, built='', mode=0, p=.55, playing=false, lastTs=0;
function hexRGB(s){ var m=/^#([0-9a-f]{6})/i.exec(s); if(!m) return [.5,.5,.5]; var n=parseInt(m[1],16); return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]; }
function layout(cw,ch){ var tw=Math.min(cw*.74,880), th=tw*280/640; if (th>ch*.78){ th=ch*.78; tw=th*640/280; } return {x:(cw-tw)/2,y:(ch-th)/2+ch*.02,w:tw,h:th}; }
function rebuild(){
  if (!ready||!img) return;
  var dpr=Math.min(window.devicePixelRatio||1,2), cw=canvas.clientWidth, ch=canvas.clientHeight, w=Math.round(cw*dpr), h=Math.round(ch*dpr);
  var key=w+'x'+h+css('--c-acc')+css('--c-bg'); if (key===built) return; built=key;
  canvas.width=w; canvas.height=h; colors.acc=hexRGB(css('--c-acc'));
  var L=layout(cw,ch);
  function base(withTanker){ var c=document.createElement('canvas'); c.width=w; c.height=h; var x=c.getContext('2d'); x.setTransform(dpr,0,0,dpr,0,0);
    x.fillStyle=css('--c-bg'); x.fillRect(0,0,cw,ch); x.strokeStyle=css('--c-dim'); x.lineWidth=1;
    for (var gx=0; gx<cw; gx+=40){ x.beginPath(); x.moveTo(gx+.5,0); x.lineTo(gx+.5,ch); x.stroke(); }
    for (var gy=0; gy<ch; gy+=40){ x.beginPath(); x.moveTo(0,gy+.5); x.lineTo(cw,gy+.5); x.stroke(); }
    if (withTanker) x.drawImage(img,L.x,L.y,L.w,L.h); return c; }
  texBG=texFrom(base(false),texBG); texS=texFrom(base(true),texS);
  // sample the drawing on a 3px grid: every opaque cell becomes a particle with that cell's colour
  var s=document.createElement('canvas'); s.width=Math.ceil(cw); s.height=Math.ceil(ch); var sx=s.getContext('2d'); sx.drawImage(img,L.x,L.y,L.w,L.h);
  var data=sx.getImageData(0,0,s.width,s.height).data, cells=[], cols=[];
  for (var iy=0; (iy+.5)*STEP<ch; iy++) for (var ix=0; (ix+.5)*STEP<cw; ix++){
    var px=Math.floor((ix+.5)*STEP), pyTop=Math.floor(ch-(iy+.5)*STEP); if (pyTop<0||pyTop>=s.height) continue;
    var o=(pyTop*s.width+px)*4; if (data[o+3]<128) continue;
    cells.push(ix,iy); cols.push(data[o]/255,data[o+1]/255,data[o+2]/255);
  }
  ptN=cells.length/2;
  ptBuf=ptBuf||gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,ptBuf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cells),gl.STATIC_DRAW);
  ptCol=ptCol||gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,ptCol); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cols),gl.STATIC_DRAW);
}
function draw(){
  if (!ready) return;
  rebuild(); if (!texS) return;
  var w=canvas.width, h=canvas.height, dpr=w/canvas.clientWidth;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,w,h);
  if (mode===2){ tearPass(texBG,texS,p,null,w,h); return; }
  gl.useProgram(pTex.p); useQuad(pTex);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,texS); gl.uniform1i(pTex.u.tS,0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,texBG); gl.uniform1i(pTex.u.tBG,1);
  gl.uniform2f(pTex.u.uRes,w,h); gl.uniform1f(pTex.u.uP,p); gl.uniform1f(pTex.u.uMode,mode); gl.uniform1f(pTex.u.uStep,STEP); gl.uniform1f(pTex.u.uDpr,dpr);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4); gl.disableVertexAttribArray(pTex.a);
  gl.useProgram(pPt.p);
  var aCol=gl.getAttribLocation(pPt.p,'aCol');
  gl.bindBuffer(gl.ARRAY_BUFFER,ptBuf); gl.enableVertexAttribArray(pPt.a); gl.vertexAttribPointer(pPt.a,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,ptCol); gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol,3,gl.FLOAT,false,0,0);
  gl.uniform2f(pPt.u.uCss,canvas.clientWidth,canvas.clientHeight); gl.uniform1f(pPt.u.uP,p); gl.uniform1f(pPt.u.uMode,mode); gl.uniform1f(pPt.u.uStep,STEP); gl.uniform1f(pPt.u.uDpr,dpr);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS,0,ptN); gl.disable(gl.BLEND);
  gl.disableVertexAttribArray(pPt.a); gl.disableVertexAttribArray(aCol);
}

