// fases da lua: cheia, minguando, quase nova e inteira de novo
const cena=t=>{const f=V([.5,1,.5,.05,.28,.6,1],.2,1.4),X=540,Y=900,R=225,k=1-2*f;
 seq(34).forEach(i=>al(.25+.5*Math.sin(t*1.2+i*2.3)**2,()=>{const x=70+940*acaso(i),y=600+640*acaso(i+70);if(Math.hypot(x-X,y-Y)>R+35)bola(x,y,2.5+3*acaso(i+30))}));
 luz(X,Y,R*2.05,.1+.36*f,'240,240,225');bola(X,Y,R,'rgba(255,255,255,.13)');
 g.beginPath();g.arc(X,Y,R,-Math.PI/2,Math.PI/2);g.ellipse(X,Y,Math.abs(k)*R,R,0,Math.PI/2,-Math.PI/2,k>0);g.closePath();g.fillStyle='#fbf6e6';g.fill();
 g.clip();al(.1,()=>[[-70,-60,46],[60,40,60],[-30,95,32],[95,-90,28]].forEach(([x,y,r])=>bola(X+x,Y+y,r,'#7d7a63')))};
