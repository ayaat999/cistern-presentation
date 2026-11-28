// 3D paper tear + confetti + composite with soft shadows. WebGL1. Needs: gl, quad VBO, useQuad(pr), colors.acc, fbo[3] via ensureTargets(w,h).
// tearPass(sceneTex, printTex, p, target, w, h): printTex is the sheet that tears, sceneTex what is revealed. p 0..1 (reverse = 1-p).

/* ---- the torn paper: a 3D sheet, ported from the original deck's tear transition ---- */
var PNOISE=[
 'float hash21(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }',
 'vec2 hash22(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }',
 'float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+vec2(1.,1.)),f.x),f.y); }',
 'float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+7.1; a*=.5; } return s/.96875; }'
].join('\n');
var PCOMMON=[
 'uniform float uAsp,uP,uYf,uW2;',
 'float slow(float y){ return .075*sin(y*2.1+.8)+.034*sin(y*5.3+2.)+.012*sin(y*13.+.5); }',
 'float openAt(float y){ return max(0.,y-uYf); }'
].join('\n');
var PVS=[
 'attribute vec3 position; varying vec2 vP; varying float vPhi,vOver,vSg; const float CAM=3.0;',
 PCOMMON,
 // a point (X,Y) of one half of the sheet -> world position; phi = how far it has turned around the curl
 'vec3 curl(vec2 P,float sg,out float phi,out float over){ float h=openAt(P.y); float d=(P.x-slow(P.y))*sg; float R=.21+.10*smoothstep(0.,1.6,uW2)+.03*P.y; float w=.36*pow(h,1.5)+uW2*smoothstep(0.,.3,h)*(1.+sg*.045+.10*P.y); float s=w-d; float pull=sg*(.010*smoothstep(0.,.10,h)+.050*h+.02*h*h); float x=P.x, z=0.; phi=0.; over=exp(-max(d-w,0.)/(R*.9))*smoothstep(.15,1.5,w/R);',
 ' if(s>0.){ phi=s/R; float xc=slow(P.y)+sg*w; if(phi<3.14159){ x=xc-sg*R*sin(phi); z=R*(1.-cos(phi)); } else { x=xc+sg*(s-3.14159*R); z=2.*R+.06*(s-3.14159*R); phi=3.14159; } }',
 ' z+=.02*sin(P.y*4.+uP*17.+sg)*smoothstep(0.,1.,max(s,0.))*1.5; return vec3(x+pull,P.y-.02*max(s,0.)*smoothstep(.2,1.,h),z); }',
 'vec4 proj(vec3 w){ float k=(CAM-w.z)/CAM; return vec4(w.x/uAsp,w.y,0.,k); }',
 'void main(){ float sg=position.z; float y=mix(-1.,1.,position.y); float outer=sg*uAsp, inner=slow(y)-sg*.085; float x=mix(outer,inner,position.x);',
 ' vP=vec2(x,y); vSg=sg; float phi,over; vec3 w=curl(vP,sg,phi,over); vPhi=phi; vOver=over; gl_Position=proj(w); }'
].join('\n');
var PFS_BODY=[
 'precision highp float; varying vec2 vP; varying float vPhi,vOver,vSg; uniform sampler2D tA,tB; uniform vec2 uRes; uniform vec3 uAcc;',
 PNOISE, PCOMMON,
 'float tearFine(float y){ return .022*(fbm(vec2(y*9.,3.))-.5)*2.+.007*(vnoise(vec2(y*60.,7.))-.5)+.003*(vnoise(vec2(y*190.,2.))-.5); }',
 // fibres sticking out of the torn edge: coverage for a point e (distance into the sheet, negative outside) at height y
 'float fibres(float e,float y,float px,float seed){ float a=0.; for(int L=0;L<3;L++){ float n=L==0?70.:(L==1?150.:260.); float c=floor(y*n); for(int j=-2;j<=2;j++){ float id=c+float(j); vec2 h=hash22(vec2(id,seed+float(L)*7.)); vec2 h2=hash22(vec2(id+31.,seed+float(L)*3.));',
 '  float len=(L==0?.030:(L==1?.016:.009))*h.y*h.y*(.4+.6*h2.y); float y0=(id+h.x)/n; float k=clamp(-e/max(len,1e-4),0.,1.); float yy=y0+(h2.x-.5)*len*1.3*k+(h2.y-.5)*len*1.6*k*k; float wd=(L==0?.0012:.0008)*(1.-.75*k); float dd=abs(y-yy)-wd; float en=len+e;',
 '  a=max(a,smoothstep(px*.7,-px*.5,dd)*smoothstep(0.,.0025,en)*(L==0?.95:.8)); } } return a; }',
 'void main(){ float y=vP.y, h=openAt(y); float op=h>0.?smoothstep(.002,.05,h+.006*(vnoise(vec2(y*40.,1.))-.5)):0.;',
 ' float e0=(vP.x-slow(y))*vSg; bool nr=e0<.15; vec2 uv=vec2(vP.x/uAsp,y)*.5+.5; bool front=gl_FrontFacing;',
 ' float e=nr?(vP.x-slow(y)-tearFine(y))*vSg:e0;',
 ' float px=max(fwidth(e0),1e-5);',
 ' float al=1.; if(e<.16){ float f=e<.004?fibres(e,y,max(px,fwidth(y)),vSg*5.):0.; float body=smoothstep(-px*.7,px*.7,e+mix(.02,0.,smoothstep(0.,.012,h))); al=max(body,f*op); } if(al<=.003) discard;',
 ' vec3 n=vec3(vSg*sin(vPhi),0.,cos(vPhi)); vec3 L=normalize(vec3(-.38,.42,.82));',
 // the bevel: where the print lifts off and the white core shows; whatever one half keeps the other has lost
 ' float core=0.; if(nr&&op>0.){ float share=smoothstep(.38,.62,fbm(vec2(y*5.5,11.))); float wide=.006+.050*(vSg<0.?share:1.-share)*(.55+.9*fbm(vec2(y*14.,vSg*5.))); float jag=.010*(fbm(vec2(y*38.,vSg*9.))-.5)+.004*(vnoise(vec2(y*170.,vSg))-.5); core=(wide+jag)*op; if(!front) core*=.42; }',
 ' vec3 ink; if(front){ ink=texture2D(tA,uv).rgb*(.965+.07*vnoise(vP*vec2(300.,260.))); } else { float fb=fbm(vP*vec2(70.,55.)); ink=mix(uAcc,vec3(1.),.38)*(.74+.34*fb); }',
 ' float edge=core>0.?smoothstep(-px,px,e-core):1.; vec3 c=ink;',
 ' float tone=1.;',
 ' if(e<core+.02&&op>0.){',
 '  float q=clamp(e/max(core,.001),0.,1.); float l1=.34+.22*(fbm(vec2(y*24.,3.+vSg))-.5)*2., l2=.68+.2*(fbm(vec2(y*33.,8.+vSg))-.5)*2.; vec2 fq=vec2(e*70.+y*9.*(vnoise(vec2(y*13.,1.))-.5),y*300.); float str=vnoise(fq)*.5+vnoise(fq*vec2(2.1,1.9)+7.)*.5; float fine=vnoise(vec2(e*900.,y*700.));',
 '  vec3 w=vec3(.93,.915,.885)*(.80+.16*str+.08*fine); float st1=smoothstep(.10,0.,abs(q-l1)), st2=smoothstep(.10,0.,abs(q-l2)); w*=1.-.16*st1*step(q,l1)-.20*st2*step(q,l2)+.06*st1*step(l1,q); w*=mix(.90,1.,smoothstep(0.,.5,q));',
 '  vec3 bl=texture2D(tB,gl_FragCoord.xy/uRes).rgb; float thin=(1.-smoothstep(0.,.75,q))*.55; w=mix(w,w*(.35+.75*bl)+bl*.10,thin);',
 '  w*=1.-.30*exp(-max(core-e,0.)/.0045);',
 '  c=mix(w,ink,edge); c+=edge*exp(-max(e-core,0.)/.0016)*vec3(.16)*op*(front?1.:.5); tone=mix(1.,0.,edge); }',
 ' vec3 N=front?n:-n; float dl=max(dot(N,L),0.); float eL=front?mix(1.,(.34+.66*dl/L.z),smoothstep(0.,.25,vPhi)):(.16+1.25*dl*dl); c*=eL;',
 ' vec3 H=normalize(L+vec3(0.,0.,1.)); float glo=pow(max(dot(N,H),0.),front?26.:14.)*smoothstep(0.,.35,vPhi);',
 ' if(!front){ float rim=pow(1.-abs(N.z),3.); c+=vec3(.5,.6,.75)*.035*rim; } c+=vec3(.9,.95,1.)*glo*(front?.06:.05)*(1.-tone*.8);',
 ' c*=1.-.72*vOver*(1.-smoothstep(0.,.9,vPhi));',
 ' gl_FragColor=vec4(c*al,al); }'
].join('\n');
var PFS=(gl && gl.getExtension('OES_standard_derivatives')) ? '#extension GL_OES_standard_derivatives : enable\n'+PFS_BODY : '#define fwidth(x) .002\n'+PFS_BODY;
// composite: scene, then the paper layer with a near and a far soft shadow
var CFS=[
 'precision highp float; uniform sampler2D tB,tL; uniform vec2 uRes; uniform float uAsp,uS;',
 'float blur(vec2 uv,vec2 off,float rad){ float s=0.; for(int i=0;i<12;i++){ float a=float(i)*2.39996; float r=sqrt((float(i)+.5)/12.)*rad; s+=texture2D(tL,uv+off+vec2(cos(a)*r/uAsp,sin(a)*r)).a; } return s/12.; }',
 'void main(){ vec2 uv=gl_FragCoord.xy/uRes; vec4 b=texture2D(tB,uv); vec4 l=texture2D(tL,uv);',
 ' float n=blur(uv,vec2(.006/uAsp,.010),.006), f=blur(uv,vec2(.020/uAsp,.045),.022);',
 ' float s=1.-(1.-.62*n*uS)*(1.-.55*f*uS);',
 ' vec3 c=b.rgb*mix(vec3(1.),vec3(.40,.43,.52),s); c=c*(1.-l.a)+l.rgb; gl_FragColor=vec4(c,1.); }'
].join('\n');
function makeMesh(sg){
  var nx=96, ny=72, v=[], idx=[];
  for (var b=0;b<=nx;b++) for (var y=0;y<=ny;y++) v.push(b/nx,y/ny,sg);
  for (b=0;b<nx;b++) for (y=0;y<ny;y++){ var S=b*(ny+1)+y, M=S+ny+1; if (sg<0) idx.push(S,M,M+1,S,M+1,S+1); else idx.push(S,M+1,M,S,S+1,M+1); }
  var vb=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  var ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  return {vb:vb,ib:ib,n:idx.length};
}


/* ---- confetti: pieces of torn paper, released by the tear front, tumbling and falling (ported from the original) ---- */
var NPIECE=46, TEAR_DUR=2.8;
var CVS=[
 'attribute vec3 position; varying vec2 vQ; varying vec4 vS; varying float vK; const float CAM=3.0; uniform float uT;',
 PCOMMON,
 'vec2 hf(float x){ return fract(sin(vec2(x*127.1,x*311.7))*43758.5453); }',
 'vec4 proj(vec3 w){ float k=(CAM-w.z)/CAM; return vec4(w.x/uAsp,w.y,0.,k); }',
 'void main(){ float i=position.z; vec2 h=hf(i*1.7+2.), h2=hf(i*3.1+9.), h3=hf(i*5.7+4.);',
 ' float y0=mix(-.98,1.02,(i+h.x)/'+NPIECE.toFixed(1)+'); float k=clamp((1.08-y0)/2.4,0.,1.); float t0=(.02+.54*k)*'+TEAR_DUR.toFixed(2)+'+h.y*.12; float t=uT-t0;',
 ' if(t<=0.){ gl_Position=vec4(2.,2.,2.,1.); vQ=vec2(0.); vS=vec4(0.); vK=0.; return; }',
 ' float sz=mix(.007,.034,h2.x*h2.x); float drag=1.-exp(-t*1.6);',
 ' vec3 c=vec3(slow(y0)+(h2.y-.5)*1.1*drag+.05*sin(t*(5.+6.*h3.x)+i)*min(t,1.),y0+(.25*h3.x+.05)*drag-(.55+.5*h3.y)*t*t-.35*t*sz*8.,.05+.5*h3.x*drag);',
 ' float a1=t*(4.+9.*h3.y)*(h.x>.5?1.:-1.)+i, a2=t*(5.+8.*h.y)+i*2.; vec2 q=position.xy*sz*vec2(1.,.75);',
 ' float ca=cos(a1),sa=sin(a1); vec3 P=vec3(q.x*ca-q.y*sa,q.x*sa+q.y*ca,0.); float cb=cos(a2),sb=sin(a2); P=vec3(P.x,P.y*cb,P.y*sb);',
 ' gl_Position=proj(c+P); vQ=position.xy; vS=vec4(h,h2); vK=sb; }'
].join('\n');
var CPFS_BODY=[
 'precision highp float; varying vec2 vQ; varying vec4 vS; varying float vK; uniform vec3 uAcc;',
 PNOISE,
 'void main(){ float a=atan(vQ.y,vQ.x), r=length(vQ); float sd=3.+floor(vS.z*2.99), aa=a+vS.w*6.28;',
 ' float R=.50/cos(mod(aa,6.2832/sd)-3.14159/sd)+.26*(vnoise(vec2(cos(a),sin(a))*1.7+vS.xy*40.)-.5)+.14*(vnoise(vec2(cos(a),sin(a))*9.+vS.zw*30.)-.5);',
 ' float px=fwidth(r); float al=smoothstep(R+px,R-px,r); if(al<.01) discard;',
 ' float ink=smoothstep(0.,px*1.5,R-.07-.26*vnoise(vQ*2.+vS.xy*9.)*step(.0,vQ.x)-r);',
 ' vec3 w=vec3(.9,.885,.86)*(.82+.2*vnoise(vQ*9.)); vec3 c=mix(w,gl_FrontFacing?uAcc:w*.96,ink);',
 ' c*=.62+.38*abs(vK)+.25*max(vK,0.); gl_FragColor=vec4(c*al,al); }'
].join('\n');
var CPFS=(gl && gl.getExtension('OES_standard_derivatives')) ? '#extension GL_OES_standard_derivatives : enable\n'+CPFS_BODY : '#define fwidth(x) .01\n'+CPFS_BODY;
function makeConfetti(){
  var v=[], idx=[], c=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for (var i=0;i<NPIECE;i++){ for (var k=0;k<4;k++) v.push(c[k][0],c[k][1],i); var o=i*4; idx.push(o,o+1,o+2,o,o+2,o+3); }
  var vb=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  var ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  return {vb:vb,ib:ib,n:idx.length};
}


function norm(x,a,b){ return Math.min(1,Math.max(0,(x-a)/(b-a))); }
function sm(x){ return x*x*(3-2*x); }
// same timing curves as the original deck's tear: front of the tear runs down, then the halves roll away
function tearParams(p,asp){
  var s0=norm(p,.02,.56), s=s0+(sm(s0)-s0)*.55; s+=(.012*Math.sin(s*26)+.005*Math.sin(s*61))*Math.sin(Math.PI*s);
  var m=norm(p,.37,.995);
  return { yf:1.08-2.4*s, w2:(asp+.98)*Math.pow(m,2.1)*(1.35-.35*m), shadow:1-sm(norm(p,.88,.985)) };
}

function tearPass(sceneTex,printTex,tear,target,w,h){
  ensureTargets(w,h);
  var asp=w/h, tp=tearParams(tear,asp);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo[3].fb); gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(pP.p);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,sceneTex); gl.uniform1i(pP.u.tB,0);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,printTex); gl.uniform1i(pP.u.tA,2);
  gl.uniform1f(pP.u.uAsp,asp); gl.uniform1f(pP.u.uP,tear); gl.uniform1f(pP.u.uYf,tp.yf); gl.uniform1f(pP.u.uW2,tp.w2);
  gl.uniform2f(pP.u.uRes,w,h); gl.uniform3fv(pP.u.uAcc,colors.acc);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  for (var k=0;k<2;k++){
    var ms=meshes[k]; gl.bindBuffer(gl.ARRAY_BUFFER,ms.vb); gl.enableVertexAttribArray(pP.a); gl.vertexAttribPointer(pP.a,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ms.ib); gl.drawElements(gl.TRIANGLES,ms.n,gl.UNSIGNED_SHORT,0);
  }
  gl.disableVertexAttribArray(pP.a);
  // the pieces the tear throws off
  gl.useProgram(pF.p);
  gl.uniform1f(pF.u.uAsp,asp); gl.uniform1f(pF.u.uP,tear); gl.uniform1f(pF.u.uYf,tp.yf); gl.uniform1f(pF.u.uW2,tp.w2);
  gl.uniform1f(pF.u.uT,tear*TEAR_DUR); gl.uniform3fv(pF.u.uAcc,colors.acc);
  gl.bindBuffer(gl.ARRAY_BUFFER,cmesh.vb); gl.enableVertexAttribArray(pF.a); gl.vertexAttribPointer(pF.a,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,cmesh.ib); gl.drawElements(gl.TRIANGLES,cmesh.n,gl.UNSIGNED_SHORT,0);
  gl.disableVertexAttribArray(pF.a); gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,target?target.fb:null); gl.viewport(0,0,w,h);
  gl.useProgram(pC.p); useQuad(pC);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,sceneTex); gl.uniform1i(pC.u.tB,0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,fbo[3].tex); gl.uniform1i(pC.u.tL,1);
  gl.uniform2f(pC.u.uRes,w,h); gl.uniform1f(pC.u.uAsp,asp); gl.uniform1f(pC.u.uS,tp.shadow);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4); gl.activeTexture(gl.TEXTURE0);
}
