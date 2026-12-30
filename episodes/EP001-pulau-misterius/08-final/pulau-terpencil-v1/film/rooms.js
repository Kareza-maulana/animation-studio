import {T,V,PI,group,add,mesh,box,flat,ring,rod,ball,cyl,tube,glow,shade,rand,batch,sin,cos,mix,abs,S,art,picture} from './core.js'
import {windowFrame,bush} from './island.js'
import {bag,cameraProp} from './cast.js'
const brown=0x60402c,iron=0x48403a,cream=0xc8ab83
function light(p,x,y,z,c,strength){return add(p,new T.PointLight(c,strength,9,1.7),x,y,z)}
export function chair(p,x,z){
 let a=group(p,x,0,z)
 box(a,brown,0,.476,0,1.28,.123,.922,.042,'wood')
 for(let i of [-1,1]){
 box(a,brown,i*.563,.766,-.421,.094,1.532,.091,.02,'wood')
 box(a,brown,i*.563,.236,.384,.094,.471,.094,.02,'wood')}
 for(let j=0;j<3;j++)box(a,0x704a30,0,.872+j*.28,-.43,1.18,.211,.06,.019,'wood')
 shade(a,0,.01,0,2.37,1.4);batch(a);return a
}
export function table(p,x,z,w=3,h=.926){
 let a=group(p,x,0,z)
 box(a,brown,0,h-.074,0,w,.147,1.302,.026,'wood')
 box(a,0x482b1e,0,h-.208,0,w-.08,.167,1.209,.022,'wood')
 for(let s of [-1,1])for(let j of [-1,1])box(a,brown,s*(w/2-.168),h*.45,j*.505,.133,h*.9,.128,.021,'wood')
 batch(a);return a
}
function poster(p,x,y,z,w,h,draw){
 box(p,0x503625,x,y,z,w+.164,h+.165,.083,0,'wood')
 return picture(p,art(512,512,draw),x,y,z+.051,w,h)
}
export function lamp(p,x,y,z){
 cyl(p,0x58432d,x,y+.309,z,.044,.615,'metal')
 cyl(p,0x53412c,x,y+.061,z,.211,.071,'metal')
 cyl(p,flat(0xffce83),x,y+.623,z,.293,.348,null,.187)
 glow(p,0xffb453,x,y+.61,z+.23,1.674,.55);light(p,x,y+.67,z+.21,0xffad56,3.9)
}
export function door(p,x,z,num=false){
 let a=group(p,x,0,z)
 for(let s of [-1,1])box(a,brown,1.066*s,1.602,0,.147,3.23,.256,0,'wood')
 box(a,brown,0,3.23,0,2.28,.178,.249,0,'wood')
 box(a,0x17181f,0,1.562,-.108,2.06,3.13,.069)
 let d=group(a,-1,0,0)
 box(d,0x563b2a,1,1.553,0,1.989,3.11,.122,.016,'wood')
 for(let i=0;i<2;i++){
 box(d,0x35251b,1,.785+1.494*i,.065,1.624,1.275,.064,.021,'wood')
 box(d,0x60402a,1,.785+1.494*i,.109,1.527,1.181,.049,.013,'wood')}
 ball(d,0xbb9359,1.782,1.29,.193,.089,.089,.099,'metal')
 if(num)poster(d,1,2.18,.154,.537,.612,g=>{g.fillStyle='#c49c5a';g.fillRect(0,0,512,512);g.font='bold 390px Georgia';g.fillStyle='#241915';g.fillText('6',155,387)})
 batch(d);return d
}
export function mapWall(p,x,y,z){
 poster(p,x,y,z,1.86,1.512,g=>{
 g.fillStyle='#bda777';g.fillRect(0,0,512,512);g.fillStyle='#58674a';g.beginPath()
 for(let j=0;j<100;j++){let a=j*.06283,r=rand(175,208);g.lineTo(256+r*cos(a),256+r*sin(a))}
 g.fill();g.strokeStyle='#dec698';g.lineWidth=9;g.strokeRect(161,142,182,192)
 for(let j=0;j<6;j++){g.fillStyle='#8b4e32';g.fillRect(189,133+j*46,74,41);g.strokeRect(189,133+j*46,74,41)}
 g.beginPath();g.moveTo(329,207);g.lineTo(428,287);g.lineTo(487,305);g.stroke()})
 ring(p,0xc35122,x+1.71,y,z+.106,.434,.093,'cloth')
 for(let j=0;j<4;j++)box(p,cream,x+1.71+cos(PI*j/2)*.432,y+sin(PI*j/2)*.432,z+.109,.201,.179,.202,.043,'cloth')
}
export function flag(p,x=0,y=0,z=0,hanging=false){
 let a=group(p,x,y,z),gs=new T.PlaneGeometry(1.33,.633,26,12)
 let m=new T.MeshPhongMaterial({color:0xff570b,side:T.DoubleSide,specular:0x553321})
 let o=mesh(a,gs,m,0,0,0);o.frustumCulled=false
 function move(t){
 let v=gs.attributes.position
 for(let j=0;j<v.count;j++){
 let u=(j%27)/26,w=Math.floor(j/27)/12-.5
 v.setXYZ(j,u*1.24,.61*w*(.25+.75*S(0,.32,u))+.165*u*sin(t*7-5*u)-u*u*.21,(.027+.119*u)*sin(14*u+2*w-t*6)+.024*cos(w*27))
 }
 v.needsUpdate=true;gs.computeVertexNormals()
 }
 move(0);if(hanging)a.rotation.z=-1.56
 return {a,move}
}
export function room(p,kind){
 const jail=kind==='cell',shed=kind==='shed',back=shed||jail,bed=kind==='bed',home=kind==='home'
 const wall=back?0x726864:home?0xd3c29e:0xbca884
 for(let j=0;j<22;j++){
 let z=-4.1+j*.624
 for(let i=-1;i<=1;i++)box(p,back?0x67584c:j%2?0x886345:0x906944,i*5,-.058,z,4.99,.104,.61,0,back?'plaster':'wood')
 }
 box(p,wall,0,2.55,-4.52,13.67,5.24,.224,0,'plaster')
 for(let s of [-1,1]){
 box(p,wall,s*6.73,2.55,1,.181,5.23,11,0,'plaster')
 for(let j=0;j<4;j++)windowFrame(p,s*6.59,2,-3.21+j*2.78,.971,1.9)
 }
 box(p,0x5c4d40,0,5.22,0,13.63,.199,11,0,'wood')
 for(let j=0;j<6;j++){
 box(p,0x473426,0,5.04,-4+j*1.67,13.4,.256,.264,0,'wood')
 box(p,brown,-6+j*2.4,2.5,-4.31,.192,5,.182,0,'wood')}
 box(p,0x4b382b,0,.15,-4.342,13.6,.3,.176,0,'wood')
 let props={}
 if(back){
 props.door=door(p,0,-4.147)
 let dz=-4.194
 for(let i=0;i<4;i++){
 box(p,flat(jail?0x91beea:0xffebbe),1.998,3.47+i*.141,dz,2.03,.077,.099)
 box(p,0x352e29,1.998,3.535+i*.141,dz+.021,2.131,.087,.173,0,'wood')
 }
 glow(p,jail?0x94bce9:0xffeec1,2,3.68,dz+.26,3.9,.29)
 let lx=-.31,lz=-.144
 cyl(p,iron,lx,4.671,lz,.023,.947)
 cyl(p,0x392f25,lx,4.142,lz,.485,.31,'metal',.136)
 cyl(p,flat(0xffdfac),lx,3.985,lz,.435,.029)
 ball(p,flat(0xfff1c7),lx,3.982,lz,.143,.119,.147)
 glow(p,0xffb56e,lx,3.852,lz+.092,2.66,.43)
 light(p,lx,3.647,lz+.643,0xffbc74,7.53)
 for(let s of [-1,1]){
 for(let j=0;j<4;j++)box(p,iron,s*4.103,.263+j*.917,-3.179,3.311,.091,1,.015,'wood')
 for(let k of [-1,1])box(p,iron,s*4.103+k*1.61,1.58,-2.72,.087,3.16,.091)
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
 let x=s*4.06+i-1,y=.31+j*.92
 box(p,[0x806043,0x6f563d,0x504037][(j+i)%3],x,y+.31,-3.17,.935,.601,.909,.03,'wood')
 box(p,0xb69b75,x,y+.27,-2.705,.219,.113,.021)
 }
 if(jail)for(let j=0;j<5;j++){
 let x=s*rand(2,3.19),z=rand(-2.02,1.6)
 bag(p,x,.34,z,1.4,j%2?0x593c2b:0x30313a).rotation.y=rand(-.7,.7)
 if(j%2)cameraProp(p,x,.829,z)
 }
 }
 }else{
 for(let x of [-4.53,4.53]){windowFrame(p,x,2.3,-4.18,2.5,2.817,true);bush(p,x,0,-3.7,1.56)}
 if(bed){
 props.door=door(p,-1.25,-4.139,true)
 box(p,brown,2.644,.48,-1.671,2.56,.878,4,.052,'wood')
 box(p,0xe5d1ab,2.644,.982,-1.671,2.626,.431,4,.119,'cloth')
 box(p,0x85664e,2.644,1.205,-.43,2.66,.15,1.631,.069,'cloth')
 box(p,0xffedcd,2.633,1.31,-2.993,1.934,.31,.754,.148,'cloth')
 table(p,.573,-2.29,1.29);lamp(p,.808,.936,-2.42)
 cyl(p,0x86afa9,.197,1.131,-1.966,.082,.421);cyl(p,0xdee7e1,.197,1.381,-1.966,.049,.084)
 box(p,0xc49a61,.629,1.04,-1.962,.447,.218,.39,.032)
 }else{
 if(!home){mapWall(p,-1.45,2.413,-4.202);props.flag=flag(p,1.242,2.93,-3.98,true)}
 if(!home)props.door=door(p,2.667,-4.125)
 table(p,-2.217,-2.81,1.641);lamp(p,-2.36,.92,-2.73)
 bush(p,2.37,0,-2.184,1.89)
 if(home)windowFrame(p,0,2.51,-4.291,3.64,3.04,true)
 }
 }
 return props
}
export function ledger(p,x,y,z){
 let a=group(p,x,y,z)
 box(a,0x4d2b1a,0,0,0,1.682,.094,1.123,.022,'wood')
 let paper=art(1024,1280,g=>{
 g.fillStyle='#d9be91';g.fillRect(0,0,1024,1280)
 for(let j=0;j<17000;j++){g.fillStyle='rgba(97,54,22,.1)';g.fillRect(rand(0,1024),rand(0,1280),rand(1,5),rand(1,6))}
 g.strokeStyle='#795b37';g.lineWidth=3;g.fillStyle='#563827';g.font='bold 36px Georgia'
 for(let [x,label] of [[43,'Nama'],[401,'Datang'],[725,'Pulang']]){g.fillText(label,x+18,98);g.fillRect(x,38,3,1180)}
 g.fillRect(968,38,3,1180)
 for(let j=0;j<=14;j++){g.fillRect(43,38+j*84,925,3);if(j===0)continue
 g.font='italic 42px Georgia';g.fillText(['','R. Aditya','Agus','Iwan','S. Putra','Rendi','Bayu','Wahyu','Fauzan','Teguh','Rian','Dian','Rizky','Rio','Bima'][j],72,j*84+91)
 g.fillText((3+j)+' / 08',449,j*84+91)}
 })
 for(let s of [-1,1]){
 box(a,0xd7b78a,s*.399,.087,0,.775,.113,1.051,.024)
 picture(a,paper,s*.399,.146,0,.763,1.034).rotation.x=-PI/2
 }
 let cover=group(a,0,.157,0)
 box(cover,0x503526,.421,.01,0,.854,.058,1.114,.012,'cloth')
 box(cover,0x926936,.421,.044,0,.472,.013,.264)
 batch(a);return {a,cover}
}
