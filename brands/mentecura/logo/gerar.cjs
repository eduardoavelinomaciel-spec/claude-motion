// node logo/gerar.cjs → opções em PNG (1080×1080) e folha comparativa
const {chromium}=require('playwright'),fs=require('fs');
// nó: elipses que giram e saem, sem quina, numa onda que se acalma
const cx=150,cy=186,V=3;let no='';for(let i=0;i<=360;i++){const u=i/360,t=Math.PI/2+(1-u)*V*2*Math.PI,f=(1-u)*Math.PI*1.22,k=1-.06*Math.sin(u*9),x=88*k*Math.cos(t),y=36*k*Math.sin(t);no+=(i?'L':'M')+(cx+x*Math.cos(f)-y*Math.sin(f)).toFixed(2)+' '+(cy+x*Math.sin(f)+y*Math.cos(f)).toFixed(2)}
no+='C200 222 214 192 246 192S282 222 310 222S332 212 350 212';
const g=(id,a,b)=>`<linearGradient id="${id}" x2=".6" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const L={
 A:{n:'Do nó à calma',bg:['#7fa9d0','#b0a0ca'],s:`<path d="${no}" fill="none" stroke="#fff" stroke-width="14.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(-9 6)"/>`},
 B:{n:'Mente que brota',bg:['#8fb8a6','#6f9fae'],s:`<g fill="#fff"><path id="f" d="M192 268C104 266 62 200 84 112C160 128 204 180 192 268Z"/><use href="#f" transform="matrix(-1 0 0 1 400 0)"/></g><g fill="none" stroke="#7fabaa" stroke-width="9" stroke-linecap="round"><path d="M170 236C158 202 140 176 118 154M230 236C242 202 260 176 282 154"/></g><path d="M200 281V318" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`},
 C:{n:'Letra da marca',bg:['#c3b0d6','#a893c4'],s:`<text x="188" y="262" text-anchor="middle" style="font:italic 500 270px P" fill="#fff">m</text><circle cx="310" cy="250" r="15" fill="#fff"/>`}};
const svg=(k,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 400 400"><defs>${g('g'+k,...L[k].bg)}</defs><rect width="400" height="400" fill="url(#g${k})"/>${L[k].s}</svg>`;
const css=`<base href="file://${__dirname}/"><meta charset="utf-8"><link rel="stylesheet" href="../estilo.css"><style>.r{border-radius:50%;overflow:hidden;display:inline-block;line-height:0}</style>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});
const shot=async(h,f,w,hh)=>{fs.writeFileSync(__dirname+'/.t.html',h);await p.setViewportSize({width:w,height:hh});await p.goto('file://'+__dirname+'/.t.html');await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await p.screenshot({path:__dirname+'/'+f})};
for(const k in L)await shot(css+svg(k,1080),`opcao-${k}.png`,1080,1080);
const at='<img src="../avatar.jpg" style="width:100%;height:100%">';
const cel=(t,big,sm)=>`<div style="width:340px;text-align:center"><div class="r" style="width:300px;height:300px">${big}</div><div style="font:600 34px U;margin:26px 0 20px">${t}</div><div style="background:#0c1014;border-radius:18px;padding:18px 22px;display:flex;align-items:center;gap:16px"><div class="r" style="width:64px;height:64px;flex:none">${sm}</div><span style="font:600 27px U;color:#fff">mentecura</span></div></div>`;
await shot(css+`<body style="background:#f7f2ee;color:#4a4a55;width:1520px;height:640px;display:flex;justify-content:center;gap:24px;align-items:center">${cel('Atual',at,at)}${Object.keys(L).map(k=>cel(k+'. '+L[k].n,svg(k,300),svg(k,64))).join('')}</body>`,'opcoes.png',1520,640);
fs.unlinkSync(__dirname+'/.t.html');await b.close()})()
