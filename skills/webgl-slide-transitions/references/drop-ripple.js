// Drop + ripple transition (single fragment pass over tA,tB). uD = progress 0..1, impact at 0.22, 3 s total.

var FS=[
 '#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
 'uniform sampler2D tA,tB; uniform vec2 uRes; uniform float uD,uReal; uniform vec3 uAcc;',
 'const float TI=.22; const float TOT=3.;',
 'vec2 hash12(float n){ return fract(sin(vec2(n*127.1,n*311.7))*43758.5453); }',
 'float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }',
 // height of the ripple at distance r, s seconds after impact: a packet that rides the leading edge and decays behind it
 'float frontR(float s){ return .58*pow(max(s,0.),1.1); }',
 'float hgt(float r,float s){ float x=r-frontR(s); float env=exp(-pow(max(-x,0.)/.15,1.3))*smoothstep(.02,-.01,x);',
 '  float amp=.0052/(1.+r*4.)*exp(-s*.75); return amp*sin(x*27.)*env*smoothstep(0.,.05,s); }',
 'vec2 uv; float asp; vec2 P; float useB;',
 // glass: lens (inverted, magnified picture), tint, darker rim, one highlight on the upper-left edge
 'vec3 glass(vec3 col,float d,vec2 lc){ float inside=1.-smoothstep(-.0016,.0016,d); if(inside<=0.) return col;',
 '  vec2 cuv=lc/vec2(asp,1.)+.5; vec2 su=cuv+(uv-cuv)*-.6; vec3 lens=mix(texture2D(tA,su).rgb,texture2D(tB,su).rgb,useB);',
 '  vec3 g=mix(lens,uAcc,.38); vec3 c2=mix(uAcc,g,uReal); float rim=smoothstep(-.011,0.,d);',
 '  c2*=1.-.30*rim*uReal; vec2 dir=normalize(P-lc+vec2(1e-4)); float spec=pow(max(dot(dir,normalize(vec2(-.6,.8))),0.),10.)*smoothstep(-.028,-.009,d)*(1.-smoothstep(-.009,-.002,d));',
 '  c2+=vec3(1.)*spec*.55*uReal; return mix(col,c2,inside); }',
 'void main(){ uv=gl_FragCoord.xy/uRes; asp=uRes.x/uRes.y; P=(uv-.5)*vec2(asp,1.); float t=uD;',
 ' if(t>=.999){ gl_FragColor=vec4(texture2D(tB,uv).rgb,1.); return; }',
 ' vec2 c=vec2(0.,-.04); float s=(t-TI)*TOT; useB=step(.35,s);',
 ' vec2 q=P-c; float r=length(q); vec2 grad=vec2(0.);',
 ' if(s>0.){ float e=.003; float dh=(hgt(r+e,s)-hgt(r-e,s))/(2.*e); grad=dh*q/max(r,1e-4); }',
 ' vec2 off=grad*2.0*uReal; vec2 uvr=uv+off/vec2(asp,1.);',
 ' vec3 a=texture2D(tA,uvr).rgb, b=texture2D(tB,uvr).rgb;',
 ' float Rr=frontR(s); float reveal=s>0.?1.-smoothstep(Rr-.006,Rr+.002,r+hgt(r,s)*.8):0.;',
 ' vec3 col=mix(a,b,reveal);',
 ' if(s>0.){ float lit=dot(grad,normalize(vec2(-.6,.8)))*uReal;',
 '   col+=vec3(1.)*clamp(lit*22.,0.,1.)*.20; col*=1.-clamp(-lit*22.,0.,1.)*.14; col=mix(col,uAcc,clamp(abs(lit)*10.,0.,1.)*.05);',
 '   float ed=exp(-pow((r-Rr)/.006,2.)); col=mix(col,vec3(1.),ed*.16*uReal); col=mix(col,uAcc,ed*.55*(1.-uReal)); }',
 // the falling drop: accelerates under gravity, stretches into a teardrop
 ' if(t<TI){ float tau=t/TI; float y=.62-.66*tau*tau; float st=1.+.7*tau; float r0=.05; vec2 dc=vec2(0.,y);',
 '   float d1=length(P-dc)-r0*(1.-.1*(st-1.)); vec2 tq=(P-(dc+vec2(0.,r0*1.3*st)))/vec2(r0*.6,r0*1.9*st); float d2=(length(tq)-1.)*r0*.6;',
 '   col=glass(col,smin(d1,d2,r0*.7),dc); }',
 // splash: ten droplets thrown up from the impact on ballistic arcs
 ' if(s>0.&&s<1.2){ for(int k=0;k<10;k++){ vec2 h=hash12(float(k)+3.1); float ang=1.1+(h.x-.5)*1.3; if(h.y>.5) ang=3.14159-ang;',
 '     float v=.40+.42*h.y; vec2 pk=c+vec2(cos(ang),sin(ang))*v*s+vec2(0.,-.8*1.7*s*s); float rr=.008+.008*h.x;',
 '     if(pk.y>c.y){ col=glass(col,length(P-pk)-rr*(1.-smoothstep(.9,1.2,s)),pk); } } }',
 // the jet that rises from the centre and falls back
 ' if(s>0.&&s<.6){ float hj=.10*sin(3.14159*s/.6); if(hj>.004){ float wj=.014*(1.-.5*clamp((P.y-c.y)/hj,0.,1.));',
 '     float dJ=max(abs(P.x)-wj,max(c.y-P.y,P.y-(c.y+hj))); float bead=length(P-(c+vec2(0.,hj)))-.021; col=glass(col,min(dJ,bead),c+vec2(0.,hj*.6)); } }',
 ' gl_FragColor=vec4(col,1.); }'
].join('\n');

