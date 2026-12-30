// O nó da marca: uma corda só, com três cruzamentos reais (por cima/por baixo).
// m=0 nó, m=1 onda calma. rev = quanto da corda já foi desenhado (0..1).
const NO=(()=>{const K=t=>[1.22*(t**3-3*t),t**4-4*t*t+1.1,t**5-10*t],T0=2.05,N=420;
 const bez=(a,b,c,d,u)=>[0,1].map(i=>(1-u)**3*a[i]+3*(1-u)**2*u*b[i]+3*(1-u)*u*u*c[i]+u**3*d[i]);
 const forma=X=>{const p=K(T0),a=[p[0]+.85,p[1]+1.32],f=[X,1.45],b=[X-1.0,2.55],P=[];
  for(let i=0;i<60;i++)P.push([...bez(p,a,b,f,1-i/60).map((v,j)=>j?v:-v),-p[2]]);
  for(let i=0;i<=300;i++)P.push(K(-T0+2*T0*i/300));
  for(let i=1;i<=60;i++)P.push([...bez(p,a,b,f,i/60),p[2]]);
  // passo igual ao longo da corda, para desenhar e desfazer em ritmo constante
  const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const R=[];let j=0;for(let i=0;i<=N;i++){const s=L.at(-1)*i/N;while(j<P.length-2&&L[j+1]<s)j++;const q=(s-L[j])/(L[j+1]-L[j]||1);R.push(P[j].map((v,k)=>v+(P[j+1][k]-v)*q))}
  return R};
 const cache={},sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(6*x-15)+10)};
 return (c,{x,y,s,w=.5,m=0,rev=1,cor='#fff',X=5.3,onda=11.5,fase=0,gap=.24})=>{
  // desatar: a ponta direita volta por dentro das voltas até não haver cruzamento; o que sobra estica em onda
  const F=cache[X]??=forma(X),e=N*(1-.47*sm(m/.62)),k=sm((m-.3)/.7);
  const R=F.map((_,i)=>{const q=i/N*e,j=Math.min(N-1,Math.floor(q)),p=F[j].map((v,h)=>v+(F[j+1][h]-v)*(q-j)),u=i/N*2-1,W=[u*onda,.75*Math.sin(u*7.2-fase)*(1-.35*Math.abs(u))];return[x+s*(p[0]+(W[0]-p[0])*k),y+s*(p[1]+(W[1]-p[1])*k),p[2]]});
  const n=Math.round(N*rev);if(n<1)return;
  const linha=(a,b,l,cap)=>{c.beginPath();c.lineWidth=l;c.lineCap=cap;c.lineJoin='round';for(let i=a;i<=b;i++)c[i>a?'lineTo':'moveTo'](R[i][0],R[i][1]);c.stroke()};
  c.strokeStyle=cor;linha(0,n,w*s,'round');
  const lado=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
  for(let i=0;i<n;i++)for(let j=i+3;j<n;j++){const a=R[i],b=R[i+1],p=R[j],q=R[j+1];
   if(Math.abs(a[0]-p[0])>40||Math.abs(a[1]-p[1])>40)continue;
   if(lado(a,b,p)*lado(a,b,q)<0&&lado(p,q,a)*lado(p,q,b)<0){
    const o=a[2]>p[2]?i:j,passo=Math.hypot(b[0]-a[0],b[1]-a[1])||1,g=Math.ceil((w*1.15+gap)*s/passo);if(Math.abs(i-j)<g*2)continue;
    const A=Math.max(0,o-g),B=Math.min(n,o+g+1);c.globalCompositeOperation='destination-out';linha(A,B,(w+2*gap)*s,'butt');c.globalCompositeOperation='source-over';linha(Math.max(0,A-2),Math.min(n,B+2),w*s,'round')}}
 }})();
