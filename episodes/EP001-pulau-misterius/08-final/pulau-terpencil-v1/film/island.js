import {T,V,PI,add,group,mesh,box,flat,ring,rod,ball,cyl,tube,glow,shade,rand,batch,sin,cos,mix,abs,S} from './core.js'
const fbm=`
 float h(vec2 q){vec3 p=fract(q.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float n(vec2 q){vec2 u=fract(q),i=floor(q);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),u.x),u.y);}
 float noise(vec2 q){float f=0.,a=.51;for(int i=0;i<5;i++){f+=n(q)*a;q=mat2(1.62,1.24,-1.24,1.62)*q;a*=.51;}return f;}
`
export function ocean(p,mode,level=-.86){
 let warm=mode==='dawn'||mode==='dusk',night=mode==='night'
 const uniforms={time:{value:0},warm:{value:warm?1:0},night:{value:night?1:0}}
 for(let sky of [true,false]){
 let g=sky?new T.SphereGeometry(108,44,24):new T.PlaneGeometry(186,186,128,155).rotateX(-PI/2)
 let m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`uniform float time;varying vec3 pos;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;
 ${sky?'':'pos.y+=.045*sin(pos.z*2.+time*1.6)+.031*cos(pos.x*1.6+pos.z+time);'}
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
 fragmentShader:`uniform float time,warm,night; varying vec3 pos;
 ${fbm}
 void main(){
 vec3 d=normalize(pos-cameraPosition);float y=max(0.,d.y);
 vec3 sun=normalize(vec3(.112,mix(.47,.093,warm),-1.));
 vec3 horizon=mix(vec3(.63,.89,1.09),vec3(1.26,.662,.354),warm);
 vec3 zenith=mix(vec3(.069,.268,.635),vec3(.328,.281,.49),warm);
 vec3 sky=mix(horizon,zenith,smoothstep(.0,.52,y));
 ${sky?`
 vec2 q=d.xz/(y+.047)*1.08;
 float clouds=noise(q+time*.009);
 sky=mix(sky,vec3(1.28,1.24,1.2)*mix(vec3(1.),vec3(1.,.65,.5),warm),smoothstep(.49,.68,clouds)*.82);
 float ds=distance(d,sun);sky+=vec3(1.,.68,.31)*(.019/(.004+ds*ds)+5.*(1.-smoothstep(.016,.019,ds)));
 sky=mix(sky,vec3(.013,.032,.093)+.029*clouds+smoothstep(.997,.999,h(floor(d.xy*269.)))*.41,night);
 gl_FragColor=vec4(sky,1.);`:`
 vec2 q=pos.xz*vec2(1.7,7.);
 float a=noise(q+vec2(time,-time*1.66));
 float b=noise(q*vec2(1.7,1.24)+vec2(a*2.-time*.68,time));
 float f=a*.58+b*.42;
 vec3 water=mix(vec3(.009,.138,.208),vec3(.09,.49,.466),smoothstep(.26,.81,f));
 water=mix(water,vec3(.115,.112,.162)+f*.18,warm*.85);
 water=mix(water,horizon,pow(1.-abs(d.y),8.)*.55);
 float spec=exp(-abs(d.x-sun.x+(a-.5)*.18)*12.);
 water+=vec3(1.,.71,.39)*spec*(.18+4.*smoothstep(.59,.735,f))*(warm+.25);
 water+=smoothstep(.69,.81,f)*vec3(.8,.91,1.);
 gl_FragColor=vec4(water*(1.-night*.95),1.);`}
 }`})
 add(p,new T.Mesh(g,m),0,sky?0:level,0)
 }
 for(let i=0;i<20;i++){
 let x=rand(-55,-9),z=rand(-49,-34)
 ball(p,0x36624d,x,-1,z,rand(3,12),rand(1,7),7,'plaster')
 }
 return t=>{
  uniforms.time.value=t
  // Dawn clears gradually across the reverse shot on the pier.
  uniforms.warm.value=t>=705.47&&t<=711.57?1-S(705.47,711.57,t):+warm
 }
}
// Folded leaf blades and split palm fronds.
function blade(p,a,b,c,width,color){
 let A=V(...a),B=V(...b),C=V(...c),normal=C.clone().sub(A).cross(V(0,1,0)).normalize().multiplyScalar(width)
 let vs=[],uv=[],ix=[]
 for(let j=0;j<=5;j++){
 let t=j/5,u=1-t,q=A.clone().multiplyScalar(u*u).addScaledVector(B,2*t*u).addScaledVector(C,t*t)
 for(let s=-1;s<=1;s++){let v=q.clone().addScaledVector(normal,s*(.005+sin(PI*t)));v.y-=abs(s)*width*.42*sin(PI*t);vs.push(...v.toArray());uv.push((s+1)/2,t)}
 let i=j*3;if(j<5)ix.push(i,i+3,i+1,i+1,i+3,i+4,i+1,i+4,i+2,i+2,i+4,i+5)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 let o=mesh(p,g,color,0,0,0);o.material.side=T.DoubleSide
}
const greens=[0x274429,0x536832,0x6e842d,0x395c2a,0x788341,0x365328,0x4c6823]
function leaf(){return greens[Math.floor(rand(0,greens.length))]}
export function palm(p,x,z,h){
 let r=rand(-1.4,1.4),trunk=t=>[x+r*t*t,h*t,z+.45*sin(t*3)]
 for(let j=0;j<17;j++)rod(p,j%2?0x6b5039:0x806447,trunk(j/17),trunk((j+1)/17),.24-j*.005,'wood',.209-j*.005,9)
 let [X,Y,Z]=trunk(1)
 for(let j=0;j<11;j++){
 let a=j*2.4,L=rand(2.2,3.97),H=rand(1.3,2.33),fall=rand(-1.95,.21),dx=cos(a),dz=sin(a),c=leaf()
 let at=t=>[X+dx*L*t,Y+H*2*t*(1-t)+fall*t*t,Z+dz*L*t]
 tube(p,0x6b7432,[at(0),at(.5),at(1)],.024)
 for(let k=1;k<14;k++){
 let t=k/14,span=.53*powLeaf(t)
 let [u,v,w]=at(t)
 for(let s of [-1,1])blade(p,[u,v,w],[u+.26*dx+s*dz*span*.8,v+.13,w+.26*dz-s*dx*span*.8],[u+.47*dx+s*dz*span,v-.29-span*.55,w+.47*dz-s*dx*span],.14*(1-t*.47),rand()<.7?c:leaf())
 }}
 for(let j=0;j<5;j++)ball(p,0x755432,X+.23*cos(j*1.2),Y-.22,Z+.24*sin(j*1.2),.15,.197,.15)
}
const powLeaf=t=>.35+sin(t*PI)*.72
export function bush(p,x,y,z,h){
 for(let i=0;i<12;i++){
 let a=rand(0,6.28),dx=cos(a)*h,dz=sin(a)*h,f=rand(.31,.96)
 blade(p,[x,y,z],[x+dx*.29,y+h*f*1.46,z+dz*.29],[x+dx*.6,y+h*f*.77,z+dz*.6],h*.106,leaf())
 }}
function vine(p,x,y,z,l){
 for(let j=0;j<l*8;j++){
 let a=x+.069*sin(j*.64),b=y-j*.123
 rod(p,0x544c2e,[a,b,z],[x+.069*sin((j+1)*.64),b-.15,z],.016)
 let s=j%2?1:-1
 let o=ball(p,leaf(),a+s*.066,b,z+.045,.122,.057,.049);o.rotation.z=-s*rand(.25,1.2)
 }}
export function windowFrame(p,x,y,z,w,h,on=false){
 let wood=0x49392c
 box(p,on?flat(0xffc573):0x152024,x,y,z,w,h,.087)
 for(let i of [-1,0,1]){
 box(p,wood,x+w*.5*i,y,z+.054,.061,h+.069,.08,0,'wood')
 box(p,wood,x,y+i*h*.5,z+.054,w+.045,.065,.085,0,'wood')}
 box(p,0x81705c,x,y-h*.5,z+.106,w+.24,.105,.279,0,'plaster')
 if(on)glow(p,0xffa452,x,y,z+.25,3,.63)
}
export function facade(p,z=-7){
 box(p,0xb6b9a1,0,3.61,z-2.61,19,7.28,5,0,'plaster')
 for(let i=-3;i<=3;i++){
 let x=i*2.59
 if(i!==0)windowFrame(p,x,1.83,z,1.84,1.92)
 windowFrame(p,x,5.36,z,1.91,2.12)
 for(let j=0;j<8;j++)box(p,0x595245,x-.992+j*.29,4.11,z+.77,.04,.92,.058,0,'wood')
 for(let j=0;j<3;j++)vine(p,x+rand(-1.3,1.3),7.17,z+.89,rand(.46,3.4))
 if(i!==0)for(let j=0;j<3;j++)vine(p,x+rand(-1.3,1.3),3.73,z+.99,rand(.56,2.5))
 }
 for(let i=-4;i<=4;i++){
 let x=1.295+i*2.59
 box(p,0xa4a990,x,3.48,z+.614,.302,6.99,.391,0,'plaster')
 box(p,0x756e58,x,.46,z+.614,.44,.93,.483,0,'plaster')
 }
 for(let y of [3.59,7.05])box(p,0xadac92,0,y,z+.345,19.61,.31,1.54,0,'plaster')
 box(p,0x635038,0,4.574,z+.771,19,.087,.126,0,'wood')
 box(p,0x1b1918,0,1.55,z+.056,2.6,3.12,.119)
 for(let s of [-1,1])box(p,0x544436,s*1.21,1.52,z+.163,.15,3.13,.19,0,'wood')
 for(let i=0;i<3;i++)box(p,0x877e69,0,.07+i*.13,z+1.3-i*.31,3.68,.15,.87,0,'plaster')
 box(p,0x753d30,0,7.82,z-1.14,20,.22,5.41,0,'wood').rotation.x=.358
 for(let j=0;j<100;j++)rod(p,j%3?0x9f4d32:0xb76244,[-9.9+j*.2,7.02,z+1.45],[-9.9+j*.2,8.93,z-3.59],.111,'wood',.111,7)
 for(let j=0;j<6;j++)box(p,0x66362a,0,7.1+j*.309,z+1.422-j*.81,20,.054,.079,0,'wood')
 for(let j=0;j<3;j++)for(let i=0;i<68;i++){
 let x=rand(-8.95,8.95),y=j===0?rand(6.9,7.236):j===1?rand(3.34,3.71):rand(.1,1.41)
 if(j!==2||abs(x)>1.6)blade(p,[x,y,z+1.12],[x+.11,y-.203,z+1.17],[x-.214,y-.053,z+1.13],.132,leaf())
 }
 for(let i=0;i<20;i++)bush(p,(i%2?1:-1)*rand(1.85,7.55),0,z+rand(1.28,2.94),rand(.61,1.66))
}
export function yard(p,mode,pool=false){
 let water=ocean(p,mode)
 box(p,0x827055,0,-.281,0,40,.47,35,0,'plaster')
 for(let i=-4;i<=4;i++)for(let j=-5;j<8;j++){
 let x=i*.936,z=j*1.15
 if(pool&&x>1.4&&z<-.7)continue
 box(p,rand()>.3?0xaf9d82:0x978c75,x,rand(-.065,-.05),z,.923,.101,1.134,0,'plaster')
 }
 for(let i=0;i<195;i++){
 let x=rand(-5,5),z=rand(-4,4)
 if(abs(x)>.7)box(p,i%2?0x886335:0xb8904b,x,.014,z,rand(.037,.112),.012,rand(.062,.168)).rotation.y=rand(0,PI)
 }
 for(let j=0;j<170;j++){
 let x=(j%2?1:-1)*rand(1.95,6),z=rand(-5,4)
 for(let k=0;k<5;k++)blade(p,[x,0,z],[x+rand(-.11,.11),.164,z],[x+rand(-.23,.23),rand(.08,.38),z+.114],.023,leaf())
 }
 for(let i=0;i<43;i++)bush(p,(i%2?1:-1)*rand(2.12,6.55),0,rand(-5,4),rand(.29,1.38))
 palm(p,-3.11,-2,5.41);palm(p,4.47,-3.73,6.75);palm(p,-5.46,-3.21,7.7)
 facade(p)
 if(pool){
 box(p,0x639897,3.84,.018,-2.436,5,.04,3.7,0,'plaster')
 box(p,0xb4aa98,1.285,.101,-2.436,.32,.234,3.95,0,'plaster')
 box(p,0xb4aa98,3.84,.101,-.574,5.44,.234,.32,0,'plaster')
 for(let z of [-1.22,-2.02])tube(p,0x858682,[[1.09,.154,z],[1.1,.75,z],[1.438,.989,z],[1.852,.687,z],[1.852,.03,z]],.048,'metal')
 }
 return water
}
export function dock(p,mode){
 let water=ocean(p,mode)
 for(let j=-16;j<13;j++){
 let z=j*.471
 box(p,[0x90603f,0x79553c,0x896343,0xa27a58][(j+16)%4],0,-.097,z,4.34,.186,.452,.012,'wood')
 for(let x of [-1.87,1.87])cyl(p,0x42382c,x,0,z,.028,.012,'metal',.026,7)
 if(j%4===0)for(let x of [-2.13,2.13]){
 cyl(p,0x66452f,x,-.291,z,.163,2.12,'wood',.146,10)
 for(let k=0;k<4;k++)ring(p,0xb4996b,x,.388+k*.039,z,.164,.024,'cloth').rotation.x=PI/2
 }
 }
 return water
}
export function boat(p,x,y,z){
 let a=group(p,x,y,z)
 box(a,0x254b55,0,-.28,0,4.83,.474,2.67,.168,'wood')
 box(a,0x714931,0,-.027,0,4.53,.205,2.45,.076,'wood')
 for(let s of [-1,1]){
 box(a,0x35636b,0,.18,s*1.275,4.85,.659,.142,.037,'wood')
 box(a,0x96653e,0,.51,s*1.275,4.9,.109,.21,.048,'wood')
 box(a,0x734831,s*2.32,.181,0,.217,.63,2.56,.058,'wood')
 for(let k of [-1,1])rod(a,0x544238,[s*2,.32,k*1.06],[s*1.96,3.1,k*1.07],.044,'metal')
 }
 box(a,0xc2a47a,0,3.14,0,4.617,.1,2.669,.046,'cloth')
 box(a,0x684831,0,.544,-.239,4.4,.142,.69,.048,'wood')
 batch(a);return a
}
export function ship(p,x,z,size=1){
 let a=group(p,x,-.91,z);a.scale.setScalar(size)
 box(a,0x273848,0,.622,0,8,1.48,2.675,.217,'metal')
 box(a,0x9b492f,0,.309,0,8.03,.336,2.719,.148)
 box(a,0xe4ded1,1.79,2,0,2.25,1.57,2.169,.051)
 box(a,0x283944,1.79,2.27,0,2.28,.481,2.2)
 box(a,0xf3e8d4,1.79,2.827,0,2.58,.149,2.403)
 for(let i=-3;i<=0;i++)box(a,i%2?0x9e4331:0x464e54,i,1.72,.1,.954,.811,2.01,.015)
 for(let s of [-1,1]){cyl(a,0x434545,s*2.477,2.763,0,.051,3.059);rod(a,0x34383c,[s*2.48,3.94,0],[0,1.98,0],.027)}
 batch(a);return a
}
export function deck(p,mode,reverse){
 let sea=ocean(p,mode)
 box(p,0x535960,0,-.097,1,8,.18,5,0,'metal')
 if(!reverse){
 box(p,0xc1bb9d,0,1.681,-2,7,3.5,.44,0,'plaster')
 for(let i=-1;i<=1;i++)windowFrame(p,i*2.122,2.206,-1.719,1.844,1.276)
 box(p,0xc7c1ac,0,3.53,-1.384,7.51,.231,2.21,0,'metal')
 for(let i of [-3,-2,2,3])cyl(p,0xd1c6b9,i,.516,1.12,.035,1.032,'metal')
 for(let y of [.45,1.03])for(let side of [-1,1])rod(p,0xd3cabc,[side*3.6,y,1.12],[side*1.965,y,1.12],.046,'metal')
 ring(p,0xf66624,-2.294,.689,1.202,.367,.092)
 }else{
 for(let j=0;j<4;j++)ring(p,0xa88a58,-2.116,.051+.048*j,.168,.456,.033,'cloth').rotation.x=PI/2
 for(let s of [-1,1]){
 for(let i=0;i<4;i++)cyl(p,0xa7a59e,s*2.767,.459,-1.393+i*1.303,.042,.917,'metal')
 for(let y of [.438,.921])rod(p,0xbab6a8,[s*2.767,y,-1.393],[s*2.767,y,2.524],.042,'metal')
 }
 let isle=group(p,0,-.78,-16);isle.scale.setScalar(.69);facade(isle,-2)
 ball(isle,0x426739,0,-.51,-4,16,1.72,6.32);for(let i=0;i<17;i++)ball(isle,leaf(),rand(-13,13),.127,-7,rand(2,5),rand(3,8),3.3)
 for(let i=0;i<5;i++)palm(isle,rand(-10,10),rand(-2,0),rand(5,8))
 batch(isle);p.userData.isle=isle
 }
 return sea
}
