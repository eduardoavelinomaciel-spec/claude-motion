// vela que ilumina todos e vai baixando; no fim reacende
const cena=t=>{const f=V([.55,1.1,.8,.5,.2,.26,1.2]),bx=540,by=935,w=1+.05*Math.sin(t*9)+.04*Math.sin(t*13.7),H=205*f*w,W=62*(.45+.55*f),d=9*Math.sin(t*2.3)*f;
 luz(bx,by-H*.45,120+400*f,.5*Math.min(1,f+.15),'255,214,150');caixa(bx-72,960,144,275,[26,26,10,10],'#fff6ea');al(.35,()=>caixa(bx+22,985,20,225,10,'#d9b79c'));traco([[bx,962],[bx+2,922]],7,'#4b332a');
 const ch=(k,cor)=>{g.beginPath();g.moveTo(bx+d,by-H*k);g.bezierCurveTo(bx+W*k*.4+d,by-H*k*.62,bx+W*k,by-H*k*.4,bx+W*k*.72,by-H*k*.12);g.quadraticCurveTo(bx,by+14*k,bx-W*k*.72,by-H*k*.12);g.bezierCurveTo(bx-W*k,by-H*k*.4,bx-W*k*.4+d,by-H*k*.62,bx+d,by-H*k);g.fillStyle=cor;g.fill()};ch(1,'#ffd28a');ch(.6,'#fff3d6');
 al(.4*P(4,.3)*(1-P(6)),()=>seq(3).forEach(j=>traco(seq(22).map(i=>[bx+(j-1)*14+12*Math.sin(i/3+t*1.4+j),by-H-20-i*9]),4)));
 al(.5,()=>traco([[300,1238],[780,1238]],6))};
