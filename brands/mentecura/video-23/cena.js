// a nuvem sem nome chove; com nome, clareia e passa
const cena=t=>{const ch=V([1,.95,.9,.85,.35,.1,0]),k=P(4,.3,1.6),sa=P(6,.2,2.6),X=540+12*Math.sin(t*.7)+150*sa,Y=860;
 al(P(5,.2,1.8),()=>{luz(430,790,330,.5,'255,236,190');bola(430,790,112,'#fff0c9')});
 seq(26).forEach(i=>{const v=((t*(.8+.4*acaso(i))+acaso(i+30))%1+1)%1,x=X-210+420*acaso(i+60);al(ch*Math.sin(Math.PI*v)*.85,()=>traco([[x,970+260*v],[x-7,1004+260*v]],6))});
 const f=`rgb(${[205,250].map((a,_)=>a)[k>.99?1:0]&&Math.round(mix(214,255,k))},${Math.round(mix(222,255,k))},${Math.round(mix(230,255,k))})`;[[-165,35,92],[-70,-40,125],[70,-62,140],[175,20,105],[0,45,115]].forEach(([x,y,r])=>bola(X+x,Y+y,r,f));caixa(X-215,Y+10,450,126,63,f);
 [['?',0,120,'P'],['cansaço',1,66,'M'],['saudade',2,66,'M'],['medo',3,66,'M']].forEach(([s,b,z,w])=>al(no(b),()=>escreve(s,X+8,Y+22,z,w,'#64798a')))};
