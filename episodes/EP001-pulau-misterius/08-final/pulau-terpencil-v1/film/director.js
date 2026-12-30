import {escape} from './escape.js'
import {captivity} from './captivity.js'
import {clues} from './clues.js'
import {arrival} from './arrival.js'
import {lens} from './lens.js'
import {T,V,group,add,mesh,box,flat,ring,ball,cyl,rod,tube,glow,shade,rand,reset,dispose,batch,PI,sin,cos,abs,max,min,S,mix,sat,art,picture} from './core.js'
import {scene,lighting,shoot} from './render.js'
import {cast,cameraProp,bag} from './cast.js'
import {ocean,yard,dock,boat,ship,deck,palm,bush,windowFrame} from './island.js'
import {room,flag,lamp,table,chair,ledger,door} from './rooms.js'
import cuts from './cuts.json'
export {cuts}
let last=-1,stage,set,mode,props={},sea,actors=[],details={},frames=[],location=''
const ids=['yard','home','sea','dock','dock','dock', 'yard','pool','lobby','lobby','lobby','bed',
 'lobby','lobby','lobby','night','lobby','lobby','yard','shed','shed','shed','shed','shed',
 'yard','yard','dock','dock','yard','shed','bed','shed','yard','yard','shed','shed',
 'shed','shed','shed','shed','shed',...Array(23).fill('cell'),'lobby','yard','yard','yard','dock','dock','yard','dock',
 'dock','dock','deck','deck','deck','leave','home','cell','home','home','yard','sea']
const stored=new Map()
function change(n){
 let id=ids[n-1];if(n===71||n===83)id='dock'
 mode=n===1?'hook':n===16?'night':n===17||n===18?'lobby':n>=43&&n<=56?'dark':n>=19&&n<=24&&n!==19||n>=37&&n<=64||n===30||n===32||n===35||n===36||n===80?'cell':n===27||n===28||n===29||n===84?'dusk':n>=65&&n<=72||n===83?'dawn':['lobby','bed','home'].includes(id)?'inside':'day'
 lighting(mode)
 if(stage)dispose(stage)
 stage=group(scene);details={};frames=[]
 let key=id+mode
 if(key!==location){
 if(set)set.removeFromParent()
 if(stored.has(key)){
 ;({set,props,sea}=stored.get(key));scene.add(set)
 }else{
 reset();set=group(scene);props={};sea=null
 if(id==='yard'||id==='pool')sea=yard(set,mode,id==='pool')
 else if(id==='dock')sea=dock(set,mode)
 else if(id==='sea')sea=ocean(set,mode)
 else if(id==='deck'||id==='leave')sea=deck(set,mode,id==='leave')
 else if(id==='night'){
 sea=ocean(set,mode)
 box(set,0x463e37,0,-.108,0,33,.213,29,0,'plaster')
 box(set,0x63584b,0,1.65,-5.6,6,3.284,2.64,0,'wood')
 box(set,0x433731,0,3.43,-5.35,6.59,.338,3.67,0,'wood').rotation.x=.123
 windowFrame(set,0,2,-4.18,1.297,1.012,true)
 palm(set,-3.4,-3.1,5.115)
 for(let j=0;j<21;j++)bush(set,rand(-4,4),0,rand(-3,2),rand(.27,1.07))
 for(let i of [-1,1]){
 box(set,0x36261b,i*.932,2.32,3,.21,3.915,.22,0,'wood')
 box(set,0x36261b,0,2.31+i*1.518,3,2.02,.162,.19,0,'wood')}
 }else props=room(set,id)
 batch(set)
 stored.set(key,{set,props,sea})
 if(stored.size>5){let k=stored.keys().next().value;dispose(stored.get(k).set);stored.delete(k)}
 }
 location=key
 }
 if(props.door)props.door.rotation.y=0
 if(props.flag)props.flag.a.visible=true
 last=n
}
function once(k,build){return details[k]??=build()}
function actor(i,opt){
 let id=i===7?2:i
 let a=actors[i]??=cast(scene,id,i===7)
 a.root.visible=true;a.strap.visible=last<43||last>78&&last!==83&&last!==84;a.root.scale.setScalar(1);a.act(now,opt);return a
}
function sel(n,...nums){return nums.includes(n)}
function camAt(x=0,y=1.72,d=4.5,side=.1,lift=.1,z=0){return [[x+side,y+lift,z+d],[x,y,z]]}
let now=0
export function frame(t){
 let rewind=t<now;now=t
 let n=cuts.findIndex(a=>a>t);if(n<1)n=84
 if(last!==n||rewind)change(n)
 for(let o of Object.values(details)){if(o?.isObject3D)o.visible=true}
 for(let a of actors)if(a)a.root.visible=false
 sea?.(t)
 let len=cuts[n]-cuts[n-1],e=t-cuts[n-1],u=sat(e/len),v=S(0,1,u),m=sin(PI*u),a=(s,b)=>S(s,b,u),pulse=(s,b,w=.08)=>a(s,s+w)*(1-a(b-w,b)),vo=(s,b)=>+(t>s&&t<b),is=(...args)=>sel(n,...args)
 let c=lens(t,cuts[n-1],cuts[n])
 const step=(a,b)=>S(a,b,t)
 const beat=(at,rise=.23,wait=.19,release=.42)=>step(at,at+rise)*(1-step(at+rise+wait,at+rise+wait+release))
 const peak=(at,width=.17)=>Math.exp(-(((t-at)/width)**2))
 const line=(s,e)=>step(s-.083,s+.039)*(1-step(e-.028,e+.136))
 const cue=(...ts)=>ts.reduce((total,at)=>total+peak(at),0)
 const A=o=>actor(0,o),D=o=>actor(1,o),B=o=>actor(2,o),C=o=>actor(7,o)
 const prop=(k,fn)=>once(k,()=>fn(stage))
 const seat=(x,z=0,angle=0,key='seat'+x)=>{let h=prop(key,p=>chair(p,x,z));h.rotation.y=angle;return h}
 const desk=(x=0,z=1.237,w=3)=>prop('desk',p=>table(p,x,z,w))
 function boatAt(x,y,z){let b=prop('boat',p=>boat(p,0,0,0));b.position.set(x,y+.043*sin(t*1.75),z);b.rotation.z=.037*sin(t*1.3);b.rotation.x=.019*cos(t*2);return b}
 function vessel(x,z,size=1){let s=prop('ship',p=>ship(p,0,0));s.position.set(x,-.86+.061*sin(t*2),z);s.scale.setScalar(size);return s}
 function cloth(person,side=1,up=0){
 let f=prop('flag',p=>flag(p));f.move(t)
 let hand=person.limbs[side<0?0:1].hand
 hand.getWorldPosition(f.a.position)
 f.a.rotation.set(.19,person.root.rotation.y,(mix(-1.08,1.13+.57*sin(t*6.28),up))+.2*sin(6*t))
 return f.a
 }
 function parcel(x,y,z){let b=prop('food',p=>{let a=group(p);box(a,0xd5ad77,0,0,0,.699,.292,.445,.028,'cloth');box(a,0x8f4637,0,0,0,.055,.307,.457);box(a,0x8f4637,0,.133,0,.711,.029,.049);batch(a);return a});b.position.set(x,y,z);return b}
 function book(x=0,z=1.28){let l=prop('book',p=>ledger(p,x,.967,z));l.cover.rotation.z=-PI*(n===14?step(113.88,115.83):1);return l}
 function cameraOnDesk(x=.27,y=1.157,z=1.506){return prop('camera',p=>cameraProp(p,x,y,z,1.569))}
 function evidence(){
 desk(0,1.32);book();cameraOnDesk(.325,1.339)
 prop('evidence',p=>bag(p,-.78,1.44,1.319,1.73))
 prop('tag',p=>picture(p,art(240,140,g=>{g.fillStyle='#c4a476';g.fillRect(0,0,240,140);g.fillStyle='#3a2c24';g.font='italic 52px Georgia';g.fillText('Aditya',33,92)}),-.714,1.46,1.785,.57,.288)).rotation.z=.176
 }
 const args={n,t,u,v,m,e,first:cuts[n-1],last:cuts[n],A,D,B,C,actor,seat,desk,prop,props,set,boatAt,vessel,cloth,parcel,book,cameraOnDesk,evidence,c,step,beat,peak,line,cue}
 if(n<=18)arrival(args)
 else if(n<=42)clues(args)
 else if(n<=64)captivity(args)
 else escape(args)
 c.finish()
}
export function restore(){lighting(mode)}
