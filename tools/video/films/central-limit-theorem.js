/* 2.7 The central limit theorem. Example numbers: the chapter's own (waiting time, 5 and 100 draws, 400 trades). */
{const N3=1-cdf(3);
/* density of the average of n waiting times (gamma), and of the standardised average */
const mean=n=>x=>x<=0?(n<=1?0:0):Math.exp(n*Math.log(n)+(n-1)*Math.log(x)-n*x-lgam(n)),zed=n=>z=>{const x=1+z/Math.sqrt(n);return x<=0?0:mean(n)(x)/Math.sqrt(n);};
/* falling averages: groups of five waits */
const r=rng(11),GR=Array.from({length:900},()=>Array.from({length:5},()=>-Math.log(1-r()))),AV=GR.map(g=>g.reduce((a,b)=>a+b)/5);
/* three sources on a grid of z */
const Z=Array.from({length:301},(_,i)=>-3.6+i*.024),NS=[1,2,3,5,10,30],binom=(n,k,p)=>Math.exp(lgam(n+1)-lgam(k+1)-lgam(n-k+1)+k*Math.log(p)+(n-k)*Math.log(1-p));
const coin=n=>z=>{const sd=Math.sqrt(n)/2,k=Math.round(z*sd+n/2);return k<0||k>n?0:binom(n,k,.5)*sd;},uni=n=>{/* Irwin-Hall by convolution */const h=.01,m=101;let p=Array(m).fill(1);p[0]=p[m-1]=.5;let q=p.slice();for(let j=1;j<n;j++){const u=Array(q.length+m-1).fill(0);for(let a=0;a<q.length;a++)for(let b=0;b<m;b++)u[a+b]+=q[a]*p[b]*h*(b===0||b===m-1?1:1);q=u;}const sd=Math.sqrt(n/12);return z=>{const x=(z*sd+n/2)/h,i=Math.floor(x);return i<0||i>=q.length-1?0:mix(q[i],q[i+1],x-i)*sd;};};
const TAB=[coin,uni,zed].map(f=>NS.map(n=>{const g=f(n);return Z.map(g);}));
/* dice */
const dice=[null,Array(6).fill(1/6)];for(let k=2;k<=6;k++){const q=Array(dice[k-1].length+5).fill(0);dice[k-1].forEach((p,i)=>{for(let j=0;j<6;j++)q[i+j]+=p/6;});dice.push(q);}
const LO=rng(5),LOAN=Array.from({length:1000},()=>[LO(),LO()]);
tex('z',String.raw`Z_n=\frac{\bar X_n-\mu}{\sigma/\sqrt{\a{n}}}`,1390,190,66);
start(t=>{
/* 1. five waits, one average, many times */
scene(0,3,()=>{const X=x=>200+x*300,y0=400,y1=900,a=R(t,.2);ln([[200,y0],[1720,y0]],D,2,a);tx(200,170,'one waiting time',{col:G,a});for(let i=0;i<60;i++){const u=R(t,.8+i*.075,.4),x=GR[60+(i/5|0)][i%5];if(x<5)dot(X(x),mix(230,y0-14-((i*37)%5)*17,u),7,W,u*(1-.7*R(t,s(1),.6)));}
 const b=R(t,s(1)+.2);ln([[200,y1],[1720,y1]],D,2,b);tx(200,520,'the average of five',{col:G,a:b});tx(1720,962,'time',{col:G,a,al:'right'});
 const t0=s(1)+.4,H={};for(let i=0;i<900;i++){const st=i<3?t0+i*1.35:t0+4+Math.sqrt((i-3)/897)*4.6,k=Math.round(AV[i]*20),n=H[k]=(H[k]||0)+1,x=X(k/20),yy=y1-6-n*4.35;if(t<st)continue;
  if(i<3){const p=R(t,st,.35),q=R(t,st+.55,.6);GR[i].forEach(w=>{if(w<5.2)dot(mix(X(w),x,q),mix(y0-20,yy,q),mix(12,6,q),A,p);});}else dot(x,mix(yy-200,yy,R(t,st,.5)),6,A,R(t,st,.25));}
 tx(1200,640,'What shape?',{f:disp(84),a:R(t,s(2)-.1)});});
/* 2. the shape morphs with n, exactly */
scene(3,5,()=>{const x=AX(0,3.2,0,2.6,200,230,1720,900),n=[[2,at(4,.0)],[5,at(4,.33)],[30,at(4,.66)]].reduce((a,[k,u])=>Math.exp(mix(Math.log(a),Math.log(k),R(t,u,1.7))),1),f=mean(n),sd=1/Math.sqrt(n);x.base();x.xt([[0,'0'],[1,'1'],[2,'2'],[3,'3']]);
 x.area(f,{a:.13,col:W,from:.0001});x.curve(f,{from:.0001,w:6});const g=R(t,at(4,.66)+.4,.8);x.curve(z=>phi((z-1)/sd)/sd,{col:A,w:4,a:g,dash:[14,10]});tx(1720,250,Math.round(n)+(Math.round(n)===1?' draw':' draws'),{f:disp(84),al:'right'});tx(1720,310,'in each average',{col:G,al:'right'});tx(1720,390,'the bell curve',{col:A,al:'right',a:g});});
/* 3. three sources, one curve */
scene(5,7,()=>{['coin flip','flat','waiting time'].forEach((nm,j)=>{const l=130+j*580,x=AX(-3.6,3.6,0,j?.62:.62,l,330,l+500,820),a=R(t,[at(5,.26),at(5,.36),at(5,.48)][j]-.3);x.base(a);const u=cl((t-at(5,.55))/4.6)*(NS.length-1),i=Math.min(NS.length-2,Math.floor(u)),q=R(u-i,.1,.8),v=TAB[j][i].map((p,k)=>mix(p,TAB[j][i+1][k],q)),P=Z.map((z,k)=>[x.X(z),x.Y(Math.min(v[k],.75))]);fill([...P,[x.r,x.b],[x.l,x.b]],W,.13*a);ln(P,W,4,a);x.curve(phi,{col:A,w:4,a:R(t,at(5,.86),.8),dash:[12,9]});tx(l+250,900,nm,{al:'center',a,col:G});});
 {const u=cl((t-at(5,.55))/4.6)*(NS.length-1);tx(960,230,'average of '+NS[Math.round(u)],{f:disp(72),al:'center',a:R(t,at(5,.5))*(1-R(t,s(6)-.3,.4))});}tx(960,230,'The central limit theorem',{f:disp(84),al:'center',a:R(t,s(6)-.05,.5)});});
/* 4. dice */
scene(7,10,()=>{const a=1-R(t,s(8)+2.3,.6),X=k=>420+(k-2)*108,y0=860;if(a>0){c.save();c.globalAlpha*=a;for(let k=2;k<=12;k++){const w=6-Math.abs(k-7),hot=(k===12&&t>at(7,.42)&&t<at(7,.74))||(k===7&&t>at(7,.8));for(let j=0;j<w;j++){const u=R(t,s(7)+.7+(k-2)*.1+j*.08,.4),h=hot?A:'#d8d8d8',v=Math.max(1,k-6)+j,y=y0-60-j*92;c.save();c.globalAlpha*=u;[[-22,v],[22,k-v]].forEach(([dx,m])=>{ring(X(k)+dx,y,19,h,2.5);tx(X(k)+dx,y+9,String(m),{f:body(26),col:h,al:'center'});});c.restore();}tx(X(k),y0+52,String(k),{col:hot?A:G,al:'center',a:R(t,s(7)+.4)});}ln([[340,y0],[1580,y0]],D,2);tx(960,200,'the sum of two dice',{col:G,al:'center'});c.restore();}
 const b=R(t,s(8)+2.6,.6);if(b>0){const u=1+R(t,s(8)+3.0,.5)*0+cl((t-(s(8)+3.1))/1.0,0,4),i=Math.min(5,Math.floor(u)),q=i>=5?0:R(u-i,.15,.7),n=i>=5?6:i+(q>.5?1:0)+1,H=z=>{const f=(m,z)=>{const mu=3.5*m,sd=Math.sqrt(m*35/12),k=Math.round(z*sd+mu)-m,p=dice[m];return k<0||k>=p.length?0:p[k]*sd;};return mix(f(Math.min(6,i+1),z),f(Math.min(6,i+2),z),q);},x=AX(-3.6,3.6,0,.5,340,260,1580,860);x.base(b);const P=x.pts(H,-3.6,3.6,700);fill([...P,[x.r,x.b],[x.l,x.b]],W,.15*b);ln(P,W,4,b);x.curve(phi,{col:A,w:5,a:R(t,at(9,.25),.8)});tx(960,200,(n===1?'1 die':n+' dice'),{f:disp(76),al:'center',a:b*(1-R(t,s(9)-.2,.4))});tx(1240,420,'only the bell is left',{f:body(42),col:A,a:R(t,at(9,.35),.6)});}});
/* 5. shrinking misses, then the magnifying glass */
{const o=win(t,s(10)-.2,s(12)-.12);show('z',o*R(t,at(10,.72)));scene(10,12,()=>{const n=Math.exp(mix(Math.log(5),Math.log(100),R(t,at(10,.14),3.6))),sd=1/Math.sqrt(n),k=R(t,at(10,.82),1.8),nn=Math.exp(mix(Math.log(n),Math.log(5),R(t,at(10,.82),1)))*1,m=k>0?Math.exp(mix(Math.log(5),Math.log(100),R(t,at(11,.2),3.6))):n;
 const x=AX(0,2,0,4.4,200,330,820,880),y=AX(-3.6,3.6,0,.56,1080,330,1700,880);x.base();x.xt([[0,'0'],[1,'1'],[2,'2']]);x.area(mean(k>0?100:n),{from:.001,a:.13,col:W,n:500});x.curve(mean(k>0?100:n),{from:.001,n:500});tx(200,270,'the average',{col:G});tx(820,270,Math.round(k>0?100:n)+' draws',{al:'right',a:1-.0});
 if(k>0){y.base(k);y.xt([[-2,'−2'],[0,'0'],[2,'2']],k);y.area(zed(m),{a:.13*k,col:W,n:400});y.curve(zed(m),{a:k,n:400});y.curve(phi,{col:A,w:4,a:R(t,at(11,.62),.8),dash:[12,9]});arrow(870,620,1030,620,A,5,k);}});}
/* 6. the strategy */
scene(12,14,()=>{const x=AX(-90,170,0,.0112,200,260,1720,860),f=z=>phi((z-40)/40)/40,a=R(t,at(12,.2));x.base(a);x.xt([[-80,'−80'],[-40,'−40'],[0,'0'],[40,'40'],[80,'80'],[120,'120'],[160,'160']],a);tx(1720,970,'total profit after 400 trades',{col:G,al:'right',a});x.curve(f,{to:mix(-90,170,R(t,at(12,.42),2.2)),a});const m=R(t,at(12,.7),.6);ln([[x.X(40),x.b],[x.X(40),x.Y(f(40))]],G,3,m,[9,9]);tx(x.X(40),225,'expected: 40',{al:'center',a:m});const w=R(t,at(12,.86),.6);arrow(x.X(40),x.Y(f(80)),x.X(80),x.Y(f(80)),B,4,w);tx(x.X(60),x.Y(f(80))-20,'40',{col:B,al:'center',a:w});
 const q=R(t,s(13)+.2,1);x.area(f,{to:mix(-90,0,q),a:.85});ln([[x.X(0),x.b],[x.X(0),x.Y(f(0))]],A,4,q);tx(330,520,'16%',{f:body(110,500),col:A,a:R(t,at(13,.3),.5)});tx(330,575,'chance of a loss',{col:G,a:R(t,at(13,.3),.5)});});
/* 7. the tail */
scene(14,17,()=>{const z1=R(t,at(14,.45),2.2),x=AX(mix(-3.6,1.6,z1),mix(4.6,5.2,z1),0,mix(.52,.05,z1*z1),200,230,1720,860),n=Math.exp(mix(Math.log(5),Math.log(100),R(t,s(16)-.1,1.6))),a=1;x.base(a);x.xt((z1>.5?[2,3,4,5]:[-3,-2,-1,0,1,2,3,4]).map(v=>[v,String(v).replace('-','−')]),1);tx(1720,970,'standard errors above the mean',{col:G,al:'right'});
 c.save();c.beginPath();c.rect(195,160,1530,702);c.clip();x.area(zed(n),{from:3,to:5.2,a:.3*R(t,s(15)-.1),col:W,g:phi});x.area(phi,{from:3,to:5.2,a:.9*R(t,s(15)-.1)});x.curve(phi,{col:A,w:5,n:400});x.curve(zed(n),{w:5,n:400});c.restore();
 const l=1-z1;tx(1250,300,'averages of five',{a:l});tx(1250,355,'the bell',{col:A,a:l});const u=R(t,at(15,.55),.6);ln([[x.X(3),x.b],[x.X(3),x.Y(zed(n)(3))]],G,2,R(t,s(15)),[8,8]);
 const v=mix(.93,.28,R(t,s(16)-.1,1.6));tx(940,300,'beyond 3',{col:G,a:R(t,s(15)+.2)});tx(940,410,v.toFixed(2)+'%',{f:body(100,500),a:u});tx(940,460,Math.round(n)+' draws',{col:G,a:u});const w=R(t,at(15,.8),.6);tx(1340,410,'0.135%',{f:body(100,500),col:A,a:w});tx(1340,460,'the bell says',{col:G,a:w});});
/* 8. dependence */
scene(17,18,()=>{const cr=R(t,at(17,.76),1.1);for(let i=0;i<1000;i++){const[p,q]=LOAN[i],col=i%50,row=i/50|0,x=290+col*27.4,y=250+row*27.4,b=p<.02,f=p<.34,u=R(t,s(17)+i*.0012,.4);const h=b||(f&&cr>q*.9);dot(x,y+(h&&!b?cr*10:0),9,h?A:'#4a4a4a',u);}tx(290,190,'1,000 loans',{col:G});tx(1633,190,cr>.5?'a crisis':'a normal year',{al:'right',col:cr>.5?A:G});});
/* 9. close */
scene(18,19,()=>{tx(960,470,'Trust the bell in the centre.',{f:disp(92),al:'center',a:R(t,s(18)-.1,.6)});tx(960,620,'Doubt it in the tail.',{f:disp(92),col:A,al:'center',a:R(t,at(18,.5),.6)});});
},'The central limit theorem','2.7');}
