import {T,V,PI,sin,cos,abs,min,max,mix,sat,S,group,box,ball,cyl,ring,rod,shade,glow,flat,picture,art,batch} from './core.js'
import {bag,cameraProp} from './cast.js'
import {door,chair,flag} from './rooms.js'
import {mark} from './lens.js'
import {readPhone,shoulderView} from './ponsel.js'
export function arrival(args){
 const {n,t,u,v,m,e,first,last,A,D,B,C,actor,seat,desk,prop,props,set,boatAt,vessel,cloth,parcel,book,cameraOnDesk,evidence,c,step:k,beat:b,peak:h,line:l,cue:q}=args
 const {set:view,arc,close,travel,between:f}=c
 let p=f()

 if(n===1){
  const glance=k(2.7,3.14),snap=k(3.64,4.83),r=k(3.21,4.1),brace=b(4.29,.23,.64,1.34)
  let hero=A({x:-.78,z:.68,yaw:2.76-2.28*snap,look:-.74*r+.53*snap-.37*k(6.72,7.36),turn:-.58*r+.51*snap,
   tilt:.066-.158*brace,lean:.09+.14*brace,fear:.36+.58*glance,gaze:-.93*glance+.77*snap+.78*b(6.33,.08,.61,.15),
   shock:b(3.22,.12,.25,1.13)+.74*b(6.54,.18,.41,.88),nod:-.14+.26*b(4.12,.3,.09,.41),
   weight:-.69+1.35*snap,blink:h(3.66,.068),hold:.24+brace*.66,shrug:.29+.46*glance,breathless:1,arms:[[.24,.15],[.1,.17]]})
  D({x:.39,z:-5.588,y:.399,yaw:3.42,lean:.05})
  if(t<3.46){
   p=f(0,3.46);travel([1.14,.27,4.863],[-1.76,1.51,3.955],[-.624,1.18,.05],[-.117,2.64,-2.09],46,{curve:[-.48,.48,4.55],focus:3.72+5.48*k(1.77,2.84),aperture:1.14,fade:k(0,.45)})
  }else if(t<5.91){
   p=f(3.46,5.91);arc([-.362,1.64,.446],64-p*44,-13,3.87-p*.51,32,.174,{hit:.57*h(4.46,.36),roll:2.6*(1-p)})
  }else{
   p=f(5.91);close(hero,7-17*p,1.239-.438*p,.169-.106*p,-3,{fov:19,shake:.18})
  }
 }else if(n===2){
  // One performance across the cuts: notice, read, consider, then register the deposit.
  let lift=k(9.97,11.59),thinking=b(15.016,.82,.953,1.07),scan=k(12.66,14.23),rate=k(18.67,19.79)
  let notice=k(20.71,20.957),buzz=h(20.813,.052)-.73*h(20.915,.043)+.38*h(21.018,.038)
  let relief=k(22.059,23.855),ease=k(23.497,24.941)
  let held=.23+.77*lift-.098*thinking+.035*b(20.72,.23,.15,.56)-.289*ease
  const hero=A({sit:1,z:-1.259,x:-.013,weight:-.22-.338*lift+.462*thinking+.31*ease,
   lean:.048+.077*lift-.121*thinking-.081*relief,turn:-.083*lift+.13*thinking,twist:-.04*scan,
   nod:.246+.161*(1-lift)+.037*scan-.174*thinking+.033*rate+.059*b(21.033,.37,.41,.57)-.139*ease+.048*q(23.998),
   look:-.409-.102*lift+.446*thinking+.184*ease,gaze:-.765+.167*scan+.661*thinking+.61*ease,
   lids:.054+.234*thinking+.139*rate-.084*relief,arch:.355+.23*b(10.729,.32,.748,.61)+.213*thinking+.241*notice-.485*relief,
   blink:h(10.111,.075)+h(15.411,.086)+h(17.203,.082)+h(22.939,.085),sag:.065*(1-lift),
   smile:.058+.257*rate+.634*relief,cant:-.032+.105*thinking-.028*rate+.073*relief,
   shock:.26*b(20.756,.16,.231,.61),shrug:.23*lift-.231*relief,
   arms:[[.28,.53,0,.139,0,.145*lift],[.311+.146*thinking+.113*relief,.145+.138*relief,.041,.21]]})
  hero.strap.visible=false
  seat(-.013,-1.259)
  desk(.075,-.018,3.73)
  cameraOnDesk(.885,1.099,-.064)
  prop('kit',o=>bag(o,-1.271,1.204,.017,1.124))
  prop('prints',o=>{
   for(let i=0;i<3;i++){
    let print=group(o,-.062,.935+i*.009,.257)
    print.rotation.y=-.41+.28*i
    box(print,0xe4d3b0,0,0,0,.719,.008,.479)
    box(print,i===2?0x426268:0x2c4752,0,.006,-.023,.64,.005,.37)
   }
  })
  const ph=readPhone(args,hero,{lift:held,tilt:.053*thinking-.059*rate,twist:.102*thinking-.054*scan,sway:.023*rate,jolt:buzz,alert:notice})
  if(t<12.167){
   p=f(first,12.167)
   travel([1.032,1.524,2.664],[.47,1.747,1.512],[.034,1.418,-.977],[-.126,1.673,-1.046],32,{curve:[.944,1.818,1.907],aperture:.972,focus:3.73-.97*p})
  }else if(t<15.439){
   shoulderView(c,hero,ph,f(12.167,15.439))
  }else if(t<18.93){
   p=f(15.439,18.93)
   close(hero,1+13*p,1.58-.085*p,-.142,7,{level:1.692,above:-.051,aperture:1.36,fov:28})
  }else if(t<23.13){
   shoulderView(c,hero,ph,f(18.93,23.13),.79,.012)
  }else{
   p=f(23.13)
   close(hero,6+12*p,1.557+.166*p,-.118,1,{level:1.69,above:-.063,fov:28,aperture:1.23})
  }
 }else if(n===3){
  let vessel=boatAt(0,0,0),nod=q(29.74,30.57,32.97,35.37)
  let hero=A({x:-.873,sit:1,y:.03+vessel.rotation.z*-.84+vessel.position.y,yaw:.23,look:.21+.72*k(26.52,27.39)-.46*k(34.28,35.32),nod:.194*(1-k(26,27))+.135*nod,smile:.21+.56*k(31.25,33.8),tilt:.065+vessel.rotation.z,arch:b(27.89,.24,.38,.55),weight:.61*m,arms:[[.09,.27],[.213,.28]]})
  let guy=D({x:.915,sit:1,y:.03+vessel.rotation.z*.84+vessel.position.y,yaw:-.27,look:-.676+.493*b(30.33,.4,.51,.37),smile:.837,tilt:-.039+vessel.rotation.z,talk:l(29.33,32.49),cant:-.1*m,gesture:.66*b(29.59,.43,1.1,.68),arms:[[.391*b(27.71,.39,.96,.51),.163,.137,.24],[]]})
  prop('satchel',o=>bag(o,-1.79,.875,.09))
  let sway=vessel.rotation.z*24
  if(t<29.38){p=f(first,29.38);travel([3.627,1.136,4.11],[-.41,1.951,4.19],[.41,1.348,0],[-.199,1.377,0],39,{curve:[1.56,1.41,5.34],roll:sway})}
  else if(t<32.66){p=f(29.38,32.66);close(guy,-49+12*p,1.376,-.232,6,{level:1.74,roll:sway,fov:27})}
  else{p=f(32.66);close(hero,35+13*p,1.645-.31*p,.184,5,{level:1.7,roll:sway})}
 }else if(n===4){
  const reach=b(39.33,.57,.64,1.51),rescue=b(40.168,.429,1.76,1.067),flinch=b(39.414,.16,.16,.5)
  const hero=A({x:-.873,yaw:.394,look:.04+.673*k(41.32,42.46),nod:.674*reach,lean:.339*reach,shock:flinch,fear:.85*reach,weight:.81*reach,arms:[[.059,.21,.32*flinch],[.358+.31*reach,.117,.083,.641]],flinch})
  const upGrip=k(40.77,43.03)
  const guy=D({x:.881,yaw:-.47,look:-.47+.531*rescue,nod:.37*rescue,lean:.529*rescue,sag:.65*rescue,weight:-rescue,turn:-.19*rescue,smile:k(41.15,42.02),arms:[[.35*rescue+.986*upGrip,.23*rescue+.43*upGrip,.06,-.25],[.42*rescue,.21*rescue]],talk:l(43.46,45.48),cant:.129*b(43.29,.51,.93,.44)})
  let pack=prop('pack',o=>bag(o,0,0,0,1.087))
  let drop=k(39.64,40.62),up=k(40.69,42.64),sway=sin((t-40.47)*8.55)*reach
  pack.position.set(-.391+.496*drop+.07*sway+.147*up,1.043-.558*drop+.551*up,.614+.128*drop);pack.rotation.z=-.21*drop+.275*sway+.131*up
  if(t<39.11){p=f(first,39.11);arc([0,1.274,0],-38+p*21,13,5.729-.63*p,35)}
  else if(t<41.82){p=f(39.11,41.82);arc([.02,1.15-.53*drop+.61*up,.769],19-33*p,-9+6*p,2.66-.39*p,28,.079,{shake:.22,hit:.55*h(40.68,.16),roll:-4.5*reach,aperture:1.523})}
  else{p=f(41.82);close(guy,-29+9*p,1.57-.27*p,-.279,-6)}
 }else if(n===5){
  boatAt(0,-.31,-2.782)
  let boat=vessel(7.64-3.5*v,-26,1.72),r=b(49.39,.68,3.76,.8)
  let man=actor(3,{z:-2.46,y:-.202,yaw:.14,look:.899*b(48.756,.724,3.91,.473)-.32,turn:.387*r,talk:l(48.8,56.35),point:r,smile:.41,arch:.56*b(53.43,.35,.77,.61),nod:.138*q(49,51.66,55.46)})
  A({x:-1.437,z:1.131,yaw:2.788,look:-.436*k(50.37,51.11)});D({x:1.764,z:1.04,yaw:-2.8,look:-.639*k(50.71,51.38)})
  if(t<49.37){p=f(first,49.37);travel([.954,2.238,4.12],[-.743,1.568,3.676],[0,1.5,-2.38],[.096,1.414,-2.46],32,{aperture:1.287})}
  else if(t<53.38){p=f(49.37,53.38);travel([-.36,1.685,-.35],[1.052,1.905,-.816],[.52,1.441,-2.85],[5.93,1.449,-25],37,{focus:1.99+22.64*k(50.646,51.65),aperture:1.081,curve:[.51,1.77,-.474]})}
  else{p=f(53.38);close(man,14-8*p,1.57,.212,4)}
 }else if(n===6){
  let z=-8.913-11.84*v
  boatAt(.58*v,-.23,z);actor(3,{x:.58*v,z,yaw:PI,sit:1,y:-.174})
  let hero=A({x:-.719,yaw:PI-.16,look:-.935*k(61.31,62.74),wave:b(59.82,.624,1.461,.752),weight:-.62*m})
  let d=3.66*k(58.24,64.27);D({x:.956,yaw:.182+(1-k(56.94,58.32))*2.91,walk:b(58.14,.76,4.59,1.04),stride:d,z:-1+d})
  if(t<60.36){p=f(first,60.36);travel([-.842,1.404,-2.396],[1.419,2.82,-4.941],[0,1.347,-9.16],[.297,1.141,z],27,{curve:[.12,1.08,-4.03]})}
  else{p=f(60.36);travel([2.325,1.881,4.852],[5.917,6.725,7.93],[-.357,1.669,-.45],[-.77,.39,-2.59],39,{curve:[4.529,2.317,6.541]})}
 }else if(n===7||n===8){
  let walk=n===7,d=walk?3.901*(.3*u+.7*v):0
  let hero=A({x:walk?-.964:-.473,yaw:walk?PI:2.314,z:walk?1.57-d:0,walk:walk?b(first-.4,.83,4.31,1.32):0,stride:d,nod:walk?-.276*k(65.55,66.39):.087,photo:walk?0:b(70.35,.86,1.364,.65)})
  if(walk){
   D({x:1.018,z:.31-d*.887,yaw:PI,walk:b(first-.2,.59,4.02,1.15),stride:d*.887,nod:-.171,look:.51*b(67.57,.39,.567,.65)})
   travel([-.562,.37,3.91],[-3.747,5.756,9.172],[.213,1.541,-1.01],[.139,3.881,-4.19],44,{curve:[-1.899,.36,8.74],aperture:.14})
  }else{
   travel([2.458,.364,-.294],[3.918,2.451,1.17],[1.244,.541,-1.057],[.011,1.781,-.431],41,{curve:[3.427,.59,.302],focus:1.446+2.948*k(70.77,71.68),aperture:1.046})
  }
 }else if(n===9){
  desk(0,1.37)
  let r=k(75.38,77.32)
  let drawer=prop('drawer',o=>box(o,0x5a3922,0,.691,.7,1.45,.31,.762,.02,'wood'));drawer.position.z=1.97+.49*k(74.02,75.06)
  let guy=D({x:.621,z:.353,arms:[[.681+.617*r,.44,.06,.245],[.106,.079]],nod:.409-.532*r,lean:.29*(1-r),smile:.54,look:-.289*r})
  let hero=A({x:-.862,z:-1.363,look:.484,nod:.249-.233*r,fear:.12,arch:.95*r,weight:.807*r})
  let key=prop('key',o=>{let g=group(o);ring(g,0xdeae52,0,0,0,.058,.016,'metal');box(g,0xc99247,0,-.162,0,.029,.245,.029,.01,'metal');box(g,0xe1b461,.029,-.237,0,.073,.055,.031,.009,'metal');return g})
  let hand=mark(guy.limbs[0].hand,-.152,-.032,.172)
  key.position.set(hand[0],Math.max(1.24,hand[1]),hand[2]+.092);key.rotation.z=.24*sin(t*5.7)
  if(t<75.38){p=f(first,75.38);key.visible=false;travel([1.17,1.539,3.89],[.308,1.54,3.38],[.212,.941,1.712],[.097,.832,1.975],35,{aperture:1.326})}
  else{p=f(75.38);travel([-.461,1.19,2.937],[-.52,1.762,3.373],[.173,1.274,1.265],[-.246,1.725,.88],28,{focus:1.759+2.849*k(77.58,78.26),aperture:1.36})}
 }else if(n===10||n===11){
  let rev=n===11
  let hero=A({x:rev?-.986:-.234,z:rev?1.539:0,yaw:rev?2.57:.537,look:.231,nod:.146*b(79.31,.284,.61,.273)+.185*q(85.83,86.22),talk:l(80.16,82.23),arch:b(79.84,.27,1.698,.588),cant:-.096*m,arms:[[],[.38*m,.56*m,.095,.32]],weight:.771*m})
  let guy=D({x:rev?.258:1.03,z:rev?0:1.577,yaw:rev?-.562:-2.521,look:-.167,gesture:.92*b(82.61,.415,1.116,.712),smile:.681,talk:l(82.15,84.64),shrug:.71*b(82.64,.312,.18,.493),cant:.081*m})
  if(rev&&t>85.19){p=f(85.19);hero.root.rotation.y=.691;hero.root.position.set(-.773,0,.573);guy.root.position.set(1.254,0,1.793);guy.root.rotation.y=-2.34;close(hero,23+7*p,1.223,.184,6)}
  else close(rev?guy:hero,rev?6-9*p:-4+7*p,1.791-.319*p,rev?-.278:.281,rev?-6:7,{fov:29})
 }else if(n===12){
  let d=k(88.57,91.956)*1.723
  let hero=A({x:-1.25+.386*d,z:-3.277+d,yaw:.251+.851*k(90.739,92.02),look:.486-.514*b(95.11,.32,1.52,.75),walk:b(88.511,.69,1.917,.881),stride:d,arch:.616*m,smile:.196,nod:.326*b(93.62,.81,.91,.64)})
  props.door.rotation.y=-1.59
  if(t<93.82){p=f(first,93.82);travel([-3.72,1.164,2.816],[-.813,2.209,3.939],[-1.116,1.696,-2.879],[1.193,1.334,-1.294],42,{curve:[-2.516,1.584,3.917]})}
  else if(t<97.21){p=f(93.82,97.21);travel([1.16,1.057,-.346],[-.478,1.418,-.11],[.541,1.173,-2.12],[.784,1.549,-2.239],27,{aperture:1.72})}
  else{p=f(97.21);close(hero,77-22*p,1.701-.241*p,.279,7)}
 }else if(n===13){
  A({x:-.936,yaw:2.767,look:-.117,z:-.41,photo:b(101.103,.83,2,.647)+.88*b(105.64,.83,1.55,.73),turn:-.476*k(103.62,106.47),weight:.61*m})
  if(t<104){p=f(first,104);travel([-2.623,1.629,2.269],[.154,2.029,2.658],[-1.096,1.82,-.623],[-1.18,2.262,-3.316],35,{focus:2.806+3.281*k(102.1,103.54)})}
  else{p=f(104);travel([-1.855,2.24,-1.699],[.632,2.751,-1.343],[-1.32,2.432,-4.091],[.924,2.334,-4.077],36,{curve:[-.536,1.994,-1.571]})}
 }else if(n===14||n===15){
  desk(0,1.32);book()
  const hero=A({nod:.41+.177*b(116.019,.41,2.9,1.122),lean:.18,look:-.214+.461*k(116,118.89),reach:.746,weight:.432*sin(t*1.95),arch:.5*k(119.8,121.728)})
  if(n===14){
   if(t<113.7){p=f(first,113.7);travel([1.896,2.587,3.641],[.817,1.535,3.371],[.177,1.63,.16],[.061,1.164,1.276],32,{focus:4.14-1.895*k(111.548,112.91),aperture:1.45})}
   else if(t<118.74){p=f(113.7,118.74);arc([0,1.167,1.307],18-37*p,72+14*p,2.196-.318*p,39,.003,{roll:-7+11*p})}
   else{p=f(118.74);close(hero,-26+9*p,1.19-.214*p,.051,-18,{shake:.14})}
  }else{
   let hand=prop('finger',o=>{let g=group(o);box(g,0xf6ba88,0,0,0,.213,.125,.34,.057,'skin');box(g,0xd4beaa,.004,.016,.577,.27,.216,.912,.04,'cloth');return g})
   hand.position.set(.569+.119*m,1.228,1.063+.582*k(122.341,129.641));hand.rotation.y=.262;hand.visible=t<130.8
   if(t<127.02){p=f(first,127.02);travel([.721,1.582,2.31],[.61,2.207,1.571],[.327,1.121,1.034],[.536,1.11,1.321],27,{roll:6.5,aperture:1.47})}
   else if(t<130.8){p=f(127.02,130.8);arc([.387,1.149,1.371],-4,84,.907+.221*p,35,.033,{roll:-5.7})}
   else{p=f(130.8);hero.head.rotation.x-=.445*p;hero.head.rotation.y-=.458*p;close(hero,29-15*p,1.528,.15,-7,{above:-.152})}
  }
 }else if(n===16){
  if(t<140.01){p=f(first,140.01);travel([-1.557,2.097,4.79],[.083,2.551,4.473],[-.12,1.888,-3.997],[0,2.108,-4.14],36,{focus:1.566+7.136*k(137.697,139.227),aperture:1.241})}
  else if(t<144.34){p=f(140.01,144.34);travel([.083,2.551,4.471],[.421,1.899,1.108],[0,2.108,-4.14],[.044,1.971,-4.14],30)}
  else{
   let hero=A({x:-.32,z:1.04,yaw:-.176,look:-.3+.941*k(145.633,146.71),fear:.283,arch:.668,cant:.07})
   prop('moon',o=>{let lum=new T.PointLight(0x829ed9,2.1,5);lum.position.set(-1.36,2.674,2.81);o.add(lum);return lum})
   p=f(144.34);close(hero,-12+15*p,1.287,-.097,-2,{fov:45})
  }
 }else if(n===17){
  seat(.563);let guy=D({x:.563,sit:1,smile:.433,look:-.182-.392*k(148.77,149.553),nod:.32-.39*k(148.706,149.478),arms:[[.26,.22],[.168,.287]],arch:.709*b(149.287,.226,.621,.576)})
  A({x:-1.219,z:2.413,yaw:2.691,look:-.112})
  if(t<149.33){p=f(first,149.33);travel([-1.66,2.081,4.756],[.522,1.723,4.346],[-.043,1.744,.377],[.284,1.527,.042],41,{focus:2.471+1.729*k(148.006,148.946),aperture:1.607})}
  else{p=f(149.33);close(guy,-24+6*p,1.287,-.168,7,{level:1.689})}
 }else if(n===18){
  let r=k(153.332,154.44)
  let hero=A({yaw:-.11,look:.73-1.278*r,nod:-.053,anger:.239,fear:.21+.294*r,gaze:-.79*b(153.029,.106,.672,.511),arch:.49*(1-r),blink:h(153.456,.078),turn:-.164*r,flinch:.427*h(154.079,.251)})
  close(hero,28-41*p,1.452-.527*p,.216-.348*p,-3,{fov:22,shake:.116})
 }

}
