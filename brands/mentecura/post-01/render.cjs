const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+'/post.html');await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('li')].map(l=>l.offsetHeight)+' | '+document.querySelector('ol').getBoundingClientRect().bottom+' '+document.querySelector('.q').getBoundingClientRect().top));
await p.screenshot({path:__dirname+'/post-01.png'});await b.close()})()
