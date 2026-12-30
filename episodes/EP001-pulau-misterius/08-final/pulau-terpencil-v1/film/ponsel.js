import {T,V,PI,cos,sin,mix,group,box,ball,ring,art,picture,batch} from './core.js'
import {touch} from './contact.js'
import {mark} from './lens.js'
import still from './foto-resor.json'

// An off-axis view of the film's own yard, photograph taken before the characters arrive.
const resor=new Image()
resor.src=still
const paper='#f5f1e6',ink='#102c36',jade='#086558'
function paint(g,dock,u){
 const rect=(x,y,w,h,c,r=0)=>{
  g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 const line=(a,b,c,d,col,w=7)=>{
  g.beginPath();g.strokeStyle=col;g.lineWidth=w;g.lineCap='round'
  g.moveTo(a,b);g.lineTo(c,d);g.stroke()
 }
 const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
 const text=(v,x,y,size,c,weight=650,align='left',width=629)=>{
  g.fillStyle=c;g.textAlign=align;g.font=weight+' '+size+'px "Segoe UI",Arial,sans-serif'
  g.fillText(v,x,y,width)
 }
 const grad=(y,b,colors)=>{
  let v=g.createLinearGradient(0,y,0,b)
  for(let [pos,col] of colors)v.addColorStop(pos,col)
  return v
 }
 const bars=(x,y,w,col)=>{
  for(let j=0;j<4;j++)rect(x+j*w*1.43,y-(1.05+j*.92)*w,w,(1.05+j*.92)*w,col,.21*w)
 }
 g.save()
 rect(0,0,720,1440,'#090f16')
 g.beginPath();g.roundRect(0,0,720,1440,50);g.clip()
 if(!dock){
  rect(0,0,720,1440,paper)
  rect(0,0,720,188,ink)
  line(64,105,39,129,paper,8);line(39,129,64,153,paper,8)
  text('Tawaran kerja',360,150,58,paper,690,'center')
  if(resor.naturalWidth)g.drawImage(resor,0,188,720,433)
  rect(0,187,720,435,grad(187,621,[[0,'#000e1924'],[.54,'#00000000'],[1,'#04292d27']]))
  text('Foto resor',38,717,80,ink,720,'left',389)
  rect(463,642,220,90,'#c6e6d9',28)
  text('2 hari',573,709,63,'#06473d',710,'center',199)
  text('Rp10.000.000',35,861,107,jade,780,'left',650)
  line(45,912,675,912,'#b3c6c2',3)
  text('Bangunan dan',43,992,57,ink,530)
  text('area sekitar resor',43,1061,57,ink,530)
  rect(46,1151,627,159,'#d0e1d8',28)
  text('Detail pekerjaan',360,1250,56,'#15564c',620,'center')
  if(u>0){
   g.save();g.globalAlpha=Math.min(1,4*u);g.translate(0,(u-1)*236)
   rect(23,96,674,225,'#083f35',41)
   g.globalAlpha=Math.min(1,1.55*u)
   circle(120,207,57,'#b4efd2')
   line(88,205,112,229,jade,15);line(112,229,151,182,jade,15)
   text('Uang muka',204,195,76,'#ffffff',720,'left',444)
   text('diterima',204,277,76,'#ffffff',720)
   g.restore()
  }
 }else{
  // Sunset wallpaper, echoing the palette on the pier, with a native-sized status alert.
  rect(0,0,720,1440,grad(0,1440,[[0,'#122139'],[.3,'#46597a'],[.53,'#c57763'],[.655,'#ffbd77'],[.66,'#885979'],[1,'#13273f']]))
  circle(211,899,114,'#ffe3a0')
  for(let j=0;j<3;j++){
   g.fillStyle=['#8e5c68','#664861','#283753'][j]
   g.beginPath();g.moveTo(0,995)
   for(let i=0;i<721;i++)g.lineTo(i,862+j*52+44*sin(i*.008+j*.91)+21*cos(i*.019)+7*sin(i*.049))
   g.lineTo(720,1026);g.lineTo(0,1026);g.fill()
  }
  rect(0,1012,720,428,grad(1012,1440,[[0,'#ad6e69'],[.13,'#77516a'],[.32,'#3c425d'],[1,'#112438']]))
  for(let i=0;i<89;i++){
   let x=195+sin(i*21.72)*(i*2.5+38)
   rect(x,1013+i*3,11+37*(1+cos(i)),2.7,'rgba(255,202,123,'+(.48*(1-i/89))+')')
  }
  text('17.42',360,318,157,'#fff6e9',550,'center')
  rect(39,444,642,292,'#0b1d35ef',48)
  bars(88,639,22,u>.5?'#f3decd':'#a8b1c3')
  if(u>0){
   g.save();g.globalAlpha=u
   line(82,529,212,656,'#0b1d35',34);line(82,529,212,656,'#ff805d',16)
   text('Tidak ada',249,576,76,'#fff5e6',710,'left',401)
   text('sinyal',249,661,76,'#fff5e6',710)
   g.restore()
  }
  if(u<1){g.save();g.globalAlpha=1-u;text('Mencari',249,576,74,paper);text('sinyal…',249,661,74,paper);g.restore()}
 }
 text(dock?'17.42':'09.41',45,61,41,paper,660)
 bars(525,58,10,paper)
 if(dock&&u>.5){line(518,21,581,66,ink,15);line(518,21,581,66,'#ff825d',8)}
 rect(605,22,68,37,paper,8);rect(609,26,60,29,ink,5)
 rect(613,30,dock?16:48,21,dock?'#ff8558':paper,3);rect(676,30,5,19,paper,2)
 rect(263,1383,194,11,dock?paper:ink,6)
 g.restore()
}
function device(p,dock){
 const phone=group(p)
 const black=0x121921,steel=0x33424d,skin=0xf5b47c
 box(phone,steel,0,0,0,.328,.633,.054,.025,'metal')
 box(phone,black,0,0,.017,.319,.624,.025,.012)
 box(phone,0x233444,0,0,-.018,.316,.62,.023,.011,'metal')
 box(phone,0x12202d,.082,.218,-.033,.12,.163,.019,.009,'metal')
 for(let y of [.184,.252]){
  ball(phone,0x657a86,.099,y,-.045,.032,.032,.009,'metal')
  ball(phone,0x08141d,.099,y,-.05,.025,.025,.007,'metal')
  ball(phone,0x45697b,.092,y+.007,-.057,.008,.008,.002,'metal')
 }
 ball(phone,0xf8e5bd,.049,.219,-.046,.013,.013,.004,'metal')
 box(phone,steel,.165,.062,0,.006,.083,.022,.003,'metal')
 box(phone,steel,-.165,.086,0,.006,.118,.022,.003,'metal')
 // Only the right thumb curls around the bezel. The palm is part of the actor's wrist.
 const thumb=group(phone,.166,-.241,.002)
 box(thumb,skin,.01,.009,0,.082,.124,.123,.036,'skin')
 box(thumb,skin,-.006,.085,.028,.066,.128,.078,.031,'skin').rotation.z=.22
 batch(phone)
 const map=art(720,1440,()=>{})
 const screen=picture(phone,map,0,0,.0305,.3,.6,true)
 screen.material.fog=false
 const light=new T.PointLight(dock?0xa5bcff:0xc6e9ff,.083,1.09,1.63)
 light.position.set(0,.09,.097);phone.add(light)
 let prev=-1
 phone.userData.display=(u,finger)=>{
  thumb.rotation.z=.027+.117*finger
  let key=Math.round(24*u)+(dock||resor.naturalWidth?100:0)
  if(key===prev)return
  paint(map.image.getContext('2d'),dock,u);map.needsUpdate=true;prev=key
 }
 return phone
}

// Place the grip in chest space. Solve the two bones, then attach the handset to the
// actual wrist position, so even a clamped or moving elbow cannot leave it floating.
export function readPhone(args,person,{dock=false,lift=1,tilt=0,twist=0,sway=0,alert=0,jolt=0}={}){
 const {t,prop}=args
 const ph=prop('handset',p=>device(p,dock)),{hand,elbow}=person.limbs[0]
 let target=mark(person.chest,-.594-.063*lift+.016*sin(t*2.24)+sway,
    -.202+.519*lift+.008*cos(t*3.12)+.011*jolt,
    .355+.238*lift+.009*sin(t*2.04))
 touch(person,-1,target)
 const angle=new T.Quaternion().setFromEuler(new T.Euler(-.63+.081*lift+tilt+.019*cos(t*3.1),PI+.084*lift+twist+.019*sin(t*2.16),-.076+.297*lift+.024*cos(t*1.79)+.047*jolt,'YXZ'))
 ph.quaternion.copy(person.root.getWorldQuaternion(new T.Quaternion())).multiply(angle)
 hand.getWorldPosition(ph.position)
 ph.position.add(V(-.079,.343,.058).applyQuaternion(ph.quaternion))
 hand.quaternion.copy(elbow.getWorldQuaternion(new T.Quaternion())).invert().multiply(ph.quaternion).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),PI))
 hand.scale.set(.771,1.183,.32)
 for(const part of elbow.children)if(part.isMesh)part.scale.set(.865,.944,.578)
 ph.userData.display(alert,.57+.36*sin(t*3.7)+jolt)
 return ph
}

// Lens just outside the right cheek; leave hair, shoulder and sleeve in the foreground.
export function shoulderView(c,person,ph,progress,close=0,offset=0){
 let eye=mark(person.root,-1.417+.057*progress-.066*close,2.404-.107*progress+.019*close,-.232+.113*progress+.128*close)
 let screen=mark(ph,0,.007,.032)
 let dest=mark(ph,-.213+offset,.004,0)
 let aim=screen.map((a,i)=>mix(dest[i],a,.14))
 let d=V(...eye).distanceTo(V(...screen))
 c.set(eye,aim,30.7-2.1*progress-1.7*close,{focus:d-.048,aperture:.26,shake:.047,roll:-5.8-.86*progress})
}
