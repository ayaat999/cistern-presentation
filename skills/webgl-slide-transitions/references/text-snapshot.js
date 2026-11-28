// Copy every visible DOM word onto a canvas at its exact rect, upload as premultiplied texture, draw it over the outgoing slide's FBO so text tears/floods with the picture.
// Hide the DOM HUD with transition:none in the same task.

/* ---- words that travel with the picture ---- */
var ovCv=document.createElement('canvas'); var ovTex, ovTex2, pO;
// Draws every visible word of the HUD at exactly the place the DOM put it, so swapping DOM -> canvas does not move anything.
function snapshotHud(tex){
  if (!gl || !tex || !pO) return false;
  var w=canvas.width, h=canvas.height; if (!w||!h) return false;
  var dpr=w/canvas.clientWidth, x=ovCv.getContext('2d');
  ovCv.width=w; ovCv.height=h; x.setTransform(dpr,0,0,dpr,0,0); x.clearRect(0,0,w/dpr,h/dpr); x.textBaseline='alphabetic'; x.textAlign='left';
  function put(el,txt){
    var r=el.getBoundingClientRect(); if(!r.width||!txt) return;
    var cs=getComputedStyle(el);
    x.font=cs.font||(cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily); x.fillStyle=cs.color; x.direction=cs.direction;
    if ('letterSpacing' in x) x.letterSpacing=(cs.letterSpacing==='normal')?'0px':cs.letterSpacing;
    var m=x.measureText(txt), asc=m.fontBoundingBoxAscent||0, desc=m.fontBoundingBoxDescent||0;
    x.fillText(txt,r.left,r.top+(r.height-(asc+desc))/2+asc);
  }
  var kr=kn.getBoundingClientRect(), kcs=getComputedStyle(kn);
  if (kr.width){ x.fillStyle=kcs.backgroundColor; x.beginPath(); x.arc(kr.left+kr.width/2,kr.top+kr.height/2,kr.width/2,0,6.2832); x.fill();
    x.fillStyle=kcs.color; x.font=kcs.font||'600 18px Cairo'; x.textAlign='center'; x.direction='ltr';
    var km=x.measureText(kn.textContent); x.fillText(kn.textContent,kr.left+kr.width/2,kr.top+(kr.height-((km.fontBoundingBoxAscent||0)+(km.fontBoundingBoxDescent||0)))/2+(km.fontBoundingBoxAscent||0)); x.textAlign='left'; }
  put(kt,kt.textContent);
  $all('#head .w, #sub .w').forEach(function(el){ put(el,el.textContent); });
  put(bigv,bigv.textContent); put(bigu,bigu.textContent);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ovCv);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.activeTexture(gl.TEXTURE0);
  return true;
}
function drawOverlay(target,w,h,tex){
  gl.bindFramebuffer(gl.FRAMEBUFFER,target.fb); gl.viewport(0,0,w,h);
  gl.useProgram(pO.p); useQuad(pO);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,tex); gl.uniform1i(pO.u.tO,2); gl.uniform2f(pO.u.uRes,w,h);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE0);
}

