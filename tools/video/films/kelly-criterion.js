/* 7.8 The Kelly criterion. 60% coin at even odds, the chapter's own numbers. */
{const g=(f,p=.6)=>p*Math.log(1+f)+(1-p)*Math.log(1-f);
const rnd=rng(7);
/* the shared 200 flips: exactly 120 heads, the typical number */
const F=Array.from({length:200},(_,i)=>i<120?1:0);for(let i=199;i>0;i--){const j=Math.floor(rnd()*(i+1));[F[i],F[j]]=[F[j],F[i]];}
/* 700 players at one half, 200 flips each */
const PL=Array.from({length:700},()=>{let k=0;for(let i=0;i<200;i++)k+=rnd()<.6;return k;});
tex('up',String.raw`\text{heads}\quad\times\,(1+\textcolor{#f5b83d}{f})`,520,400,66,'center');tex('dn',String.raw`\text{tails}\quad\times\,(1-\textcolor{#f5b83d}{f})`,520,510,66,'center');
tex('m1',String.raw`100\times1.5\times0.5=75`,520,690,66,'center');
tex('W',String.raw`W_n=W_0\,(1+\textcolor{#f5b83d}{f})^{K}\,(1-\textcolor{#f5b83d}{f})^{\,n-K}`,960,250,60,'center');
tex('g',String.raw`g(\textcolor{#f5b83d}{f})=0.6\,\ln(1+\textcolor{#f5b83d}{f})+0.4\,\ln(1-\textcolor{#f5b83d}{f})`,960,895,64,'center');
tex('fs',String.raw`\textcolor{#f5b83d}{f^*}=\frac{\text{edge}}{\text{odds}}=\frac{bp-q}{b}`,1250,300,58,'left');tex('fn',String.raw`=\,0.6-0.4=\textcolor{#f5b83d}{0.20}`,1310,425,58,'left');
tex('E',String.raw`\textcolor{#f5b83d}{f^*}=\frac{\text{edge}}{\text{odds}}`,960,470,132,'center');
/* ---- the hill: one set of axes for three scenes ---- */
const HX=f=>200+f/.55*1520,HY=v=>545-v*10900,axes=a=>{ln([[200,HY(0)],[1720,HY(0)]],D,2,a);[0,.1,.2,.3,.4,.5].forEach(f=>{ln([[HX(f),HY(0)-8],[HX(f),HY(0)+8]],G,2,a*.7);tx(HX(f),1000,Math.round(f*100)+'%',{f:body(36),col:G,a,al:'center'});});tx(1720,1052,'share of your money on each flip',{f:body(38),col:G,a,al:'right'});tx(200,170,'growth per flip',{f:body(36),col:G,a});tx(180,HY(0)+12,'0',{f:body(36),col:G,a,al:'right'});};
const curve=(p,to,col=W,w=5,a=1,from=0,dash)=>{const q=[];for(let i=0;i<=240;i++){const f=from+(to-from)*i/240;const y=HY(g(f,p));if(y>945)break;q.push([HX(f),y]);}ln(q,col,w,a,dash||[]);};
const tang=(f,p,a,len=190)=>{const d=p/(1+f)-(1-p)/(1-f),k=(HY(d*.01)-HY(0))/(HX(.01)-HX(0)),n=len/Math.hypot(1,k),x=HX(f),y=HY(g(f,p)),l=Math.min(n,x-200);ln([[x-l,y-l*k],[x+n,y+n*k]],A,3,a);};
start(t=>{const V=(a,b,f)=>{const o=win(t,a,b);if(o>0){c.save();c.globalAlpha=o;f(o);c.restore();}},end=i=>s(i)-.15;
/* 1. the question */
V(0,end(2),o=>{const m=R(t,s(1)-.5,1.2),x=mix(960,520,m),y=470,r=mix(230,190,m),p=R(t,.5,1.6);ring(x,y,r,D,26,1);ring(x,y,r,G,26,1,-Math.PI/2+2*Math.PI*.6*p,-Math.PI/2+2*Math.PI*mix(0,1,p));ring(x,y,r,A,26,1,-Math.PI/2,-Math.PI/2+2*Math.PI*.6*p);
 tx(x,y+22,Math.round(60*R(t,at(0,.55),1.1))+'%',{f:body(92,500),al:'center',a:R(t,at(0,.5),.5)});tx(x,y+72,'heads',{f:body(38),col:G,al:'center',a:R(t,at(0,.5),.5)});
 for(let i=0;i<30;i++){const a=R(t,1+i*.19,.3);if(a>0)dot(525+i*30,880,mix(4,10,a),F[i]?A:D,a);}
 if(m>0){const q=(t-s(1))/(e(1)-s(1)),f=.5-.46*Math.cos(cl(q,0,1.15)*2*Math.PI*1.15);tx(900,330,'How much on each flip?',{f:disp(76),a:m});box(900,430,840,64,'#1c1c1c',m);box(900,430,840*f,64,A,m);tx(900,560,'your stake',{f:body(38),col:A,a:m});tx(1740,560,'your money',{f:body(38),col:G,a:m,al:'right'});}});
/* 2. two wrong answers */
V(end(2),end(4),()=>{const pan=(x,ttl,a)=>{tx(x,260,ttl,{f:disp(64),a});ln([[x,860],[x+700,860]],D,2,a);tx(x,915,'flips',{f:body(36),col:G,a});};const a1=R(t,s(2)+1.6),a2=R(t,s(3)-.2);pan(170,'Everything',a1);
 const u=cl((t-at(2,.36))/3.6)*7,P=[1,2,4,8,16,32,0,0],yy=v=>860-v/32*480,q=[];for(let i=0;i<=Math.min(7,Math.floor(u));i++)q.push([170+i*100,yy(P[i])]);const i0=Math.floor(u);if(i0<7){const z=u-i0;q.push([170+u*100,yy(mix(P[i0],P[i0+1],z))]);}ln(q,A,6,a1);const l=q[q.length-1];dot(l[0],l[1],12,A,a1);tx(790,810,'one tails',{f:body(38),a:R(t,at(2,.36)+3.1,.5),al:'left'});
 pan(1050,'A token',a2);const z=R(t,s(3)+.3,3),qq=[];let w=1;for(let i=0;i<=200;i++){if(i/200<=z)qq.push([1050+i*3.5,yy(w)]);w*=F[i%200]?1.01:.99;}ln(qq,A,6,a2);const m=qq[qq.length-1];dot(m[0],m[1],12,A,a2);tx(1400,745,'your edge earns almost nothing',{f:body(38),a:R(t,at(3,.3),.6),al:'center'});});
/* 3. money multiplies */
{const o=win(t,end(4),end(7));show('up',o*R(t,at(4,.72)));show('dn',o*R(t,at(4,.82)));show('m1',o*R(t,at(6,.55)));
V(end(4),end(7),()=>{const h=v=>v*4.1,w1=R(t,at(5,.36),.8),w2=R(t,at(5,.72),.8),v=mix(mix(100,150,w1),75,w2),x=1130,y=880,H=h(v),st=R(t,s(5),.7),sk=mix(.5,.5,1);
 ln([[1000,y-h(100)],[1640,y-h(100)]],G,2,R(t,s(4)+.3)*.8,[10,10]);tx(1655,y-h(100)+12,'start: 100',{f:body(38),col:G,a:R(t,s(4)+.3)});ln([[1000,y],[1640,y]],D,2,1);
 box(x,y-H,400,H,'#d8d8d8',R(t,s(4)));box(x,y-H,400,H*sk,A,st*(1-R(t,at(5,.95),.6)));tx(x+200,y-H-26,String(Math.round(v)),{f:body(84,500),al:'center',a:R(t,s(4))});
 tx(1560,y-H+60,'+50%',{f:body(48,500),col:A,a:win(t,at(5,.36),at(5,.74),.35)});tx(1560,y-H+60,'−50%',{f:body(48,500),col:A,a:win(t,at(5,.74),s(6)+.2,.35)});});}
/* 4. order disappears, the share settles */
{const o=win(t,end(7),end(10));show('W',o*win(t,s(7)+.4,s(9)+.5));show('g',o*R(t,s(9)+.8,1));
V(end(7),end(10),()=>{const m=R(t,at(7,.42),2.2);let h=0,l=0;for(let i=0;i<200;i++){const k=F[i]?h++:120+l++,a=R(t,s(7)-.1+i*.006,.4),x1=300+(i%40)*34,y1=400+Math.floor(i/40)*34,x2=300+(k%40)*34,y2=400+Math.floor(k/40)*34,up=mix(0,1,Math.sin(m*Math.PI));dot(mix(x1,x2,m),mix(y1,y2,m)-up*8*(F[i]?1:-1),11,F[i]?A:'#4a4a4a',a);}
 tx(960,330,'K heads in n flips',{f:body(36),col:G,al:'center',a:R(t,s(7)+.8)*(1-R(t,s(9)-.1,.4))});const b=R(t,s(8),.8);tx(1690,450,'60%',{f:body(76,500),col:A,a:R(t,at(8,.72),.5)});tx(1690,492,'heads',{f:body(36),col:G,a:R(t,at(8,.72),.5)});
 const X=n=>300+n/200*1326,Y=q=>790-(q-.3)*330;ln([[300,Y(.6)],[1626,Y(.6)]],G,2,b,[10,10]);const z=R(t,s(8)+.1,3)*200,q=[];let k=0;for(let i=1;i<=200;i++){k+=F[i-1];if(i<=z)q.push([X(i),Y(cl(k/i,.3,.95))]);}ln(q,W,4,b);tx(300,625,'share of heads so far',{f:body(36),col:G,a:b});});}
/* 5 to 6. the hill */
{const o=win(t,end(10),end(17)),k=R(t,s(14),.6);show('fs',o*R(t,at(12,.55))*(1-k));show('fn',o*R(t,at(13,.3))*(1-k));
V(end(10),end(17),()=>{axes(R(t,s(10)-.1));const z=R(t,s(10)+.4,2.6);curve(.6,.55*z,W,5,1);
 let f=0;f=mix(f,.2,R(t,at(11,.3),4.2+ (s(12)-at(11,.3)) -1.2));f=mix(f,.33,R(t,s(14)+.4,4.6));f=mix(f,.3893,R(t,s(15)-.2,2.4));f=mix(f,.5,R(t,s(16)-.1,2.6));const a=R(t,s(11)-.2,.5),x=HX(f),y=HY(g(f));
 if(f>.39)box(HX(.3893),HY(0),HX(f)-HX(.3893),0,A,0);{const q=[];const lim=Math.min(f,.55);if(lim>.3893){c.save();c.globalAlpha*=.28;c.fillStyle=A;c.beginPath();c.moveTo(HX(.3893),HY(0));for(let i=0;i<=60;i++){const u=mix(.3893,lim,i/60);c.lineTo(HX(u),HY(g(u)));}c.lineTo(HX(lim),HY(0));c.fill();c.restore();}}
 const pk=R(t,at(13,.72),.6);ln([[HX(.2),HY(g(.2))],[HX(.2),HY(0)]],A,3,pk,[9,9]);tx(HX(.2),HY(0)+58,'20%',{f:body(52,500),col:A,al:'center',a:pk});
 tang(f,.6,a*(1-R(t,s(14)+.2,.5)));dot(x,y,15,A,a);
 const rd=R(t,s(14)+.2,.6),v=g(f)*100;tx(1250,290,'growth per flip',{f:body(36),col:G,a:rd});tx(1250,375,(v>=0.05?'+':v<=-.05?'−':'')+Math.abs(v).toFixed(1)+'%',{f:body(88,500),a:rd});tx(1250,440,'edge per flip: still 20% of the stake',{f:body(38),col:G,a:R(t,at(14,.4),.6)});
 const dk=R(t,at(15,.3),.6);tx(HX(.3893)-26,HY(0)+54,'about double Kelly',{f:body(38),a:dk,al:'right'});tx(HX(0),HY(0)+56,'no bet, no growth',{f:body(38),col:G,a:win(t,s(11),at(11,.75),.4)});});}
/* 7. four players, the same flips */
V(end(17),end(20),()=>{const X=n=>230+n*6.4,Y=v=>490-Math.log10(v)*100,a=R(t,s(17)-.1);[[1000,'×1,000'],[1,'×1'],[.001,'×0.001']].forEach(([v,l])=>{ln([[230,Y(v)],[1510,Y(v)]],D,2,a,v===1?[]:[4,8]);tx(212,Y(v)+11,l,{f:body(36),col:G,a,al:'right'});});tx(1510,1030,'200 flips',{f:body(36),col:G,a,al:'right'});tx(230,150,'money, compared with the start',{f:body(36),col:G,a});
 const z=R(t,s(17)+.6,e(17)+1.3-s(17)-.6)*200;[[.5,B,at(19,.62),'50%','×0.001'],[.4,'#a0a0a0',s(19)+.1,'40%','×0.6'],[.1,W,s(18)+.1,'10%','×20'],[.2,A,at(18,.6),'20%','×56']].forEach(([f,col,ts,l,m])=>{let w=1;const q=[[X(0),Y(1)]];for(let i=1;i<=200;i++){w*=F[i-1]?1+f:1-f;if(i<=z)q.push([X(i),Y(w)]);}ln(q,col,f===.2?6:4,a);const p=q[q.length-1];dot(p[0],p[1],10,col,a);const u=R(t,s(17)+5.2,.6),b=R(t,ts,.5);tx(1540,Y(w=[.1,.2,.4,.5].map(f=>1)&&Math.exp(200*g(f)))+13,'bets '+l,{f:body(36),col,a:u});tx(1735,Y(Math.exp(200*g(f)))+15,m,{f:body(46,500),col,a:b});});});
/* 8. the average and the typical player */
V(end(20),end(22),()=>{const lg=k=>k*Math.log10(1.5)+(200-k)*Math.log10(.5),X=v=>150+(v+15)/25*1620,a=R(t,s(20)-.1);ln([[150,830],[1770,830]],D,2,a);[[-12,'a trillionth'],[-6,'a millionth'],[0,'×1'],[6,'a million']].forEach(([v,l])=>{ln([[X(v),822],[X(v),838]],G,2,a);tx(X(v),885,l,{f:body(36),col:G,a,al:'center'});});tx(150,180,'700 players, half of their money on each of 200 flips',{f:body(36),col:G,a});
 const h={},br=R(t,at(21,.3),.8);PL.forEach((k,i)=>{const n=h[k]=(h[k]||0)+1,d=R(t,s(20)+.1+(i%97)*.018,.8),v=lg(k),y=822-n*9.6;dot(X(v),mix(y-260,y,d),4.5,v<0?(br>0?`rgb(${[127,176,219].map((q,j)=>Math.round(mix([216,216,216][j],q,br))).join()})`:'#d8d8d8'):A,d);});
 const m=R(t,at(20,.32),.8),x=X(Math.log10(1.1)*200);ln([[x,830],[x,mix(830,350,m)]],A,4,m);tx(x+20,300,'average',{f:body(38),col:A,a:m,al:'right'});tx(x+20,350-90,'×190 million',{f:body(56,500),col:A,a:R(t,at(20,.55),.6),al:'right'});
 const y=R(t,at(21,.36),.7),x2=X(lg(120));ln([[x2,830],[x2,mix(830,330,y)]],B,4,y);tx(x2-24,300,'typical player',{f:body(38),col:B,a:y,al:'right'});tx(x2-24,355,'×0.001',{f:body(56,500),col:B,a:y,al:'right'});});
/* 9. in real life */
V(end(22),end(24),()=>{axes(1);const b=win(t,at(22,.3),s(23)+.5,.8),p=mix(.6,.55,R(t,at(22,.3),1.6));curve(.6,.55,W,5,mix(1,.28,b));if(b>0)curve(p,.55,B,5,b);
 const x1=R(t,at(22,.55),.6)*b,x2=R(t,at(22,.78),.6)*b;tx(1250,300,'the coin is really 55%',{f:body(42),col:B,a:R(t,at(22,.34),.6)*b});dot(HX(.1),HY(g(.1,.55)),14,B,x1);tx(HX(.1),HY(g(.1,.55))-34,'best: 10%',{f:body(38),col:B,al:'center',a:x1});dot(HX(.2),HY(0),15,A,x2);tx(HX(.2)+10,HY(0)-34,'you bet 20%: growth 0',{f:body(38),col:A,a:x2});
 const r=R(t,s(23)+.6,.7),hk=R(t,at(23,.46),.7),pr=R(t,at(23,.66),.7);dot(HX(.2),HY(g(.2)),13,W,r);tx(HX(.2)+4,HY(g(.2))-32,'Kelly',{f:body(38),a:r,al:'center'});dot(HX(.1),HY(g(.1)),15,A,hk);tx(HX(.1)-24,HY(g(.1))-22,'half Kelly',{f:body(38),col:A,a:hk,al:'right'});
 ln([[HX(.2),HY(g(.2))],[HX(.2),HY(0)]],G,3,r,[8,8]);ln([[HX(.1),HY(g(.1))],[HX(.1),HY(0)]],A,5,hk);tx(1250,300,'half the swings',{f:body(42),a:R(t,at(23,.86),.6)});tx(1250,240,'three quarters of the growth',{f:body(42),col:A,a:pr});});
/* 10. close */
{const o=R(t,end(24),.6),out=1-R(t,s(25)-.4,.5);show('E',o*out*R(t,s(24)-.1,.7));
V(end(24),s(25)-.0,()=>{tx(960,760,'Then take less.',{f:disp(84),al:'center',a:R(t,at(24,.72),.6)});});
}
},'The Kelly criterion','7.8');}
