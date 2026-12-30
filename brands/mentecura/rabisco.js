// Marca: um emaranhado feito à mão de onde sai um fio calmo. Uma linha só.
// m=0 emaranhado, m=1 onda calma. rev = quanto já foi desenhado (0..1).
const RABISCO=(()=>{const N=900,cache={},sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(6*x-15)+10)};
 const forma=(seed,V)=>{let q=seed*9301+49297;const rnd=()=>(q=(q*9301+49297)%233280)/233280;
  const ruido=()=>{const k=[.31,.53,.79].map(f=>[f*(.8+.4*rnd()),rnd()*6.283]);return x=>k.reduce((a,[f,h])=>a+Math.sin(6.283*f*x+h),0)/2.2};
  const r=ruido(),e=ruido(),o=ruido(),dx=ruido(),dy=ruido();let P=[];
  for(let i=0;i<=1400;i++){const v=i/1400*V,f=sm((V-v)/.6),t=Math.PI/2+(V-v)*2*Math.PI,R=1.75+.42*r(v)*f,a=R*(1+.05*f),b=R*(.92-f*(.22+.2*e(v))),h=o(v)*1.7*f;
   const x=a*Math.cos(t),y=b*Math.sin(t);P.push([-1.75+x*Math.cos(h)-y*Math.sin(h)+.42*dx(v)*f,-.15+x*Math.sin(h)+y*Math.cos(h)+.36*dy(v)*f])}
  const [x0,y0]=P.at(-1),bz=(a,b,c,d)=>{for(let i=1;i<=120;i++){const u=i/120,w=1-u;P.push([0,1].map(k=>w**3*a[k]+3*w*w*u*b[k]+3*w*u*u*c[k]+u**3*d[k]))}};
  bz([x0,y0],[x0+1.5,y0],[x0+1.7,.35],[x0+2.9,.35]);bz([x0+2.9,.35],[x0+4,.35],[x0+4.1,1.05],[x0+5.1,1.05]);bz([x0+5.1,1.05],[x0+5.7,1.05],[x0+5.9,.8],[x0+6.3,.7]);
  const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const R=[];let j=0;for(let i=0;i<=N;i++){const s=L.at(-1)*i/N;while(j<P.length-2&&L[j+1]<s)j++;const z=(s-L[j])/(L[j+1]-L[j]||1);R.push([0,1].map(k=>P[j][k]+(P[j+1][k]-P[j][k])*z))}
  return{R,nos:1-L[L.length-361]/L.at(-1)}};
 return(c,{x,y,s,w=.3,m=0,rev=1,cor='#fff',seed=11,V=4,onda=9,fase=0})=>{
  const{R,nos}=cache[seed+'/'+V]??=forma(seed,V);
  // desatar: puxa-se o fio; a ponta de dentro corre pelo emaranhado até sair, e o que sobra estica em onda
  const ini=N*(1-nos)*sm(m/.8)*.97,k=sm((m-.35)/.65),n=Math.max(1,Math.round(N*rev));
  c.strokeStyle=cor;c.lineWidth=w*s;c.lineCap=c.lineJoin='round';c.beginPath();
  for(let i=0;i<=n;i++){const z=ini+(N-ini)*i/N,j=Math.min(N-1,Math.floor(z)),p=[0,1].map(h=>R[j][h]+(R[j+1][h]-R[j][h])*(z-j)),u=i/N*2-1,W=[u*onda,.75*Math.sin(u*5.6-fase)];
   c[i?'lineTo':'moveTo'](x+s*(p[0]+(W[0]-p[0])*k),y+s*(p[1]+(W[1]-p[1])*k))}
  c.stroke()}})();
