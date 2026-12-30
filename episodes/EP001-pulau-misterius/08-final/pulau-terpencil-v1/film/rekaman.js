import {T,group,add,box,rod,flat,batch,dispose,shade,S,mix,sat,sin,cos,PI,max} from './core.js'
import {cast} from './cast.js'
import {chair,door} from './rooms.js'
import {touch} from './contact.js'
import {recordTo} from './render.js'

// A second stage, lit and photographed separately from Damar's room.
// No video element, wall clock or independent playback cursor. Scrubbing,
// real-time preview and the offline encoder use the same performance.
const width=1280,height=792
function cell(scene){
 const walls=group(scene)
 box(walls,0x55534e,0,-.081,.28,11,.16,9,0,'wood')
 for(let n=-6;n<=8;n++)box(walls,0x242322,0,.001,n*.51,10,.005,.013)
 box(walls,0x6c6359,0,2.21,-2.72,10,4.55,.2,0,'plaster')
 for(let x of [-4.29,4.29])box(walls,0x5e554e,x,2.2,.4,.21,4.52,6.5,0,'plaster')
 for(let i=0;i<10;i++){
  box(walls,0x473d36,0,.11+.222*i,-2.57,8.6,.212,.079,.006,'wood')
 }
 for(let x of [-3.83,-2.56,.18,3.11]){
  box(walls,0x403a35,x,2,-2.47,.144,4.2,.226,0,'wood')
 }
 for(let x of [-2.04,0,2.04])box(walls,0x383638,x,.106,-2.45,2.12,.204,.161,0,'wood')
 // Closed door and narrow daylight slit behind the prisoners.
 door(scene,-1.203,-2.38)
 box(walls,0x292e31,1.64,2.785,-2.52,2.4,.95,.19,.038)
 box(walls,flat(0xb7cfe4),1.64,2.803,-2.41,2.19,.726,.035)
 for(let i=0;i<=6;i++)box(walls,0x22282e,.553+i*.36,2.803,-2.363,.052,.786,.071)
 box(walls,0x20262a,1.64,2.797,-2.36,2.27,.048,.04)
 for(let i=0;i<2;i++){
  rod(walls,0x484143,[3.57+i*.18,0,-2.32],[3.57+i*.18,4.2,-2.32],.057,'metal')
  box(walls,0x292622,3.66,1.23+i*1.77,-2.316,.47,.089,.185)
 }
 chair(scene,1,-.052).rotation.y=-.423
 shade(walls,0,.006,-2.54,9,1.21,.92)
 batch(walls)
 scene.background=new T.Color(0x21252a)
 scene.fog=new T.FogExp2(0x29373d,.047)
 add(scene,new T.HemisphereLight(0xe3edff,0xcabab1,.68))
 const key=add(scene,new T.DirectionalLight(0xffefdb,1.92),-3.45,5.2,3.06)
 key.castShadow=true
 Object.assign(key.shadow.camera,{left:-3.55,right:3.55,top:3.65,bottom:-3.65,near:.04,far:14})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(768,768)
 key.shadow.normalBias=.014
 key.shadow.bias=-.00042
 add(scene,new T.DirectionalLight(0xc1e6ff,3.65),3,2,-3)
 add(scene,new T.PointLight(0xaccde5,4.3,6),1.65,2.75,-1.96)
 return key
}

// Each beat is timed against the narrator. A fast attack and slower release
// give the arm, head and torso different momentum.
function perform(t,a,b,cam){
 const s=(x,y)=>S(x,y,t), hit=(x,r=.13,d=.36)=>s(x-r,x)-s(x,x+d)
 const cry=(...times)=>max(...times.map(at=>hit(at,.099,.23)))
 const shake=.053*sin(t*17.1)+.024*sin(t*24.2)
 const aim=(eye,at,angle)=>{
  cam.position.set(...eye);cam.lookAt(...at);cam.fov=angle;cam.updateProjectionMatrix()
 }
 const common={fear:.92,breathless:1.12,strain:.47}
 let shot=2
 if(t<6.32){
  // One visitor pounds on the door. His friend strains in the chair and
  // calls him back. They both catch sight of someone above the camera.
  const knock=hit(.37,.22,.39)+hit(1.02,.21,.37)+hit(1.63,.17,.35)
  const pivot=s(1.7,2.62),glance=s(1.51,2.22),dash=s(2.38,4.12)
  const stop=hit(4.13,.39,.71),turn=s(3.52,4.49)-s(5.11,5.94)
  const jolt=hit(5.4,.21,.79),guard=s(5.2,5.65)-s(5.86,6.32)
  const retreat=s(5.25,5.79),move=s(2.33,2.69)-s(3.83,4.15)
  const x=-1.34+.35*dash-.14*retreat
  const z=-1.532+1.85*dash-.16*retreat
  a.act(t,{...common,x,z,yaw:2.93-2.71*pivot+.65*turn,
   walk:move,stride:1.88*dash,run:.21*move,weight:-.59*knock+.76*stop-.5*jolt,
   lean:.06+.21*knock+.18*stop-.118*retreat,flinch:jolt,shock:jolt,
   look:-.73*(glance-pivot)+.47*turn+.24*guard,gaze:-.76*(glance-pivot)+.41*turn,
   nod:.178*knock+.16*turn-.248*retreat,cant:.12*stop+shake*.38,
   gasp:.92*cry(.27,.99,1.6,2.24,4.13,4.48,5.41,5.76)+.24*jolt,
   arms:[[.14+.49*turn+1.05*guard,.39+.57*guard,.09+.36*guard],
         [.089+1.22*guard+.46*turn,.24+.65*turn+.48*guard,.16+.23*guard]]})
  const brace=1-s(1.65,2.25)
  touch(a,-1,[-.75,1.57,-2.049],brace)
  touch(a,1,[-1.969,2.151-.41*knock,-1.498-.572*knock],brace)
  const pull=hit(1.18,.39,.46)+hit(2.45,.35,.68)+hit(3.89,.35,.6)
  const warn=hit(5.15,.21,.77),spotted=s(4.62,5.32)
  b.act(t,{...common,x:1,z:-.052,yaw:-.423,sit:1,tied:1,turn:-.26+.4*spotted,
   weight:.74*pull-.62*warn,lean:.17+.287*pull-.23*warn,shock:warn,shrug:pull,
   look:-.83+.42*dash+.6*spotted+.23*hit(2.03),tilt:-.16*pull+.14*warn,
   nod:-.23+.15*sin(3.84*t)-.19*spotted,strain:.77+.47*pull,
   gasp:.43+.22*sin(6*t)+.63*cry(1.28,1.7,2.51,3.72,4.97,5.36,5.73)})
  aim([1.42,3.91,4.8],[-.075,1.32,-.49],32.4)
 }else if(t<9.1){
  // Reverse the action with a tighter two-shot. Stagger the two outbursts
  // and recoil so the listener reacts before he raises his voice in return.
  shot=1
  const thrust=hit(6.86,.37,.5)+hit(7.38,.22,.38)+hit(8.57,.26,.43)
  const answer=hit(7.94,.33,.58)+hit(8.33,.21,.49)
  const pause=s(8.62,9.12),accuse=s(6.36,6.8)-s(7.46,7.88)
  const protest=s(7.55,7.92)-s(8.77,9.24)
  a.act(t,{...common,x:-1.095,z:.17,yaw:.72-.328*pause,turn:.155*thrust,
   lean:.037+.34*thrust-.196*answer,anger:.12+.9*accuse,shock:.82*answer,
   weight:.839*thrust-.67*answer,shrug:.87*protest,sag:.45*thrust,
   look:.282-.135*thrust-.087*answer-.61*pause,gaze:.77-.83*pause,nod:.095-.185*thrust-.23*answer,
   cant:.066*sin(t*11),blink:hit(7.72,.06,.1),fear:.7-.492*accuse,
   gasp:.28+.33*accuse+.87*cry(6.56,6.84,7.13,7.41,8.52,8.8),
   arms:[[.29+.21*accuse+.31*thrust,.39-.2*accuse+.739*protest,.043+.22*protest,-.1],
         [.019+.88*protest+.5*thrust,.19+.74*protest,.16+.33*protest,.09]]})
  touch(a,1,[.022+.06*thrust,1.753+.153*thrust,.145],accuse)
  const recoil=hit(7,.2,.62)+hit(8.81,.18,.45)
  b.act(t,{...common,x:1,z:-.052,yaw:-.423,sit:1,tied:1,turn:-.15-.118*answer,
   fear:.94-.58*protest,anger:.91*protest,lean:.16+.292*answer-.293*recoil,flinch:.48*recoil,
   weight:-.86*answer+.54*recoil,tilt:.147*answer-.078*recoil,shock:recoil,
   nod:-.173-.22*answer+.08*sin(9*t),look:-.35+.114*answer+.47*pause,gaze:-.86+.79*pause,
   strain:.64+.55*protest,blink:hit(6.93,.08,.132),
   gasp:.28+.32*protest+.84*cry(7.46,7.79,8.01,8.32,8.62)})
  aim([.08,2.462,4.39],[.011,1.64,.017],30.6)
 }else{
  // He leaves his friend's side, looks straight up into the high camera
  // and moves both hands from his chest toward the lens.
  shot=3
  const approach=s(9.1,10.02),move=s(9.02,9.26)-s(9.76,10.08)
  const beg=s(9.1,9.57)-s(9.93,10.41)+.56*hit(11.25,.4,.53)
  const reach=s(9.87,10.49)-s(10.78,11.31)+.7*hit(11.76,.36,.76)
  const bow=hit(9.78,.25,.33)+hit(11.13,.29,.49)
  const x=-.89+.49*approach,z=.22+.94*approach
  a.act(t,{...common,x,z,yaw:.36-.163*approach,walk:move,stride:1.06*approach,
   nod:-.355+.236*bow-.15*reach,look:-.032+.11*sin((t-9.19)*8.6),
   cant:-.091+.19*bow+shake*.35,lean:.12+.184*bow-.1*reach,tilt:.052*sin(t*6.6),
   shock:.49+.32*reach,sag:.38*bow,strain:.58,weight:.51*sin(3.98*t),
   fear:1.31,shrug:.815*beg,blink:hit(9.77,.08,.107)+hit(11.15,.073,.112),
   gasp:.33+.813*cry(9.29,9.58,9.95,10.19,10.62,10.91,11.33,11.67),
   arms:[[.55,.75,.08,.23],[.53,.93,.12,.19]]})
  for(const side of [-1,1]){
   const extend=sat(reach+side*.043*reach)
   const spread=mix(.395-.165*beg,.54,extend)
   const lift=1.51+.122*beg+.425*extend+side*.072+shake*.68
   touch(a,side,[x+side*spread+.12,lift,z+.486+.209*extend-.11*side],1)
  }
  b.act(t,{...common,x:1,z:-.052,yaw:-.423,sit:1,tied:1,turn:-.11,
   lean:.22+.48*approach-.31*reach,nod:.46*approach-.58*reach,
   tilt:-.21*approach,look:-.18-.32*reach,strain:.7,blink:approach*(1-reach),
   gasp:.31+.46*cry(9.42,10.53,10.88,11.34)})
  aim([.188,3.14,3.73],[-.274,1.747+.035*approach,1.012],33.9)
 }
 return shot
}

// The recording is still visible over Damar's shoulder as he talks.
// Continue the action: he tries the knots, looks up and is startled back.
function background(t,a,b,cam){
 const k=(x,y)=>S(x,y,t), beat=(x,y)=>k(x-.48,x)-k(x,y)
 const yank=beat(1.03,1.64)+beat(2.14,2.68)+beat(5.25,5.89)+beat(6.17,7.33)+beat(9.2,9.9)
 const glance=k(2.41,2.91)-k(3.77,4.53)+k(6.89,7.53)-k(8.05,8.89)
 const recoil=k(9.59,10.24),back=k(10.08,11.24)
 const alarm=beat(10.18,11.33)+beat(12.75,13.68)
 a.act(t,{x:-.635-.58*back,z:.48-.33*back,yaw:1.43-.86*recoil,walk:k(10,10.4)-k(11,11.38),stride:.74*back,
  fear:.89,lean:.51-.28*yank-.34*glance-.503*recoil,turn:-.28*glance,sag:.86*(1-recoil),
  tilt:.149*yank,weight:.74*glance-.41*yank,nod:.51-.79*glance-.77*recoil,look:-.83*glance-.3*recoil,
  gasp:.37+.26*sin(t*8.4)+.53*alarm,breathless:.9,strain:.29+.72*yank,shock:alarm,flinch:alarm,
  arms:[[.42+alarm,.93,.18],[.44+.75*recoil,.68,.28]]})
 touch(a,-1,[.316,1.244-.083*yank,-.121],1-recoil)
 touch(a,1,[.6-.24*yank,1.037+.092*yank,.567],1-recoil)
 b.act(t,{x:1,z:-.052,yaw:-.423,sit:1,tied:1,shock:alarm,fear:1,lean:.26+.34*yank-.33*glance-.17*recoil,
  tilt:.23*yank-.11*sin(3.7*t),turn:-.29+.49*recoil,weight:-.64*yank,breathless:1,
  look:-.44+.83*glance+.72*recoil,nod:.44*yank-.34*glance-.28*recoil,blink:.95*yank,
  strain:.84,shrug:yank,gasp:.45+.26*sin(t*9.6)+.4*alarm})
 const other=t>6.89
 cam.position.set(...(other?[1.57,3.52,4.08]:[-1.073,2.775,4.312]))
 cam.lookAt(.061,1.324,.14);cam.fov=other?35:32.6;cam.updateProjectionMatrix()
 return other?2:1
}

const fragmentShader=`
 varying vec2 v;
 uniform sampler2D frame,display;
 uniform float tick,tear,power;
 float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
  vec2 q=v;
  float line=grain(vec2(floor(q.y*350.),tick));
  q.x+=tear*(line-.5)*.032;
  vec3 rgb=texture2D(frame,q).rgb;
  float lum=dot(rgb,vec3(.267,.638,.095));
  vec3 c=mix(vec3(lum),rgb,.26)*vec3(.76,1.03,1.19);
  c+=vec3(.007,.015,.022);
  vec2 r=v-.5;
  c*=1.06-.62*dot(r,r);
  c*=1.+.053*sin(6.28318*(v.y*246.+tick*.041));
  c*=.959+.08*grain(floor(v*vec2(930.,575.))+tick);
  c+=tear*.056*line;
  if(v.y>1.-86./792.){
   vec4 label=texture2D(display,vec2(v.x,1.+(v.y-1.)*792./86.));
   c=mix(c,label.rgb,label.a);
  }
  gl_FragColor=vec4(c*power,1.);
 }`

function statusStrip(){
 const strip=document.createElement('canvas')
 strip.width=width;strip.height=86
 const ctx=strip.getContext('2d')
 const map=new T.CanvasTexture(strip)
 map.colorSpace=T.SRGBColorSpace
 let prev=''
 function draw(channel,second){
  const id=channel+'-'+second
  if(prev===id)return
  prev=id
  ctx.clearRect(0,0,width,86)
  const shadow=ctx.createLinearGradient(0,0,0,86)
  shadow.addColorStop(0,'rgba(5,15,21,.52)');shadow.addColorStop(1,'rgba(5,15,21,0)')
  ctx.fillStyle=shadow;ctx.fillRect(0,0,width,86)
  ctx.fillStyle=second%2?'#ee5c4c':'#ae3b36'
  ctx.beginPath();ctx.arc(43,48,10,0,2*PI);ctx.fill()
  ctx.fillStyle='#cee5e9';ctx.font='bold 32px Consolas,monospace'
  ctx.textAlign='left';ctx.fillText('CAM 0'+channel,68,58)
  const clock=new Date((21*3600+17*60+39+second)*1000).toISOString().slice(11,19)
  ctx.textAlign='right'
  ctx.strokeStyle='rgba(8,19,26,.88)';ctx.lineWidth=6;ctx.lineJoin='round'
  ctx.strokeText(clock,width-32,58);ctx.fillText(clock,width-32,58)
  map.needsUpdate=true
 }
 return {map,draw}
}

export function archive(monitor){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,width/height,.045,29)
 const key=cell(scene)
 const a=cast(scene,5,true,{hair:'crop',coat:0xbf8846,skin:0xeda674})
 const b=cast(scene,2,true,{hair:'knit',coat:0x316273,skin:0xf7bb8a})
 a.root.name='Pengunjung sebelumnya · pintu'
 b.root.name='Pengunjung sebelumnya · kursi'
 a.strap.visible=b.strap.visible=false
 const rt=new T.WebGLRenderTarget(width,height)
 const strip=statusStrip()
 const uniforms={frame:{value:rt.texture},display:{value:strip.map},tick:{value:0},power:{value:0},tear:{value:0}}
 const mat=new T.ShaderMaterial({uniforms,fragmentShader,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'})
 const screen=add(monitor,new T.Mesh(new T.PlaneGeometry(1.981,1.226),mat),0,0,.092)
 mat.addEventListener('dispose',()=>{key.shadow.dispose();rt.dispose();strip.map.dispose();dispose(scene)})
 return now=>{
  const t=now-478.61
  // The camera is on Damar alone during the intervening reverse shot.
  screen.visible=t>0&&(now<489.94||now>493.431)
  if(!screen.visible)return
  const channel=now>493.431?background(now-493.431,a,b,cam):perform(t,a,b,cam)
  strip.draw(channel,Math.floor(t))
  uniforms.tick.value=Math.floor(t*24)
  uniforms.power.value=S(0,.145,t)
  uniforms.tear.value=1-S(0,.115,t)+1-S(0,.087,Math.abs(t-6.32))+1-S(0,.081,Math.abs(t-9.1))
  recordTo(rt,scene,cam)
 }
}
