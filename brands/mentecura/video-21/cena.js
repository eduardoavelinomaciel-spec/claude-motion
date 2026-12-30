// o copo grande enche os outros e fica vazio; depois volta a encher
const cena=t=>{const copo=(x,y,w,h,q,s)=>{const f=.8,L=v=>w/2*mix(f,1,v);g.save();g.beginPath();g.moveTo(x-L(1),y);g.lineTo(x-L(0),y+h);g.lineTo(x+L(0),y+h);g.lineTo(x+L(1),y);g.closePath();g.save();g.clip();
   if(q>.01){const ny=y+h*(1-.88*q);g.beginPath();g.moveTo(x-w,y+h);for(let i=0;i<=30;i++)g.lineTo(x-w/2+w*i/30,ny+5*Math.sin(i/3.2+t*2.2+s));g.lineTo(x+w,y+h);g.closePath();g.fillStyle='rgba(255,255,255,.9)';g.fill()}g.restore();g.restore();
   traco([[x-L(1),y],[x-L(0),y+h],[x+L(0),y+h],[x+L(1),y]],8)};
 copo(540,620,300,300,V([1,.74,.46,.16,.07,.6,1],.4,1.5),0);
 [250,540,830].forEach((x,i)=>{copo(x,1070,150,150,.92*P(i+1,.6,1.5),i*2);const q=P(i+1,.2,.4)*(1-P(i+1,1.5,.4));al(q,()=>seq(7).forEach(j=>{const v=((t*1.3+j/7)%1+1)%1;bola(mix(540+(i-1)*70,x,v),mix(935,1060,v*v),8)}))})};
