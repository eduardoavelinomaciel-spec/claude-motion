// ajudas comuns dos vídeos a partir do 03
const $=i=>document.getElementById(i),c=x=>Math.max(0,Math.min(1,x)),s=x=>{x=c(x);return x*x*(3-2*x)},p=(t,a,d)=>s((t-a)/d);
// aparece em a, some terminando em b
const span=(t,a,b)=>Math.min(p(t,a,.7),1-p(t,b-.45,.4));
const hook=(t,T)=>Math.max(1-p(t,T.hookOut-.3,.6),p(t,T.loopOut,T.duration-T.loopOut));
