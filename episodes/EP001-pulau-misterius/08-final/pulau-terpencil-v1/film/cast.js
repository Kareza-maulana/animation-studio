import {T,V,group,bone,mesh,box,cyl,ring,ball,tube,rod,shade,flat,batch,PI,sin,cos,pow,abs,max,min,mix,S,sat} from './core.js'
import vol from './volume.json'
export function cameraProp(p,x,y,z,s=1){
 let a=group(p,x,y,z);a.scale.setScalar(s)
 box(a,0x242126,0,0,0,.44,.266,.155,.031,'cloth')
 box(a,0x9f9993,0,.09,.005,.447,.065,.167,.012,'metal')
 box(a,0x13121a,-.16,-.02,.073,.112,.192,.065,.022)
 box(a,0x211e23,-.08,.09,.092,.046,.031,.017)
 for(let [c,r,d] of [[0x1a1619,.132,.09],[0x555057,.109,.12],[0x17141b,.097,.134],[0x334152,.063,.137]])cyl(a,c,.054,-.018,d,r,.056,'metal').rotation.x=PI/2
 ball(a,0xbcc7d5,.035,.002,.167,.012,.009,.005)
 box(a,0x0d1117,0,0,-.083,.318,.215,.013,.01)
 cyl(a,0x29242b,-.121,.144,0,.039,.03,'metal')
 batch(a);return a
}
export function bag(p,x,y,z,s=1,c=0x31292a){
 let a=group(p,x,y,z);a.scale.setScalar(s)
 box(a,c,0,0,0,.62,.48,.33,.055,'cloth')
 box(a,c,0,.081,.153,.635,.23,.069,.03,'cloth')
 tube(a,0x211d1f,[[-.203,.205,0],[-.1,.34,0],[.1,.34,0],[.203,.205,0]],.023)
 for(let i of [-1,1]){box(a,0x211c1e,i*.195,-.017,.199,.062,.228,.04,.012,'cloth');box(a,0x947c59,i*.195,.013,.224,.07,.051,.015,.008,'metal')}
 batch(a);return a
}
// Swept, tapered locks with a ridged cross-section. The skull faces +Z.
function lock(p,points,r,c){
 let curve=new T.CatmullRomCurve3(points.map(v=>V(...v))),N=19,M=16,frames=curve.computeFrenetFrames(N,false),vs=[],ix=[],uv=[]
 for(let j=0;j<=N;j++){
 let t=j/N,P=curve.getPointAt(t),a=frames.normals[j],b=frames.binormals[j]
 for(let i=0;i<=M;i++){
 let ang=i/M*2*PI,R=r*(.56+.65*sin(t*PI))*(1-.997*pow(t,3))*(1+.045*cos(ang*6+t*3))
 vs.push(...P.clone().addScaledVector(a,R*cos(ang)).addScaledVector(b,R*sin(ang)).toArray());uv.push(i/M,t)
 let h=j*(M+1)+i;if(j<N&&i<M)ix.push(h,h+1,h+M+1,h+1,h+M+2,h+M+1)
 }}
 let g=new T.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 mesh(p,g,c,0,0,0,'hair')
}
function hair(h,id,style){
 let old=id===3,spiky=id===2||id===4||id===6,col=old?0x50464a:0x342d36
 h=group(h,0,.058,-.018)
 if(style==='knit'){
  box(h,0x27242b,0,.181,-.106,.726,.448,.526,.131,'hair')
  box(h,0x414549,0,.492,0,.787,.46,.711,.194,'cloth')
  box(h,0x2b333a,0,.362,0,.811,.153,.736,.071,'cloth')
  box(h,0xbd9d69,-.171,.362,.369,.148,.096,.016,.006,'cloth')
  return
 }
 if(style==='crop'){
  box(h,0x54392c,0,.199,-.117,.712,.594,.49,.117,'hair')
  box(h,0x604032,0,.409,.018,.768,.316,.677,.116,'hair')
  for(let i=-1;i<2;i++){
   lock(h,[[-.356,.398,.214-i*.142],[-.158,.555,.247-i*.142],[.128,.584,.215-i*.142],[.36,.47,.131-i*.142]],.094,0x694639)
  }
  return
 }
 box(h,col,0,.205,-.114,.754,.66,.572,.183,'hair')
 box(h,col,0,.412,.016,.795,.42,.697,.18,'hair')
 for(let i of [-1,1]){
 box(h,old?0xa09690:col,i*.344,.212,.012,.132,.336,.442,.065,'hair')
 for(let j=0;j<4;j++)lock(h,[[.12*i,.5,.225-j*.119],[.319*i,.457,.25-j*.14],[.397*i,.259,.179-j*.14],[.317*i,.003,.12-j*.14]],.066,old&&j<2?0xa19691:col)
 }
 if(id===5){
 box(h,0x2d3c67,0,.478,0,.859,.326,.788,.139,'cloth')
 box(h,0x24315a,0,.37,.283,.859,.071,.473,.035,'cloth');return}
 let part=id===1?-.014:.118
 for(let j=0;j<5;j++){
 let z=.337-j*.115,u=j*.024
 lock(h,[[part,.393,z],[part-.131,.529+u,z+.042],[-.299,.36+u,z+.055],[-.441,.348+u,z],[-.502,.425+u,z-.074]],.086,j%2?0x302931:col)
 lock(h,[[part,.404,z],[.236,.49+u,z+.032],[.364,.345+u,z+.034],[.52,.378+u,z-.041]],.081,col)
 }
 for(let i=0;i<3;i++)lock(h,[[.26,.465,.175-i*.093],[.06,.614,.199-i*.108],[-.152,.593,.19-i*.11],[-.27+i*.059,.717-i*.035,.12-i*.13]],.07,col)
 if(spiky){
 for(let i=-2;i<=2;i++)lock(h,[[i*.09,.549,.22],[i*.108,.476,.388],[i*.172-.117,.251+abs(i)*.024,.386]],.068,col)
 lock(h,[[.01,.553,.017],[.136,.651,.106],[.32,.691,.083]],.052,col)
 }else lock(h,[[part,.437,.306],[-.031,.458,.407],[-.218,.332,.42],[-.432,.306,.347]],.06,col)
}
export function cast(parent,id,clean=false,wardrobe={}){
 const A=id===0,D=id===1,B=id===2,old=id===3,crew=id===4,cap=id===5,P=id===6
 const skin=wardrobe.skin??(old?0xe7a267:B&&!clean?0xe2b48e:0xf5b47c)
 const cloth=B&&!clean?'dirt':'cloth',coat=wardrobe.coat??[0xd4beaa,0x742136,clean?0x465579:0x435378,0x626038,0x222944,0x657fb6,0x272941][id],pants=[0x353139,0x45352d,0x323039,0xb79069,0x1e2336,0x231f27,0x2b2931][id]
 const root=group(parent),base=bone(root,'Root',0,0,0),hip=bone(base,'Pelvis',0,.86,0),body=bone(hip,'Spine',0,0,0),chest=bone(body,'Chest',0,.36,0),head=bone(chest,'Neck',0,.555,0)
 root.name=['Aku','Damar',clean?'Bima · dulu':'Bima','Pengantar','Awak','Kapten','Penyidik'][id]
 let shadow=shade(root,0,.009,0,2.38,1.32)
 let limbs=[],eyes=[],brows=[],mouth=[]
 box(chest,coat,0,.094,0,.91,.909,.514,.062,cloth)
 box(chest,coat,0,-.301,0,.916,.084,.522,.027,cloth)
 if(A||B){
 box(chest,coat,0,.479,-.276,.896,.424,.337,.132,cloth)
 for(let i of [-1,1]){
 let col=A?0xead7c1:0x52566c
 box(chest,col,i*.226,.51,.129,.492,.14,.39,.066,cloth).rotation.z=i*.35
 tube(chest,0xecdac8,[[i*.197,.558,.29],[i*.195,.436,.319],[i*.193,.214,.334]],.015)
 cyl(chest,0xb19d89,i*.193,.252,.334,.023,.024,'metal')
 box(chest,coat,i*.226,-.139,.254,.341,.259,.035,.017,cloth)
 box(chest,col,i*.348,-.108,.274,.02,.252,.014,.006).rotation.z=i*.41
 }}
 if(D||B||P){
 box(chest,P?0xa78868:0xe4d4c1,0,.082,.26,.139,.863,.021,.009)
 for(let i of [-1,1]){
 box(chest,coat,i*.074,.064,.276,.025,.871,.022,.008)
 if(!P)for(let j=0;j<32;j++)box(chest,0xa68978,i*.066,j*.025-.303,.29,.015,.01,.01)
 if(D){box(chest,0x431420,i*.29,.001,.271,.042,.332,.025,.01).rotation.z=i*.35;box(chest,0x9b4052,i*.29,.244,.262,.31,.013,.01)}
 }}
 if(old||cap||D||P||crew)for(let i of [-1,1])box(chest,coat,i*.215,.478,.25,.254,.128,.104,.022,cloth).rotation.z=-i*.409
 if(crew)for(let i of [-1,1]){
 box(chest,0xff701a,i*.226,.081,.246,.43,.847,.13,.036)
 box(chest,0xd2d2ca,i*.226,.231,.313,.427,.112,.02)
 }
 if(old||P||cap||crew)for(let i of [-1,1])for(let y of P?[.231,-.13]:[crew?-.11:.181]){
 let f=crew?0xf2751a:coat
 box(chest,f,i*.253,y,crew?.326:.276,.282,.257,.055,.028,cloth)
 box(chest,f,i*.253,y+.064,crew?.36:.305,.293,.099,.035,.014)
 ball(chest,old?0xcaa869:0x9d9aaa,i*.253,y+.06,crew?.387:.33,.024)
 }
 if(old||cap)for(let j=0;j<4;j++)ball(chest,old?0xc9af79:0xc7cfe5,0,.318-j*.18,.264,.026)
 if(cap){box(chest,0x292323,0,-.254,0,.949,.117,.56,.018);box(chest,0xa7a5a6,0,-.254,.293,.214,.139,.04,.014,'metal')}
 let strap=bone(chest,'Strap',0,.51,.308)
 if(A||B&&clean){
 box(strap,0x29252a,.007,-.372,0,.116,1.106,.058,.02,'cloth').rotation.z=-.657
 let pouch=bag(strap,-.271,-.691,.065,.537)
 }
 let cam=A||B&&clean?cameraProp(strap,A?.071:-.21,-.59,.146,.83):null
 box(head,skin,0,.232,0,.688,.594,.605,.132,'skin')
 hair(head,id,wardrobe.hair)
 for(let s of [-1,1]){
 ball(head,skin,s*.339,.145,0,.046,.077,.061)
 let e=bone(head,'Eye'+s,s*.121,.189,.305)
 box(e,0x170f12,0,0,0,.094,.089,.028,.014)
 ball(e,flat(0xe3c6af),-.02,.019,.017,.007)
 box(e,0x43291f,0,.044,.003,.13,.01,.012,.005)
 eyes.push(e)
 brows.push(box(head,0x21181c,s*.13,.282,.319,.177,.049,.041,.013,'hair'))
 if(old)ball(head,0x756968,s*.076,.081,.318,.098,.031,.038,'hair').rotation.z=-s*.145
 if(crew)for(let j=0;j<9;j++)box(head,0x593f32,s*(j+.5)*.03,-.011+j*j*.00069,.282-j*j*.0002,.008,.035,.016).rotation.z=-s*.21
 let thigh=bone(hip,'Hip'+s,s*.26,.009,0),knee=bone(thigh,'Knee'+s,0,-.385,0),foot=bone(knee,'Ankle'+s,0,-.323,0)
 box(thigh,pants,0,-.185,0,.503,.451,.459,.048,cloth)
 box(knee,pants,0,-.152,0,.501,.417,.458,.045,cloth)
 box(foot,0x2b2324,0,-.049,.046,.508,.183,.57,.052,'cloth')
 box(foot,A||B?0xc9b6a2:0x211c1e,0,-.126,.047,.511,.061,.578,.024,cloth)
 if(A||B)for(let j=0;j<2;j++)box(foot,0xead5c2,0,.037,.25+j*.043,.25,.023,.034,.01)
 if(A||crew){
 box(thigh,pants,0,-.245,.233,.327,.231,.039,.016,cloth);box(thigh,pants,0,-.19,.261,.334,.107,.023,.01);ball(thigh,0x726971,0,-.2,.28,.018)
 }
 let shoulder=bone(chest,'Clavicle'+s,s*.445,.366,0),arm=bone(shoulder,'Shoulder'+s,s*.2,0,0),elbow=bone(arm,'Elbow'+s,0,-.305,0),hand=bone(elbow,'Wrist'+s,0,-.353,0)
 box(arm,coat,0,-.082,0,.41,.489,.49,.061,cloth)
 box(elbow,coat,0,-.142,0,.409,.411,.485,.053,cloth)
 box(elbow,coat,0,-.291,0,.415,.073,.489,.019,cloth)
 box(hand,skin,0,-.063,0,.397,.181,.457,.048,'skin')
 limbs.push({s,thigh,knee,foot,arm,shoulder,elbow,hand})
 }
 for(let j=-4;j<=4;j++)mouth.push(box(head,0x451f1b,j*.018,.055,.307,.023,.013,.016,.005))
 const gap=box(head,0x38191b,0,.057,.303,.161,.073,.024,.012),teeth=box(head,0xf5e1ce,0,.076,.318,.121,.015,.006,.003)
 // Keep facial controllers independent of the rigid hair and skull.
 for(let m of [...brows,...mouth,gap,teeth])m.userData.dynamic=true
 root.traverse(o=>{if(o.isBone)batch(o)})
 let ropes=group(chest,0,-.066,0)
 for(let j=0;j<4;j++){let o=ring(ropes,j%2?0x98643b:0xc19357,0,j*.055-.081,.011,.62,.034,'cloth');o.rotation.x=PI/2;o.scale.set(1.48,.913,1);o.rotation.y=(j-1.5)*.035}
 batch(ropes)
 // The performance is a pure function of the audio clock. No accumulated spring
 // state, so a seek, a dropped preview frame and the offline export match.
 function act(t,opt={}){
 let {x=0,z=0,y=0,yaw=0,walk=0,run=0,sit=0,fall=0,lean=0,tilt=0,look=0,nod=0,turn=0,fear=0,anger=0,smile=0,talk=0,strain=0,tied=0,wave=0,point=0,reach=0,photo=0,hold=0,phone=0,help=0,gesture=0,
 weight=0,sag=0,blink=0,gaze=0,arch=0,lids=0,gasp=0,cant=0,shrug=0,twist=0,shock=0,push=0,flinch=0,breathless=0,arms=[],stride,phase}=opt
 const f=t+id*1.713,quiver=strain*(.6*sin(t*16.2)+.4*sin(t*23.7))
 const air=.73*sin(f*(D?1.69:B?2.61:2.17))+.27*sin(f*3.24)
 const breath=air+.77*breathless*sin(f*5.78),swing=sin(f*1.37)
 const sample=(offset)=>vol[Math.min(vol.length-1,Math.max(0,Math.floor(t*50)+offset))]/9
 const energy=(sample(-3)+2*sample(-2)+3*sample(-1)+4*sample(0)+3*sample(1)+2*sample(2)+sample(3))/16
 const accent=sat((energy-(sample(-7)+sample(-8))*.5)*1.8)
 const say=talk*sat((energy-.11)*1.37)
 const step=walk*(1-sit)*(1-fall), speed=sat(run)
 // Drive stance by ground distance. Each ankle travels backwards relative to
 // the hip while planted. The other foot follows an arched recovery path.
 const length=opt.cycleLength??mix(1.1,1.82,speed)
 const ph=phase??(stride===undefined?t*mix(6.5,10.1,speed)+id*1.87:stride*PI*2/length+id*PI)
 const cycle=cos(ph),impact=cos(2*ph),lift=sin(ph)
 root.position.set(x,y,z);root.rotation.y=yaw
 shadow.visible=y<.15&&opt.ground!==false
 ropes.visible=tied>.01;ropes.position.y=-.066-(1-tied)*.845
 const shift=weight*.097+step*lift*.053+(.013+.016*fear)*sin(f*1.09)+.02*quiver
 base.position.set(shift,0,.054*push-.046*flinch)
 hip.position.y=.86-.255*sit-.527*fall-.119*sag+step*mix(-.056-.03*impact,-.029-.083*sin(2*ph),speed)+.006*breath+.011*quiver
 hip.rotation.set(0,-.084*step*cycle+turn*.16,-step*.036*lift+.025*weight)
 body.rotation.set(.018+.015*breath+speed*.218+lean+fall*.35+.125*push-.11*flinch+.039*quiver,turn*.84+.15*cycle*step+.014*swing,tilt+.056*step*lift+fall*.5+.024*quiver-.046*weight,'YXZ')
 chest.rotation.set(.023*breath+.021*say-.03*shock,twist+.018*sin(f*.77)+gesture*.078+.037*step*cos(ph-.42),.011*sin(f*1.64)+.029*quiver+.033*arch)
 head.position.y=.582+.049*max(0,nod)+.031*shrug
 head.rotation.set(nod-.45*lean-.15*speed+.02*sin(f*2.37)+.07*talk*accent-.145*shock-.065*flinch+.055*push+.023*quiver-.021*step*sin(2*ph-.53),look-.079*cycle*step+.028*sin(f*1.46)+.019*sin(f*2.39)+.017*quiver,-.31*tilt+cant+.019*sin(f*1.99)-.061*arch+.035*say*swing,'YXZ')
 strap.rotation.set(-.028-.087*step*abs(sin(ph-.39))-.174*max(0,lean),.068*step*cos(ph-.74),.102*step*sin(ph-.65)+.019*breath+.081*tilt)
 if(cam){cam.position.set((A?.071:-.21)*(1-photo),-.59+photo*.75,.146+.295*photo);cam.rotation.set(-.072*photo,.066*step*cycle,.07*step*swing)}
 const natural=pow(max(0,cos(f*1.598+.44*sin(f*1.04))),317)
 const closing=max(blink,natural*(1-.91*shock))
 const openEyes=max(.036,(1-.979*closing)*(1+.21*fear+.27*shock-.335*anger-.16*smile-.57*lids))
 for(let i=0;i<2;i++){
 let {s,thigh,knee,foot,arm,shoulder,elbow,hand}=limbs[i]
 hand.scale.setScalar(1)
 if(A&&s===-1)for(const part of elbow.children)if(part.isMesh)part.scale.setScalar(1)
 let u=((ph/(2*PI)+(i===0?.5:0))%1+1)%1,planted=mix(.5,.34,speed),span=length*planted
 let swingT=sat((u-planted)/(1-planted))
 let dz=span*(u<planted?.5-u/planted:S(0,1,swingT)-.5)
 let arc=sin(PI*swingT)*(.119+speed*.184)*(.87+.32*cos(PI*swingT))
 let dy=max(.265,hip.position.y-.151-arc),dist=Math.hypot(dz,dy)
 let k=Math.acos(max(-1,min(1,(dist*dist-.385**2-.323**2)/(2*.385*.323))))
 let angle=-Math.atan2(dz,dy)-Math.atan2(.323*sin(k),.385+.323*cos(k))
 let dip=max(0,sag+.21*s*weight)*.39*(1-sit)*(1-step)
 thigh.rotation.x=-1.451*sit+step*angle-fall*(s>0?1.588:1.14)-dip
 thigh.rotation.z=s*(.028+.115*sit+.266*fall)+.043*weight
 knee.rotation.x=k*step+sit*1.44+fall*(s>0?1.31:1.94)+dip*1.89
 foot.rotation.x=-(knee.rotation.x+thigh.rotation.x)*.96+step*sin(swingT*2*PI)*(.196+speed*.27)
 let w=s===1?wave:0,pt=s===1?point:0,phn=s===-1?phone:0,hl=s===-1?help:0,gs=s===1?gesture:0
 // Custom poses are [upper arm forward, forearm flex, spread, inward
 // rotation, wrist, shoulder lift]. Each channel is timed independently.
 const [up=0,bend=0,out=0,inward=0,wrist=0,rise=0]=arms[i]||[]
 const armUp=up+reach+hold*.792+photo*1.335+phn*1.052+pt*1.327+w*1.984+hl*.458
 const pump=s*step*mix(.46,.793,speed)*cos(ph-.25)*(1-.72*max(w,hl,photo))
 shoulder.position.y=.366+.012*breath+.048*shrug+.049*rise+.025*strain+.04*shock+.025*step*sin(ph-.285)*s
 shoulder.rotation.set(-.074*rise,-s*.074*armUp,s*(.019*breath+.053*strain+.065*armUp+.033*step*lift+.061*shrug))
 arm.rotation.set(-.058+pump-.264*sit-.49*speed-armUp-.497*gs-.373*fall-.094*quiver-.17*flinch,-s*(.093+.467*reach+.579*hold+.7*photo+.372*gs+.43*phn+.235*sit-pt*.504+inward),s*(.062+.019*sin(2*f+s)+.059*step+.303*w+.282*pt+hl*1.112-.135*hold+.097*strain+out+.101*flinch),'YXZ')
 elbow.rotation.set(-.109-.039*breath-.446*sit-.937*speed-.704*gs-.338*reach-.43*hold-.536*photo-1.363*phn-.613*w-.235*fall-.337*strain-bend+.14*step*s*cos(ph-.86),0,s*(w*(.517*sin(t*6.28)+.14)+hl*.24-.11*hold-.11*photo+.073*gs*sin(f*3)))
 hand.rotation.set(.057*swing+.217*gs+.218*w+wrist+.094*pump,.107*s*sin(f*1.9),s*.149*gs+.067*quiver)
 let scan=.003*Math.tanh(4*sin(t*2.27+id*1.44))
 eyes[i].scale.y=openEyes*(1+.064*s*arch)
 eyes[i].position.x=s*.12+.017*look+.031*gaze+scan
 eyes[i].position.y=.184+.006*shock-.005*lids
 eyes[i].children[0].visible=closing<.78
 brows[i].rotation.z=s*(.319*anger-.26*fear+.037*swing)+.154*arch
 brows[i].position.y=.277+.026*fear-.023*anger+.023*shock+.005*sin(3*f)+.013*say+.029*arch*s
 }
 let open=max(say*.92,gasp,.315*shock,fear*.283,anger*.077)
 gap.visible=open>.185;gap.scale.y=max(.07,open);gap.scale.x=.873+.26*fear-.275*gasp;teeth.visible=open>.39;teeth.position.y=.052+.029*open
 for(let i=0;i<9;i++){let v=(i-4)/4;mouth[i].position.y=.051+.017*(smile-fear-anger*.5)*v*v+.013*arch*v+.026*open;mouth[i].rotation.z=.42*v*(smile-fear)+.162*arch;mouth[i].visible=open<=.185}
 }
 return {root,head,chest,hip,limbs,act,cam,ropes,strap,body,base}
}
