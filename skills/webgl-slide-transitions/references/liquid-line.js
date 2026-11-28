// Transition: a liquid line sweeps the screen. Going forward it rises, going back it drains.
var FST=[
 '#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
 'uniform sampler2D tA,tB; uniform vec2 uRes; uniform float uP,uDir,uTime; uniform vec3 uAcc;',
 'void main(){ vec2 uv=gl_FragCoord.xy/uRes;',
 ' float line=uDir>0.?uP*1.2-.1:(1.-uP)*1.2-.1;',
 ' float wave=.012*sin(uv.x*10.+uTime*3.)+.006*sin(uv.x*27.-uTime*4.1)+.004*sin(uv.x*61.+uTime*6.);',
 ' float dd=uv.y-(line+wave);',
 ' vec2 off=vec2(0.,.01*exp(-abs(dd)*14.)*sin(uv.x*40.+uTime*4.));',
 ' vec3 a=texture2D(tA,uv+off).rgb; vec3 b=texture2D(tB,uv+off).rgb;',
 ' vec3 below=uDir>0.?b:a; vec3 above=uDir>0.?a:b;',
 ' vec3 col=mix(above,below,step(dd,0.));',
 ' col=mix(col,uAcc,.14*(1.-smoothstep(0.,.1,-dd))*step(dd,0.));',
 ' col=mix(col,uAcc,1.-smoothstep(0.,.003,abs(dd)));',
 ' gl_FragColor=vec4(col,1.); }'
].join('\n');


