/* The vertical film. One bundle of 1500 threads that is always the same: the futures of a price, a bell, a surface, two markets, a network, the map, an eye, the name.
   gcc -O3 -march=native -ffast-math film.c -o film -lm ;  ./film first last step out.raw   (rgb24, 1080x1920) */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define W 1080
#define H 1920
#define SUB 7
#define BEAT .6865
#define T0 -1.
typedef float F;typedef struct{double x,y,z;}V;
static F A1[W*H*3],A2[W*H*3],L1[W*H*3];static int n,NS,NP,nn,nm,nl;static F *ORD,*px,*psm,*smo,*net,*mp,*NN,*M;static int LI[64];static F *R,*FY,*FZ;/* per thread: 8 uniforms, walks */
static double cl(double x,double a,double b){return x<a?a:x>b?b:x;}static double mix(double a,double b,double u){return a+(b-a)*u;}
static double S(double q,double a,double d){double x=cl((q-a)/d,0,1);return x*x*x*(x*(6*x-15)+10);}static double E(double q,double a,double d){return 1-pow(1-cl((q-a)/d,0,1),4);}
static double pk(double q,const double*k,int m){if(q<=k[0])return k[1];if(q>=k[2*m-2])return k[2*m-1];double h[20],d[20],g[20];for(int i=0;i<m-1;i++){h[i]=k[2*i+2]-k[2*i];d[i]=(k[2*i+3]-k[2*i+1])/h[i];}g[0]=g[m-1]=0;for(int i=1;i<m-1;i++){if(d[i-1]*d[i]<=0)g[i]=0;else{double a=2*h[i]+h[i-1],b=h[i]+2*h[i-1];g[i]=(a+b)/(a/d[i-1]+b/d[i]);}}int i=0;while(q>k[2*i+2])i++;double x=(q-k[2*i])/h[i],y=1-x;return k[2*i+1]*(1+2*x)*y*y+g[i]*h[i]*x*y*y+k[2*i+3]*x*x*(3-2*x)-g[i+1]*h[i]*x*x*y;}
#define PK(q,...) ({static const double _k[]={__VA_ARGS__};pk(q,_k,sizeof(_k)/16);})
static unsigned long long rs=88172645463325252ULL;static double U(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return (rs>>11)*1.1102230246251565e-16;}static double G(){return sqrt(-2*log(U()+1e-12))*cos(6.283185307*U());}
/* camera */
typedef struct{V p,x,y,z;double f,ox,oy;}Cam;static Cam C;
static Cam look(V p,V t,double f,double roll,double oy){Cam c;V z={p.x-t.x,p.y-t.y,p.z-t.z};double l=sqrt(z.x*z.x+z.y*z.y+z.z*z.z);z.x/=l;z.y/=l;z.z/=l;double r=hypot(z.x,z.z)+1e-9;V x={z.z/r,0,-z.x/r},y={z.y*x.z-z.z*x.y,z.z*x.x-z.x*x.z,z.x*x.y-z.y*x.x};double k=cos(roll),s=sin(roll);c.x=(V){x.x*k+y.x*s,x.y*k+y.y*s,x.z*k+y.z*s};c.y=(V){y.x*k-x.x*s,y.y*k-x.y*s,y.z*k-x.z*s};c.p=p;c.z=z;c.f=f;c.ox=W/2;c.oy=oy;return c;}
static double rad(double d){return d*M_PI/180;}
static Cam orbit(V t,double D,double az,double el,double f,double roll,double oy){V p={t.x+D*cos(el)*cos(az),t.y+D*sin(el),t.z+D*cos(el)*sin(az)};return look(p,t,f,roll,oy);}
static V P(const Cam*c,double x,double y,double z){double a=x-c->p.x,b=y-c->p.y,d=z-c->p.z,w=-(a*c->z.x+b*c->z.y+d*c->z.z),k=c->f/fmax(w,.02);return(V){c->ox+(a*c->x.x+b*c->x.y+d*c->x.z)*k,c->oy-(a*c->y.x+b*c->y.y+d*c->y.z)*k,w};}
static double jx,jy;/* a new place inside the pixel for every exposure: soft edges for free */
static void poly(V*p,int m,double r,double g,double b,double a){if(a<=.003)return;double y0=1e9,y1=-1e9;for(int i=0;i<m;i++){if(p[i].z<.12)return;y0=fmin(y0,p[i].y+jy);y1=fmax(y1,p[i].y+jy);}int a0=(int)fmax(0,ceil(y0-.5)),a1=(int)fmin(H-1,floor(y1-.5));for(int y=a0;y<=a1;y++){double yy=y+.5,x0=1e9,x1=-1e9;for(int i=0;i<m;i++){V q=p[i],s=p[(i+1)%m];double u=q.y+jy,v=s.y+jy;if((u<=yy)!=(v<=yy)){double x=q.x+jx+(yy-u)/(v-u)*(s.x-q.x);x0=fmin(x0,x);x1=fmax(x1,x);}}int b0=(int)fmax(0,ceil(x0-.5)),b1=(int)fmin(W-1,floor(x1-.5));F*o=L1+3*(y*W+b0);for(int x=b0;x<=b1;x++,o+=3){o[0]+=(r-o[0])*a;o[1]+=(g-o[1])*a;o[2]+=(b-o[2])*a;}}}
static void thick(V a,V b,double w,double r,double g,double bb,double al){if(a.z<.12||b.z<.12)return;double dx=b.x-a.x,dy=b.y-a.y,l=hypot(dx,dy)+1e-9;if(l>6000)return;dx*=w/2/l;dy*=w/2/l;V q[4]={{a.x-dy,a.y+dx,a.z},{b.x-dy,b.y+dx,b.z},{b.x+dy,b.y-dx,b.z},{a.x+dy,a.y-dx,a.z}};poly(q,4,r,g,bb,al);}
static void spot(F*B,double x,double y,double r,double cr,double cg,double cb,double a){if(a<=0)return;int R0=(int)ceil(r*3);for(int j=(int)y-R0;j<=(int)y+R0;j++)if(j>=0&&j<H)for(int i=(int)x-R0;i<=(int)x+R0;i++)if(i>=0&&i<W){double d=((i+.5-x)*(i+.5-x)+(j+.5-y)*(j+.5-y))/(r*r);if(d>9)continue;double v=a*(exp(-d)-.0001234);F*o=B+3*(j*W+i);o[0]+=v*cr;o[1]+=v*cg;o[2]+=v*cb;}}
/* light that adds: a thread segment, soft across its width */
static void beam(double x0,double y0,double x1,double y1,double w,F r,F g,F b){double dx=x1-x0,dy=y1-y0,l=hypot(dx,dy);if(l>1500||(x0<-30&&x1<-30)||(x0>W+30&&x1>W+30)||(y0<-30&&y1<-30)||(y0>H+30&&y1>H+30))return;int m=(int)ceil(l/.9);if(m<1)m=1;double q=l/m;F k=(F)(q/w),iw=(F)(1/(w*w));int R0=w<1.1?1:(int)ceil(w*1.7);dx/=m;dy/=m;double x=x0+dx/2,y=y0+dy/2;for(int i=0;i<m;i++,x+=dx,y+=dy){int cx=(int)floor(x),cy=(int)floor(y);if(cx<R0||cy<R0||cx>=W-R0||cy>=H-R0)continue;for(int v=-R0;v<=R0;v++){F ey=(F)(cy+v+.5-y);F*o=A2+3*((cy+v)*W+cx-R0);for(int u=-R0;u<=R0;u++,o+=3){F ex=(F)(cx+u+.5-x),d=(ex*ex+ey*ey)*iw;if(d>3.2f)continue;F e=1-d*.3125f;e=e*e*e*k;o[0]+=r*e;o[1]+=g*e;o[2]+=b*e;}}}}
/* ---- the ride: the same picture as the opening of the first film ---- */
static double rd(F*a,double i){i=cl(i,0,n-1);int j=(int)fmin(n-2,floor(i));double x=i-j,p0=a[j>0?j-1:0],p1=a[j],p2=a[j+1],p3=a[j+2<n?j+2:n-1];return .5*(2*p1+(p2-p0)*x+(2*p0-5*p1+4*p2-p3)*x*x+(3*p1-p0-3*p2+p3)*x*x*x);}
#define CN 74
static F CY[4][CN+40][3];static double FLO;
static double hx,hy,qq,k3,fan;static Cam CR;
static void box(double x0,double x1,double y0,double y1,double z0,double z1,double t,double f,double sd,double a){double s=C.p.x>(x0+x1)/2?x1:x0,fz=C.p.z>0?z1:z0;V q[4];
 q[0]=P(&C,s,y0,z0);q[1]=P(&C,s,y1,z0);q[2]=P(&C,s,y1,z1);q[3]=P(&C,s,y0,z1);poly(q,4,sd,sd,sd,a);q[0]=P(&C,x0,y0,fz);q[1]=P(&C,x0,y1,fz);q[2]=P(&C,x1,y1,fz);q[3]=P(&C,x1,y0,fz);poly(q,4,f,f,f,a);if(C.p.y>y1){q[0]=P(&C,x0,y1,z0);q[1]=P(&C,x1,y1,z0);q[2]=P(&C,x1,y1,z1);q[3]=P(&C,x0,y1,z1);poly(q,4,t,t,t,a);}}
typedef struct{double d;int n,c;}It;static int cmp(const void*a,const void*b){double x=((It*)a)->d,y=((It*)b)->d;return x<y?1:x>y?-1:0;}
static void rideCam(double s){double q=qq=PK(s,-1,-1.2,0,.2,3.2,5,9.66,16,12.6,20.2,15.6,24,18,27);double i=PK(q,-2,6,0,9,5,21.5,10,37,13.4,51.5,15.4,58,16,58)*8;hx=i/8;hy=rd(psm,i);double sy=rd(smo,i);k3=S(q,4.4,4.8)*(1-S(q,20.6,2.4));fan=E(q,16,6);
 double D=mix(90,6.6+2.6*S(q,12,2)*(1-S(q,15,2))+24*S(q,16.8,3.2),k3),pxu=mix(mix(92,104,S(q,-2,10)),mix(128,33,S(q,16.6,3)),k3),f=pxu*D,az=rad(PK(q,3.6,90,9.3,38,11.6,46,16.8,186,20.6,146,23.6,90)),el=rad(PK(q,4.4,0,9.2,17,12.8,14,16.8,27,20,23,23,0)),go=S(q,16.6,4.4),fl=S(q,20.6,2.4),tx=mix(hx-mix(1.5,0,k3),hx+19,go),ty=mix(sy,hy,S(q,15,1.6));C=CR=orbit((V){tx+.5*fl,ty+.3*k3,0},D,az,el,mix(f,23.5*D,fl),rad(-3.5*k3)*(1-go),mix(mix(1010,990,k3),1010,go));}
static void ride(double vis){double q=qq,past=1-S(q,20.2,2),hold=1-.55*S(q,14.2,1.7)*(1-S(q,16,.25)),v=vis,fa=k3*v*.8;
 if(fa>.01&&past>.01){double bx=floor(hx/2)*2;for(double z=-24;z<=24;z+=2)for(double x=-34;x<44;x+=2){V a=P(&C,bx+x,FLO,z),b=P(&C,bx+x+2,FLO,z);thick(a,b,1.4,.54,.54,.54,fa*.6*exp(-b.z*.055)*past);}for(double x=-34;x<=44;x+=2)for(double z=-24;z<24;z+=4){V a=P(&C,bx+x,FLO,z),b=P(&C,bx+x,FLO,z+4);thick(a,b,1.4,.54,.54,.54,fa*.6*exp(-b.z*.055)*past);}}
 static It it[1200];int m=0;static const double CZ[4]={-9,-5.4,5.6,9.4};if(k3>.02&&past*v>.02){for(int c=0;c<4;c++)for(int k=(int)fmax(0,floor(hx)-30);k<fmin(CN+39,floor(hx)+26);k++){double d=P(&C,k+.5,CY[c][k][0],CZ[c]).z;if(d>1.1&&d<46)it[m++]=(It){d,k,c};}qsort(it,m,sizeof(It),cmp);for(int j=0;j<m;j++){int k=it[j].n,c=it[j].c;double d=it[j].d,o=CY[c][k][0],e=CY[c][k][1],a=k3*v*past*hold*exp(-d*.05)*cl((d-1.1)/2,0,1)*.62,x=k+.5,y0=fmin(o,e),y1=fmax(fmax(o,e),y0+.06),z=CZ[c];int up=e>=o;thick(P(&C,x,FLO,z),P(&C,x,y0,z),1.1,.4,.4,.4,a*.5);box(x-.31,x+.31,y0,y1,z-.31,z+.31,up?.55:.24,up?.42:.17,up?.27:.11,a);}}
 double i=hx*8;m=0;for(int k=(int)fmax(0,floor(hx)-34);k<=fmin(CN-1,floor(hx));k++)it[m++]=(It){P(&C,k+.5,rd(psm,k*8+4),0).z,k,0};qsort(it,m,sizeof(It),cmp);
 for(int j=0;j<m;j++){int k=it[j].n;double a0=k*8,b=fmin(i,a0+8),o=rd(psm,a0),e=rd(psm,b),w=S(b-a0,1,7)*.45,hi=fmax(o,e)+w*fabs(sin(k*7.3)),lo=fmin(o,e)-w*fabs(cos(k*4.1)),d=it[j].d,a=v*past*hold*cl(1.25-fmax(0,hx-k-(k3>.5?18:12))/12,0,1)*mix(1,cl((d-1.2)/1.6,0,1),k3),x=k+.5,y0=fmin(o,e),y1=fmax(fmax(o,e),y0+.05),h=.31;int up=e>=o;if(a<=0)continue;double c1=up?.95:.47;thick(P(&C,x,lo,0),P(&C,x,hi,0),mix(3,2.2,k3),c1,c1,c1,a);if(k3>.05)thick(P(&C,x,FLO,0),P(&C,x,y0,0),1.3,.4,.4,.4,a*k3*.5);box(x-h,x+h,y0,y1,-h*k3-.01,h*k3+.01,up?.956:.44,up?mix(.886,.77,k3):mix(.34,.26,k3),up?mix(.886,.47,k3):mix(.34,.13,k3),a);}
 int k0=(int)fmax(0,i-(k3>.4?170:120));V a=P(&C,k0/8.,rd(psm,k0),0);for(int k=k0+1;k<=(int)ceil(i);k++){double kk=fmin(k,i);V b=P(&C,kk/8,rd(psm,kk),0);double u=(double)(k-k0)/(i-k0+1);thick(a,b,5,.961,.722,.239,u*u*v*mix(1,.8,k3)*past);a=b;}}
/* ---- the shapes. Each thread j, each place t on it ---- */
enum{FAN,BELL,SMILE,TWIST,NET,MAP,EYE,RIB,NF};
static const double AT[NF]={-9,14.3,20.7,28.9,37.5,46.1,54.1,59.55},DU[NF]={1,3,3.2,3.7,3.9,3.7,3.7,2.6};/* when a shape begins to form, and how long it takes */
static Cam CM[NF];static double eyeR,eyeO;
static void cams(double s){V o={0,0,0};
 CM[BELL]=orbit(o,4.2,rad(PK(s,14,90,16.6,89,19,72,21.5,52,25,30)),rad(PK(s,14,0,16.6,2,19,9,21.5,15,25,24)),1500*1.05,0,1090);
 CM[SMILE]=orbit(o,PK(s,20,4.4,24,4.1,29,3.7,32,3.6),rad(PK(s,20.5,76,24,46,28.5,6,33,-20)),rad(PK(s,20.5,12,24,24,29,17,33,8)),1530,rad(-2),1080);
 CM[TWIST]=orbit(o,PK(s,28,4.7,33,4.35,38,4.1,42,4),rad(PK(s,28,20,42,185)),rad(PK(s,28,8,34,-6,42,14)),1560,rad(PK(s,28,0,34,9,41,-3)),1140);
 CM[NET]=orbit(o,PK(s,37,4.5,42,4.1,46,3.75,50,3.3),rad(PK(s,37,30,50,150)),rad(PK(s,37,22,43,12,50,-4)),1500,0,1150);
 CM[MAP]=orbit(o,PK(s,45,3.3,49,3.7,54,3.9,58,4.2),rad(PK(s,45,48,49,68,55,104,58,92)),rad(PK(s,45,-8,50,5,58,0)),1440,0,1110);
 CM[EYE]=orbit(o,PK(s,53,4.4,57,3.35,59.4,3.05,61.4,1.1,62.6,.45),rad(PK(s,53,112,57.4,92,62,90)),rad(PK(s,53,14,57.4,1.5,62,0)),1500,rad(PK(s,53,-25,62,14)),mix(1090,960,S(s,59,2)));
 CM[RIB]=orbit(o,PK(s,59,3.2,62,3.9,70,4.3),rad(PK(s,59,84,70,98)),rad(PK(s,59,4,70,-3)),1500,0,975);
 eyeR=PK(s,53,.42,56.5,.36,58.2,.27,59.4,.25,60.6,.5,62,1.1);eyeO=0;}
static void shape(int f,int j,int i,double t,double s,V*w){F*r=R+j*8;double v=r[0],g=r[5];switch(f){
 case FAN:{double k=t*(NP-1),m=fan*(NP-1);if(k>m)k=m;int a=(int)k,b=a+1<NP?a+1:a;double u=k-a;*w=(V){hx+k*.41,hy+mix(FY[j*NP+a],FY[j*NP+b],u),mix(FZ[j*NP+a],FZ[j*NP+b],u)*k3};return;}
 case BELL:{double x=(t*2-1)*1.25;*w=(V){x,-.62+1.36*exp(-x*x*4.4)*pow(v,.62)+.006*sin(9*x+s+v*40),(r[1]-.5)*(.2+1.15*S(s,16.2,3.4))};return;}
 case SMILE:{double x=(t*2-1),z=v*2-1,T=.24+.76*(z+1)/2;*w=(V){x*1.22,-.42+(.72*x*x-.6*x)*.34/pow(T,.85)+.03*sin(s*.5+3*z+2*x)*(1-fabs(z)*.3),z*1.22};return;}
 case TWIST:{int b=j&1;double y=(t*2-1)*1.5,A=.44+.05*sin(3*t+s*.3),a=5.6*t+b*M_PI-s*.3,q=6.283*v*3+4.5*t+s*.1,rr=.045+.17*sqrt(r[1])*(.75+.35*sin(5*t+r[2]*2));*w=(V){A*cos(a)+rr*cos(q),y,A*sin(a)+rr*sin(q)};return;}
 case NET:{F*p=net+3*(j*NP+i);double e=.012*sin(7*t+6.3*v+s*.7);*w=(V){p[0]+e,p[1],p[2]+e*.7};return;}
 case MAP:{F*p=mp+3*(j*NP+i);double e=.008*sin(6*t+6.3*v+s*.6);*w=(V){p[0]+e,p[1]-e,p[2]};return;}
 case EYE:{v=ORD[2*NS+j];double a=6.2831853*(v+.004*g)-1.57+.22*sin(5*t+6.283*r[2]+s*.25)*t+.5*t*t*(.4+.6*sin(6.2832*v*3))*.35+s*.02,l=.34+.5*pow(r[1],.8),q=eyeR+(.02+l)*t;*w=(V){q*cos(a),q*sin(a),-.18+.34*t*t+.03*g*t};return;}
 case RIB:{int b=ORD[4*NS+j]>.5;v=ORD[3*NS+j];double x=(t*2-1)*2.1,sg=b?1:-1;*w=(V){x,sg*(.6+.1*sin(1.5*x+s*.22+b*2)+.3*(v-.35)*sin(1.9*x-s*.17+v*1.5+b)),.35*sin(1.3*x+s*.25+v*2.6+b)};return;}}}
static const double INT[NF]={.23,.46,.54,.52,.42,.62,1.05,.42};
static double KICK;
static void threads(double s,double vis){if(s<9.6)return;int f=0;while(f+1<NF&&s>=AT[f+1])f++;/* f: the newest shape; before it, f-1 */double mo=f?(s-AT[f])/DU[f]:1;double fx=0;(void)fx;
 for(int j=0;j<NS;j++){F*r=R+j*8;int am=j%7==3;double od=f>=NET?ORD[(f-NET)*NS+j]:r[0];double pX=0,pY=0,pZ=0,pB=0;double cr=am?1:.93,cg=am?.72:.94,cb=am?.2:1.0;
  for(int i=0;i<NP;i++){double t=i/(NP-1.);V w,a;double g1=0,I;
   if(f==0||mo>=1){int k=f;shape(k,j,i,t,s,&w);a=P(k==FAN?&CR:&CM[k],w.x,w.y,w.z);I=INT[k];}
   else{double u=cl(mo*1.62-.24*od-.06*r[3]-.32*(f==EYE||f==NET?t:1-t),0,1);u=u*u*u*(u*(6*u-15)+10);V b;shape(f-1,j,i,t,s,&w);b=P(f-1==FAN?&CR:&CM[f-1],w.x,w.y,w.z);shape(f,j,i,t,s,&w);a=P(&CM[f],w.x,w.y,w.z);g1=4*u*(1-u);double q=6.2832*(od*.55+.05*r[4]+.5*t)+s*.9+f,am2=(f==RIB?90:170)*g1;a.x=mix(b.x,a.x,u)+am2*cos(q);a.y=mix(b.y,a.y,u)+am2*sin(q*1.13+1);a.z=mix(fmax(b.z,.2),fmax(a.z,.2),u);I=mix(INT[f-1],INT[f],u)*(1-.25*g1);if(f-1==FAN)a.z=fmax(a.z,.3);
    }
   double fl=.42+1.05*pow(.5+.5*sin(6.2832*(t*1.3-s*.16+r[6])),4);double ed=1;int k=f;
   if(f==FAN||f==BELL)ed=fmin(1,t*30);if((f==BELL&&mo>.5)||f==SMILE||f==RIB)ed*=fmin(1,fmin(t,1-t)*9+.02);if(f==EYE)ed*=mix(1,fmin(1,(1-t)*2.2)*(.35+.65*fmin(1,t*8)),cl(mo,0,1));if(f==TWIST)ed*=fmin(1,fmin(t,1-t)*6+.03);
   double c0=cr,c1=cg,c2=cb;if(!am){double b2=0;if(f==TWIST)b2=(j&1)*cl(mo,0,1);else if(f==NET)b2=(j&1)*(1-cl(mo,0,1));if(b2>0){c0=mix(c0,.42,b2);c1=mix(c1,.66,b2);c2=mix(c2,1.,b2);}}
   if(f==EYE&&!am){double e=cl(mo,0,1)*(1-t);c0=mix(c0,1.,e*.5);c1=mix(c1,.82,e*.5);c2=mix(c2,.5,e*.5);}
   double B=vis*I*fl*ed*(am?1.25:.8)*(.55+.9*r[7])*(1+.24*KICK);if(a.z<.14)B=0;double wd=a.z<1.6&&f!=FAN?1+1.6*(1.6-fmax(a.z,.3)):1;(void)k;
   if(i&&(B>0||pB>0)&&pZ>.14&&a.z>.14){double b=.5*(B+pB)*.09;beam(pX+jx,pY+jy,a.x+jx,a.y+jy,wd,(F)(b*c0),(F)(b*c1),(F)(b*c2));}pX=a.x;pY=a.y;pZ=a.z;pB=B;}}}
/* places where threads meet */
static void nodes(double s,double vis){double a=S(s,41,1.6)*(1-S(s,46,1.2))*vis;if(a>0)for(int i=0;i<nn;i++){V q=P(&CM[NET],NN[3*i],NN[3*i+1],NN[3*i+2]);double b=.55+.45*sin(s*2.1+i*1.7);spot(A2,q.x+jx,q.y+jy,15/q.z*4*.9,1,.8,.42,a*.5*b);spot(A2,q.x+jx,q.y+jy,5.5,1,.95,.85,a*.9);}
 a=S(s,48.6,2)*(1-S(s,54.2,1.8))*vis;if(a>0)for(int i=0;i<nm;i++){V q=P(&CM[MAP],M[3*i],M[3*i+1],M[3*i+2]);double wv=exp(-pow((s-49.5)*.42-(1.22-M[3*i+1]),2)*9);spot(A2,q.x+jx,q.y+jy,5.2,1,.95,.86,a*(.5+1.2*wv));spot(A2,q.x+jx,q.y+jy,17,1,.72,.24,a*(.1+.7*wv));}}
typedef struct{int w,h;F x,y,s,e;int col;F*d;}Tx;static Tx tx[96];static int nt,ntt;
static void blit(F*O,Tx*t,double x,double y,double blur,double al){if(al<=.004)return;static const double LV[4]={0,2.5,6,13};int k=0;while(k<2&&blur>LV[k+1])k++;double u=cl((blur-LV[k])/(LV[k+1]-LV[k]),0,1);F*p=t->d+(size_t)k*t->w*t->h,*q=p+(size_t)t->w*t->h;static const F COL[4][3]={{.955,.955,.955},{.961,.722,.239},{.93,.93,.93},{0,0,0}};const F*c=COL[t->col];int ix=(int)floor(x),iy=(int)floor(y);F fx=x-ix,fy=y-iy;for(int j=0;j<t->h-1;j++){int Y=iy+j;if(Y<0||Y>=H)continue;for(int i=0;i<t->w-1;i++){int X=ix+i;if(X<0||X>=W)continue;/* between pixels, so that slow movement is smooth */size_t o=(size_t)j*t->w+i;
#define BI(P) ((P[o+t->w+1]*(1-fx)+P[o+t->w]*fx)*(1-fy)+(P[o+1]*(1-fx)+P[o]*fx)*fy)
 F a=(F)(BI(p)*(1-u)+BI(q)*u)*(F)al;F*z=O+3*(Y*W+X);for(int b=0;b<3;b++)z[b]+=(c[b]-z[b])*a;}}}
static F OUT[W*H*3],B4[3][270*480*3],TMP[270*480*3];
static void gb(F*a,int w,int h,double sg){int R0=(int)ceil(sg*3);F k[64];double t=0;for(int i=-R0;i<=R0;i++)t+=exp(-i*i/(2*sg*sg));for(int i=0;i<=R0;i++)k[i]=(F)(exp(-i*i/(2*sg*sg))/t);for(int p=0;p<2;p++){for(int y=0;y<h;y++)for(int x=0;x<w;x++)for(int c=0;c<3;c++){F v=a[3*(y*w+x)+c]*k[0];for(int i=1;i<=R0;i++){int x0=p?x:(x-i<0?0:x-i),x1=p?x:(x+i>=w?w-1:x+i),y0=p?(y-i<0?0:y-i):y,y1=p?(y+i>=h?h-1:y+i):y;v+=k[i]*(a[3*(y0*w+x0)+c]+a[3*(y1*w+x1)+c]);}TMP[3*(y*w+x)+c]=v;}memcpy(a,TMP,sizeof(F)*w*h*3);}}
int main(int ac,char**av){FILE*f=fopen("shapes.bin","rb");int hd[5];fread(hd,4,5,f);n=hd[0];NS=hd[1];NP=hd[2];nn=hd[3];nm=hd[4];
#define RD(p,k) p=malloc(4*(size_t)(k));fread(p,4,k,f)
 RD(px,n);RD(psm,n);RD(smo,n);RD(net,NS*NP*3);RD(mp,NS*NP*3);RD(NN,nn*3);RD(M,nm*3);RD(ORD,NS*5);fread(&nl,4,1,f);fread(LI,4,nl,f);fclose(f);f=fopen("text.bin","rb");fread(&nt,4,1,f);fread(&ntt,4,1,f);for(int i=0;i<ntt;i++){fread(&tx[i],4,7,f);size_t k=(size_t)tx[i].w*tx[i].h*4;tx[i].d=malloc(4*k);fread(tx[i].d,4,k,f);}fclose(f);
 R=malloc(4*NS*8);FY=malloc(4*NS*NP);FZ=malloc(4*NS*NP);for(int j=0;j<NS;j++){for(int k=0;k<8;k++)R[8*j+k]=(F)U();R[8*j+5]=(F)G();double y=0,z=0;for(int i=0;i<NP;i++){FY[j*NP+i]=(F)y;FZ[j*NP+i]=(F)z;y+=G()*.53;z+=G()*.43;}}
 /* the same order for the futures: by where they end */{int*id=malloc(4*NS);F*a=malloc(4*NS*NP),*b=malloc(4*NS*NP);for(int j=0;j<NS;j++)id[j]=j;for(int i=1;i<NS;i++){int q=id[i],k=i;while(k&&FY[id[k-1]*NP+NP-1]>FY[q*NP+NP-1]){id[k]=id[k-1];k--;}id[k]=q;}for(int j=0;j<NS;j++){memcpy(a+j*NP,FY+id[j]*NP,4*NP);memcpy(b+j*NP,FZ+id[j]*NP,4*NP);R[8*j]=(F)((j+U())/NS);}FY=a;FZ=b;}
 FLO=1e9;for(int i=0;i<n;i++)FLO=fmin(FLO,px[i]);FLO-=3.2;for(int c=0;c<4;c++){double y=c*1.7-3.5;for(int i=0;i<CN+40;i++){CY[c][i][0]=(F)y;y+=G()*.95+.03;CY[c][i][1]=(F)y;}}
 int a=atoi(av[1]),b=atoi(av[2]),st=atoi(av[3]);FILE*o=fopen(av[4],"wb");static unsigned char row[W*H*3];
 for(int fr=a;fr<b;fr+=st){memset(A1,0,sizeof A1);memset(A2,0,sizeof A2);double sm=T0+fr/60./BEAT,vis=S(sm,-1.7,.85)*(1-S(sm,69,1.25));{double u=sm-floor(sm);KICK=sm>28.9&&sm<56.2?S(u,0,.16)*exp(-3.2*u):sm>60?S(u,0,.16)*exp(-3.2*u)*.8:0;static const double ac2[]={9.66,11.2,12.15,16,25.7,27.2,28,60};for(int i=0;i<8;i++)if(sm>=ac2[i])KICK=fmax(KICK,1.2*S(sm,ac2[i],.18)*exp(-1.9*(sm-ac2[i])));}
  for(int k=0;k<SUB;k++){double s=sm+(k/(double)SUB-.5)*1.5/60/BEAT;jx=fmod(k*.7548776662+.13,1)-.5;jy=fmod(k*.5698402910+.41,1)-.5;cams(s);if(s<18)rideCam(s);if(s<15){memset(L1,0,sizeof L1);C=CR;ride(vis);for(size_t i=0;i<W*H*3;i++)A1[i]+=L1[i]/SUB;V h=P(&C,hx,hy,0);if(h.z>.2){double rr=mix(9,cl(60/h.z,8,16),k3),al=(1-S(qq,20.6,1.4))*vis;spot(A2,h.x+jx,h.y+jy,rr*6.5,.96,.72,.24,.42*al);spot(A2,h.x+jx,h.y+jy,rr,1,.8,.4,3*al);double z=E(qq,16,1.6),y=S(qq,16,.12)*(1-S(qq,16.3,3));if(y>0)spot(A2,h.x,h.y,300*z+20,.96,.72,.24,.34*y);}}
   threads(s,vis);nodes(s,vis);
   if(s>22.6&&s<31){/* the light that walks along the price of fear */double g=S(s,23.2,1.4)*(1-S(s,28.9,1.6)),e=S(s,23.6,5);V w,q,pq={0,0,0};double z=-.86;for(int i=0;i<=120;i++){double x=mix(1,1-2*e,i/120.),T=.24+.76*(z+1)/2;w=(V){x*1.22,-.42+(.72*x*x-.6*x)*.34/pow(T,.85)+.03*sin(s*.5+3*z+2*x)*(1-fabs(z)*.3)+.01,z*1.22};q=P(&CM[SMILE],w.x,w.y,w.z);if(i)beam(pq.x+jx,pq.y+jy,q.x+jx,q.y+jy,2.2,(F)(1.3*g),(F)(.95*g),(F)(.3*g));pq=q;}spot(A2,q.x+jx,q.y+jy,60,.96,.72,.24,.4*g);spot(A2,q.x+jx,q.y+jy,9,1,.86,.5,3*g);}}
  /* develop */
  int w4=270,h4=480;for(int y=0;y<h4;y++)for(int x=0;x<w4;x++)for(int c=0;c<3;c++){F v=0;for(int j=0;j<4;j++)for(int i=0;i<4;i++)v+=fminf(A2[3*((4*y+j)*W+4*x+i)+c]/SUB,2.5f);B4[0][3*(y*w4+x)+c]=v/16;}memcpy(B4[1],B4[0],sizeof B4[0]);gb(B4[0],w4,h4,2.2);gb(B4[1],w4,h4,11);
  double txt=0;for(int i=0;i<nt;i++)if(tx[i].y<560)txt=fmax(txt,S(sm,tx[i].s,1.2)*(1-S(sm,tx[i].e,.9)));
  for(int y=0;y<H;y++){double q=cl((y+.5)/4-.5,0,h4-1.001);int y0=(int)q;F fy=(F)(q-y0);F dim=(F)(1-txt*.72*(1-S(y,470,240)));for(int x=0;x<W;x++){double p=cl((x+.5)/4-.5,0,w4-1.001);int x0=(int)p;F fx=(F)(p-x0);for(int c=0;c<3;c++){F g=0;for(int l=0;l<2;l++){F*B=B4[l];F v=(B[3*(y0*w4+x0)+c]*(1-fx)+B[3*(y0*w4+x0+1)+c]*fx)*(1-fy)+(B[3*((y0+1)*w4+x0)+c]*(1-fx)+B[3*((y0+1)*w4+x0+1)+c]*fx)*fy;g+=v*(l?.55f:.5f);}size_t i=3*((size_t)y*W+x)+c;F e=(A2[i]/SUB+g)*dim;OUT[i]=1-(1-fminf(A1[i],1)*(.35f+.65f*dim))*expf(-1.35f*e);}}}
  for(int i=0;i<nt;i++){Tx*t=tx+i;double k=E(sm,t->s,1.6),z=S(sm,t->e,.9);if(k>0&&z<1)blit(OUT,t,t->x,t->y+(1-k)*34-z*22,(1-k)*12+z*10,cl(k*1.2,0,1)*(1-z)*(1-S(sm,69,1.1)));}
  for(int i=nt;i<ntt;i++){int m=LI[i-nt];double k=S(sm,49.6+.32*(i-nt),1.1)*(1-S(sm,53.7,1));if(k>0){V q=P(&CM[MAP],M[3*m],M[3*m+1],M[3*m+2]);double hw=tx[i].w/2.-58,x=cl(q.x,hw+30,W-hw-30);{Tx b=tx[i];b.col=3;blit(OUT,&b,x+tx[i].x,q.y-22+tx[i].y,10,k*.9);blit(OUT,&b,x+tx[i].x,q.y-22+tx[i].y,7,k*.9);}blit(OUT,tx+i,x+tx[i].x,q.y-22+tx[i].y,(1-k)*6,k*.9);}}
  unsigned h=(unsigned)fr*2654435761u;for(size_t i=0;i<W*H*3;i++){h=h*1664525u+1013904223u;F d=((h>>16)&255)/255.f-.5f;F v=OUT[i]*255+d*1.1f;row[i]=v<0?0:v>255?255:(unsigned char)(v+.5f);}fwrite(row,1,sizeof row,o);}
 fclose(o);return 0;}
