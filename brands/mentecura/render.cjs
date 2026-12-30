// node render.cjs post-02 | node render.cjs video-01 [--sheet]
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync:x}=require('child_process');
const n=process.argv[2],d=__dirname+'/'+n,vid=n.startsWith('video');
(async()=>{const b=await chromium.launch();const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:vid?1920:1350}});p.on('pageerror',e=>console.error(e.message));await p.goto(`file://${d}/${vid?'video':'post'}.html`);await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));if(vid){await p.addScriptTag({path:__dirname+'/rabisco.js'});await p.addScriptTag({path:__dirname+'/assinatura.js'})}return p};
if(!vid){await (await open()).screenshot({path:`${d}/${n}.png`});return b.close()}
const T=JSON.parse(fs.readFileSync(d+'/timeline.json')),D=T.duration,tmp=process.env.TMP_FRAMES;fs.mkdirSync(tmp,{recursive:true});
const ts=process.argv[3]?(process.argv[4]?process.argv[4].split(',').map(Number):Array.from({length:21},(_,i)=>i*(D-.04)/20)):Array.from({length:D*T.fps},(_,i)=>i/T.fps);
let i=0;await Promise.all([0,1,2,3].map(async()=>{const p=await open();while(i<ts.length){const j=i++;await p.evaluate(([t,T])=>quadro(t,T),[ts[j],T]);await p.screenshot({path:`${tmp}/${String(j).padStart(4,'0')}.jpg`,type:"jpeg",quality:97})}}));await b.close();
if(process.argv[3])x('ffmpeg',['-y','-v','error','-i',tmp+'/%04d.jpg','-vf','scale=270:-1,tile=7x3:padding=6','-frames:v','1',tmp+'/sheet.png']);
else x('ffmpeg',['-y','-v','error','-framerate',''+T.fps,'-i',tmp+'/%04d.jpg','-i',d+'/som.wav','-vf','noise=alls=2:allf=t,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',`${d}/${n}.mp4`]);
})()
