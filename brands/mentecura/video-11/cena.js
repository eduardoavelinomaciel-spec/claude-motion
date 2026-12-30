// círculo que vai sendo levado aos pedaços; o limite aparece e o protege
const cena=t=>{const r=V([185,150,115,75,130,170,195]),L=P(4,.3,1.4),X=540,Y=900;luz(X,Y,r*2,.3*L);
 seq(16).forEach(i=>{const lado=i%2?0:Math.PI,a=lado+(acaso(i)-.5)*1.5,u=((t*.22+acaso(i+40))%1+1)%1,lim=mix(r*.75,300,L),d=mix(520,lim,u*u*(3-2*u)),z=Math.sin(Math.PI*u)*mix(1,.75,L);
  al(z,()=>bola(X+d*Math.cos(a),Y+d*Math.sin(a),11+7*acaso(i+9)))});
 bola(X,Y,r*(1+.015*Math.sin(t*1.7)));
 if(L>0){g.beginPath();g.arc(X,Y,275,-Math.PI/2,-Math.PI/2+TAU*L);g.lineWidth=9;g.lineCap='round';g.strokeStyle='#fff';g.stroke()}};
