// onda da voz: baixinha, ninguém ouve; depois estoura; no fim, calma
const cena=t=>{const A=V([.5,.2,.07,.36,.1,1,.42,.42]),k=P(6,.2,1.2);seq(27).forEach(i=>{const x=540+(i-13)*32,e=Math.exp(-(((i-13)/8.5)**2)),n=.35+.65*Math.abs(Math.sin(t*3.1+i*1.7)*Math.cos(t*1.9+i*.9)),m=.55+.45*Math.sin(t*1.5-i*.42),h=14+520*A*e*mix(n,m,k);caixa(x-9,905-h/2,18,h,9)})};
