// Base dos Reels a partir do video-10: textos, fundo e volta ao começo saem do timeline.json; cada vídeo só traz cena(t) em cena.js.
// beats[k] = início do texto k (0 = gancho). A cena é desenhada com t<0 na volta, então ela reaparece no estado do gancho.
let T0,t0=0,g,EL;const TAU=2*Math.PI,mix=(a,b,k)=>a+(b-a)*k;
const P=(k,o=.25,d=1)=>p(t0,T0.beats[k]+o,d);                                   // progresso da entrada do texto k
const V=(v,o=.25,d=1)=>v.reduce((a,x,k)=>k?a+(x-v[k-1])*P(k,o,d):x,0);           // um valor por texto, com passagem suave
const no=k=>Math.min(k?P(k,.2,.6):1,k+1<T0.beats.length?1-P(k+1,-.35,.4):1);     // visível só durante o texto k
const al=(a,f)=>{if(a<=.002)return;g.save();g.globalAlpha*=Math.min(1,a);f();g.restore()};
const bola=(x,y,r,f)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fillStyle=f||T0.tinta;g.fill()};
const luz=(x,y,r,a,f='255,246,232')=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${f},${a})`);q.addColorStop(.6,`rgba(${f},${a*.3})`);q.addColorStop(1,`rgba(${f},0)`);bola(x,y,r,q)};
const traco=(pts,w=6,f)=>{g.beginPath();pts.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=f||T0.tinta;g.stroke()};
const caixa=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f||T0.tinta;g.fill()};
const escreve=(s,x,y,z=46,f='M',cor)=>{g.font=`${z}px ${f}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=cor||T0.tinta;g.fillText(s,x,y)};
const seq=n=>Array.from({length:n},(_,i)=>i),acaso=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function monta(T){
 T0=T;const c=document.createElement('canvas');c.width=1080;c.height=1920;c.style.cssText='position:absolute;left:0;top:0';document.body.prepend(c);g=c.getContext('2d');
 const novo=(cl,h)=>{const e=document.createElement('div');e.className='t '+cl;e.innerHTML=h;document.body.append(e);return e};
 const cabe=(e,z)=>{const r=document.createRange();r.selectNodeContents(e);const w=r.getBoundingClientRect().width;if(w>940)z*=940/w;e.style.fontSize=z+'px'};
 EL={x:T.textos.map(([a,i])=>{const e=novo('h',`<span>${a}</span><i>${i}</i>`);e.style.top='320px';e.style.whiteSpace='nowrap';e.querySelector('i').style.fontSize='106px';cabe(e.querySelector('span'),68);cabe(e.querySelector('i'),106);return e}),
  cta:novo('',`<span class="sub">${T.cta[0]}<br><b>${T.cta[1]}</b></span>`),at:novo('arroba','@mentecura')};EL.cta.style.top='1330px'}
function render(t,T){
 if(!T0)monta(T);T0=T;const B=T.beats,n=B.length-1,fim=t>=T.loopOut,sai=1-p(t,T.loopOut-.45,.4),volta=p(t,T.loopOut,T.duration-T.loopOut),at=fim?volta:sai;
 EL.x.forEach((e,k)=>e.style.opacity=!k?hook(t,T):k<n?span(t,B[k],B[k+1]):Math.min(p(t,B[n],.8),sai));
 EL.cta.style.opacity=Math.min(p(t,T.ctaT,.8),sai);EL.at.style.opacity=.9*at;
 t0=fim?t-T.duration:t;g.clearRect(0,0,1080,1920);g.canvas.style.opacity=at;g.save();cena(t0);g.restore();
}
