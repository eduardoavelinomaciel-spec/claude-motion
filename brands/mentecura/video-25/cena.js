// guarda-chuva aberto num dia bonito; no fim ele fecha
const cena=t=>{const o=1-P(6,.4,1.8),s=V([.55,.55,.5,.12,.4,1,1]),X=520,Y=850,W=mix(46,265,o),H=mix(225,165,o),ch=P(3,.2,.8)*(1-P(4,.2,.8));
 al(s,()=>{luz(800,690,250+14*Math.sin(t*1.5),.7,'255,240,195');bola(800,690,78,'#fff2c9')});
 seq(30).forEach(i=>{const v=((t*1.1+acaso(i))%1+1)%1,x=110+860*acaso(i+20),y=600+640*v;if(Math.abs(x-X)<W&&y>Y-H)return;al(ch*Math.sin(Math.PI*v)*.8,()=>traco([[x,y],[x-8,y+34]],5))});
 traco([[X,Y-H-26],[X,1150]],9);g.beginPath();g.arc(X+34,1150,34,Math.PI,0,true);g.lineWidth=9;g.strokeStyle='#fff';g.stroke();
 g.beginPath();g.moveTo(X,Y-H);g.bezierCurveTo(X+W*.62,Y-H,X+W,Y-H*.45,X+W,Y);seq(4).forEach(i=>{const a=X+W-(i+1)*W/2,m=a+W/4;g.quadraticCurveTo(m,Y-34*o,a,Y)});g.bezierCurveTo(X-W,Y-H*.45,X-W*.62,Y-H,X,Y-H);g.fillStyle='#fff';g.fill();
 al(.3,()=>[-.5,0,.5].forEach(k=>{g.beginPath();g.moveTo(X,Y-H);g.quadraticCurveTo(X+k*W*1.15,Y-H*.6,X+k*W,Y);g.lineWidth=4;g.strokeStyle='#5b8dad';g.stroke()}));
 al(.5,()=>traco([[180,1235],[900,1235]],6));bola(X-95,1205-4*Math.abs(Math.sin(t*1.2)),30)};
