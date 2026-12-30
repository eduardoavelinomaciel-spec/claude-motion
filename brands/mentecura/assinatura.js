// Assinatura da marca: entra quando o texto final some (loopOut), dura T.sig segundos e devolve o vídeo ao começo.
// Cobre a cena com o fundo do próprio vídeo; a cor do traço é a do texto. "duration" já inclui "sig". Vale para qualquer vídeo com "sig" no timeline.json.
// "pronto":true = o vídeo já termina com o emaranhado inteiro na mesma posição; a assinatura só o desfaz.
(()=>{const d=document.createElement('div'),noite=document.getElementById('noite'),cor=getComputedStyle(document.body).color;
d.style.cssText='position:absolute;inset:0;opacity:0;background:'+getComputedStyle(noite||document.body).background;
d.innerHTML=`<canvas width="1080" height="1920" style="position:absolute;left:0;top:0"></canvas><div class="t" style="top:1130px;font:italic 400 92px P;letter-spacing:-1px">mentecura</div>`;
document.body.append(d);const c=d.querySelector('canvas').getContext('2d'),n=d.querySelector('div');
window.quadro=(t,T)=>{const S=T.sig||0,a=T.loopOut,u=t-a;
 render(u<=0?t:Math.max(a,t-S),{...T,duration:T.duration-S});if(!S)return;
 d.style.opacity=Math.min(p(t,a-.4,.4),1-p(t,a+S+.3,.6));c.clearRect(0,0,1080,1920);n.style.opacity=0;if(u<(T.pronto?-.4:0)||u>S+.6)return;const f=1-p(u,S,.5);d.querySelector('canvas').style.opacity=f;
 const m=c1((u-1.45)/1.85);RABISCO(c,{x:540,y:890,s:120-30*m,w:.19,m,rev:T.pronto?1:p(u,0,1.35),cor,fase:Math.max(0,u-1.45)*.8});
 n.style.opacity=p(u,2.35,.8)*f};
const c1=x=>Math.max(0,Math.min(1,x));
})();
