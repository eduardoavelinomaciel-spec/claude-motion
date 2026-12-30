// anel que esvazia em 15 segundos
const cena=t=>{const B=T0.beats,X=540,Y=900,k=t<B[1]?1:Math.max(0,1-(t-B[1])/15),r=170+14*Math.sin(t*TAU/7.5),cheio=P(4,.3,1.4);luz(X,Y,r*1.75,.8,'255,250,244');bola(X,Y,mix(r,215,cheio),'#fffaf3');
 al(.16,()=>{g.beginPath();g.arc(X,Y,275,0,TAU);g.lineWidth=12;g.strokeStyle=T0.tinta;g.stroke()});if(k>.001){g.beginPath();g.arc(X,Y,275,-Math.PI/2,-Math.PI/2+TAU*k);g.lineWidth=12;g.lineCap='round';g.strokeStyle='#b9785a';g.stroke()}
 al(cheio,()=>{const q=Math.max(.001,cheio);g.beginPath();[[455,905],[515,962],[632,842]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](mix(540,x,q),mix(900,y,q)));g.lineWidth=20;g.lineCap=g.lineJoin='round';g.strokeStyle='#b9785a';g.stroke()})};
