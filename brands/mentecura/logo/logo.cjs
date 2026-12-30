// node logo/logo.cjs → logo.png (foto de perfil), logo-transparente.png, etapas.png (conferência)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:760}});p.on('pageerror',e=>console.error(e.message));await p.goto('file://'+__dirname+'/logo.html');
const get=(f,x)=>p.evaluate(([f,x])=>logo(f,x),[f,x]);const sv=(d,n)=>fs.writeFileSync(__dirname+'/'+n,Buffer.from(d.split(',')[1],'base64'));
const L=await get(true,{});sv(L,'logo.png');sv(await get(false,{}),'logo-transparente.png');
const E=[];for(const m of [0,.3,.45,.55,.65,.75,1])E.push(await get(true,{m,x:540,s:105}));
const i=(d,s)=>`<img src="${d}" style="width:${s}px;border-radius:50%">`;
await p.setContent(`<body style="margin:0;background:#f7f2ee;display:flex;flex-wrap:wrap;gap:20px;align-items:center;padding:20px">${i(L,400)}<div style="background:#0c1014;padding:20px;border-radius:16px">${i(L,150)} ${i(L,64)}</div><div style="width:100%;display:flex;gap:8px">${E.map(d=>i(d,195)).join('')}</div>`);
await p.waitForTimeout(200);await p.screenshot({path:process.argv[2]});await b.close()})()
