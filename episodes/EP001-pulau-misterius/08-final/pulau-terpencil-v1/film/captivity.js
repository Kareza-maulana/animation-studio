import {T,V,PI,sin,cos,abs,min,max,mix,sat,S,group,box,ball,cyl,ring,rod,shade,glow,flat,picture,art,batch} from './core.js'
import {cameraProp} from './cast.js'
import {door,chair,flag} from './rooms.js'
import {mark} from './lens.js'
import {touch} from './contact.js'
import {syringe,grip,blackCase} from './props-cell.js'
import {archive} from './rekaman.js'
export function captivity(args){
 const {n,t,u,v,m,e,first,last,A,D,B,C,actor,seat,desk,prop,props,set,boatAt,vessel,cloth,parcel,book,cameraOnDesk,evidence,c,step:k,beat:b,peak:h,line:l,cue:q}=args
 const {set:view,arc,close,travel,between:f}=c
 let p=f()
 const held=(person,tilt,pitch=0,yaw=0)=>grip(prop('syringe',syringe),person,-1,tilt,pitch,yaw)
 const landed=V(-1.446,.086,2.351),casePos=V(1.627,.847,1.951)
 if(n>=61){
  const base=prop('caseShadow',o=>shade(o,casePos.x,.009,casePos.z,1.78,1.037))
  base.rotation.order='YXZ';base.rotation.y=1.14
  base.material.opacity=.78*k(599.134,599.495)
 }
 if(n>=63){
  const base=prop('fallenShadow',o=>shade(o,landed.x+.041,.008,landed.z+.078,1.42,.32))
  base.rotation.order='YXZ';base.rotation.y=-1.019
  base.material.opacity=.81*k(630.811,631.076)
 }

 const fright=b(406.69,.225,.44,.57),wake=1-k(404.39,406.73),search=b(415.292,.68,2.13,1.298)
 const choke=b(438.427,.743,4.493,1.348),listen=b(459.151,.389,2.839,.998)
 const strain=b(464.107,.339,2.248,.314)+b(530.461,.691,4.012,.789)+b(536.264,.237,1.584,.328)
 const steps=b(466.744,.161,1.657,.651)+b(547.45,.214,1.631,.623)
 const success=k(537.666,539.531),tell=b(540.678,.364,3.838,.571),rise=b(545.09,.683,1.812,.591),warning=b(554.826,.277,1.293,.747)
 const stand=k(597.753,598.671),resolve=k(591.46,597.352)
 const left=-.985,right=1.007
 const faceOpts={level:1.676,above:-.082,fov:28}
 function prisoners(){
  seat(left);seat(right)
  const answer=b(508.813,.663,4.826,1.458),guilt=b(517.357,.612,5.673,.921)
  let pulling=strain*(.531+.27*sin(7*t)+.19*sin(12.2*t))
  let bend=1-.473*rise-stand
  let hero=A({x:left,z:.245*stand,yaw:.17,sit:bend,tied:1-success,lean:.19*wake+.159*pulling+.225*tell+.196*rise+.201*b(597.49,.22,.229,.405)-.07*answer,
   turn:.264*listen+.257*tell+.223*strain*sin(8.3*t)-.45*steps-.093*answer,tilt:-.127*wake+.078*guilt+.126*strain*sin(t*4.79),
   look:.719*b(412.333,.45,2.49,.59)-.579*search+.369*b(418.488,.821,2.181,.518)+.681*b(436.36,.444,7.882,.818)+.674*listen-.747*b(467.07,.33,2.788,.891)+.581*guilt+.721*tell-.72*steps+.77*warning+.223*warning*sin(t*9.04)+.716*b(587.091,.692,6.182,.631),
   nod:.513*wake+.462*b(406.668,.494,2.289,.848)-.24*b(417.293,.654,1.395,.771)+.266*b(445.107,.954,3.147,1.716)+.344*strain+.297*b(538.73,.39,1.061,.452)+.202*q(459.285,460.539,462.759,543.331)+.232*guilt-.112*stand,
   fear:.453+.46*fright+.371*steps+.281*choke+.322*answer-.264*resolve,anger:.691*strain+.711*resolve,smile:.199*tell,lids:.773*wake+.315*pulling+.268*guilt,
   gasp:.415*fright+.36*answer+.233*steps+.27*rise,blink:h(404.611,.158)+h(406.08,.109)+h(445.686,.339)+h(536.117,.181)+h(547.467,.071),
   arch:.52*listen-.572*tell,gaze:-.757*steps+.589*guilt+.613*warning+.621*b(411.692,.092,.436,.409)-.731*b(446.84,.176,.545,.643),
   shock:fright+steps*.74+.474*b(514.921,.146,.627,.716),flinch:.566*fright+.78*steps,strain:pulling,shrug:.371*pulling+.48*steps,weight:.941*tell-.725*steps+.32*answer,
   breathless:.41+.443*strain+.469*rise,talk:l(458.65,463.95)+l(542.761,545.112)+l(597.668,598.718),
   arms:[[.186*pulling,.51*strain,.173*pulling],[.306*pulling+.313*tell,.369*strain+.618*tell,.192*pulling+.187*rise,.178*tell]]})
  let friend=B({x:right,sit:1,tied:1,yaw:-.172,lean:.186+.174*wake+.113*choke+.144*guilt-.116*listen,
   weight:-.566*listen+.321*choke,tilt:-.116-.109*guilt+.091*choke*sin(7.91*t),turn:.143*strain*sin(6.71*t+.4)-.184*listen,
   look:-.114-.693*b(413.741,.714,1.718,.943)-.628*choke-.776*listen+.767*steps-.752*tell-.669*warning-.487*b(518.87,.627,2.357,1.36)+.611*b(583.41,.437,2.39,.875),
   nod:.368*(1-k(413.352,415.508))+.181-.284*choke+.145*q(439.157,441.647,442.741,522.483)+.272*b(517.4,.817,1.692,1.547)-.125*tell-.361*b(583.794,.393,1.366,.771),
   fear:.623+.312*choke+.337*b(582.712,.37,2.089,2.373),arch:-.619*tell,lids:.272+.358*choke+.342*guilt-.284*steps,
   blink:h(414.59,.214)+h(436.912,.198)+h(440.312,.107)+h(442.97,.126)+h(518.748,.254)+h(585.759,.092),
   talk:l(438.643,443.52)+l(519.978,524.963)+l(584.14,586.851),strain:.36*choke+.426*strain+.536*b(583.78,.241,2.105,1.428),breathless:.944,shrug:.73*choke+.42*steps,gasp:.257*choke+.25*guilt})
  return {hero,friend}
 }
 if(n===43){
  let {hero,friend}=prisoners()
  if(t<405.434){
   hero.root.visible=friend.root.visible=false
   p=f(first,405.434)
   view([-.724,1.587,.477],[-.307+.068*sin(t*2.1),4.016,-.142],44-13*p,{fade:k(401.086,402.451)*(1-.83*h(403.432,.207)),blur:.636*(1-p)+.353*h(403.592,.235),roll:-13+12*p,shake:.437})
  }else if(t<408.406){
   p=f(405.434,408.406);close(hero,14-18*p,1.324-.368*p,.063,-14,{...faceOpts,follow:.941,above:.025,hit:fright*.672})
  }else{
   p=f(408.406);arc([-.819,1.03+.352*p,.161],41-24*p,39-18*p,2.362+1.39*p,28,.064,{shake:.339,aperture:1.53})
  }
 }else if(n===44){
  let {hero,friend}=prisoners()
  if(t<415.672){p=f(first,415.672);close(friend,-26-18*p,1.596-.216*p,-.233,10,faceOpts)}
  else if(t<419.43){p=f(415.672,419.43);travel([3.573,.952,2.281],[.881,1.832,5.233],[1.047,.923,.018],[-.376,1.336,-.246],43,{curve:[3.053,.559,4.769],focus:1.41+3.99*k(416.251,417.526),aperture:1.181})}
  else{p=f(419.43);arc([.041,.732,-.505],-14+7*p,32+14*p,6.679,43,-.041,{roll:-2.24})}
 }else if(n===45){
  evidence()
  if(t<425.061){p=f(first,425.061);travel([1.713,1.469,2.718],[.176,1.794,3.338],[.27,1.336,1.514],[-.391,1.381,1.383],29,{aperture:1.641})}
  else if(t<428.86){p=f(425.061,428.86);arc([-.706,1.478,1.776],13-17*p,11,1.713-.371*p,21,.046,{roll:-5*p,aperture:1.629})}
  else{
   // Cut from the tag to the same surname in the guest register.
   for(let key of ['evidence','camera','tag'])prop(key,()=>null).visible=false
   p=f(428.86);arc([.218,1.124,.969],-12+18*p,74,.775+.39*p,27,.073,{roll:4-11*p})
  }
 }else if(n===46){
  let {hero,friend}=prisoners()
  const tripod=prop('tripod',o=>{let a=group(o,.108,1.314,2.277),cam=cameraProp(a,0,0,0,1.636);cam.rotation.y=PI
   for(let i=0;i<3;i++)rod(a,0x28262b,[0,-.083,0],[cos(i*2.09)*.453,-1.311,sin(i*2.09)*.435],.031,'metal')
   ball(a,flat(0xff1306),.294,.109,.163,.029);a.userData.red=glow(a,0xff1807,.294,.106,.176,.513,.819);return a})
  tripod.userData.red.visible=sin(t*6)>-.251
  for(let i of [-1,1]){
   let tear=prop('tear'+i,o=>ball(o,0x9db8c1,0,0,0,.016,.029,.011,'metal'))
   let d=k(437.204+i*.81,439.377+i*.81)
   tear.visible=d>0&&d<1
   tear.position.set(...mark(friend.head,.132*i,.133-.159*d,.308-.016*d*d))
  }
  if(t<436.71){
   p=f(first,436.71);travel([1.106,1.497,3.339],[-.871,1.562,4.897],[.213,1.331,2.434],[.076,1.573,.09],32,{curve:[.188,1.491,4.443],focus:1.207+3.695*k(434.352,435.913),aperture:1.526})
  }else if(t<443.755){
   p=f(436.71,443.755);close(friend,-13-16*p,1.499-.493*p,-.138,7,{...faceOpts,fov:33,shake:.394})
  }else if(t<447.565){
   p=f(443.755,447.565);close(hero,14+26*p,1.283-.201*p,.123,8,{...faceOpts,fov:33,shake:.204})
  }else{
   p=f(447.565);arc([0,1.457,-.02],-13+27*p,1,3.515+.445*p,42,.05,{aperture:.581,shake:.138})
  }
 }else if(n===47){
  let {hero}=prisoners()
  if(t<454.34){p=f(first,454.34);hero.head.rotation.x-=.449*p;hero.head.rotation.y+=.561*p;close(hero,27+7*p,1.173,.194,-8,{...faceOpts,above:.089})}
  else{
   p=f(454.34);travel([-.423,1.67,-.685],[.968,2.931,-2.633],[1.713,3.142,-4.148],[2.04,3.683,-4.199],29,{curve:[-.129,2.55,-1.529],roll:4-4*p})
  }
 }else if(n===48){
  let {hero,friend}=prisoners()
  if(t<462.411){p=f(first,462.411);close(hero,31+14*p,1.414-.199*p,.263,2,{...faceOpts,fov:32})}
  else{p=f(462.411);close(friend,-49+8*p,1.349,-.183,4,{...faceOpts,fov:31})}
 }else if(n===49){
  let {hero,friend}=prisoners()
  let enter=k(470.52,473.603)
  props.door.rotation.y=-1.589*k(469.109,471.776)
  let guy=D({x:.063,z:-3.879+1.717*enter,nod:.085,look:.287-.632*enter,walk:b(470.519,.62,1.412,.966),stride:1.717*enter})
  guy.root.visible=t>470.852
  if(t<466.769){p=f(first,466.769);arc([-.642,1.133,.213],-21+14*p,14,2.17,32,.168,{shake:.85})}
  else if(t<469.112){p=f(466.769,469.112);close(hero,-24+11*p,1.146,-.133,-3,{...faceOpts,hit:.32*steps})}
  else{p=f(469.112);travel([-.47,1.822,3.667],[.079,1.548,1.983],[.07,1.669,-2.877],[.016,1.63,-2.413],31,{focus:3.902+1.211*k(469.34,470.534),aperture:1.69})}
 }else if(n===50||n===51){
  let lower=k(474.965,476.883),r=k(476.916,478.954),lecturing=b(495.259,.467,1.217,.828)+b(499.876,.682,1.721,.786)
  let reverse=n===51&&t>493.431,amused=b(493.991,.261,1.69,.931)
  let guy=D({x:-.904,z:.12-(1-lower)*.356,yaw:reverse?.616:2.217,look:reverse?-.412+.871*b(498.617,.647,1.258,.793):.214,nod:.189*(1-r)+.113*q(495.16,498.55,504.58)-.154*amused,lean:.261*b(474.791,.479,.86,.716)+.214*b(477.22,.379,.62,.739),sit:lower,tilt:-.15*amused,weight:.419*lecturing-.513*amused,arch:.89*amused,smile:.341+.621*amused+.384*k(503.86,506.119),lids:.224*lecturing,shrug:.731*amused,talk:l(494.147,505.39),arms:[[.679*b(477.22,.454,.552,.818),.327,.049,.162],[.106+.352*lecturing,.228+.427*lecturing,.241*lecturing,.092]]})
  let chair=seat(-.904,.12,reverse?.616:2.217)
  chair.position.z=.12-.811*(1-k(473.518,475.02))
  desk(.522,-1.457,3.114)
  const monitor=prop('monitor',o=>{
   let g=group(o,.773,1.743,-1.587)
   box(g,0x181820,0,0,0,2.138,1.394,.17,.036);cyl(g,0x222026,0,-.704,0,.083,.276)
   g.userData.play=archive(g)
   g.userData.light=new T.PointLight(0x8fbbff,0,4);g.userData.light.position.z=.32;g.add(g.userData.light)
   return g
  })
  monitor.userData.play(t)
  monitor.userData.light.intensity=(1.42+.18*sin(t*10.973))*k(478.611,478.764)
  if(t<476.89){p=f(first,476.89);travel([1.995,.434,2.482],[.719,1.387,3.99],[-.891,.794,-.557],[-.331,1.576,-.161],37,{curve:[2.066,.576,3.88]})}
  else if(t<480.184){p=f(476.89,480.184);arc([.65,1.56+.143*p,-1.415],19-22*p,8,3.425-.616*p,35,-.334+.157*p)}
  else if(t<484.93){p=f(480.184,484.93);travel([-1.01,2.238,2.422],[-.322,1.89,1.947],[.406,1.76,-1.411],[.596,1.728,-1.466],27,{aperture:1.48})}
  else if(t<489.94){p=f(484.93,489.94);arc([.773,1.743,-1.494],-8+11*p,3.4-1.6*p,3.814-.537*p,25,0,{shake:.081})}
  else if(!reverse){p=f(489.94,493.431);arc([-.717,1.763,.109],78-14*p,-4,2.379,32,.152,{aperture:1.463})}
  else if(t<497.95){p=f(493.431,497.95);close(guy,9-18*p,1.194,.17,-8,faceOpts)}
  else if(t<502.107){p=f(497.95,502.107);arc([-.674,1.464,.168],27+19*p,13,3.377,35,.213)}
  else{p=f(502.107);close(guy,-16+19*p,1.477-.598*p,.104,-10,{...faceOpts,above:.027})}
 }else if(n===52||n===53){
  let {hero,friend}=prisoners()
  if(t<511.06){
   hero.root.visible=friend.root.visible=false
   let guy=D({x:-.73,z:.026,sit:1,yaw:.404,look:.437-.924*k(508.611,509.513),smile:.469-.344*p,arch:.616*m,talk:l(510.453,511.152),nod:.132*q(510.688)})
   p=f(first,511.06);close(guy,4,1.22-.237*p,-.112,-6,faceOpts)
  }else if(t<515.184){
   let fg=D({x:.589,z:1.987,yaw:-2.638,sit:1,lean:.242*k(513.311,514.444)})
   p=f(511.06,515.184);close(hero,-9+13*p,1.623-.321*p,.233,6,faceOpts)
  }else if(t<518.291){
   p=f(515.184,518.291);arc([-.299+.812*p,1.601,0],-4,3,3.603,35,.006,{shake:.112})
  }else if(t<523.549){
   p=f(518.291,523.549);close(friend,-45+19*p,1.438-.493*p,-.194,11,{...faceOpts,follow:.933})
  }else{close(hero,31,1.093,.141,3,faceOpts)}
 }else if(n===54||n===57||n===58){
  let exit=n===54,r=exit?1-k(526.623,529.985):k(560.437,565.983)
  props.door.rotation.y=-1.598*(exit?1-k(529.346,530.334):k(559.768,560.892))
  let threat=b(578.112,.451,2.736,.814),sigh=b(574.071,.43,.542,.614)
  const show=b(561.624,1.414,1.262,1.92),raise=b(567.526,1.347,4.736,1.811)+b(575.772,1.719,3.772,1.814)
  const lift=show+raise,advance=b(560.583,1.356,2.657,1.368)
  const carried=[.183+.874*lift+.136*threat,.267+.735*lift+.133*threat,.137-.09*lift,.074+.213*lift,.08-.139*lift,.23*lift]
  let guy=D({x:-.062+.226*m+(exit?0:.219*(1-r)),z:-3.978+4.083*r+(exit?0:.457*(1-r)),walk:exit?b(526.646,.766,1.841,.776):advance,
   stride:4.083*(exit?1-r:r),yaw:exit?.16+2.961*k(526.077,527.329):-.236+.748*k(575.394,577.379),
   look:exit?-.232+.436*m:-.411+.79*k(574.861,576.254),nod:.19+.162*sigh+.143*q(571.21,572.69,579.72),weight:-.63*threat,shrug:.616*sigh,lean:.124*threat,lids:.821*sigh,
   smile:exit?.78:.224-.224*threat,anger:.261+.469*threat,arch:b(570.764,.227,1.259,.764),talk:l(526.69,530.316)+l(570.59,573.56)+l(578.187,582.263),arms:exit?[[.068,.073],[0,-.091,.112]]:[carried,[.018,-.081,.18]]})
  if(!exit){
   guy.root.visible=t>=560.818
   // Keep the left hand readable against the dark doorway as Damar walks in.
   touch(guy,-1,mark(guy.chest,-.632-.072*raise,.366-.185*raise+.047*threat+.036*sin(3.14*t),.562),lift)
   held(guy,.29+.679*k(561.94,563.23)-.511*lift+.081*sin(4.6*t)*advance+.113*threat,.213-.313*lift,.098*sin(2.2*t))
   let pack=prop('case',blackCase)
   pack.visible=guy.root.visible
   pack.position.set(...mark(guy.limbs[1].hand,.031,-.054,.036))
   pack.rotation.set(.145*sin(4.69*t)*advance,.948-.214*show+.251*k(575.39,577.38),.035+.054*advance*sin(5.3*t))
  }
  if(exit){
   if(t<526.763){p=f(first,526.763);close(guy,3,1.274+.262*p,.172,-7)}
   else{p=f(526.763);travel([2.889,2.157,3.463],[-.233,1.406,2.056],[-.163,1.496,-.232],[.084,1.547,-3.631],37,{curve:[1.883,2.316,3.36]});guy.root.visible=t<529.71}
  }else if(t<560.818){
   p=f(first,560.818)
   const knob=mark(props.door,1.782,1.29,.193)
   view([-.257-2.167*p,1.103,-1.961+1.307*p],knob,34,{shake:.24,aperture:1.103})
  }else if(t<562.385){
   p=f(560.818,562.385);view([1.13-.812*p,.392,.946+.739*p],[.035,1.08+.231*p,-3.197+.453*p],39,{roll:-3.67+2*p,aperture:.89})
  }else if(t<564.425){
   // The voice names the syringe first, then the case in the opposite hand.
   p=f(562.385,564.425)
   const z=guy.root.position.z
   view([-.78+.517*p,1.338+.137*p,z+3.072-.222*p],[-.397,1.727,z+.308],32,{shake:.21,aperture:1.482,focus:2.495-.259*p})
  }else if(t<567.981){
   p=f(564.425,567.981)
   let pack=prop('case',blackCase)
   const [x,y,z]=mark(pack,0,-.323,0)
   view([x+.941-.509*p,1.205-.663*p,z+2.642+.711*p],[x-.134-.345*p,y+.045+.269*p,z],27,{shake:.287,aperture:1.297})
  }else if(t<570.59){
   p=f(567.981,570.59);arc([0,1.229+.272*p,0],14-26*p,-12,4.982-p*.673,35,0)
  }else if(t<574.34){p=f(first,574.34);close(guy,-9+14*p,1.756-.169*p,-.319,-8,{fov:32,above:-.166,aperture:.872})}
  else if(t<577.61){p=f(574.34,577.61);arc([.042,1.396,.049],26-25*p,5,4.189,34,.076)}
  else{p=f(577.61);close(guy,4+21*p,1.703-.429*p,-.203,-9,{aperture:.943,above:-.186})}
 }else if(n===55||n===56){
  let {hero,friend}=prisoners()
  if(t<534.307){p=f(first,534.307);arc([-.823,1.175,.196],-32+41*p,13,2.524,29,.038,{shake:.711})}
  else if(t<538.195){p=f(534.307,538.195);close(hero,-19+15*p,1.311-.457*p,.06,8,{...faceOpts,shake:strain*.784,above:-.036,follow:.898})}
  else if(t<540.63){p=f(538.195,540.63);arc([-.526,.861,.323],35+12*p,24,2.033,31,-.042)}
  else if(t<544.99){p=f(first,544.99);close(hero,47-26*p,1.382,.234,3,{...faceOpts,fov:31})}
  else if(t<549.192){p=f(544.99,549.192);arc([-.44,1.398,0],-24+27*p,-7+18*p,4.712,39,.188,{hit:steps*.62})}
  else if(t<552.966){p=f(549.192,552.966);travel([-.092,2.513,3.837],[.752,2.177,3.283],[0,1.73,-4.142],[.168,1.567,-.037],33,{focus:7.652-4.295*k(550.41,551.37),aperture:1.635})}
  else if(t<555.127){p=f(552.966,555.127);close(friend,-28,1.22,-.109,3,faceOpts)}
  else{p=f(555.127);close(hero,37-12*p,1.307-.261*p,.211,-3,{...faceOpts,shake:.254})}
 }else if(n===59||n===60){
  let {hero,friend}=prisoners()
  if(t<586.87){
   const step=k(582.397,584.631),back=b(583.747,.327,1.383,.637)
   const guy=D({x:-1.476+.671*step,z:1.287-.169*step,yaw:1.917,look:.226,nod:.184,
    walk:.681*(1-k(583.645,584.677)),stride:step*.671,lean:.127*step,arms:[[.599,.506,.052],[.023,-.091,.188]]})
   touch(guy,-1,mark(guy.chest,-.653,.132+.059*step,.529),1)
   held(guy,-.307-.164*step,.132,.167)
   const pack=prop('case',blackCase)
   pack.position.set(...mark(guy.limbs[1].hand,.015,-.064,.041));pack.rotation.y=1.86
   hero.head.rotation.y+=.613
   friend.head.rotation.y-=.754*back
   friend.head.rotation.x-=.223*back
   friend.body.rotation.x-=.138*back
   if(t<584.884){
    p=f(first,584.884);view([-.573+1.191*p,1.788+.194*p,4.135-.196*p],[.122+.217*p,1.427+.051*p,.51],34,{focus:3.57,aperture:.545,shake:.362})
   }else{
    p=f(584.884,586.87);close(friend,-11+13*p,1.525-.383*p,-.139,9,{...faceOpts,shake:.52})
   }
  }else if(t<590.953){p=f(586.87,590.953);close(hero,42-14*p,1.567-.312*p,.217,6,faceOpts)}
  else if(t<594.15){p=f(590.953,594.15);arc([-.825,1.034,.3],-44+19*p,17,1.89,27,.026,{shake:.27})}
  else if(t<597.66){p=f(594.15,597.66);close(hero,4-8*p,1.06-.289*p,.021,-3,{...faceOpts,above:.063})}
  else{
   const startle=k(598.004,598.641)
   const guy=D({x:1.089,z:1.22,yaw:-2.294+.903*startle,nod:.161-.227*startle,look:.162,shock:startle,arms:[[.659,.723,.136],[.14,.125,.181]]})
   held(guy,-.317-.324*startle,.111)
   const pack=prop('case',blackCase)
   pack.position.set(...mark(guy.limbs[1].hand,.015,-.064,.041));pack.rotation.y=1.86
   view([-.246,.668,3.405-.216*stand],[-.428,1.477+.351*stand,.516],36,{hit:.52*h(598.362,.15),roll:2*stand,aperture:.812})
  }
  if(n===59&&t>=586.87){
   // These reverse angles look away from Damar. Suppress the cached props too.
   prop('case',blackCase).visible=prop('syringe',syringe).visible=false
  }
 }
 if(n>=61&&n<=63){
  // Keep the axis of the struggle aligned with screen X. The pair move
  // together during the lock, then separate on the push and counter-move.
  const dash=k(599.105,600.289),lock=b(599.78,.527,3.142,.775),push=k(603.097,604.836),down=k(604.013,605.068)-k(617.59,619.711)
  const crawl=k(605.658,607.922),failed=b(608.318,.736,.464,.618),yell=b(613.163,.448,2.179,.553)
  const distract=b(616.11,.612,1.667,.75),second=b(619.812,.527,3.46,1.15),jump=k(619.173,620.43),retreat=k(623.911,626.81)
  const drive=.38*b(600.122,.791,.514,1.085)-.197*b(602.233,.423,.257,.412)+.191*sin(t*5.2)*second
  const sway=sin(4*t)*.119*(lock+second)
  let ax=-2.253+1.541*dash-1.28*push+1.426*jump-.567*retreat+drive-.537*distract
  let dx=.963-.252*dash-.42*push-.917*crawl+1.377*jump+.661*retreat+drive+.19*distract
  let az=1.042+.219*push+.137*retreat,dz=1.149-.177*crawl-.866*retreat
  let hero=A({x:ax,z:az,yaw:1.391-.417*down-.521*retreat,walk:b(599.019,.247,.679,.374)+b(619.092,.277,.653,.391),run:.771*b(599.056,.212,.659,.38)+.727*b(619.221,.192,.631,.389),stride:ax+2.253,lean:.114+.129*(lock+second)-.256*b(603.97,.45,.238,.576)+.209*failed,fall:down*(1-.491*failed),tilt:-.681*down+sway,
   look:.11-.476*down+.27*retreat,nod:-.35*down+.234*retreat,breathless:1,anger:.833-.511*down,fear:.32+.261*down,flinch:b(604.201,.172,.381,.444),gasp:.37*down+.183*retreat,strain:.363*(lock+failed+second),weight:-.571*down+.743*second,sag:.453*retreat,
   arms:[[.34*lock+.18*down+.451*second,.32+.19*down,.19*down],[.34*lock+.626*failed+.1*second,.209+.144*lock,.31*down]]})
  let guy=D({x:dx,z:dz,yaw:-1.391+1.21*distract+.92*retreat,walk:b(605.463,.529,1.451,.661)+.43*b(624.115,.622,1.677,1.082),stride:-dx+.916,
   turn:.464*distract+.219*retreat,look:.102+.831*distract+.518*retreat,nod:.446*down-.557*distract+.167*retreat,
   lean:.097+.271*down+.28*retreat-.232*b(623.917,.252,.371,.557),tilt:-sway+.187*sin(t*3.716)*retreat,weight:.775*retreat,
   anger:.66+.177*lock-.331*distract,shock:b(599.46,.217,.345,.481)+b(623.991,.238,.567,.503),lids:.428*retreat,breathless:retreat,
   arms:[[.243+.384*lock+.25*second,.212,.39*retreat],[.425*lock+.237*second,.258+.45*retreat,.226*retreat]]})
  let friend=B({x:1.637,z:-1.746,yaw:-.381,sit:1,tied:1,look:-.297,lean:.209+.127*yell,turn:-.071*yell,nod:.131-.264*yell,shrug:.819*yell,fear:.886,talk:l(613.931,616.435),strain:.516*yell,breathless:.967,blink:h(616.597,.127)})
  seat(1.637,-1.746,-.381)
  for(let j of [-1,1]){
   let z=1.095+j*.589
   let reach=lock+second
   touch(hero,-j,[ax+.659,1.437+.118*j+.076*sin(7.115*t),z],reach)
   touch(guy,j,[dx-.646,1.287+.127*j+.103*sin(7.115*t),z],reach)
  }
  // The case slips free as Damar brings the other arm up to block.
  const pack=prop('case',blackCase)
  const slip=sat((t-599.131)/.338)
  pack.position.set(...mark(guy.limbs[1].hand,.012,-.071,.014))
  pack.position.lerp(casePos,slip*slip)
  pack.rotation.y=1.86-.72*slip
  pack.position.y+=.024*h(599.554,.057)
  if(t<624.523){
   const ready=1-lock-second,turn=b(616.196,.531,1.705,.695)
   touch(guy,-1,mark(guy.chest,-.593,.037+.225*turn,.518),sat(ready))
   held(guy,-.083+.227*sin(5.92*t)*(lock+second)+.133*down-.227*turn,.154-.33*second,.183*turn)
  }else{
   // The change of hands happens under the reaction cut, never in close-up.
   const draw=b(624.374,.583,1.437,1.106),release=sat((t-630.59)/.485)
   const breath=.034*sin(5.74*t)
   touch(hero,-1,mark(hero.chest,-.482,.146+breath,.604),draw)
   const needle=held(hero,-.91-.127*draw+breath,.158,-.157)
   needle.translateY(.022*draw)
   if(release>0){
    let y=mix(needle.position.y,landed.y,release*release)
    needle.position.lerp(landed,release)
    needle.position.y=y+.051*h(631.163,.044)
    needle.rotation.set(.157*(1-release),-.157-.862*release,-.91-.661*release,'YXZ')
    needle.rotateY(-PI*.5*release)
   }
  }
  if(t<600.723){p=f(first,600.723);arc([-.357+.29*p,1.434,1.06],-27+35*p,4,4.473-.694*p,43,0,{shake:1,hit:h(600.251,.144),roll:-4*m})}
  else if(t<603.837){
   p=f(600.723,603.837);arc([drive,1.668,1.055],12+29*p,8-24*p,3.464-.276*p,37,.066,{roll:-5.6+7.119*p,shake:1.02})
  }else if(t<605.726){
   p=f(603.837,605.726);view([ax-2.23,.306,4.456],[ax+.361,1.433-.622*down,1.171],42,{roll:8.871*down,shake:.681,hit:1.87*h(605.066,.171)})
  }else if(t<608.69){
   p=f(605.726,608.69);arc([-1.201,1.337,.981],-9-22*p,-15,3.568,41,.05,{shake:.33})
  }else if(t<612.07){p=f(608.69,612.07);close(hero,17+12*p,1.649-.288*p,.168,-4,{fov:35,follow:.959,shake:.514})}
  else if(t<616.43){p=f(612.07,616.43);close(friend,-19-8*p,1.834-.871*p,-.144,8,{...faceOpts,hit:.409*h(614.121,.163),shake:.339,fov:34})}
  else if(t<618.575){p=f(616.43,618.575);arc([dx,1.691,dz],7+38*p,4,3.033,33,.183,{shake:.358})}
  else if(t<621.48){p=f(618.575,621.48);arc([-1.234+1.211*p,1.379,1.146],9-35*p,22,5.339-.97*p,37,.054,{roll:4.33,shake:.61})}
  else if(t<623.463){p=f(621.48,623.463);arc([0,1.633,1.063],-22+36*p,-17,3.441-.694*p,36,.04,{shake:1.16,roll:3.41})}
  else if(t<624.549){
   p=f(623.463,624.549)
   friend.head.rotation.x-=.184*p
   friend.head.rotation.y+=.252*p
   close(friend,-13+9*p,1.497-.372*p,-.172,2,{...faceOpts,shake:.47,hit:.877*h(624.132,.121),fov:37})
  }else if(t<626.598){
   p=f(624.549,626.598)
   view([1.166-.37*p,1.813-.361*p,5.172],[-.067+.138*p,1.619,.978],32,{shake:.438,focus:3.411+1.228*k(625.417,626.432),aperture:1.198})
  }else if(t<628.698){p=f(626.598,628.698);close(guy,-28+19*p,1.956-.391*p,-.17,-6,{fov:33,follow:.886,shake:.612,above:-.167})}
  else if(t<630.454){p=f(628.698,630.454);close(hero,23+11*p,1.212,.084,3,{shake:.561,fov:34,follow:.94})}
  else if(t<631.808){
   p=f(630.454,631.808)
   view([-2.121,.311,4.414],[-.823-.452*k(630.514,631.21),.638-.451*k(630.462,631.153),2.153],31,{aperture:1.48,shake:.175})
  }
  else{
   p=f(631.808,634.62);arc([-.046,1.647,.522],14-24*p,6,4.216,33,0,{shake:.353})
  }
 }else if(n===64){
  const pack=prop('case',blackCase),needle=prop('syringe',syringe)
  pack.position.copy(casePos);pack.rotation.y=1.14
  needle.position.copy(landed)
  needle.rotation.set(0,-1.019,-PI/2,'YXZ');needle.rotateY(-PI/2)
  let release=k(635.617,636.962),rise=k(639.771,641.919),go=k(642.173,650.368),z=-1.065+5.339*go
  let hero=A({x:-.374-.45*rise,z:z+.447*(1-rise),yaw:1.773*(1-rise),turn:-.157*rise,walk:b(642.022,.813,6.11,.98),stride:5.339*go,lean:.218+.123*(1-rise),look:.429-.209*go-.987*b(646.27,.348,.821,.537),nod:.41*(1-rise),tilt:-.12*rise,weight:.712,breathless:1,fall:.418*(1-rise),fear:.521,anger:.289,talk:l(636.83,639.119),arms:[[.286,.269],[.472*(1-rise),.216,.226]]})
  let friend=B({x:1.156-.479*rise,z:z-.112*go,yaw:-.13,sit:1-rise,tied:1-release,walk:b(642.022,.81,6.16,1.02),stride:5.28*go,lean:.269+.077*b(640.778,.316,.554,.454),tilt:.184*rise,fear:.642,lids:.481,look:-.417-.586*b(647.35,.421,.66,.437),nod:.214,breathless:1})
  seat(1.156,-1.065,-.136)
  D({x:-1.863,z:-2.671,lean:.244,anger:.886,talk:l(648.189,650.156),gesture:b(647.902,.38,1.961,.58),look:.543})
  touch(hero,1,mark(friend.chest,-.762,-.06+.347*rise,.25),1)
  touch(hero,-1,mark(friend.chest,-.703,-.041,.285),1-rise)
  touch(friend,-1,mark(hero.chest,.452,.448,-.12),rise)
  if(t<637.012){p=f(first,637.012);arc([.317,.999,-.844],-4+22*p,22,2.934,31,0,{shake:.56})}
  else if(t<640.37){p=f(637.012,640.37);close(hero,43+25*p,1.584,.136,7,{fov:34,follow:.95,shake:.627})}
  else if(t<645.89){p=f(640.37,645.89);arc([.104,1.344,z],23-39*p,8-14*p,5.612-.831*p,36,0,{shake:.441})}
  else if(t<648.17){p=f(645.89,648.17);arc([-.146,1.657,z],-25-15*p,3,3.626,37,.09,{shake:.746})}
  else{p=f(648.17);view([-.42,1.059,1.037],[-1.854,1.622,-2.446],32,{shake:.372})}
 }
}
