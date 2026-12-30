// o sol se põe devagar; a lua aparece e o céu acalma
const cena=t=>{const y=V([850,900,960,985,1010,1220,1230]),L=1040,no=P(5,.7,2),br=.02*Math.sin(t*1.2);
 luz(540,Math.min(y,L),420,.42*(1-no*.6),'255,226,180');g.save();g.beginPath();g.rect(0,0,1080,L);g.clip();bola(540,y,165*(1+br),'#fff1d8');g.restore();
 seq(26).forEach(i=>al(no*(.35+.4*Math.sin(t*1.5+i*2)**2),()=>bola(90+900*acaso(i),600+370*acaso(i+50),2.5+3*acaso(i+90))));
 al(no,()=>{const Y=mix(860,790,no);luz(540,Y,260,.3);g.beginPath();g.rect(0,0,1080,1920);g.arc(582,Y-24,80,0,TAU);g.clip('evenodd');bola(540,Y,92,'#fff6e6')});
 traco([[110,L],[970,L]],5);seq(6).forEach(i=>al(.65-.09*i,()=>{const w=(250-i*34)*(1+.1*Math.sin(t*1.4+i*1.3)),x=540+12*Math.sin(t+i*2);traco([[x-w,L+34+i*32],[x+w,L+34+i*32]],6)}))};
