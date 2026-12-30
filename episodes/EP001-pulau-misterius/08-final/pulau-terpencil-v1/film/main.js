import {T,group,box,add,dispose,PI,sin,cos,min,max,shade,cyl,flat} from './core.js'
import {frame,cuts} from './director.js'
import {cast} from './cast.js'
import {scene,resize,shoot,lighting} from './render.js'
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),vo=$('vo'),scrub=$('scrub'),stage=$('stage')
const chapters=['Hook & kedatangan','Resor yang terlalu siap','Petunjuk pertama','Bima di bangunan belakang','Janji jemput yang kosong','Bukti di kamera kamar 6','Rencana dan jebakan','Ruangan tahanan','Ujian pilihan Damar','Kesempatan terakhir','Perlawanan dan pelarian','Pilihan untuk kembali','Kapal melihat mereka','Pulang bersama']
const names=['Aku','Damar','Bima · terjebak','Bapak Pengantar','Awak Kapal','Kapten','Penyidik','Bima · sebelum']
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(v=>String(v).padStart(2,'0')).join(':')
chapters.forEach((txt,i)=>$('chapter').add(new Option(String(i+1).padStart(2,'0')+'   '+txt,i)))
names.forEach((txt,i)=>$('who').add(new Option(txt,i)))
let rig=false,drag=false,shot=0,last=-1,scroll=0,time=0,idle,stored=[],rigset,model,helper,turn=false,freeze=false,az=.257,alt=.13,radius=5.173
function sceneTime(t){
 frame(t)
 shot=cuts.findLastIndex(c=>c<=t);shot=Math.min(83,shot)
 $('clock').textContent=clock(t)+' / 13:26'
 $('chapter').selectedIndex=Math.floor(shot/6)
 $('info').textContent='Adegan '+String(shot+1).padStart(2,'0')+' / 084'
 scrub.value=t
}
function seek(t){if(rig)return;vo.currentTime=Math.max(0,Math.min(t,805.8));sceneTime(vo.currentTime);last=vo.currentTime}
async function toggle(){
 if(rig)return
 if(!vo.paused){vo.pause();return}
 if(vo.currentTime>=805.79)seek(0)
 try{await vo.play()}catch(e){$('message').textContent='Narasi tidak dapat diputar. Pastikan film/Narasi.wav tetap ada di folder proyek.'}
}
vo.onplay=()=>$('play').textContent='Jeda'
vo.onpause=()=>$('play').textContent='Putar'
vo.onended=()=>{$('play').textContent='Ulangi';sceneTime(805.805)}
scrub.oninput=()=>seek(+scrub.value)
$('play').onclick=toggle
$('prev').onclick=()=>seek(cuts[max(0,shot-1)]+.012)
$('next').onclick=()=>seek(cuts[min(83,shot+1)]+.012)
$('chapter').onchange=()=>seek(cuts[6*$('chapter').selectedIndex]+.016)
$('quality').onchange=()=>{resize(+$('quality').value);sceneTime(vo.currentTime||6.75)}
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await stage.requestFullscreen()}
function reveal(){clearTimeout(idle);stage.classList.remove('hide');idle=setTimeout(()=>{if(!vo.paused)stage.classList.add('hide')},2600)}
document.onfullscreenchange=()=>{
 if(document.fullscreenElement){stage.append($('controls'));$('full').textContent='Keluar';reveal()}
 else{stage.after($('controls'));$('full').textContent='Layar penuh'}
}
stage.onpointermove=reveal
canvas.onclick=toggle
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT')return
 if(e.code==='Space'){e.preventDefault();if(rig)$('freeze').click();else toggle()}
 if(!rig&&e.target!==scrub){
 if(e.key==='ArrowRight')seek(vo.currentTime+5)
 if(e.key==='ArrowLeft')seek(vo.currentTime-5)
 if(e.code==='KeyF')$('full').click()
 }
})
function select(){
 if(model){dispose(model.root);dispose(helper)}
 let i=+$('who').value
 model=cast(rigset,i===7?2:i,i===7)
 helper=new T.SkeletonHelper(model.root)
 helper.material.depthTest=false;helper.material.depthWrite=false;helper.material.transparent=true;helper.renderOrder=100
 rigset.add(helper)
}
function rigFrame(dt){
 if(!freeze)time+=dt
 if(turn)az+=dt*.584
 const pose=$('pose').selectedIndex
 model.act(time,[{smile:.31},{walk:1},{walk:1,run:1},{talk:1,gesture:1,look:.22,smile:.51},{wave:1,smile:1},{fear:1,strain:.32,lean:.08,look:sin(time*2)*.55},{sit:1}][pose])
 helper.visible=$('bones').checked
 rigset.userData.stool.visible=pose===6
 shoot(time,[radius*sin(az)*cos(alt),1.342+radius*sin(alt),radius*cos(az)*cos(alt)],[0,1.344,0],{aperture:.1,fov:34})
}
function mode(on){
 if(rig===on)return
 rig=on;vo.pause()
 $('film').classList.toggle('on',!rig);$('rig').classList.toggle('on',rig)
 $('controls').hidden=rig;$('model').hidden=!rig;canvas.style.cursor=rig?'grab':'pointer'
 if(on){
 stored=scene.children.filter(o=>!o.isLight&&o.visible);stored.forEach(o=>o.visible=false)
 lighting('day');scene.background=new T.Color(0x313b42);scene.fog=new T.FogExp2(0x313b42,.059)
 rigset=group(scene)
 cyl(rigset,0x5a6063,0,-.105,0,2.1,.207,'plain',2.062,80)
 cyl(rigset,0x232932,0,-.219,0,24,.109,'plain',24,80)
 rigset.userData.stool=box(rigset,0x504639,0,.223,-.11,1.12,.464,.777,.041,'wood')
 select();rigFrame(0)
 }else{
 dispose(rigset);model=helper=null;stored.forEach(o=>o.visible=true)
 restore();sceneTime(vo.currentTime||6.75)
 }
}
import {restore} from './director.js'
$('who').onchange=select
$('rig').onclick=()=>mode(true);$('film').onclick=()=>mode(false)
$('turn').onclick=()=>{turn=!turn;$('turn').classList.toggle('on',turn)}
$('freeze').onclick=()=>{freeze=!freeze;$('freeze').textContent=freeze?'Lanjut':'Jeda'}
canvas.onpointerdown=e=>{if(!rig)return;drag=true;canvas.setPointerCapture(e.pointerId);if(turn)$('turn').click()}
canvas.onpointerup=canvas.onpointercancel=()=>drag=false
canvas.onpointermove=e=>{if(drag){az-=e.movementX*.011;alt=min(1.13,max(-.246,alt+e.movementY*.01))}}
canvas.onwheel=e=>{if(!rig)return;e.preventDefault();radius=min(9,max(2.3,radius+e.deltaY*.003))}
let stamp=0
function loop(ms){
 if(rig)rigFrame(min(.05,(ms-stamp)/1000))
 else if(!vo.paused&&Math.abs(vo.currentTime-last)>.027){last=vo.currentTime;sceneTime(last)}
 stamp=ms;requestAnimationFrame(loop)
}
window.frame=frame
resize(+$('quality').value);sceneTime(6.75);scrub.value=0;$('clock').textContent='00:00 / 13:26'
$('message').textContent=''
requestAnimationFrame(loop)
