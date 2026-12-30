// balão com "digitando" e o contador de mensagens que cresce; no fim vira coração
const cena=t=>{const z=1+.012*Math.sin(t*1.5),n=Math.round(V([4,7,12,23,38,16,0],.3,1.4)),h=P(5,.4,1),X=540,Y=890;g.translate(X,Y);g.scale(z,z);g.translate(-X,-Y);
 caixa(300,730,480,300,96);g.beginPath();g.moveTo(385,1000);g.lineTo(350,1115);g.lineTo(490,1020);g.closePath();g.fillStyle='#fff';g.fill();
 al(1-h,()=>seq(3).forEach(i=>bola(440+i*100,880-24*Math.max(0,Math.sin(t*3.6-i*.7)),25,'#8d91ab')));
 al(h,()=>{const k=1+.05*Math.sin(t*3);g.translate(X,884);g.scale(k,k);g.beginPath();g.moveTo(0,72);g.bezierCurveTo(-110,-5,-78,-82,-30,-72);g.bezierCurveTo(-8,-68,0,-46,0,-36);g.bezierCurveTo(0,-46,8,-68,30,-72);g.bezierCurveTo(78,-82,110,-5,0,72);g.fillStyle='#d8889a';g.fill()});
 al(Math.min(1,n/3),()=>{const pu=1+.06*V([0,1,0,1,0,0,0],.3,.4);bola(770,740,62*pu,'#c9657c');escreve(n,770,744,58,'U','#fff')})};
