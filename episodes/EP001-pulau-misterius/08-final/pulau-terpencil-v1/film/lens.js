import {V,PI,sin,cos,mix,S,sat,max,min} from './core.js'
import {shoot} from './render.js'

// All angles here are measured around the subject, not Euler angles of the camera.
// Positive yaw places the lens on the +X (screen-right) side of an actor at rest.
const rad=PI/180
const interp=(a,b,v)=>a.map((n,i)=>mix(n,b[i],v))
function path(a,c,b,v){return interp(interp(a,c,v),interp(c,b,v),v)}
export function mark(obj,x=0,y=0,z=0){return obj.localToWorld(V(x,y,z)).toArray()}
export function lens(t,first,last){
 let eye,target,fov,tilt=0,shake=0,hit=0,fx={},p
 function between(start=first,end=last){
 let k=sat((t-start)/(end-start))
 // Motion entering and leaving the cut continues at a fraction of the speed.
 p=.29*k+.71*S(0,1,k)
 return p
 }
 between()
 function set(e,a,f,opts={}){
 eye=e;target=a;fov=f;fx=opts;tilt=opts.roll||0;shake=opts.shake||0;hit=opts.hit||0
 }
 function travel(eye0,eye1,at0,at1,angle,opts={}){
 let a=opts.curve?path(eye0,opts.curve,eye1,p):interp(eye0,eye1,p)
 set(a,interp(at0,at1,p),angle,opts)
 }
 function arc(targetPoint,yaw,el,radius,angle,space=0,opts={}){
 let [x,y,z]=targetPoint,theta=yaw*rad,phi=el*rad
 let r=radius*cos(phi)
 let e=[x+r*sin(theta),y+radius*sin(phi),z+r*cos(theta)]
 let a=[x+space*cos(theta),y,z-space*sin(theta)]
 set(e,a,angle,{focus:radius,...opts})
 }
 function close(actor,yaw,height,space=0,el=0,opts={}){
 let [x,y,z]=actor.root.position.toArray()
 let face=mark(actor.head,0,.206,.182)
 let h=opts.above??(height>.99?-.116:-.036)
 // Let the actor move inside the frame instead of locking the camera to the nose.
 let target=[mix(x,face[0],.62),h+mix(y+(opts.level??1.93),face[1],opts.follow??.79),mix(z,face[2],.68)]
 let f=opts.fov||24
 arc(target,yaw,el,height/(2*Math.tan(.5*f*rad)),f,space,{aperture:1.81,...opts})
 }
 function finish(){
 if(!eye)throw Error('Missing camera at '+t)
 let q=shake*(.52+.31*sin(t*3.7)+.17*cos(t*1.4))
 // Inertia at shoulder height, plus one-shot impulses on falls.
 eye[0]+=q*(.028*sin(t*4.69)+.012*sin(t*11.08))+hit*.045*sin(t*17)
 eye[1]+=q*(.019*cos(t*6.28)+.011*sin(t*11.6))+hit*.054*cos(t*22)
 target[0]+=q*.009*sin(t*4.2)
 target[1]+=q*.012*sin(t*4.9)
 let roll=rad*tilt+.0075*q*sin(t*5.63)+hit*.022*sin(t*15)
 shoot(t,eye,target,{...fx,fov,roll})
 }
 return {between,set,travel,arc,close,finish}
}
