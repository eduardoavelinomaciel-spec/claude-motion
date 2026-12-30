// a montanha cresce com o medo; depois baixa e aparecem degraus
const cena=t=>{const h=V([440,480,510,545,480,330,300]),bY=1230,pk=bY-h,X=590;
 const M=(x,h,w,f)=>{g.beginPath();g.moveTo(x-w,bY);g.quadraticCurveTo(x-w*.35,bY-h*.45,x-24,bY-h+18);g.quadraticCurveTo(x,bY-h-12,x+24,bY-h+18);g.quadraticCurveTo(x+w*.45,bY-h*.4,x+w,bY);g.closePath();g.fillStyle=f;g.fill()};
 M(X+185,h*.6,250,'rgba(255,255,255,.35)');M(X,h,360,'rgba(255,255,255,.92)');traco([[X,pk],[X,pk-66]],6);g.beginPath();const o=5*Math.sin(t*3);g.moveTo(X,pk-66);g.lineTo(X+56,pk-48+o);g.lineTo(X,pk-30);g.closePath();g.fillStyle='#fff';g.fill();
 traco([[90,bY],[990,bY]],7);const d=P(5,.2,.8);al(d,()=>seq(3).forEach(i=>caixa(215+i*62,bY-(i+1)*44,mix(0,62,c(d*2-i*.3))+1,(i+1)*44,4,'#566a3f')));
 const s1=P(5,1,.7),s2=P(6,.6,.7),px=mix(mix(150,246,s1),308,s2),py=mix(mix(bY,bY-44,s1),bY-88,s2)-50*(Math.sin(Math.PI*s1)+Math.sin(Math.PI*s2)),tr=(1-P(4))*P(1)*2*Math.sin(t*38);bola(px+tr,py-30,28,'#ffe3a6')};
