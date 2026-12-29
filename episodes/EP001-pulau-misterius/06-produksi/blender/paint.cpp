#include <cmath>
#include <algorithm>
#include <cstdio>
#include <vector>
#include <omp.h>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator*(float a)const{return{x*a,y*a,z*a};}
 V operator*(V a)const{return{x*a.x,y*a.y,z*a.z};}
 float dot(V a)const{return x*a.x+y*a.y+z*a.z;}
 V unit()const{return *this*(1.f/sqrtf(dot(*this)+1e-15f));}
 V cross(V a)const{return{y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
};
float sat(float v){return min(1.f,max(0.f,v));}
V mix(V a,V b,float x){return a+(b-a)*x;}
struct Vertex {V p,n;};
struct Tri {int a,b,c; V col;};
struct Pixel{V n,col; float depth;};
float sq(float a){return a*a;}
float pow8(float a){a*=a;a*=a;return a*a;}
const int S=2304;
static float shadow[S*S];
extern "C" void paint(int w,int h,int n,Vertex *vv,int nt,Tri *tt,V *cam,float f,float time,float focus,float shade,float dof,unsigned char *out){
omp_set_num_threads(3);
V eye=cam[0],R=cam[1],U=cam[2],F=cam[3],L=V{-.66f,-.54f,.86f}.unit(),A=V{L.y,-L.x,0}.unit(),B=L.cross(A);
V target=eye+F*focus;
float sc=S/max(12.f,min(focus*3.5f,72.f)),u0=S*.5f-roundf(target.dot(A)*sc),v0=S*.5f-roundf(target.dot(B)*sc);
vector<V> p(n); vector<Pixel> g(w*h); vector<V>rgb(w*h);
fill(shadow,shadow+S*S,-1.e5f);
for(int pass=0;pass<2;pass++){
for(int i=0;i<n;i++){
 V q=vv[i].p;if(!pass)p[i]={q.dot(A)*sc+u0,q.dot(B)*sc+v0,q.dot(L)};
 else {q=q-eye;float z=q.dot(F);p[i]={w*.5f+q.dot(R)*f/z,h*.5f-q.dot(U)*f/z,1/z};}
}
int W=pass?w:S,H=pass?h:S;
for(int t=0;t<nt;t++){
 Tri T=tt[t];V a=p[T.a],b=p[T.b],c=p[T.c];
 if(pass &&(a.z<=0||b.z<=0||c.z<=0||max({a.z,b.z,c.z})>16))continue;
 int x0=max(0,(int)min({a.x,b.x,c.x})),x1=min(W-1,(int)max({a.x,b.x,c.x})),y0=max(0,(int)min({a.y,b.y,c.y})),y1=min(H-1,(int)max({a.y,b.y,c.y}));
 if(x1<x0||y1<y0)continue;
 V r=b-a,s=c-a;float det=r.x*s.y-r.y*s.x;if(fabsf(det)<.00001f)continue;
 float ix=s.y/det,iy=-s.x/det,jx=-r.y/det,jy=r.x/det;
 for(int y=y0;y<=y1;y++){
 float dy=y+.5f-a.y;
 for(int x=x0;x<=x1;x++){
 float dx=x+.5f-a.x,i=dx*ix+dy*iy,j=dx*jx+dy*jy;
 if(i<-.00001f||j<-.00001f||i+j>1.00001f)continue;
 float z=a.z+r.z*i+s.z*j;int k=y*W+x;
 if(!pass){shadow[k]=max(shadow[k],z);continue;}
 if(z<=g[k].depth)continue;
 g[k]={(vv[T.a].n*((1-i-j)*a.z)+vv[T.b].n*(i*b.z)+vv[T.c].n*(j*c.z)).unit(),T.col,z};
 }
}
}
}
V fog{.78f,.874f,.88f};
#pragma omp parallel for schedule(dynamic,8)
for(int y=0;y<h;y++)for(int x=0;x<w;x++){
int k=y*w+x;Pixel G=g[k];float px=(x+.5f-w*.5f)/f,py=(h*.5f-y-.5f)/f;
V ray=F+R*px+U*py,D=ray.unit(),C;
float z=G.depth>0?1/G.depth:1e5;
bool ocean=ray.z<-.0001f && -eye.z/ray.z<z;
if(ocean)z=-eye.z/ray.z;
V q=eye+ray*z;
if(!ocean&&z>9999){
 C=mix({1.f,.909f,.76f},{.21,.64,.87},sqrtf(sat(D.z*1.72f)));
 C=C+V{.22,.159,.08}*pow8(sat(-D.x*.69f+D.y*.69f+D.z*.19f));
}else{
 float sx=q.dot(A)*sc+u0,sy=q.dot(B)*sc+v0,sz=q.dot(L)+max(.009f,2.95f/sc),sh=1;
 int X=sx,Y=sy;
 if(X>2&&Y>2&&X<S-3&&Y<S-3){
 float oc=0;sz+=min(8.f,1.8f/(.15f+fabsf(G.n.dot(L))))/sc;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 int a=(Y+i)*S+X+j;float tx=sx-X,ty=sy-Y;
 oc+=((shadow[a]>sz)*(1-tx)+(shadow[a+1]>sz)*tx)*(1-ty)+((shadow[a+S]>sz)*(1-tx)+(shadow[a+1+S]>sz)*tx)*ty;
 }
 sh=1-oc/9;
 }
 if(ocean){
 float t=time;
 float a=sinf(q.x*1.85+t*1.6f+1.3f*sinf(q.y*2.25f+t)),b=sinf(q.y*5.7f+t*2.3f+a*1.9f),c=sinf(q.y*12-q.x*1.9f-t*3+b*2);
 float wav=a*.55f+b*.35f+c*.10f,glint=pow8(sat((a*.35f+b*.4f+c*.25f+.1f)));
 float nearshore=sat((17-sqrtf(sq(q.x-18)+sq(q.y-14)))/5);
 C=mix({.035,.48,.61},{.13,.78,.75},nearshore)*(.80f+.2f*sh+.14f*wav);
 C=mix(C,{.45,.81,.87},.54f*pow8(1+D.z));
 C=C+V{.83,.77,.59}*(glint*sh);
 }else{
 V N=G.n;if(N.dot(D)>.001)N=N*-1.f;
 float d=N.dot(L);
 float ao=0;
 float rad=min(85.f,f*.18f/z);
 for(int i=0;i<8;i++){
 float r=rad*(i+1)*.125f,phi=i*2.4f;
 int ax=x+(int)(cosf(phi)*r),ay=y+(int)(sinf(phi)*r);
 if(ax<0||ax>=w||ay<0||ay>=h)continue;
 float az=g[ay*w+ax].depth;if(az<.0001)continue;
 V rel=ray*(1/az-z)+(R*float(ax-x)-U*float(ay-y))*(1/(f*az));
 float l=rel.dot(rel);ao+=sat(N.dot(rel)/sqrtf(l+.000005f)-.075f)*sat(1-l*12);
 }
 float lit=sqrtf(sat(d))*(.20f+.80f*sh);
 float rim=pow8(1-sat(-N.dot(D)))*sat(.4f+N.y);
 V illumination=V{.696,.737,.805}+V{.10,.115,.105}*N.z+V{.43,.355,.25}*lit;
 C=G.col*illumination*(1-min(.38f,.095f*ao))+V{.165,.132,.1}*rim;
 C=C+V{.04,.034,.025}*pow8(sat(N.dot((L-D).unit())))*sh;
 }
 float haze=sat((z-5)*.0105f);C=mix(C,fog,haze*(1.38f-.4f*haze));
}
rgb[k]=C;
}
#pragma omp parallel for
for(int y=0;y<h;y++)for(int x=0;x<w;x++){
 int k=y*w+x;V C=rgb[k];
 float b=min(7.f,dof*fabsf(1-focus*g[k].depth))*w/1280;
 if(b>.65){
 float sum=1;
 for(int j=0;j<12;j++){
 static float bx[12],by[12];if(bx[j]==0){float r=sqrtf((j+.5f)/12),a=j*2.4f;bx[j]=r*cosf(a);by[j]=r*sinf(a);}int id=clamp(y+int(roundf(b*by[j])),0,h-1)*w+clamp(x+int(roundf(b*bx[j])),0,w-1);
 if(g[id].depth>g[k].depth+.06f/focus)continue;C=C+rgb[id];sum++;
 }C=C*(1/sum);
 }
 float v=1-.15f*(sq(float(x)/w-.5f)+sq(float(y)/h-.5f));
 C=mix(C,C*V{.58,.726,.846}+V{-.035,.006,.034},shade)*v;
 out[k*3]=sat(C.x)*255+.45f;out[k*3+1]=sat(C.y)*255+.45f;out[k*3+2]=sat(C.z)*255+.45f;
}
}
extern "C" void animate(int n,float *M,int *sizes,Vertex* master,Vertex *vv) {
 for(int i=0;i<n;i++,M+=12){
 V a{M[0],M[4],M[8]},b{M[1],M[5],M[9]},c{M[2],M[6],M[10]},d{M[3],M[7],M[11]};
 V u=a*(1/max(.0000001f,a.dot(a))),v=b*(1/max(.0000001f,b.dot(b))),w=c*(1/max(.0000001f,c.dot(c)));
 for(int j=0;j<sizes[i];j++,master++,vv++){
 V p=master->p,f=master->n;
 vv->p=a*p.x+b*p.y+c*p.z+d;
 vv->n=u*f.x+v*f.y+w*f.z;
 }
 }
}
