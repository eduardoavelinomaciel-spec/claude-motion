// um ponto percorre o quadrado, um lado para cada tempo
const cena=t=>{const B=T0.beats,x0=320,y0=680,L=440,u=Math.max(0,Math.min(4,(t-B[1])/4)),q=v=>{v=((v%4)+4)%4;const k=Math.floor(v),f=v-k;return[[x0,y0+L*(1-f)],[x0+L*f,y0],[x0+L,y0+L*f],[x0+L*(1-f),y0+L]][k]};
 al(.35,()=>{g.beginPath();g.roundRect(x0,y0,L,L,6);g.lineWidth=8;g.strokeStyle='#fff';g.stroke()});
 const ini=t<B[1],cheio=ini?1-P(1,-.6,.5):0;if(cheio)al(cheio,()=>traco(seq(161).map(i=>q(i/40)),12));
 if(!ini)traco(seq(121).map(i=>q(Math.min(3.9999,u*i/120))),12);
 const pul=u<1?u:u<2?1:u<3?3-u:0,r=ini?.35:u>=4?.5+.12*Math.sin((t-B[5])*1.4):pul;luz(540,900,120+130*r,.42);
 const [px,py]=ini?q(0):q(Math.min(3.9999,u));bola(px,py,26);luz(px,py,70,.5);
 if(!ini&&u<4){const f=(t-B[1])%4,n=Math.floor(f%4)+1,h=f%1;al(Math.min(1,h*5,(1-h)*6),()=>escreve(n,540,905,170,'P'))}};
