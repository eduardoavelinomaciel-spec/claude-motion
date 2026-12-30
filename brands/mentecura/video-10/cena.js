// rede: cada cobrança pesa e a rede afunda; quando elas caem, a rede balança leve
const cena=t=>{const sag=V([190,250,310,370,390,230,190]),bal=mix(6,26,P(5))*Math.sin(t*1.5),y=u=>680+4*sag*u*(1-u),x=u=>170+740*u+bal*4*u*(1-u);
 traco([[170,650],[170,1230]],10);traco([[910,650],[910,1230]],10);traco(seq(41).map(i=>[x(i/40),y(i/40)]),9);
 bola(x(.5),y(.5)-74,68);
 [['a louça',.12,1],['o e-mail',.88,2],['eu devia…',.5,3]].forEach(([s,u,k],i)=>{const q=P(k,.4,.6),cai=P(5,i*.15,.9),yy=(u==.5?y(u)-190:y(u)-46);
  al(q*(1-cai),()=>{g.translate(x(u)+(u<.3?40:u>.7?-40:0),yy-90*(1-q)+330*cai);g.rotate((u<.3?.35:u>.7?-.35:0)*(1-cai));escreve(s,0,0,44)})})};
