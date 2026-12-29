export const vertex=`
attribute vec3 base;
attribute vec2 tag;
uniform sampler2D poses;
uniform float time;
varying vec3 pos,nrm,col,local;
varying float kind;
void main(){
 vec3 p=position,n=normal;
 col=base;kind=tag.y;
 #ifdef USE_INSTANCING
  p=(instanceMatrix*vec4(p,1.)).xyz;
  n=mat3(instanceMatrix)*n;
  col*=instanceColor;
 #else
  if(tag.x>=0.){
   int k=int(tag.x);
   mat4 m=mat4(texelFetch(poses,ivec2(0,k),0),texelFetch(poses,ivec2(1,k),0),texelFetch(poses,ivec2(2,k),0),texelFetch(poses,ivec2(3,k),0));
   p=(m*vec4(p,1.)).xyz;
   mat3 t=mat3(m);
   n=t*(n/max(vec3(.0000001),vec3(dot(t[0],t[0]),dot(t[1],t[1]),dot(t[2],t[2]))));
  }
 #endif
 local=(tag.x>=0.)?position:p;
 if(kind==6.){
  float w=sin(time*2.3+p.y*1.3+p.x*.67);
  p.x+=w*(.012+.042*smoothstep(4.,7.,p.z));p.z+=.021*w;
 }
 p.z=max(p.z,0.);pos=p;nrm=normalize(n);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`
export const quad=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999999,1.);}`
const lib=`
uniform vec3 sun;
uniform sampler2D tex,shad;
uniform mat4 light;
uniform float time,grade;
float sat(float a){return clamp(a,0.,1.);}
float nv(vec2 p){return texture2D(tex,p).b;}
float power5(float a){return a*a*a*a*a;}
float shade(vec3 p,vec3 n){
 vec3 c=(light*vec4(p+n*.012,1.)).xyz*.5+.5;
 if(max(abs(c.x-.5),abs(c.y-.5))>.496)return 1.;
 vec2 ts=vec2(textureSize(shad,0));
 vec2 uv=c.xy*ts-.5,fr=fract(uv);uv=(floor(uv)+.5)/ts;
 vec2 d=1./ts;float z=c.z-.00016;
 vec4 s=step(vec4(z),vec4(texture2D(shad,uv).x,texture2D(shad,uv+vec2(d.x,0)).x,texture2D(shad,uv+vec2(0,d.y)).x,texture2D(shad,uv+d).x));
 return mix(mix(s.x,s.y,fr.x),mix(s.z,s.w,fr.x),fr.y);
}
vec3 air(vec3 color,vec3 dir,float dist,float h){
 float a=max(0.,dot(dir,sun));
 float scatter=.013+.009*exp(-max(0.,h)*.39);
 vec3 fog=mix(vec3(.31,.52,.58),vec3(.91,.69,.49),pow(a,7.));
 float mie=.006/pow(max(.028,1.03-a),1.45);
 return mix(color,fog+vec3(.42,.27,.13)*mie,1.-exp(-scatter*max(0.,dist-3.)));
}
`
export const surface=lib+`
varying vec3 pos,nrm,col,local;
varying float kind;
uniform sampler2D wood,cloth;
uniform float mirror;
void main(){
  
 vec3 N=normalize(nrm),V=normalize(cameraPosition-pos);
 if(dot(V,N)<0.)N=-N;
 vec3 C=col;
 int k=int(kind+.5);
 vec3 a=abs(N);
 vec2 uv=a.z>.7?local.xy:(a.y>a.x?local.xz:local.yz);
 vec3 tangent=a.z>.7?vec3(1,0,0):(a.y>a.x?vec3(1,0,0):vec3(0,1,0));
 vec3 bitan=cross(N,tangent);
 float rough=.65,metal=0.;vec2 bump=vec2(0);
 if(k==1||k==2){
  if(k==1&&(a.z>.8||col.r>.67&&a.z<.2))uv=uv.yx;
  vec4 map=k==1?texture2D(wood,uv*.79):texture2D(tex,uv*.87);
  float grain=map.b-.5;
  float stain=nv(uv*.29)+.43*nv(uv*vec2(2.3,.16))+.14*nv(uv*3.7);
  float wear=smoothstep(.82,1.04,stain);
  C*=1.+grain*(k==1?1.03:.81);
  C=mix(C,C*vec3(.48,.63,.49),wear*.79);
  if(k==1){C=mix(C,vec3(.76,.67,.51),.36*smoothstep(.59,.77,map.b+.1*wear));}
  if(pos.z<.46)C*=.51+smoothstep(.09,.46,pos.z)*.49;
  bump=(map.rg-.5)*.36;rough=.38+.56*map.a;
 }else if(k==3){
  float streak=nv(uv*vec2(5.,.27)),smudge=nv(uv*1.3);
  float shaft=smoothstep(.65,.69,fract(pos.x*1.54+pos.z*.56))*(.25+.75*smudge);
  C=vec3(.035,.092,.113)+vec3(.17,.27,.31)*(.33*shaft+.22*streak+.28*smudge)*smoothstep(1.,5.,pos.z);
  float traceW=smoothstep(6.95,7.92,time)*(1.-smoothstep(8.08,8.58,time));
  float mask=1.-smoothstep(.05,.25,length((pos.xz-vec2(17.45+traceW*.26,4.49))*vec2(1.,.65)));
  C*=1.-.87*mask*traceW;
  rough=.23;metal=.5;
 }else if(k==4){
  vec4 map=texture2D(cloth,uv*3.2);
  C*=.934+.14*map.b;bump=(map.rg-.5)*.25;rough=map.a;
 }else if(k==5)rough=.68;
 else if(k==6){ C*=vec3(.78,.90,.82)*(.78+.34*nv(pos.xy));rough=.45; }
 else if(k==7){rough=.39;C*=.95+.12*nv(uv*vec2(10.,.65));}
 else if(k==8){rough=.28;metal=.22;}
 N=normalize(N+bump.x*tangent+bump.y*bitan);
 vec3 L=normalize(vec3(.59,.66,.66));
 float sh=shade(pos,N);
 float NL=max(dot(N,L),0.),NV=max(.001,dot(N,V));
 vec3 H=normalize(V+L);
 float NH=max(dot(N,H),0.),VH=max(dot(H,V),0.);
 float r2=rough*rough;r2*=r2;
 float denom=NH*NH*(r2-1.)+1.;
 float distribution=r2/(3.1416*denom*denom);
 float g=(rough+1.)*(rough+1.)*.125;
 float visibility=.25/max(.001,(NV*(1.-g)+g)*(NL*(1.-g)+g));
 vec3 F0=mix(vec3(.038),C*C,metal);
 vec3 F=F0+(1.-F0)*power5(1.-VH);
 vec3 spec=distribution*visibility*F;
 float edge=power5(1.-NV),key=max(0.,dot(N,normalize(vec3(-.77,-.72,.62))));
 float wrap=.5+.5*N.z;
 vec3 fill=vec3(.35,.49,.63)*(.48+.73*wrap)+vec3(.61,.46,.31)*key;
 if(k==5)fill+=vec3(.31,.20,.13);
 if(k==3)fill*=.58;
 vec3 warm=vec3(1.0,.646,.32);
 vec3 color=C*C*(fill+warm*NL*(.12+sh*1.82));
 color+=warm*(min(vec3(1.6),spec)*NL*sh*2.12+(.044+.48*sh)*edge*(.34+.66*NL));
 color+=vec3(.032,.061,.086)*edge;
 if(k==7)color+=vec3(.025,.017,.016)*pow(key,7.);
 if(k==6)color+=C*C*warm*max(0.,-dot(N,L))*.65;
 if(k==8&&C.r>.97)color=vec3(1.3);
 if(k==8&&C.r<.22)color+=vec3(.11,.15,.17)*pow(key,14.);
 color=sqrt(max(vec3(0.),color));
 gl_FragColor=vec4(air(color,-V,length(cameraPosition-pos),pos.z),1.);
}
`
export const sea=lib+`
uniform sampler2D water,refl;
uniform mat4 cam;
uniform float fl;
uniform vec2 boat;
varying vec2 v;
vec3 sky(vec3 r){
 float e=max(0.,r.z);
 float phi=sat(dot(r,sun)),l=1.-phi;
 vec3 haze=mix(vec3(.67,.77,.75),vec3(1.,.693,.399),pow(phi,7.));
 vec3 c=mix(haze,vec3(.079,.244,.35),1.-exp(-4.6*e));
 vec2 p=r.xy/(.09+e)*vec2(.063,.106)+vec2(time*.0017,.22);
 float a=.62*nv(p)+.27*nv(p*2.6)+.11*nv(p*6.);
 float cover=smoothstep(.407,.55,a)*smoothstep(.0,.155,e);
 vec3 cloud=mix(vec3(.39,.49,.54),vec3(.135,.235,.31),smoothstep(.43,.66,a));
 c=mix(c,cloud+vec3(.49,.30,.13)*pow(phi,7.)*(1.-.6*cover),.94*cover);
 float mie=.0033/pow(.014+l,1.35);
 c+=vec3(.92,.66,.31)*mie*(1.-.79*cover);
 c+=vec3(.9,.95,.81)*(1.-smoothstep(.00020,.00024,l))*(1.-.91*cover);
 return c;
}
void main(){
 vec3 eye=cam[3].xyz,D=normalize(mat3(cam)*vec3((v-.5)*vec2(1.,.5625),-fl));
 if(D.z>=-.001){gl_FragColor=vec4(sky(D),1.);return;}
 float z=-eye.z/D.z;vec3 p=eye+z*D;vec2 uv=p.xy;
 vec2 b=uv-boat;
 float trail=max(0.,-b.x),side=abs(b.y)-1.26+.081*max(b.x,0.)*max(b.x,0.)-.22*trail;
 float wake=exp(-.94*abs(side))*(1.-smoothstep(1.4,4.4,b.x))*(1.-smoothstep(2.,16.,trail));
 vec4 m=texture2D(water,uv*vec2(.044,.093)+time*vec2(.009,.028));
 vec4 m2=texture2D(water,uv.yx*vec2(.205,.11)-time*vec2(.045,.015));
 vec4 m3=texture2D(water,uv*.42+vec2(.023,-.06)*time);
 vec2 n=(m.xy-.5)*.21+(m2.yx-.5)*.106+(m3.xy-.5)*.055;
 n+=.019*vec2(sin(uv.x*1.3+uv.y*.96+time),cos(uv.y*2.2-time));
 n*=1.+wake*2.;
 vec3 N=normalize(vec3(n,1)),R=reflect(D,N);
 vec3 env=sky(vec3(R.xy,max(0.,R.z)));
 vec4 mirror=texture2D(refl,clamp(v+n*.26,.001,.999));
 env=mix(env,mirror.rgb,mirror.a);
 float fres=.13+.77*power5(sat(1.+dot(D,N)));
 float shore=1.-smoothstep(11.,23.,length(uv-vec2(18,15))+1.8*m.b);
 float sh=shade(p,vec3(0,0,1));
 vec3 c=mix(vec3(.008,.225,.29),vec3(.047,.53,.507),shore);
 c*=.65+.38*m.b+.18*m2.b+.97*n.y;
 c=mix(c,env,fres)*(.59+.41*sh);
 float spark=pow(sat(dot(R,sun)),82.);
 c+=vec3(1.,.7,.32)*spark*sh*.62;
 float foam=smoothstep(.36,.96,wake*(.17+m2.a+.45*m3.b));
 foam+=.27*smoothstep(.43,.62,(m3.a+m2.b)*.5)*wake;
 c=mix(c,vec3(.71,.84,.82),sat(foam)*(1.-smoothstep(12.4,15.7,time)));
 gl_FragColor=vec4(air(c,D,z*.57,0.),1.);
}
`
export const post=`
uniform sampler2D pic,depth;
uniform float grade,focus,blur,time;
varying vec2 v;
float z(vec2 p){return .08/(1.-texture2D(depth,p).r*.9995);}
void main(){
 vec2 px=1./vec2(textureSize(pic,0));
 float d=z(v);
 float coc=min(8.,blur*abs(1.-focus/d));
 vec3 c=texture2D(pic,v).rgb;
 float ao=0.;float sum=1.;
 vec2 q=vec2(1,0);mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 for(int i=0;i<12;i++){
  q=rot*q;float a=(float(i)+1.)/12.;
  vec2 uv=v+q*vec2(.5625,1.)*min(.068,.25/d)*a;
  float delta=d-z(uv);
  ao+=smoothstep(.005,.06,delta)*(1.-smoothstep(.07,.41,delta));
  if(coc>.61){
   vec2 j=v+q*sqrt(a)*vec2(.5625,1.)*coc/720.;
   if(z(j)>d*.95){c+=texture2D(pic,j).rgb;sum+=1.;}
  }
 }
 c/=sum;c*=1.-min(.35,ao*.046);
 float l=dot(c,vec3(.22,.68,.10));
 c=mix(vec3(l),c,1.08-.25*grade);
 c=(c-.36)*1.105+.36;
 c+=vec3(-.028,.016,.03)*(1.-smoothstep(.05,.54,l));
 c+=vec3(.063,.014,-.042)*smoothstep(.36,.88,l);
 c*=mix(vec3(1.),vec3(.49,.695,.878),grade);
 // warm veiling glare on bright edges
 vec3 halo=texture2D(pic,v+vec2(.008,0)).rgb+texture2D(pic,v-vec2(.008,0)).rgb
          +texture2D(pic,v+vec2(0,.013)).rgb+texture2D(pic,v-vec2(0,.013)).rgb;
 c+=vec3(1.,.751,.47)*smoothstep(.77,.98,dot(halo*.25,vec3(.39,.51,.1)))*.057;
 // air motes in the light shafts, drifting across the old resort
 if(time>4.&&time<9.2){
  vec2 p=v*vec2(16,9)*.74+vec2(-time*.17+.021*sin(v.y*8.+time),time*.076);
  vec2 cell=floor(p);
  vec2 seed=fract(sin(vec2(dot(cell,vec2(54.9,13.4)),dot(cell,vec2(7.45,63.1))))*313.55);
  float glow=1.-smoothstep(.002,.024,length(fract(p)-.18-.64*seed));
  c+=vec3(.84,.69,.43)*glow*(.18+.21*sin(time*2.4+seed.x*89.))*smoothstep(.41,.67,seed.y);
 }
 c+=vec3(.004,.027,.045)*grade;
 vec2 u=v-.5;
 c*=1.-(.5+grade*.69)*dot(u,u);
 gl_FragColor=vec4(c,1.);
}`
