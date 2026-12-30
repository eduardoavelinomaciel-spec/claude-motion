// a forma se aperta com a tensão e se espalha quando solta
const cena=t=>{const r=V([190,135,125,235,130,245]),q=V([.25,.85,1,0,1,0],.25,.9),j=q*3*Math.sin(t*46),X=540+j,Y=905,B=T0.beats;luz(X,Y,r*1.9,.35*(1-q));
 const R=r*(1+.03*(1-q)*Math.sin(t*1.3));g.beginPath();seq(361).forEach(i=>{const a=i*TAU/360,d=R+q*20*Math.sin(a*13+Math.sin(t*3))+q*9*Math.sin(a*7-t*4);g[i?'lineTo':'moveTo'](X+d*Math.cos(a),Y+d*Math.sin(a))});g.closePath();g.fillStyle='#fff';g.fill();
 al(q*.8,()=>seq(12).forEach(i=>{const a=i*TAU/12+.13,d=r+62+7*Math.sin(t*7+i);traco([[X+d*Math.cos(a),Y+d*Math.sin(a)],[X+(d+34)*Math.cos(a),Y+(d+34)*Math.sin(a)]],7)}));
 [[B[2],B[2]+5],[B[4]+.5,B[4]+5.5]].forEach(([a,b])=>{if(t>=a&&t<b){const f=t-a,h=f%1;al(Math.min(1,h*5,(1-h)*6),()=>escreve(Math.floor(f)+1,X,Y+6,130,'P','#5876a8'))}})};
