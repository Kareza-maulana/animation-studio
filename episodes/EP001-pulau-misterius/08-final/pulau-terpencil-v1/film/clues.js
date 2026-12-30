import {T,V,PI,sin,cos,abs,min,max,mix,sat,S,group,box,ball,cyl,ring,rod,shade,glow,flat,picture,art,batch} from './core.js'
import {bag,cameraProp} from './cast.js'
import {door,chair,flag} from './rooms.js'
import {mark} from './lens.js'
import {readPhone,shoulderView} from './ponsel.js'
import {windowFrame} from './island.js'
export function clues(args){
 const {n,t,u,v,m,e,first,last,A,D,B,C,actor,seat,desk,prop,props,set,boatAt,vessel,cloth,parcel,book,cameraOnDesk,evidence,c,step:k,beat:b,peak:h,line:l,cue:q}=args
 const {set:view,arc,close,travel,between:f}=c
 let p=f()

 if(n===19){
  let adv=k(156.59,161.13),hesitate=b(161.24,.306,.37,.613),ask=b(165.257,.51,1.868,.766)
  prop('hut',o=>{box(o,0x867969,2.73,2.074,-1.716,5.56,4.171,.257,0,'plaster');box(o,0x523c2f,2.512,4.17,-1.651,6.32,.321,1.91,0,'wood');return door(o,1.42,-1.503)}).rotation.y=-.483-.138*k(161.7,163.84)
  let hero=A({x:-1.622+adv*1.494,z:2.39-adv*2.927,yaw:2.501-.514*adv,walk:b(156.47,1.144,2.364,1.111),stride:adv*3.29,lean:.129*ask-.064*hesitate,turn:-.305*adv,look:-.252+.353*hesitate,fear:.263+.268*adv,talk:l(164.254,165.554)+l(166.044,167.343),hold:.43*(1-ask),weight:ask-.59*hesitate,arch:.831*ask,nod:.147*q(164.76,166.89),arms:[[.213,.115],[.629*ask,.491*ask,.21*ask]]})
  if(t<161.29){
   p=f(first,161.29);travel([-1.255,.325,4.512],[-1.844,1.98,1.812],[-1.253,.542,2.03],[.638,1.935,-1.414],44,{curve:[-1.842,.908,2.682],shake:.39})
  }else if(t<164.09){
   p=f(161.29,164.09);travel([1.834,1.308,.305],[2.489,1.136,.206],[1.95,1.349,-1.417],[2.135,1.519,-1.618],31,{roll:-3,aperture:1.594})
  }else{
   p=f(164.09);close(hero,61+5*p,1.614-.412*p,.192,4,{shake:.194,above:-.087,fov:35})
  }
 }else if(n===20){
  let r=k(171.309,172.43),recoil=b(176.079,.295,.378,1.047),crawl=k(175.83,177.687)
  let hero=A({x:-1.758+.529*r,z:2.51-2.274*r,yaw:2.503,look:-.198*r,walk:b(171.081,.37,.687,.497),stride:2.329*r,fear:.456,shock:b(172.61,.153,.28,.66),arms:[[.208,.38],[.369,.21]]})
  let friend=B({x:1.417+.279*crawl,z:-1.367-.761*crawl,yaw:-.542,walk:b(175.818,.318,1.01,.678)*.75,stride:-.862*crawl,lean:.286-.242*recoil,look:-.147-.33*b(178.06,.288,.533,.41),nod:.466-.571*r+.148*crawl,flinch:recoil,shrug:.73,tilt:-.21+.122*r,fear:.732+.21*r,blink:h(171.979,.132),gasp:.69*recoil,breathless:1,arms:[[.438+.406*r,1.049-.36*r,.163,.551],[.333,.861,.067,.496]]})
  if(t<173.53){
   p=f(first,173.53);travel([-.462,2.128,4.462],[.244,1.841,3.379],[-.816,1.498,-1.417],[1.027,1.572,-1.327],43,{shake:.348,focus:1.98+2.681*k(170.823,171.945),aperture:1.347,curve:[-.192,1.753,2.858]})
  }else if(t<177.413){
   p=f(173.53,177.413);arc([1.518,1.339,-1.625],-4-22*p,-15+18*p,4.972-.591*p,34,-.279,{hit:.781*h(176.349,.274),roll:2.4*p})
  }else{p=f(177.413);close(friend,-43+19*p,1.497-.45*p,-.185,9,{shake:.42})}
 }else if(n>=21&&n<=24){
  // Keep the eye-line: Aku screen left, Bima screen right throughout the exchange.
  const stop=b(180.312,.61,1.694,1.101),explain=b(181.697,.44,.56,.815)
  const shock=b(187.48,.243,1.099,1.876),quiet=b(189.727,.39,2.236,.531),warn=b(192.419,.319,.827,1.065)
  const retreat=k(195.931,196.407),point=b(210.779,.617,1.547,.725),doubt=b(205.461,.637,2.527,1.13)
  let hero=A({x:-1.193,z:.451,yaw:.976,turn:.178*explain-.232*doubt,look:.52-.463*shock-.423*b(203.368,.46,.372,.582),nod:.179*explain+.172*q(182.55,187.51,208.63)+.221*b(202.54,.652,.67,.415),lean:.134*stop-.076*shock-.089*doubt,tilt:-.07*stop+.064*doubt,fear:.263+.366*shock+.221*retreat,anger:.414*doubt,
   weight:-.881*shock+.781*explain-.525*doubt,gaze:-.813*b(202.911,.134,.65,.37)+.763*b(211.31,.15,1.21,.31),blink:h(188.43,.087)+h(205.979,.081),arch:.923*doubt,shrug:.649*doubt,flinch:.29*shock,cant:-.11*doubt,
   arms:[[.73*stop,.641*stop+.11,.16*stop,.041],[.947*stop+.44*doubt,.52*stop+.465*explain+.821*doubt,.174*stop,.119+.27*explain]],talk:l(180.31,183.29)+l(186.85,188.1)+l(206.74,209.9)})
  let friend=B({x:1.272+.103*shock,z:-.438-.156*shock,yaw:-.914,look:-.615+.585*b(192.879,.27,.38,.6)+.71*point,lean:.168+.18*quiet+.12*warn-.23*shock,turn:.57*point+.178*warn,nod:.153-.297*shock+.158*q(185.29,190.57,193.4,210.34,213.61)+.159*retreat-.137*point,weight:-.86*quiet+.869*shock-.485*warn,cant:.117*b(184.503,.376,.93,.553),gaze:.71*b(191.81,.147,.552,.373),fear:.642+.357*shock+.214*warn,
   talk:l(184.88,186.85)+l(190.045,194.803)+l(209.95,216.11),flinch:shock,shock,breathless:1,blink:h(188.1,.069)+h(194.78,.125),strain:.14*quiet,lids:.23*retreat,gasp:.71*shock+.137*retreat,point:point*.96,shrug:.64*shock+.516*quiet,
   arms:[[.216+.517*quiet+.667*warn,.57+.805*quiet+.151*warn,.04,.254+.529*quiet],[.109+.484*warn,.194+.351*quiet,.103,.073]]})
  if(n===21){
   if(t<184.03){p=f(first,184.03);close(hero,53-24*p,2.04-.324*p,.317,5,{above:-.239,fov:36})}
   else if(t<186.88){p=f(184.03,186.88);close(friend,-46+14*p,1.652-.283*p,-.242,1,{fov:28,shake:.26})}
   else close(hero,48,1.06,.185,-3,{fov:29})
  }else if(n===22){
   if(t<190.13){
    p=f(first,190.13);close(friend,-53+9*p,.926-.19*p,-.045,2,{above:.014,fov:28,hit:.34*h(188.36,.32)})
   }else if(t<195.04){
    p=f(190.13,195.04);close(friend,-37+22*p,1.51-.154*p,-.198,1,{above:-.098,shake:.387,fov:34})
   }else if(t<198.44){
    p=f(195.04,198.44);close(hero,33+12*p,1.479-.146*p,.301,4,{fov:26})
   }else{
    p=f(198.44);arc([.099,1.433,-.143],10-18*p,24+9*p,5.479+.281*p,41,.064,{roll:2.471})
   }
  }else if(n===23){
   if(t<206.75){p=f(first,206.75);arc([-.857,1.593,.334],30-17*p,-3,4.197-.558*p,31,.179,{aperture:1.426})}
   else{p=f(206.75);close(hero,55-7*p,1.268-.172*p,.12,2,{fov:29})}
  }else{
   if(t<213.11){p=f(first,213.11);arc([1.164,1.632,-.418],-9-19*p,-6,3.558-.267*p,34,.178,{shake:.238})}
   else{p=f(213.11);close(friend,-54+9*p,1.325-.267*p,-.147,5,{fov:29})}
  }
 }else if(n===25||n===26){
  prop('room',o=>{box(o,0xafa68f,2,2.35,-2.417,7,4.72,.161,0,'plaster');windowFrame(o,-.545,2.04,-2.256,1.442,1.766);return door(o,1.434,-2.186)})
  let z=2.336*(1-k(216.21,220.269)),startle=b(220.133,.281,.355,.61),hesitate=b(223.39,.355,.841,.53),offer=b(228.26,.638,6.62,1.734),awk=b(230.41,.69,1.438,1.083)
  let hero=A({x:-1.196,z,yaw:.932+1.721*(1-k(219.509,220.74)),look:.41-.678*b(223.9,.26,.328,.411),walk:b(216.24,.8,2.41,.877),stride:2.336-z,nod:.342*b(229.098,.71,2.31,.51)+.162*q(224.98,225.61,231.03),talk:l(224.43,226.53),fear:.235+.52*startle+.252*k(233.84,235.611),smile:.616*awk,shock:startle,flinch:startle,tilt:-.067*hesitate,weight:-.845*startle+.619*hesitate,gaze:-.872*b(235.377,.127,.528,.244),arms:[[.363*hesitate,.459*hesitate,.112*startle],[.221,.271*hesitate]],blink:h(220.328,.066)})
  let guy=D({x:1.125-.247*offer,z:-.331,yaw:-.964,look:-.434+.351*offer,arch:.656*b(222.843,.273,.93,.513),lean:.101*offer,talk:l(222.88,224.43)+l(226.53,230.21),gesture:.615*b(222.94,.416,.533,.781),hold:1.187*offer,smile:.731+.217*offer,cant:.09*b(226.53,.461,.67,.49)})
  if(n===26){
   let meal=parcel(.433,1.265,.19);meal.visible=t>228.274
   let a=V(...mark(guy.limbs[0].hand)),bb=V(...mark(guy.limbs[1].hand))
   meal.position.copy(a.lerp(bb,.5));meal.position.y+=.193;meal.position.x-=.159;meal.rotation.y=-.818
  }
  if(t<220.76){p=f(first,220.76);travel([-2.611,1.32,4.147],[.524,2.051,3.198],[-.976,1.481,1.876],[.387,1.661,-.184],44,{focus:2.286+1.527*k(219.063,220.32),shake:.44,hit:.51*startle})}
  else if(t<224.38){p=f(220.76,224.38);close(guy,-33+12*p,1.598-.273*p,-.277,-6)}
  else if(t<226.53){close(hero,44,1.283,.156,3,{fov:32})}
  else if(t<229.06){p=f(first,229.06);arc([.697,1.551,-.226],-23+12*p,8,3.813-.367*p,31,-.259)}
  else if(t<231.713){p=f(229.06,231.713);arc([.261,1.446,.062],-34+21*p,19,2.66-.407*p,26,-.089,{aperture:1.704})}
  else{p=f(231.713);close(hero,51-29*p,1.572-.711*p,.153,3,{fov:25})}
 }else if(n===27){
  const tired=k(241.33,246.53)
  seat(-.86,-2.277,PI);seat(1.043,-2.277,PI)
  A({x:-.86,z:-2.277,yaw:PI,sit:1,look:-.33+.76*b(241.7,.434,1.321,.369),nod:.27*tired,lean:.21*tired,lids:.39*tired,fear:.221,weight:tired*.661,arms:[[0,0,.044,.241],[.128,.088]]})
  D({x:1.043,z:-2.277,yaw:PI,sit:1,look:.218,smile:.47,weight:-.575})
  const sun=prop('sun',o=>glow(o,0xffac4e,0,0,-37,13,1))
  sun.position.set(-6+v*11,8-6*v,-37)
  if(t<241.71){p=f(first,241.71);travel([4.911,4.191,5.969],[2.308,3.553,5.172],[-.239,.96,-2.433],[.185,1.339,-2.477],35,{aperture:.24})}
  else if(t<243.85){arc([-.05,1.557,-2.277],-22,3,4.541,32)}
  else if(t<245.41){arc([-.05,1.534,-2.277],11,8,3.81,29)}
  else{p=f(245.41);arc([-.17,1.638,-2.277],0,4,2.921+.22*p,35)}
 }else if(n===28){
  // No reverse in the actors' seating. The camera moves to the sea side of the dock.
  seat(-.86,-2.277,PI);seat(1.043,-2.277,PI)
  let up=k(247.308,248.413),down=k(250.939,251.965),read=up-down
  let glance=k(250.733,251.868),ask=b(250.396,.224,.373,.71),search=b(249.469,.477,.081,.418)
  let reply=b(252.99,.482,1.478,.701),wait=k(248.867,249.169)
  const hero=A({x:-.86,z:-2.277,yaw:PI,sit:1,
   look:-.33-.181*up-.074*search-.568*glance,
   nod:.275+.141*b(247.303,.281,.129,.673)-.034*up+.035*wait-.236*glance-.076*ask,
   turn:-.105*up-.201*glance,lean:.21-.097*up-.121*glance+.027*wait,
   cant:.029-.136*search+.06*glance,arch:.54*wait-.391*glance,
   lids:.394-.281*up+.224*search,fear:.221+.305*wait+.273*ask-.124*reply,
   weight:.661-.974*up-.36*glance,shrug:.224*search-.216*down,
   gaze:-.334-.37*read+.431*ask-.407*glance,blink:h(247.313,.073)+h(250.563,.086)+h(252.666,.079),
   arms:[[.29,.42,0,.1,0,.171*read],[.128,.088]]})
  const guy=D({x:1.043,z:-2.277,yaw:PI,sit:1,look:.218+.655*k(250.342,251.597)-.421*k(254.223,255.874),turn:.181*reply,
   smile:.47+.147*reply,gesture:.7*reply,shrug:reply,nod:.153*q(253.579,255.07),cant:.057*reply,talk:l(252.933,256.24),weight:-.575+.482*reply})
  const ph=readPhone(args,hero,{dock:true,lift:.069+.91*read+.053*search,twist:.104*search-.204*down,tilt:-.079*search-.315*down,alert:wait})
  if(t<248.704){
   p=f(first,248.704)
   arc([-.737,1.402+.14*p,-2.483],181+14*p,4+2*p,3.523-.541*p,34,.043,{aperture:1.04})
  }else if(t<250.516){
   shoulderView(c,hero,ph,f(248.704,250.516),.484,.007)
  }else if(t<252.88){
   p=f(250.516,252.88)
   arc([-.704+.802*p,1.528,-2.461],194-12*p,5,3.29+1.297*p,33,.039,{aperture:1,focus:3.497+1.09*p})
  }else{
   p=f(252.88);close(guy,218-14*p,1.626,.236,5,{level:1.669,fov:29,above:-.054})
  }
 }else if(n===29){
  let r=k(256.657,258.25),d=k(258.229,264.153)*5.037
  let hero=A({x:-.61,z:2.179-d,yaw:.263+2.837*r,look:.349-.578*r+.514*k(258.21,259.34),nod:.2*b(256.27,.31,.411,.57),anger:.373,walk:b(258.231,1.12,4.352,.4),stride:d,lean:.096,weight:.815*r*(1-r)})
  if(t<258.3){p=f(first,258.3);close(hero,34+42*p,1.526+.481*p,.089,-3,{fov:34})}
  else{p=f(258.3);travel([-1.994,1.732,4.484],[1.726,.746,1.173],[-.312,1.523,1.23],[-.409,1.493,-2.627],37,{curve:[.841,1.557,3.427],shake:.376})}
 }else if(n===30){
  seat(-.953);seat(.947);desk(0,1.16)
  let give=b(265.094,.824,.899,.75),bite=b(268.039,.497,.48,.487)+b(270.547,.416,.517,.58)+b(272.739,.454,.416,.519),realise=k(275.282,276.7)
  let hero=A({x:-.953,sit:1,yaw:.47,look:.34+.38*k(270.11,271.14),lean:.246*give,nod:.193+.119*give-.186*realise,weight:.78*give,smile:.351*(1-realise),fear:.36*realise,arms:[[],[.656*give,.268,.19,.33]]})
  let friend=B({x:.947,sit:1,yaw:-.293,look:-.091-.593*b(273.731,.32,.33,.44),nod:.394-.362*bite,lean:.206-.131*bite,shrug:.341,arms:[[.36+.231*bite,.21+.931*bite,.076,.537],[.174,.117,.096,.097]],gasp:.36*bite,lids:.53*bite})
  parcel(-.512+1.041*k(265.156,266.528),1.091+.058*give,1.137)
  const food=prop('bite',o=>box(o,0xd4a264,0,0,0,.265,.121,.193,.038))
  food.visible=t>267.32;food.position.set(...mark(friend.limbs[0].hand,.119,-.08,.147))
  if(t<267.83){p=f(first,267.83);travel([-2.437,1.043,3.219],[1.197,1.686,3.141],[-.916,1.597,.119],[.624,1.26,.87],34,{curve:[-.55,1.33,3.871]})}
  else if(t<273.766){p=f(267.83,273.766);close(friend,-11-29*p,1.382,-.193,9,{level:1.654,above:-.169,fov:31})}
  else{p=f(273.766);close(hero,13+16*p,1.642-.352*p,.246,-2,{level:1.677})}
 }else if(n===31){
  let r=k(279.448,280.796),d=2.711*k(279.58,283.076)
  props.door.rotation.y=-1.289*r
  let hero=A({x:-1.131+.206*d,z:-2.99+d,yaw:.282,nod:.25*k(281.713,282.616),look:.274,walk:b(279.67,.92,1.891,.622),stride:d,arch:.421,lean:.156*k(282.843,283.59)})
  desk(.103,1.264,2.513);cameraOnDesk(.409)
  if(t<279.878){hero.root.visible=false;p=f(first,279.878);arc([-1.266,2.166,-3.863],-29+13*p,2,2.569-.618*p,27,.009)}
  else{p=f(279.878);travel([1.854,1.12,2.952],[.761,1.33,2.913],[-.063,1.513,.246],[.207,1.195,1.452],34,{focus:5.589-4.177*k(281.89,282.861),aperture:1.589})}
 }else if(n===32||n===35||n===36){
  seat(-.872);seat(.925);desk(.045,1.312)
  let r=k(316.681,318.237),shame=k(319.63,321.42)
  let hero=A({x:-.872,sit:1,lean:.243-.131*r,yaw:.29,look:.242+.773*r,nod:.353-.385*r+.239*shame-.195*k(324.074,324.93),fear:.256+.441*r-.29*shame,weight:.54-.92*shame,talk:l(323.053,325.328),lids:.312*shame,blink:h(317.114,.076)+h(321.345,.147),gaze:.8*b(316.37,.123,.416,.363),cant:-.107*shame,arms:[[],[.21,.12]]})
  let friend=B({x:.925,sit:1,yaw:-.237,look:-.292-.587*b(317.61,.512,1.156,.65),lean:.143,nod:.221+.19*shame,lids:.301,weight:-.612,fear:.52,breathless:.623})
  let camera=cameraOnDesk(.062,1.166,1.242)
  if(n===32){
   if(t<286.86){p=f(first,286.86);travel([1.91,2.841,3.431],[.186,1.55,2.729],[0,1.441,.175],[.042,1.147,1.226],37,{focus:3.94-2.688*p,aperture:1.21})}
   else{
    camera.visible=false
    prop('screen',o=>{let z=group(o,0,1.44,1.342);box(z,0x191b1c,0,0,0,2.376,1.537,.184,.068);box(z,0x628a9b,0,0,.112,1.992,1.201,.076)
    for(let j=0;j<6;j++)box(z,0x885f41,0,-.515+j*.036,.154,1.968,.032,.021)
    ball(z,flat(0xe22820),1.071,.535,.119,.05);return z})
    let cb=C({x:-.47+.591*k(286.838,291.491),z:1.828,y:.984,yaw:.51,walk:b(286.58,.654,3.661,.817),stride:1.682*k(286.838,291.491),smile:.68,look:-.613*k(290.07,291.41)})
    cb.root.scale.setScalar(.354)
    p=f(286.86);travel([.471,1.841,5.83],[.02,1.402,3.326],[0,1.376,1.43],[.076,1.461,1.513],28,{tape:1})
   }
  }else if(n===35){
   if(t<318.76){p=f(first,318.76);travel([.628,1.327,2.741],[-.073,1.728,2.418],[.126,1.269,1.218],[-.567,1.711,.066],32,{focus:1.334+1.092*k(315.676,316.452),aperture:1.66})}
   else{p=f(318.76);close(friend,-29+12*p,1.291-.193*p,-.227,7,{level:1.672,above:-.012})}
  }else close(hero,56-8*p,1.242,.162,12,{level:1.694,above:-.052,fov:23,shake:.147})
 }else if(n===33||n===34){
  let walk=n===33?b(294.023,.89,7.352,1.66):0,d=walk===0?(n===33&&u>.6?5.888:0):k(293.985,304.062)*5.888
  let cold=k(309.032,310.878),argue=b(306.596,.582,1.19,.821)
  let guy=D({x:-.954,yaw:n===33?.267:1.112,walk,z:d-3.017,look:.421+.358*b(295.97,.519,1.265,.783),stride:d,smile:n===33?.862:.233* cold,gesture:b(295.37,.478,1.29,.719),talk:l(311.1,314.84),anger:.578*cold,lean:.141*cold,nod:.164*q(297.624,300.247,313.069),weight:argue,cant:-.063*cold})
  let friend=C({x:1.088,yaw:n===33?-.192:-1.233,walk,z:d-2.672,look:-.456,stride:d,smile:.48*walk,fear:.556*cold,anger:.687*argue,arms:[[.817*argue,.502*argue,.113,.223],[.112+.29*argue,.294*argue,.416*argue]],weight:-argue,lean:.181*argue,flinch:.48*b(311.56,.378,.28,.85)})
  if(n===33){
   if(t<295.619){p=f(first,295.619);close(guy,32-19*p,1.068+.513*p,.079,3,{tape:1,shake:.331,fov:35})}
   else if(t<300.57){p=f(295.619,300.57);arc([.17,1.43,d-3],-12+39*p,2,4.491,36,.086,{tape:1,shake:.463})}
   else{p=f(300.57);view([-3.987,1.626,d-.831],[-.443,1.67,d-2.977],32,{tape:1,shake:.533})}
  }else if(t<309.86){
   p=f(first,309.86);arc([.05,1.566,-2.856],19-34*p,11-17*p,4.547-.502*p,34,.07,{tape:1,shake:.475})
  }else{p=f(309.86);close(guy,43+18*p,1.39-.482*p,.134,-6,{tape:1,fov:32,shake:.194})}
 }
 if(n>=37&&n<=39){
  seat(-.92);seat(.956)
  let promise=b(339.475,.497,3.973,1.302),idea=b(329.025,.516,1.176,.844),reply=b(335.171,.481,2.43,.827),listen=b(346.18,.676,2.764,.5)
  const rise=k(351.869,353.027),collapse=k(353.029,353.699),rush=k(353.759,355.992),kneel=k(355.827,356.372)
  let hero=A({x:-.92+1.044*rush,z:1.391*rush,yaw:.388+.596*rush,look:.688-.426*rush-.599*idea,turn:.174*promise,lean:.187*promise+.256*kneel+.097*rush,nod:.167*q(326.27,330.09,339.53,342.58,355.63)+.418*kneel,arms:[[.316*idea,.385*idea],[.637*promise+.591*kneel,.204+.142*promise,.122*promise,.08]],gesture:b(326.073,.57,1.261,.6),smile:.526*promise,fear:.176+.569*collapse,shock:b(353.184,.204,.294,.66),shrug:.568*collapse,strain:.123*kneel,sit:1-rush,fall:.61*kneel,tilt:-.314*kneel,weight:.558*promise+.637*rush,walk:b(354.251,.377,.956,.581),stride:1.689*rush,talk:l(339.19,343.28)+l(356.694,358.825)})
  let friend=B({x:.956+.609*collapse,z:.341*rise+.911*collapse,sit:1-rise,yaw:-.453-.416*collapse,look:-.789+.54*reply+.46*collapse,lean:.131+.374*b(351.721,.509,.286,.479)+.188*collapse,fall:collapse,tilt:-.031-.951*collapse,nod:.152+.17*q(334.176,342.23,343.22,345.41)+.146*listen-.287*collapse,weight:.38*rise-.53*reply,smile:.555*b(341.061,.627,2.726,1.678),fear:.434,point:.678*reply,talk:l(333.76,339.19)+l(358.84,361.612),lids:.694*k(352.587,353.29),strain:.42*collapse,arms:[[.639*collapse,.19*reply,.18*collapse],[.48*rise,.38*collapse,.74*collapse]],breathless:collapse,gasp:.358*collapse})
  if(n===37){
   if(t<330.58){p=f(first,330.58);travel([-3.768,1.007,2.82],[-.567,1.573,4.047],[-.104,1.411,.13],[-.363,1.571,0],37,{curve:[-2.48,.831,3.917]})}
   else if(t<333.76){p=f(330.58,333.76);close(hero,36-10*p,1.232,.177,5,{level:1.69})}
   else{p=f(333.76);close(friend,-12-19*p,1.946-.459*p,.041,-5,{level:1.69,above:-.256})}
  }else if(n===38){
   if(t<343.457){p=f(first,343.457);close(hero,34+21*p,1.568-.253*p,.153,3,{level:1.693,above:-.184})}
   else if(t<346.69){p=f(343.457,346.69);close(friend,-39+6*p,1.221-.218*p,-.172,1,{level:1.676})}
   else{p=f(346.69);arc([0,1.397,0],-9-13*p,6+14*p,4.218+1.417*p,36,0,{aperture:.783})}
  }else{
   if(t<353.075){p=f(first,353.075);arc([.917,1.177+.761*rise,.262],-29,-7,2.89,36,0,{shake:.393})}
   else if(t<354.737){
    p=f(353.075,354.737);travel([2.135,1.751,4.347],[2.871,.408,3.557],[.809,1.749,.284],[1.355,.778,1.194],39,{hit:1.844*h(353.754,.216),roll:-8*collapse+5*k(353.81,354.634)})
   }else if(t<358.844){p=f(354.737,358.844);arc([.719,1.219,1.159],-23+35*p,18-11*p,4.507-.859*p,37,0,{shake:.531})}
   else{p=f(358.844);close(friend,-38-9*p,1.413-.174*p,-.12,-6,{follow:.97,above:-.102,fov:35,shake:.382})}
  }
 }else if(n===40){
  let d=k(366.525,369.172),rise=b(364.785,.907,.817,1.56)
  props.door.rotation.y=-1.48*k(370.17,373.29)
  let hero=A({x:-.271,z:.91,yaw:.32,look:.337-.761*k(364.7,365.89),lean:.315*m,tilt:-.61*d,nod:.146+.349*m,lids:.551,fear:.713,weight:.93*m,fall:d,arms:[[.397,1.948,.131,.397],[.514,.167]],breathless:.821})
  if(t<365.661){p=f(first,365.661);close(hero,41-34*p,1.661-.434*p,.147,6,{roll:7*p,shake:.6,blur:.162*p,fov:32})}
  else{
   hero.root.visible=false
   const wobble=sin((t-365.661)*1.649)
   view([.17+.318*wobble,1.471+.43*rise-1.167*d,1.214+.43*d],[.368*wobble,1.437-.484*d,-3.76],47+7*d,{roll:13*d+5*wobble,blur:.058+.486*b(366.84,.973,.61,1.886),hit:1.538*h(369.22,.28),shake:.63})
  }
 }else if(n===41){
  props.door.rotation.y=-1.51
  let d=3.651*k(373.304,380.931)
  let guy=D({z:-3.69+d,x:.116-.287*m,walk:b(373.3,1.177,4.946,1.363),stride:d,look:-.51+.953*k(381.568,382.706)-.71*k(385.31,386.952),nod:.38+.126*q(384.621,387.36),talk:l(386.876,388.523),arch:b(386.571,.261,.992,.453),smile:.334*k(382.414,384.289),weight:.53* k(380.84,382)})
  let hero=A({x:-1.407,z:2.006,yaw:2.722,fall:1,tilt:-.813,lean:.123,lids:.4,fear:.672,nod:-.451,gasp:.451})
  let friend=B({x:1.936,z:2.294,yaw:-2.91,fall:1,tilt:.268,lids:.87})
  if(t<376.64){p=f(first,376.64);travel([-.82,.109,1.04],[.261,.243,.247],[-.05,.413,-3.542],[0,1.378,-2.177],34,{roll:9-4*p,focus:4.43-2.119*p,aperture:1.373})}
  else if(t<380.91){p=f(376.64,380.91);view([-.207,.647,4.86-p*1.178],[0,1.343,-1.316+p*1.199],37,{roll:2.161,aperture:1.32})}
  else if(t<383.613){guy.root.visible=friend.root.visible=false;p=f(380.91,383.613);close(hero,135+12*p,1.434,.159,21,{fov:36,follow:.98,above:-.183,shake:.29})}
  else{p=f(383.613);close(guy,-13+22*p,1.967-.749*p,.02,-23-6*p,{fov:38,above:-.162,aperture:1.19})}
 }else if(n===42){
  let closeEye=b(392.281,.248,.179,.336)+b(394.982,.49,.224,.551)+k(396.252,397.654)
  let hero=A({fall:.936,lean:.236+.139*v,tilt:-.86-.327*v,nod:-.381+.625*v,fear:.821,gasp:.452,blink:closeEye,lids:.474*v,breathless:.791,arms:[[.7,.423],[.262,.263,.34]]})
  close(hero,-38+23*p,1.39-.423*p,-.072,7+11*p,{fov:29,roll:-8-8*p,follow:.963,blur:.047+closeEye*.57,fade:(1-.182*closeEye)*(1-k(396.387,399.538)),shake:.292})
 }
}
