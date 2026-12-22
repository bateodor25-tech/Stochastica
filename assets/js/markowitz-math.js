/* Three-asset mean-variance maths. No DOM. Checked against grid search. */
(function(root){

const ONE=[1,1,1];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sum=a=>a[0]+a[1]+a[2];
const mv=(M,v)=>[dot(M[0],v),dot(M[1],v),dot(M[2],v)];
const quad=(w,S)=>dot(w,mv(S,w));
function det3(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);}
function inv3(m){
  const d=det3(m);
  return [
    [(m[1][1]*m[2][2]-m[1][2]*m[2][1])/d,(m[0][2]*m[2][1]-m[0][1]*m[2][2])/d,(m[0][1]*m[1][2]-m[0][2]*m[1][1])/d],
    [(m[1][2]*m[2][0]-m[1][0]*m[2][2])/d,(m[0][0]*m[2][2]-m[0][2]*m[2][0])/d,(m[0][2]*m[1][0]-m[0][0]*m[1][2])/d],
    [(m[1][0]*m[2][1]-m[1][1]*m[2][0])/d,(m[0][1]*m[2][0]-m[0][0]*m[2][1])/d,(m[0][0]*m[1][1]-m[0][1]*m[1][0])/d]];
}
function jacobiEig(A){
  const a=A.map(r=>r.slice()), V=[[1,0,0],[0,1,0],[0,0,1]];
  for(let sw=0;sw<60;sw++){
    const off=a[0][1]*a[0][1]+a[0][2]*a[0][2]+a[1][2]*a[1][2];
    if(off<1e-22)break;
    for(let p=0;p<2;p++)for(let q=p+1;q<3;q++){
      if(Math.abs(a[p][q])<1e-300)continue;
      const th=(a[q][q]-a[p][p])/(2*a[p][q]);
      const t=(th>=0?1:-1)/(Math.abs(th)+Math.sqrt(th*th+1));
      const c=1/Math.sqrt(t*t+1), s=t*c;
      for(let k=0;k<3;k++){const x=a[k][p],y=a[k][q];a[k][p]=c*x-s*y;a[k][q]=s*x+c*y;}
      for(let k=0;k<3;k++){const x=a[p][k],y=a[q][k];a[p][k]=c*x-s*y;a[q][k]=s*x+c*y;}
      for(let k=0;k<3;k++){const x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y;}
    }
  }
  return {vals:[a[0][0],a[1][1],a[2][2]],vecs:V};
}
function projPSD(X,floor){
  const {vals,vecs}=jacobiEig(X), l=vals.map(v=>Math.max(v,floor));
  const Y=[[0,0,0],[0,0,0],[0,0,0]];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){let s=0;for(let k=0;k<3;k++)s+=vecs[i][k]*l[k]*vecs[j][k];Y[i][j]=s;}
  return Y;
}
// Higham (2002): nearest correlation matrix, alternating projections with the Dykstra correction
function nearestCorr(R){
  let Y=R.map(r=>r.slice()), dS=[[0,0,0],[0,0,0],[0,0,0]];
  for(let it=0;it<1000;it++){
    const Rk=Y.map((r,i)=>r.map((v,j)=>v-dS[i][j]));
    const X=projPSD(Rk,0);
    dS=X.map((r,i)=>r.map((v,j)=>v-Rk[i][j]));
    const Yn=X.map(r=>r.slice()); for(let i=0;i<3;i++)Yn[i][i]=1;
    let diff=0; for(let i=0;i<3;i++)for(let j=0;j<3;j++)diff+=(Yn[i][j]-Y[i][j])**2;
    Y=Yn; if(diff<1e-20)break;
  }
  const X=projPSD(Y,0.02);
  return X.map((r,i)=>r.map((v,j)=>i===j?1:v/Math.sqrt(X[i][i]*X[j][j])));
}
function makeModel(p){
  const mu=[p.mu1,p.mu2,p.mu3], sig=[p.s1,p.s2,p.s3];
  const R=[[1,p.r12,p.r13],[p.r12,1,p.r23],[p.r13,p.r23,1]];
  const S=R.map((r,i)=>r.map((x,j)=>x*sig[i]*sig[j]));
  return {mu,sig,R,S,rf:p.rf,detR:det3(R),lmin:Math.min(...jacobiEig(R).vals)};
}
function port(w,M){
  const ret=dot(w,M.mu), vol=Math.sqrt(Math.max(0,quad(w,M.S)));
  return {w:w.slice(),ret,vol,sh:vol>1e-12?(ret-M.rf)/vol:NaN};
}
function cleanW(w){
  const v=w.map(x=>(x<0&&x>-1e-10)?0:x), s=sum(v);
  return v.map(x=>x/s);
}
function prepShort(M){
  const Si=inv3(M.S), a=mv(Si,ONE), b=mv(Si,M.mu);
  const A=sum(a),B=sum(b),C=dot(M.mu,b),D=A*C-B*B;
  const gmv=port(a.map(x=>x/A),M);
  const z=mv(Si,M.mu.map(m=>m-M.rf)), s=sum(z);
  const tan=s>1e-12?port(z.map(x=>x/s),M):null;
  const at=m=>{
    if(D<1e-12*A*C||!isFinite(D))return gmv;
    return port([0,1,2].map(i=>((C-B*m)*a[i]+(A*m-B)*b[i])/D),M);
  };
  return {Si,a,b,A,B,C,D,gmv,tan,at,gmvRet:B/A,degenerate:!(D>1e-12*Math.abs(A*C))};
}
function gmvLong(M,sh){
  const S=M.S, cand=[];
  const wi=sh.a.map(x=>x/sh.A); if(wi.every(x=>x>=-1e-12))cand.push(cleanW(wi));
  for(const [i,j] of [[0,1],[0,2],[1,2]]){
    const den=S[i][i]+S[j][j]-2*S[i][j];
    if(den>1e-14){const x=(S[j][j]-S[i][j])/den; if(x>=0&&x<=1){const w=[0,0,0];w[i]=x;w[j]=1-x;cand.push(w);}}
  }
  cand.push([1,0,0],[0,1,0],[0,0,1]);
  let best=null; for(const w of cand){const v=quad(w,S); if(!best||v<best.v)best={w,v};}
  return port(best.w,M);
}
function tanLong(M,sh){
  const S=M.S, ex=M.mu.map(m=>m-M.rf), cand=[];
  const z=mv(sh.Si,ex), s=sum(z);
  if(Math.abs(s)>1e-14){const w=z.map(x=>x/s); if(w.every(x=>x>=-1e-12))cand.push(cleanW(w));}
  for(const [i,j] of [[0,1],[0,2],[1,2]]){
    const d2=S[i][i]*S[j][j]-S[i][j]*S[i][j];
    if(d2>1e-16){
      const zi=(S[j][j]*ex[i]-S[i][j]*ex[j])/d2, zj=(S[i][i]*ex[j]-S[i][j]*ex[i])/d2, ss=zi+zj;
      if(Math.abs(ss)>1e-14){const x=zi/ss; if(x>=0&&x<=1){const w=[0,0,0];w[i]=x;w[j]=1-x;cand.push(w);}}
    }
  }
  cand.push([1,0,0],[0,1,0],[0,0,1]);
  let best=null; for(const w of cand){const p=port(w,M); if(isFinite(p.sh)&&(!best||p.sh>best.sh))best=p;}
  return best;
}
// exact long-only minimum variance portfolio at target return m
function longAt(m,M){
  const mu=M.mu, S=M.S;
  const sm=sum(mu), sq=dot(mu,mu), den=3*sq-sm*sm;
  if(den<1e-14)return null;
  const al=(sq-sm*m)/den, be=(3*m-sm)/den;
  const w0=mu.map(x=>al+be*x);
  const d=[mu[2]-mu[1],mu[0]-mu[2],mu[1]-mu[0]];
  let lo=-Infinity,hi=Infinity;
  for(let i=0;i<3;i++){
    if(Math.abs(d[i])<1e-15){if(w0[i]<-1e-12)return null;}
    else{const t=-w0[i]/d[i]; if(d[i]>0)lo=Math.max(lo,t); else hi=Math.min(hi,t);}
  }
  if(lo>hi){ // end points: rounding, the segment collapses to one point
    if(lo-hi>1e-7*(1+Math.abs(lo)))return null;
    const mid=(lo+hi)/2; lo=mid; hi=mid;
  }
  const Sd=mv(S,d), dSd=dot(d,Sd);
  let t=dSd>0?-dot(d,mv(S,w0))/dSd:0;
  t=Math.min(hi,Math.max(lo,t));
  const w=w0.map((x,i)=>x+t*d[i]).map(x=>x<0?0:x), s=sum(w);
  return port(w.map(x=>x/s),M);
}
function longFrontier(M,gmv,n){
  const mn=Math.min(...M.mu), mx=Math.max(...M.mu);
  if(mx-mn<1e-10)return {eff:[gmv],ineff:[]};
  const eff=[],ineff=[];
  const g=gmv.ret;
  const ni=Math.max(2,Math.round(n*(g-mn)/(mx-mn))), ne=Math.max(2,n-ni);
  for(let k=0;k<=ni;k++){const m=mn+(g-mn)*k/ni; const p=k===ni?gmv:longAt(m,M); if(p)ineff.push(p);}
  for(let k=0;k<=ne;k++){const m=g+(mx-g)*k/ne; const p=k===0?gmv:longAt(m,M); if(p)eff.push(p);}
  return {eff,ineff};
}
function shortFrontier(M,sh,ylo,yhi,n){
  if(sh.degenerate)return {eff:[sh.gmv],ineff:[]};
  const g=sh.gmvRet, eff=[], ineff=[];
  const top=Math.max(yhi,g), bot=Math.min(ylo,g);
  for(let k=0;k<=n;k++){const m=g+(top-g)*k/n; eff.push(k===0?sh.gmv:sh.at(m));}
  for(let k=0;k<=n;k++){const m=bot+(g-bot)*k/n; ineff.push(k===n?sh.gmv:sh.at(m));}
  return {eff,ineff};
}

root.MK={makeModel,prepShort,gmvLong,tanLong,longAt,port,nearestCorr,det3,longFrontier,shortFrontier};
})(typeof window!=="undefined"?window:globalThis);
