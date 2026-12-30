import {T,V,PI,sin,cos,abs,min,max,mix,sat,S,group,box,ball,cyl,ring,rod,shade,glow,flat,picture,art,batch} from './core.js'
import {bag,cameraProp} from './cast.js'
import {door,chair,flag} from './rooms.js'
import {mark} from './lens.js'
import {touch} from './contact.js'
export function escape(args){
 const {n,t,u,v,m,e,first,last,A,D,B,C,actor,seat,desk,prop,props,set,boatAt,vessel,cloth,parcel,book,cameraOnDesk,evidence,c,step:k,beat:b,peak:h,line:l,cue:q}=args
 const {set:view,arc,close,travel,between:f}=c
 let p=f()

 // From the wall to the boat, the orange cloth stays with the same wrist.
 function support(a,b,w=1){
  touch(a,1,mark(b.chest,-.524,.259,.097),w)
  touch(b,-1,mark(a.chest,.427,.465,-.097),w)
 }
 if(n===65){
  let approach=k(650.12,654.69),snatch=b(653.77,1.215,.587,.897),away=k(655.731,656.888)
  let sprint=k(656.172,661.447),z=2.612-5.851*approach+9.191*sprint
  let hero=A({x:.466+.861*approach-.877*sprint,z,yaw:PI-.168*(1-approach)-PI*away,walk:b(650,.353,3.504,.896)+k(656.237,656.972),run:.65*b(650,.362,3.26,.816)+.9*k(656.456,657.218),stride:5.851*approach+9.191*sprint,cycleLength:1.612,
   turn:.138*snatch-.483*b(655.582,.592,.092,.578),look:.28*approach-.889*b(655.511,.36,.57,.818)-.634*away,nod:-.312*snatch,lean:.194*snatch+.053,breathless:1,fear:.38,anger:.31,shrug:snatch,arms:[[.148,.226],[.621*snatch,.21,.236*snatch]]})
  B({x:-.796-.331*sprint,z:.327+5.231*sprint,yaw:.898-.788*away,look:.634-.961*away,walk:k(656.433,657.201),run:.57*k(656.482,657.271),stride:5.231*sprint,fear:.718,lids:.329,lean:.198,breathless:1,nod:.134})
  touch(hero,1,[1.244,1.871,-3.912],snatch)
  props.flag.a.visible=t<655.245
  let fabric=cloth(hero);fabric.visible=!props.flag.a.visible
  if(t<656.56){fabric.rotation.z=mix(1.487,-1.08,k(655.25,656.56))}
  if(t<652.647){
   p=f(first,652.647);view([-.857+.646*p,.209+.34*p,z+2.726],[.662,.542+.535*p,z-.017],36,{roll:-4.41,shake:.92})
  }else if(t<654.218){
   p=f(652.647,654.218);view([-.361,3.032,.477-p],[1.147,2.166,-3.616],29,{focus:4.42-.726*p,aperture:1.94})
  }else if(t<655.981){
   p=f(654.218,655.981);arc([1.144,2.197-.423*p,-3.826],-58-11*p,2,2.243,33,-.052,{shake:.46,hit:.83*h(655.399,.183)})
  }else if(t<658.02){
   p=f(655.981,658.02);close(hero,-57+44*p,1.625,.056,-8,{fov:38,shake:.672})
  }else view([.048,1.349,z+4.144],[-.225,1.224,z+.351],40,{shake:1.05,roll:-2})
 }else if(n<=68){
  let alert=b(660.781,.482,1.831,1.148),call=b(663.065,.425,1.658,.74)
  let collapse=k(668.176,669.156)-k(669.929,671.391)+k(671.559,672.582)
  let bend=k(668.572,669.829)-k(670.237,671.556)+k(671.913,673.08)
  let z=n===66?-3.89+4.41*k(659.674,662.79)+1.441*k(664.738,666.266):n===67?-3.234+5.367*u:2.133+1.249*k(667.621,669.239)+1.379*k(670.516,672.626)
  let effort=n===66?1-b(661.564,1.246,1.942,.902):n===67?1:1-k(667.881,669.294)+.637*b(670.475,.871,.34,.87)
  let help=k(668.849,669.826),look=b(668.36,.354,2.312,.543)+k(671.646,672.22)
  let hero=A({x:.661+.128*alert-.187*help,z,yaw:-.247*alert-.898*call-1.572*look,walk:effort,run:effort*.953,cycleLength:1.756,stride:z,
   lean:.091+.243*bend-.122*alert,fall:.57*bend,tilt:-.456*bend-.093*call,look:-.456*alert-.64*call-.697*look,nod:-.231*alert+.434*look-.234*bend-.093*effort,
   turn:-.34*call-.21*look,breathless:1,shock:.919*alert,blink:h(662.918,.09),talk:l(663.35,665.62),fear:.349+.335*look,anger:.46*effort,weight:-.724*alert,
   arms:[[.151+.923*call,.302+.221*call,.313*alert],[.24*call,.144,.065+.247*alert]]})
  let friend=B({x:-1.04+.137*help,z:z-.791+.366*help-.317*collapse,yaw:.446*call+.141*help,walk:effort,run:.685*effort,stride:z+.366*help-.317*collapse,cycleLength:1.524,
   lean:.128+.166*collapse,look:.748*call+.294*help,nod:.141+.286*collapse-.312*call,tilt:-.825*collapse+.073*sin(4*t),fear:.631,lids:.371+.29*collapse,flinch:b(668.159)+b(671.764),breathless:1,
   fall:collapse,blink:max(h(669.091,.249),h(672.493,.33)),strain:.352*collapse,gasp:.394*collapse,arms:[[.671*collapse,.119,.196*collapse],[.26,.221,.188*collapse]]})
  touch(hero,-1,mark(friend.chest,.57,.229,.114),help)
  touch(friend,1,mark(hero.chest,.427,.353,.12),help)
  cloth(hero)
  if(t<662.986){
   p=f(660.16,662.986);arc([.253,1.334+.417*p,z],27-47*p,2-13*p,5.392-2.557*p,36,-.051,{shake:.73,aperture:.72})
  }else if(n===66){p=f(662.986,665.62);close(hero,-44-20*p,1.609-.251*p,-.306,-3,{fov:32,shake:.554})}
  else if(n===67){view([3.443,.25+.876*p,z+1.556],[.122,1.15,z+.574],49,{roll:5.2-3.627*p,shake:1.092})}
  else if(t<669.617){
   p=f(667.84,669.617);arc([-.808,1.37-.432*collapse,z-.817],-33+27*p,12-7*p,4.253-.51*p,38,.161,{roll:-6*collapse,hit:1.42*h(669.079,.189),shake:.773})
  }else if(t<671.565){
   p=f(669.617,671.565);arc([-.32,1.013+.751*p,z-.129],-18+32*p,-11,3.332,35,0,{shake:.741})
  }else view([-2.61,.254,z+3.366],[-.196,1.411-.61*collapse,z-.396],34,{roll:5*collapse,hit:1.56*h(672.467,.176),shake:.716})
 }
 else if(n<=71||n===83){
  // The empty space between them is widest when he makes the decision.
  let memory=n===83
  let retreat=k(686.189,689.471),pause=b(689.041,.615,2.063,.823)
  let turn=k(690.014,692.184),back=k(692.481,695.83)
  let stepUp=k(697.151,699.207),run=k(699.004,703.057)
  if(memory){
   retreat=1;turn=k(779.547,781.782);pause=b(778.036,.739,2.2,.957)
   back=k(781.956,785.67);stepUp=k(786.515,788.569);run=k(788.257,793.924)
  }
  let arrive=k(673.08,676.933),collapse=k(676.721,678.624)
  let ax=.844+.174*retreat-.313*back,az=3.667-3.757*arrive-3.346*retreat+4.828*back-6.617*run
  let bz=4.488-3.094*arrive-6.452*run
  let beg=b(682.403,.601,2.152,.94),reply=b(696.316,.501,1.286,.713)
  let lift=memory?k(785.492,786.79):k(695.403,696.823)
  let hes=memory?k(778.895,780.237):k(689.47,690.669)
  let push=memory?b(781.923,.658,2.14,.931):b(692.423,.478,2.208,.875)
  let see=b(678.184,.877,5.57,1.526)
  let stride=(1-k(675.916,677.073))+(memory?0:b(686.191,.553,1.562,1.083))+push+(memory?k(788.202,789.114):k(698.997,699.637))
  let knee=lift-stepUp
  let hero=A({x:ax+.218*knee,z:az,yaw:PI+1.898*turn-.255*back-1.643*stepUp+.886*see-.366*knee,
   walk:stride,run:.45*(1-arrive)+.417*run,cycleLength:1.324,stride:3.757*arrive+3.346*retreat+4.828*back+6.617*run,
   turn:.357*see+.438*(hes-turn)-.183*pause,look:.946*see+.881*(hes-turn)+.176*turn-.724*knee-.041*stepUp,
   lean:.086+.197*knee+.103*stepUp-.101*pause,nod:.322*see+.294*pause+.067*back-.125*knee-.11*reply+.17*q(696.92,698.21),
   fear:.43+.328*pause-.234*stepUp,arch:.671*pause,anger:.247*push+.324*reply,blink:h(690.029,.162)+h(780.023,.166)+h(696.321,.088),
   gaze:.654*(hes-turn)+.416*see,sag:.693*pause,weight:-.781*pause+.219*run,fall:.61*knee,tilt:-.466*knee-.12*stepUp,
   breathless:.866,talk:l(696.5,698.91),arms:[[.211*back,.119+.282*back,.193*stepUp],[.21*knee,.212+.278*knee,.183*pause]]})
  let friend=B({x:-.834+.043*stepUp,z:bz,yaw:PI-.833*collapse+.811*stepUp,lean:.17+.234*collapse-.205*beg-.124*stepUp,
   walk:1-k(676.023,677.337)+(memory?k(788.175,789.216):k(699.042,699.697)),run:.324*(1-arrive)+.266*run,stride:3.094*arrive+6.452*run,cycleLength:1.315,
   fear:.603,fall:collapse-stepUp,tilt:-.742*collapse+.987*stepUp,nod:.192-.141*stepUp-.611*beg-.281*collapse*(1-stepUp)-.266*knee-.325*back*(1-stepUp),
   look:-.316*beg-.459*knee-.196*stepUp,arch:.574*beg,weight:-.422*stepUp,blink:h(678.639,.389)+h(685.398,.16)+h(697.87,.147),
   lids:.529*collapse-.443*beg-.272*stepUp,strain:.42*knee,breathless:1,talk:l(682.73,686.21),gesture:.716*beg,arms:[[.311+.513*beg,.245,.163*beg],[.383*collapse,.23]]})
  support(hero,friend,lift)
  cloth(hero)
  let boatX=memory?-5.552+.431*e:-15.74+(t-673.2)*.391
  vessel(boatX,-27.249,1.579)
  if(t<677.698){
   p=f(first,677.698);travel([3.83,.71,7.331],[1.44,3.876,5.62],[.682,1.224,2.72],[-1.016,1.247,-2.137],33,{curve:[4.631,2.08,5.616],aperture:.21})
  }else if(t<680.647){
   p=f(677.698,680.647);arc([-.841,1.489-.45*collapse,bz],189-24*p,12,3.874,37,.212,{hit:.876*h(678.561,.197),shake:.451})
  }else if(t<682.691){
   p=f(680.647,682.691);view([1.392,2.106,-1.112],[boatX+.886,1.667,-26.786],22-4*p,{aperture:.164,shake:.28})
  }else if(t<686.21){
   p=f(682.691,686.21);close(friend,172+9*p,1.921-.675*p,-.127,10,{follow:.994,above:-.078,shake:.346,fov:33})
  }else if(t<688.986){
   p=f(686.21,688.986);arc([ax,.576+.369*p,az],92+19*p,-4,3.917,31,.473,{shake:.522})
  }else if(t<691.826||memory&&t>=778.75&&t<781.766){
   p=memory?f(778.75,781.766):f(688.986,691.826)
   close(hero,217+54*p,1.552-.497*p,.126,1,{aperture:1.62,shake:.236,fov:32})
  }else if(t<695.588||memory&&t>=781.766&&t<785.269){
   p=memory?f(781.766,785.269):f(691.826,695.588)
   arc([0,1.015,-1.549+2.394*p],63-17*p,57-27*p,8.482-2.176*p,39,-.286,{aperture:.173})
  }else if(t<698.989||memory&&t>=785.269&&t<788.217){
   p=memory?f(785.269,788.217):f(695.588,698.989)
   if(memory)arc([.033,1.011+.426*p,bz],178-32*p,1,2.661,29,.077,{shake:.351})
   else close(hero,184-4*p,1.731+.106*p,.198,4,{follow:.95,fov:33,shake:.435})
  }else if(memory&&t<778.75){
   p=f(first,778.75);travel([1.27,2.641,4.557],[1.571,2.573,4.008],[-.783,1.236,1.363],[.216,1.811,-2.154],34,{focus:3.545+4.042*k(776.791,778.154),aperture:1.36})
  }else if(memory){
   p=f(788.217);view([3.141+3.448*p,1.993+4.669*p,bz+3.824+p*2.635],[0,1.329,bz-1.811],35,{aperture:.176})
  }else{
   p=f(698.989,702.16);arc([0,1.251+.187*p,bz],165+31*p,-3,4.28+.918*p,36,.018,{shake:.69})
  }
 }
 else if(n<=74){
  let stop=k(702.146,703.49),listen=k(719.132,719.985),hope=k(721.306,722.98)
  let z=-4.402-.876*stop
  let cry=b(707.866,.27,.449,.366)+b(709.117,.207,.198,.281)+b(709.974,.298,.416,.577)+b(715.272,.307,.733,.427)
  let answer=b(719.254,.266,.829,1.265),weak=k(716.411,719.063)
  let waving=k(702.651,703.766)*(1-.586*weak)*(1-listen)
  let wB=(.435+.289*cos(t*4.34))*(1-weak)*k(703.787,704.96)
  let glance=b(712.207,.527,.492,.661)+b(721.37,.56,.509,.757)
  let hero=A({x:.81+.122*stop,z,yaw:PI+.211-.448*glance,turn:.127*sin(t*5.1)*waving-.309*glance,
   walk:1-stop,stride:-z,lean:.145-.269*waving+.197*weak-.312*listen,tilt:.112*cos(t*5.2)*waving+.113*weak,weight:.919*sin(t*3.711)*waving,
   wave:waving,look:-.15-.462*k(704.541,716.13)+1.218*glance,nod:-.136+.282*weak-.262*listen-.091*cry,
   shrug:.75*cry+.61*answer,fear:.331+.334*weak-.531*hope,arch:-.73*answer,gasp:.661*cry,shock:answer,blink:h(719.293,.091),
   smile:.977*hope,breathless:1,talk:l(703.806,705.111)+l(715.327,716.762),arms:[[.239+.29*cry,.414,.31*waving],[.283*weak,.155*weak]]})
  let friend=B({x:-.973,z:z+.268,yaw:PI-.183-.372*glance,walk:1-stop,stride:-z,lean:.148+.134*cry+.231*weak-.259*listen,
   tilt:-.097-.116*cos(t*3.67)*wB,look:-.129-.681*glance+.179*answer,nod:-.091-.239*cry+.26*weak-.294*listen,
   fear:.575+.129*cry-.369*hope,lids:.246+.328*weak-.42*listen,anger:.39*cry,shock:.741*answer,arch:.212,smile:.928*hope,gasp:.517*cry,
   breathless:.947,wave:wB,strain:.437*cry,blink:h(708.62,.107)+h(718.013,.25),talk:l(707.846,711.3)+l(715.36,716.7),arms:[[.312+.61*cry,.339+.53*cry,.107],[.213*cry,.12,.206*cry]]})
  let banner=cloth(hero,1,waving)
  banner.rotation.y+=.334*waving
  let sx=-4.41+.518*min(17,t-702.16)+1.178*(1-Math.exp(-max(0,t-719.16)*.404)),sz=-26.89+.179*(t-702.16)
  vessel(sx,sz,1.608)
  if(t<705.476){
   p=f(702.16,705.476);travel([1.358,1.64,.511],[-1.131,2.862,-1.171],[.126,1.411,-5.731],[-.694,2.003,-9.674],37,{curve:[-.773,1.275,-.361],aperture:.167})
  }else if(t<707.9){
   p=f(705.476,707.9);arc([.342,1.836,z],157+22*p,-13+9*p,4.511-.63*p,35,.039,{shake:.52,aperture:.71})
  }else if(t<711.562){
   p=f(707.9,711.562);close(friend,163-12*p,1.742-.57*p,-.03,-5,{shake:.665,hit:.42*cry,aperture:.886})
  }else if(t<714.833){
   p=f(711.562,714.833);travel([-6.69,2.891,-8.54],[-4.44,1.104,-10.582],[-.181,1.543,-5.315],[0,1.338,z],30,{curve:[-5.623,1.381,-10.59],aperture:.116})
  }else if(t<717.489){
   p=f(714.833,717.489);arc([.359,1.758,z],160+31*p,-9,3.323+.526*p,39,.083,{shake:.547})
  }else if(t<719.402){
   p=f(717.489,719.402);arc([.126,1.522,z],22-18*p,15,6.599+2.067*p,38,-.102,{aperture:.128})
  }else if(t<721.508){
   p=f(719.402,721.508);view([-.324,1.783,-7.478],[sx-.337,2.211,sz],33-4*p,{aperture:.122})
  }else{
   p=f(721.508,723.6);arc([.046,1.64,z],201-21*p,3,4.239-.765*p,33,.08,{shake:.214,aperture:.797})
  }
 }
 else if(n===75){
  let see=k(724.101,725.255),answer=k(725.785,726.496),approach=k(726.633,729.428)
  let rescuer=actor(4,{x:-.887+.581*approach,z:-.112+.976*approach,yaw:.405-.573*see,look:.29-.451*see+.159*answer,
   walk:.627*b(726.77,.754,.949,1.15),stride:1.116*approach,turn:-.266*see+.226*answer,weight:.637*sin(t*3.41)*answer,lean:.181*see-.256*answer,
   arch:.853*see,blink:h(724.732,.086),nod:-.117+.277*see,smile:.16+.814*answer,wave:answer,shock:b(725.117,.318,.673,.534),
   arms:[ [.057+1.446*(see-approach),1.081*(see-approach),.139,.216],[.311*see-.27*answer,.21-.183*answer]]})
  actor(5,{x:1.233,z:-.746,yaw:-.641,look:-.26+.846*answer,lean:.126,turn:.248*answer,gesture:b(727.887,.481,1.093,.502),nod:.177*q(726.661,727.173),smile:.52*answer})
  if(t<725.929){
   p=f(first,725.929);close(rescuer,25-33*p,1.982-.581*p,.158,-11,{aperture:1.061})
  }else{
   p=f(725.929);travel([-2.647,.742,6.694],[1.872,1.609,5.361],[-.067,1.541,.14],[.169,1.556,.615],36,{curve:[.849,.087,6.106],aperture:.529})
  }
 }else if(n===76){
  let get=k(730.69,733.854),pull=b(730.701,.562,1.581,.634),up=k(731.496,732.779)
  let z=2.97-2.72*get
  let friend=B({x:.14+.163*get,z,y:-.539*(1-up),yaw:PI-.441+1.318*k(733.088,734.255),ground:false,look:.461,lean:.391*pull+.079,fall:.339*(1-up),tilt:-.372+.451*up,strain:.54*pull,nod:.082,breathless:1,walk:up,stride:get*1.841})
  let rescuer=actor(4,{x:-1.112,z:1.744-1.409*get,yaw:.723+.722*get,lean:.342*pull-.197*up,weight:-.757*pull,look:.128,nod:.308-.245*up,walk:.479,stride:-1.422*get,arms:[[.121,.178],[.444,.312]]})
  let hero=A({x:.679,z:3.644-.446*get,y:-.681+.162*get,yaw:3.556,ground:false,look:-.127,lean:.239*pull,nod:-.31,anger:.337,fear:.42,strain:.71*pull,breathless:1,arms:[[.827,.43],[1.081,.285]]})
  touch(rescuer,1,mark(friend.chest,.53,.201,.179),pull)
  touch(friend,1,mark(rescuer.chest,.647,.273,.369),pull)
  for(let j of [-1,1])touch(hero,j,mark(friend.chest,j*.359,.061,-.272),1-k(731.845,732.97))
  if(t<732.428){
   p=f(first,732.428);view([3.963,.931+.591*p,3.581],[.06,1.344-.276*(1-up),2.719-.587*p],30,{shake:.593})
  }else{
   p=f(732.428);arc([-.046,1.49,z],17-49*p,33-19*p,4.022,37,-.12,{shake:.436})
  }
 }else if(n===77||n===84&&t<798.964){
  // Repeat the clasp in the coda. One shared grip point keeps the hands together.
  if(n===84)vessel(0,-31,1.12).visible=false
  let end=n===84,r=end?k(793.616,796.711):k(737.586,740.449)
  let call=end?0:b(737.163,.435,1.897,.817),haul=end?k(797.314,799.172):k(740.274,741.783)
  let ask=end?1:k(734.289,736.893)
  let ax=.566,az=2.947-.46*r-.459*haul,bx=-.521,bz=.393+.471*ask-.194*haul
  let friend=B({x:bx,z:bz,yaw:.418-.464*ask,turn:.138*ask,look:.127+.35*ask,nod:.097+.132*ask-.191*haul,lean:.122+.227*ask-.456*haul,
   breathless:.837,fear:.451-.369*r,smile:.19+.671*r,talk:l(737.59,740.05),arch:.621*call,weight:.342*ask-.916*haul,
   shrug:.539*call,blink:h(738.536,.07),strain:.465*haul,arms:[[.191,.126,.201*ask],[.421*ask,.329*ask,.191]]})
  let hero=A({x:ax,z:az,y:-.627+.167*r+.406*haul,yaw:PI+.136,ground:false,turn:.106*r,look:.307-.211*r,nod:-.336+.181*haul,lean:.071+.12*r,
   breathless:1,fear:.354-.211*haul,smile:.287+.476*r,weight:.613*r,arms:[[.382,.51,.174],[.303+.513*r,.214]]})
  let target=[.056,1.384+.021*sin(7*t)+.227*haul,1.689-.369*haul]
  touch(friend,1,[target[0]-.074,target[1]+.048,target[2]-.124],ask)
  touch(hero,1,[target[0]+.061,target[1]-.063,target[2]+.13],r)
  if(t<736.956){
   p=f(first,736.956);arc([-.18,1.42,1.473],58+19*p,14-13*p,4.292-p*.772,35,.133,{aperture:.59,shake:.337})
  }else if(t<739.471){
   p=f(736.956,739.471);close(friend,-13+12*p,1.647-.387*p,.136,-4,{fov:40,shake:.221})
  }else if(!end&&t>=740.983){
   p=f(740.983,741.68);arc([0,1.448+.133*p,1.549],-68-14*p,7,3.703,36,0,{shake:.46})
  }else{
   p=end?f(793.65,798.964):f(739.471,740.983)
   arc(target,end?-95+39*p:78+19*p,end?-8+24*p:12,1.912+.528*p,end?28:32,.059,{hit:.482*h(end?796.531:740.392,.134),aperture:1.279})
  }
 }else if(n===78){
  set.userData.isle.position.z=-13-v*11
  seat(-.813);seat(.816)
  A({x:-.813,sit:1,sag:.71,smile:.447+.464*p,lean:.139,look:.683-.521*p,turn:.199,nod:.176*b(742.264,.377,.231,.612),blink:h(742.717,.147)})
  B({x:.816,sit:1,lean:.167,look:-.517+.318*p,smile:.581,lids:.283,nod:.136+.213*p,breathless:.546})
  travel([1.491,1.863,4.717],[-.518,3.387,10.341],[.07,1.463,-.241],[0,1.38,-3.262],31,{curve:[.157,2.087,6.173],aperture:.177})
 }
 else if(n===79){
  let tell=b(745.079,.716,1.349,1.14),check=b(748.302,.544,1.662,.713)
  desk(0,1.296,3.88);seat(-.844);seat(.894)
  let hero=A({x:-.844,sit:1,look:.356+.523*check,turn:.348*tell,gesture:tell,nod:.196*q(746.131,747.33)+.172*check,fear:.27,arch:.428*tell,lean:.223*tell,arms:[[.127,.33],[.246,.138]]})
  let friend=C({x:.894,sit:1,yaw:-.217,look:-.533+.46*check,lean:.188+.083*check,nod:.137+.242*q(748.728,749.268),lids:.244,anger:.268,gesture:check*.781})
  let officer=actor(6,{x:.612,z:2.871,yaw:PI+.166,turn:.114-.563*check,look:.344-.616*check,lean:.178,nod:.092+.131*q(746.677,750.204),arch:.277})
  if(t<748.087){
   p=f(first,748.087);travel([-1.736,2.324,4.188],[-1.266,1.657,3.941],[-.34,1.437,.585],[-.524,1.537,.27],34,{focus:4.61,aperture:1.362})
  }else if(t<750.27){
   p=f(748.087,750.27);close(friend,-44+18*p,1.978-.511*p,-.173,1,{level:1.709,fov:35})
  }else{p=f(750.27);close(officer,187+22*p,1.617-.281*p,.115,-6,{fov:49})}
 }else if(n===80){
  if(t<757.624){
   let go=k(751.921,758.034),z=-2.145+4.04*go,look=b(753.312,.52,1.272,.866)
   let guy=D({x:0,z,walk:.899,stride:4.04*go,lean:.226,sag:.38,turn:.116*look,look:.584*look,nod:.293-.377*look,
    anger:.487+.322*look,arch:.459*look,lids:.227,blink:h(755.32,.138),arms:[[-.616,.156,.011],[-.657,.141,.018]]})
   let agent=actor(6,{x:-1.673,z:z-.177,walk:.963,stride:4.04*go,look:.316-.241*look,lean:.044,anger:.39})
   let guard=actor(4,{x:1.661,z:z-.261,walk:1,stride:4.04*go+.273,look:-.247-.258*look,lean:.095,anger:.34})
   touch(agent,1,mark(guy.chest,-.675,.087,.054))
   touch(guard,-1,mark(guy.chest,.683,.228,.076))
   if(t<755.168){
    p=f(first,755.168);arc([0,1.406,z],-21+22*p,1,6.736-1.357*p,36,.042,{aperture:.672})
   }else{
    p=f(755.168,757.624);close(guy,23-24*p,1.912-.584*p,-.088,5,{fov:32,shake:.304})
   }
  }else{
   let scan=k(759.127,761.22),handle=b(760.696,.777,1.817,1.082)
   desk(.013,.721,3.864)
   let officer=actor(6,{x:-.604,z:-.381,yaw:.219,look:.48-.797*scan,nod:.348-.077*scan,lean:.242,weight:-.344+.982*scan,arch:.351*scan,gesture:.418*handle})
   let camera=cameraOnDesk(.544,1.163,1.007)
   prop('case',o=>bag(o,-.793,1.312,.921,1.422))
   touch(officer,1,[.242,1.251,.912],handle)
   if(t<760.815){
    p=f(757.624,760.815);travel([.901,2.587,3.516],[-.311,1.642,3.141],[-.137,1.65,.081],[-.169,1.263,.889],33,{focus:3.71-1.483*k(758.669,760.057),aperture:1.566})
   }else{
    p=f(760.815);arc([.422,1.221,.995],53-43*p,16-14*p,2.813-.865*p,25,.061,{aperture:1.674})
   }
  }
 }else if(n===81){
  evidence()
  if(t<766.627){
   p=f(first,766.627);travel([-.307,1.471,3.141],[-1.02,1.661,2.935],[.352,1.314,1.432],[-.719,1.477,1.764],27,{aperture:1.743})
  }else{
   p=f(766.627);arc([-.718,1.434,1.701],-17+12*p,8,1.538-.217*p,22,.043,{roll:-6.1,aperture:1.331})
  }
 }else if(n===82){
  let response=t>=771.425
  let soften=k(769.174,771.43),smile=k(773.265,775.711)
  let person=response?C({x:.711,yaw:-.206,phone:1,turn:-.097,look:-.139,weight:.643,lean:.12-.156*smile,blink:h(773.497,.132),
   fear:.371*(1-smile),smile:.242+.677*smile,arch:.226,lids:.239,nod:.153-.111*smile+.123*q(772.172,774.41),cant:-.077-.061*smile,talk:l(771.67,775.97)}):
   A({x:-.61,yaw:.219,phone:1,look:.136,weight:-.64,lean:.053,cant:.107,smile:.856*soften,nod:.24-.156*soften+.151*h(770.922,.264),blink:h(770.126,.117),arch:.381*(1-soften)})
  let ph=prop('held',o=>box(o,0x151a21,0,0,0,.084,.561,.293,.036,'metal'))
  ph.position.set(...mark(person.head,-.396,.154,.172));ph.quaternion.copy(person.head.getWorldQuaternion(new T.Quaternion()))
  ph.rotateZ(.112)
  touch(person,-1,mark(person.head,-.573,-.028,.129),.976)
  if(!response){p=f(first,771.425);close(person,-18+24*p,1.937-.557*p,.221,7)}
  else{p=f(771.425);close(person,-14-22*p,1.598-.477*p,-.152,4,{fov:27})}
 }else if(n===84){
  p=f(798.964)
  let ship=vessel(.523+4.771*p,-12.371-9.472*p,1.221)
  ship.rotation.z=.012*sin(t*1.36)
  travel([-1.166,1.071,4.355],[-.297,2.784,7.478],[.726,1.874,-13.676],[2.569,3.393,-17.577],27,{curve:[-.979,1.442,6.528],aperture:.093,fade:1-k(803.386,805.707)})
 }
}
