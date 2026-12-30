// um "e se" puxa outro: galhos que se abrem e depois recolhem até sobrar um ponto
const cena=t=>{const G=V([4.9,1.5,3,4.2,5,2.4,0]),X=540,Y=905;
 const ramo=(x,y,a,L,n,id)=>{const q=c(G-n);if(q<=0)return;const a2=a+.05*Math.sin(t*1.3+id),x2=x+L*q*Math.cos(a2),y2=y+L*q*Math.sin(a2)*.92;traco([[x,y],[x2,y2]],8-n*1.25);
  if(n>=4){bola(x2,y2,6*q);return}ramo(x2,y2,a+.42+.2*acaso(id),L*.8,n+1,id*2+1);ramo(x2,y2,a-.42-.2*acaso(id+5),L*.8,n+1,id*2+2)};
 seq(5).forEach(i=>ramo(X,Y,-Math.PI/2+i*TAU/5+.3,92,0,i*50+3));
 const z=P(6,.2,1.4);luz(X,Y,300*z,.45*z);bola(X,Y,mix(30,92,z)*(1+.03*Math.sin(t*1.6)));
 [['e se?',245,700,1],['e se?',850,745,2],['e se?',230,1120,3],['e se?',860,1105,3]].forEach(([s,x,y,k])=>al(Math.max(t<T0.beats[1]?1-P(1,-.4,.4):0,P(k,.5,.6)*(1-P(5,0,.6))),()=>{g.lineWidth=14;g.strokeStyle='#8176b2';g.lineJoin='round';g.font='46px M';g.textAlign='center';g.textBaseline='middle';g.strokeText(s,x,y);escreve(s,x,y)}))};
