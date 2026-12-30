const {chromium}=require('playwright')
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url')
const {execFileSync}=require('child_process')
const render=process.argv[2]==='film'
const work=fs.mkdtempSync(path.join(__dirname,'render-'))
const root=path.dirname(__dirname)
const temp=name=>path.join(work,name)
const ff=(...args)=>execFileSync(process.env.FFMPEG||'ffmpeg',['-nostdin','-v','error',...args],{stdio:'inherit'})
async function run(){
 require('esbuild').buildSync({entryPoints:[path.join(__dirname,render?'encoder.js':'export-rig.js')],bundle:true,outfile:temp('code.js')})
 fs.writeFileSync(temp('lokal.html'),'<canvas></canvas><script src="code.js"></script>')
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 try{
 const p=await browser.newPage()
 p.on('console',m=>console.log(m.text()))
 await p.goto(pathToFileURL(temp('lokal.html')).href)
 if(render){
 const width=Number(process.env.WIDTH||1920),fps=24
 if(![960,1280,1920].includes(width))throw Error('WIDTH harus 960, 1280, atau 1920')
 const raw=temp('film.h264')
 await p.exposeFunction('save',str=>fs.appendFileSync(raw,Buffer.from(str,'base64')))
 await p.evaluate(([w,f,end])=>window.movie(w,f,0,Math.ceil(end*f)),[width,fps,require('./cuts.json').at(-1)])
 const mix=path.join(root,'Suara','Campuran.m4a')
 const stereo=fs.existsSync(mix)
 ff('-framerate',String(fps),'-f','h264','-i',raw,'-i',stereo?mix:path.join(__dirname,'Narasi.wav'),
    '-f','ffmetadata','-i',path.join(__dirname,'bab.txt'),'-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2',
    '-metadata:s:a:0','language=ind','-c:v','copy',...(stereo?['-c:a','copy']:['-c:a','aac','-b:a','128k']),
    '-video_track_timescale',String(fps),'-movflags','+faststart',temp('Pulau Terpencil.mp4'))
 }else{
 let names=['Aku','Damar','Bima_Terjebak','Bapak_Pengantar','Awak_Kapal','Kapten','Penyidik','Bima_Sebelum']
 for(let i=0;i<names.length;i++){
 const data=await p.evaluate(i=>window.exportRig(i),i)
 fs.writeFileSync(temp(names[i]+'.glb'),Buffer.from(data,'base64'))
 }
 }
 console.log(work)
 }finally{await browser.close()}
}
run().catch(err=>{console.error(err);process.exitCode=1})
