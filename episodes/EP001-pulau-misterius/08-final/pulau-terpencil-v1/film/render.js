import {T,V,add,group,PI,sin,cos,mix,rand,flat,glow,ball} from './core.js'
const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(31,16/9,.049,160)
const bounce=add(scene,new T.DirectionalLight(0xffe4cb));bounce.position.set(-3.5,3.1,6)
const hemi=add(scene,new T.HemisphereLight()),key=add(scene,new T.DirectionalLight()),rim=add(scene,new T.DirectionalLight())
key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.013;key.shadow.bias=-.00032
Object.assign(key.shadow.camera,{near:.1,far:46,top:8,bottom:-8,left:-8,right:8});key.shadow.camera.updateProjectionMatrix()
const rt=new T.WebGLRenderTarget(960,540,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(960,540)})
const post=new T.Scene(),pc=new T.OrthographicCamera(-1,1,1,-1,0,1)
const U={};for(let [k,v] of Object.entries({image:rt.texture,depth:rt.depthTexture,focus:4,aperture:.4,fade:1,clock:0,blur:0,grade:0,expVal:1,tape:0,res:new T.Vector2(960,540)}))U[k]={value:v}
post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,
 vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;
 uniform sampler2D image,depth;
 uniform float focus,aperture,fade,clock,blur,grade,expVal,tape;
 uniform vec2 res;
 float dist(vec2 q){float d=texture2D(depth,q).x;return .049*160./(160.-d*159.951);}
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
 float z=dist(v);vec2 px=1./res;
 float coc=min(.018,aperture*abs(1.-focus/z)*.011+blur*.015);
 vec3 base=texture2D(image,v).rgb,col=base,bloom=vec3(0.);
 float ao=0.,weight=1.;
 mat2 rot=mat2(-.7374,.6755,-.6755,-.7374);
 vec2 dir=vec2(1.,0.);
 float radius=.061/max(z,.5);
 for(int i=0;i<14;i++){
 dir=rot*dir;float f=(float(i)+.5)/14.;
 vec2 d=dir*vec2(.5625,1.)*sqrt(f);
 vec2 off=d*max(coc,.77*px.y);
 float w=1.-.88*smoothstep(.12,.7,z-dist(v+off))*step(focus,z);
 col+=w*texture2D(image,v+off).rgb;weight+=w;
 vec3 b=texture2D(image,v+d*.022).rgb;
 bloom+=max(b-.74,0.);
 float delta=z-dist(v+d*radius);
 ao+=smoothstep(.012,.062,delta)*(1.-smoothstep(.07,.39,delta));
 }
 col=col/weight*(1.-.047*ao)+bloom*.012;
 vec2 r=v-.5;
 col*=expVal*(1.-.99*dot(r,r));
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);
 col=mix(vec3(dot(col,vec3(.2126,.7152,.0722))),col,1.03-.24*tape);
 col+=vec3(.006,.016,.026)*(1.-col.r)*(.5+.16*grade);
 col*=vec3(1.025,1.,.966);
 col=pow(max(vec3(.0),col),vec3(.4545));
 col+=(hash(gl_FragCoord.xy+floor(clock*24.))-.5)*.021;
 col*=1.-.06*tape*sin(v.y*1050.);
 gl_FragColor=vec4(col*fade,1.);
 }` })))
export function resize(w){let h=Math.round(w*9/16);renderer.setSize(w,h,false);rt.setSize(w,h);U.res.value.set(w,h)}
// Shoot the in-world playback before the main camera. It shares the GPU
// context, but has its own lens, lighting and depth buffer.
export function recordTo(target,room,camera){
 const prev=renderer.getRenderTarget()
 renderer.setRenderTarget(target)
 try{renderer.render(room,camera)}finally{renderer.setRenderTarget(prev)}
}
export function lighting(mode){
 const [sky,ground,ambient,sun,intensity,side,accent,strength,fog,density,exposure]=({
 day:[0xcce6ff,0xffd49f,1.56,0xffefce,3.05,1,0xffe6ae,2.05,0xc1deef,.019,.78],
 dusk:[0xffe2cc,0xf1a574,1.28,0xffc17b,2.66,-1,0xffaf61,4,0xf4b184,.037,.77],
 dawn:[0xcedcf6,0xffb172,1.25,0xffc789,2.64,-1,0xffbd78,4.6,0xeeba8f,.029,.81],
 hook:[0xadcce3,0xb7aa96,1.21,0xffddb0,2.1,1,0xffe4aa,2.9,0x9caebb,.023,.78],
 night:[0x7ca8ed,0x596081,.49,0x8abbff,.54,1,0x699bfb,1.45,0x173152,.067,.72],
 inside:[0xffdcba,0xc59071,.85,0xffd8a7,2.15,1,0xffdfaa,2.61,0xc49d76,.042,.89],
 lobby:[0xa8bdda,0xc99d80,.67,0xffd59d,1.57,1,0xffc479,2.68,0x9d7e64,.048,.86],
 cell:[0x93add0,0xb58b77,.61,0xffdfbc,1.02,-1,0x9abbff,2.68,0x63554f,.047,.97],
 dark:[0x7f98be,0x846c63,.44,0xffcf9b,.68,-1,0x83b5ff,2.33,0x48404a,.046,.95]
 })[mode]
 const room=['inside','lobby','cell','dark'].includes(mode)
 bounce.intensity=room?(mode==='inside'?1.51:mode==='dark'?.79:1.07):.48
 bounce.color.set(mode==='dark'?0xffdcc2:room?0xffebda:0xcadfff)
 key.castShadow=true
 hemi.color.set(sky);hemi.groundColor.set(ground);hemi.intensity=ambient
 key.color.set(sun);key.position.set(7*side,room?4:9,room?7:5);key.intensity=intensity
 rim.color.set(accent);rim.position.set(-6*side,room?3:4,-7);rim.intensity=strength
 scene.fog=new T.FogExp2(fog,density);scene.background=new T.Color(fog)
 U.grade.value=mode==='dark'||mode==='cell'?1:0;U.expVal.value=exposure
}
export function shoot(t,eye,at,opt={}){
 const {focus,blur=0,fade=1,roll=0,aperture=.56,tape=0,fov=31}=opt
 cam.position.set(...eye);cam.lookAt(...at);cam.rotateZ(roll);cam.fov=fov;cam.updateProjectionMatrix()
 U.clock.value=t;U.focus.value=focus??cam.position.distanceTo(V(...at));U.fade.value=fade;U.blur.value=blur;U.aperture.value=aperture;U.tape.value=tape
 renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(post,pc)
}
