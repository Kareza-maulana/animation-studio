import {T,V,PI,sin,cos,group,cyl,box,rod,batch} from './core.js'

// The origin is the grip, not the centre of the barrel. Local +Y is the tip.
export function syringe(parent){
 const s=group(parent)
 s.name='Suntikan Damar'
 s.scale.setScalar(.882)
 const ivory=0xe7f3f3,teal=0x218aa1,navy=0x14394f
 const glass=new T.MeshPhongMaterial({
  color:0xc6efff,shininess:75,specular:0xb9f9ff,transparent:true,opacity:.24,depthWrite:false
 })
 const shine=new T.MeshPhongMaterial({color:0xeffaff,specular:0xffffff,shininess:66,emissive:0x526b81})
 const fluid=new T.MeshPhongMaterial({color:0x79c5d5,specular:0x9ad7ee,shininess:69,emissive:0x112934})
 // Plunger, thumb pad and finger flange.
 cyl(s,ivory,0,-.284,0,.031,.233,'metal')
 cyl(s,teal,0,-.408,0,.099,.032,'metal')
 cyl(s,ivory,0,-.395,0,.094,.012)
 box(s,ivory,0,-.176,0,.263,.037,.151,.015,'metal')
 cyl(s,ivory,0,-.139,0,.073,.062)
 cyl(s,navy,0,-.107,0,.077,.021)
 cyl(s,ivory,0,.039,0,.068,.289,'metal')
 cyl(s,navy,0,.183,0,.069,.024)
 // Frosted sleeve, a narrow catchlight and graphic scale marks on both sides.
 cyl(s,fluid,0,.293,0,.066,.198)
 let sleeve=cyl(s,glass,0,.161,0,.076,.473)
 sleeve.castShadow=false
 for(let a of [-1.06,PI-.85]){
  rod(s,shine,[.073*sin(a),.108,.073*cos(a)],[.073*sin(a),.379,.073*cos(a)],.005)
 }
 for(let side of [0,PI]){
  for(let i=2;i<8;i++){
   let y=.128+.033*i
   let tick=box(s,navy,0,y,0,i%3?.046:.087,.009,.009,.002)
   const angle=side-.21
   tick.rotation.y=angle
   tick.position.set(.076*sin(angle),y,.076*cos(angle))
  }
 }
 cyl(s,ivory,0,.399,0,.077,.028,'metal')
 cyl(s,ivory,0,.429,0,.071,.039,'metal',.037)
 cyl(s,teal,0,.465,0,.046,.059,'metal',.029)
 cyl(s,shine,0,.578,0,.011,.175,'metal',.007)
 cyl(s,shine,0,.671,0,.007,.018,'metal',.001)
 batch(s)
 return s
}

// Resolve the grip from the posed wrist, after IK. The prop belongs to the
// current shot, so seeking cannot leave it attached to a reused cast member.
export function grip(s,person,side,tilt,pitch=0,yaw=0){
 const hand=person.limbs[side<0?0:1].hand
 s.position.copy(hand.localToWorld(V(.026*side,-.061,.006)))
 s.rotation.set(pitch,yaw,tilt,'YXZ')
 s.visible=person.root.visible
 return s
}

export function blackCase(parent){
 const a=group(parent)
 a.name='Koper hitam Damar'
 const shell=0x191c24,edge=0x353840,steel=0x8a939e
 // Origin at the top of the handle.
 box(a,shell,0,-.501,0,.973,.68,.354,.066,'metal')
 for(let side of [-1,1]){
  let sideZ=side*.164
  box(a,edge,0,-.501,sideZ,.961,.654,.055,.027,'metal')
  box(a,shell,0,-.5,side*.195,.907,.597,.043,.021)
  for(let j=-2;j<=2;j++)box(a,0x272933,.152*j,-.513,.217*side,.061,.429,.024,.012,'metal')
  box(a,steel,.294*side,-.218,0,.118,.139,.414,.023,'metal')
  box(a,shell,.294*side,-.19,0,.083,.095,.423,.011)
  box(a,shell,.179*side,-.094,0,.071,.193,.081,.019,'metal')
  box(a,edge,.179*side,-.16,0,.122,.03,.106,.014,'metal')
 }
 box(a,edge,0,-.012,0,.412,.079,.089,.022)
 batch(a)
 return a
}
