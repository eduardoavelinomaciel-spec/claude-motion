// as preocupações vão para a caixa; ao abrir, voltam menores
const cena=t=>{const ab=V([1,1,1,0,1,1,0],.5,.9),X=540,bx=330,by=1010,W=420,H=220,en=P(3,.1,1.1),sai=P(4,.8,1.2),so=P(5,.2,1.4),B=T0.beats;
 [['a conta',-75,850,-.08],['a reunião',250,765,.08],['e se…',-25,685,-.04]].forEach(([s,dx,y,r],i)=>{const h=t<B[2]?1-P(1,-.3,.6):P(2,.3+i*.35,.6),vis=t<B[2]?h:h,q=c(en*1.4-i*.15),v=sai,cx=X+dx*(1-q)+dx*.55*v,cy=mix(mix(y,1090,q*q),y+50,v)+8*Math.sin(t*1.4+i*2),z=mix(mix(1,.5,q),.62,v);
  al(vis*(1-so)*(q>.98&&v<.02?0:1),()=>{g.translate(cx,cy);g.rotate(r);g.scale(z,z);caixa(-125,-52,250,104,14);escreve(s,0,3,46,'M','#7f689f')})});
 caixa(bx,by,W,H,[8,8,22,22],'#f4ecfa');al(.25,()=>caixa(X-32,by+70,64,50,10,'#7f689f'));g.save();g.translate(bx-14,by+6);g.rotate(-2*ab);caixa(0,-44,W+28,48,12,'#fff');g.restore();al(.5,()=>traco([[200,1236],[880,1236]],6))};
