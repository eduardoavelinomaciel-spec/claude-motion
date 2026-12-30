// caminho com curvas, volta e pausa, desenhado aos poucos
const cena=t=>{const pts=cena.p||(cena.p=(()=>{const K=[[120,1190],[230,1150],[320,1030],[400,1000],[450,1080],[385,1150],[330,1080],[420,960],[540,930],[620,980],[660,1060],[720,1010],[740,880],[800,800],[880,770],[950,680]],o=[];for(let i=0;i<K.length-1;i++){const a=K[Math.max(0,i-1)],b=K[i],d=K[i+1],e=K[Math.min(K.length-1,i+2)];for(let j=0;j<24;j++){const u=j/24;o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u**3)))}}o.push(K.at(-1));return o})());
 al(.45,()=>{g.setLineDash([4,26]);traco([[120,1190],[950,680]],6);g.setLineDash([])});
 const q=V([1,.2,.36,.36,.62,.8,1],.3,1.7),n=Math.max(1,Math.round(q*(pts.length-1))),hd=pts[n];{traco(pts.slice(0,n+1),13);luz(...hd,95+10*Math.sin(t*2),.55);bola(...hd,27+2*Math.sin(t*2))}
 bola(120,1190,15)};
