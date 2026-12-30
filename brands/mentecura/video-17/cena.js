// cacto: os espinhos crescem, depois recolhem e nasce uma flor
const cena=t=>{const e=V([.9,.55,.85,1.15,1,.35,.12]),ink='#fff7ea',sc=1+.006*Math.sin(t*1.4);g.translate(540,1230);g.scale(sc,sc);g.rotate(.012*Math.sin(t*1.1));g.translate(-540,-1230);
 const corpo=(pts,w)=>traco(pts,w,ink),esp=(x,y,a)=>traco([[x,y],[x+46*e*Math.cos(a),y+46*e*Math.sin(a)]],5,'#fff');
 seq(6).forEach(i=>{esp(462,760+i*62,Math.PI+.25);esp(618,745+i*62,-.25)});[[-2.5],[-2],[-1.57],[-1.1],[-.64]].forEach(([a])=>esp(540+78*Math.cos(a),700+78*Math.sin(a),a));
 [[330,860,Math.PI],[330,915,Math.PI+.2],[750,800,0],[750,850,-.2],[361,800,-1.8],[719,742,-1.3]].forEach(q=>esp(...q));
 corpo([[540,700],[540,1100]],156);corpo([[540,985],[420,985],[362,955],[362,850]],64);corpo([[540,925],[660,925],[718,895],[718,790]],64);
 al(.3,()=>[505,540,575].forEach(x=>traco([[x,690],[x,1090]],4,'#a57c45')));
 g.beginPath();g.moveTo(425,1085);g.lineTo(655,1085);g.lineTo(625,1235);g.lineTo(455,1235);g.closePath();g.fillStyle='#8a6232';g.fill();caixa(408,1060,264,48,12,'#97703d');
 const f=P(5,.5,1.6);if(f>0){g.translate(540,622);g.scale(f,f);g.rotate(.5*(1-f));seq(7).forEach(i=>{const a=i*TAU/7;g.beginPath();g.ellipse(36*Math.cos(a),36*Math.sin(a),30,19,a,0,TAU);g.fillStyle='#f3b6a8';g.fill()});bola(0,0,20,'#ffe9b8')}};
