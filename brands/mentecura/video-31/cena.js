// um fio que atravessa a meia-noite: as cobranças fazem a marca crescer, a luz passa mesmo assim e leva junto o que já tinha construído
const fio=(x,t)=>1050+46*Math.sin(x*.0068+.6)+22*Math.sin(x*.0031)+5*Math.sin(x*.012+t*.9);
const cena=t=>{const D=V([-250,-190,-80,230,560,900,1260],.3,2),cam=V([0,0,0,150,470,830,1210],.3,2),X=x=>540+x-cam,ateh=(a,b)=>{const o=[];for(let x=a;x<=b;x+=6)o.push([X(x),fio(x,t)]);o.push([X(b),fio(b,t)]);return o};
 al(.5,()=>traco(ateh(cam-560,cam+560),4));
 if(D>cam-560)traco(ateh(cam-560,D),9);
 // a marca da meia-noite
 const h=V([46,120,190,42,42,42,42],.3,1.3),my=fio(0,t);al(V([.75,.9,1,.75,.75,.75,.75]),()=>traco([[X(0),my-h],[X(0),my+h]],V([3,6,9,3,3,3,3])));
 // cobranças do lado de lá, que se desfazem quando a luz passa
 T0.cobrancas.forEach((s,i)=>{const k=1+(i>>1),e=P(k,.5+(i%2)*.6,.7),f=P(3,.1+i*.12,.8);al(.9*e*(1-f),()=>escreve(s,800+[0,24,-10,16][i],[840,1180,930,1268][i]+14*(1-e)-34*f+4*Math.sin(t*1.3+i*2),50,'U'))});
 // o que já foi construído: fica para trás e depois vem junto
 [0,1,2,3].forEach(i=>{const k=P(4,.35+i*.18,1.7),x=mix([-325,-385,-440,-490][i],D-[78,140,194,240][i],k),r=[15,12,10,8][i];luz(X(x),fio(x,t),r*3.2,.3+.25*k);bola(X(x),fio(x,t),r)});
 const y=fio(D,t);luz(X(D),y,V([92,80,70,110,120,125,160])+8*Math.sin(t*2),.6);bola(X(D),y,25+2*Math.sin(t*2))};
