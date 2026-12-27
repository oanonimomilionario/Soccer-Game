/* ================= JOGADORES 3D · PARTE B: PINTURA, LUZ E POSES =================
   WebGL2 fora da tela: cada boneco é desenhado num pedaço de um "álbum" e colado no campo na ordem de sempre.
   Sem WebGL2 no aparelho, o jogo continua com os bonecos 2D antigos. */
(function(){'use strict';
const B=M3.B,BIND=M3.BIND,MAT=M3.MAT,PI=Math.PI,RAD=PI/180,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),g=M3.g;
const hx=h=>{h=String(h||'#888888');if(h[0]!=='#')return[136,136,136];if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)||0)};
const hxs=a=>'#'+a.map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
const mixH=(a,b,k)=>{const A=hx(a),C=hx(b);return hxs(A.map((v,i)=>v+(C[i]-v)*k))},rgba=(h,a)=>{const c=hx(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
const lin=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},linH=h=>hx(h).map(lin);
const hash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rngS=s=>{let h=hash(s);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}};

/* ================= 1. PLACA DE VÍDEO ================= */
let gl=null,glc=null,PR=null,U={},DEAD=false,MAXV=0;const GSZ=[1024,1024];
const VS=`#version 300 es
precision highp float;precision highp int;
layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec2 aU;layout(location=3) in uvec4 aB;layout(location=4) in vec4 aC;
uniform vec4 uB[57];uniform vec4 uT;uniform vec4 uV;uniform float uF[16];uniform vec4 uS;uniform vec3 uSc;uniform vec4 uK;
out vec3 vN;out vec2 vU;out vec4 vC;out float vA;out vec3 vL;flat out int vM;
void main(){int m=int(aB.x);int a=int(aB.y)*3,b=int(aB.z)*3;float w=float(aB.w)/255.;float fk=m==10?mix(1.,.38,smoothstep(3.2,5.6,aU.y)):m==5?mix(1.,.42,smoothstep(3.2,8.2,aU.y)):1.;vec3 p=aP+aN.xyz*uF[m]*fk;
 if(m==5)p+=aN.xyz*(.035*step(uK.x,aU.y)*step(aU.y,uK.y));
 vec4 P=vec4(p,1.);vec3 q0=vec3(dot(uB[a],P),dot(uB[a+1],P),dot(uB[a+2],P)),q1=vec3(dot(uB[b],P),dot(uB[b+1],P),dot(uB[b+2],P));vec3 q=mix(q0,q1,w)*uSc;
 vec3 n0=vec3(dot(uB[a].xyz,aN.xyz),dot(uB[a+1].xyz,aN.xyz),dot(uB[a+2].xyz,aN.xyz)),n1=vec3(dot(uB[b].xyz,aN.xyz),dot(uB[b+1].xyz,aN.xyz),dot(uB[b+2].xyz,aN.xyz));vec3 n=mix(n0,n1,w);
 vec3 v=vec3(-q.x*uV.y+q.z*uV.x,q.y,q.x*uV.x+q.z*uV.y);vec3 nn=vec3(-n.x*uV.y+n.z*uV.x,n.y,n.x*uV.x+n.z*uV.y);
 if(uS.z>.5){v.x+=v.y*uS.x;v.z+=v.y*uS.y;v.y=0.;}
 vec3 e=vec3(v.x,v.y*uV.w-v.z*uV.z,v.z*uV.w+v.y*uV.z);vN=vec3(nn.x,nn.y*uV.w-nn.z*uV.z,nn.z*uV.w+nn.y*uV.z);
 float k=1./(1.-e.z*uS.w);float bz=m==4?.6*smoothstep(-1.2,-.85,aP.y):0.;gl_Position=vec4(e.x*k*uT.x+uT.z,e.y*k*uT.y+uT.w,(bz-e.z)*.02,1.);
 vU=aU;vC=vec4(aC.rgb,aN.w>0.?1.:0.);vA=aC.a;vL=aP;vM=m;}`;
const FS=`#version 300 es
precision highp float;precision highp int;
in vec3 vN;in vec2 vU;in vec4 vC;in float vA;in vec3 vL;flat in int vM;
uniform sampler2D uX;uniform vec3 uC[16];uniform vec4 uK;uniform vec4 uQ;uniform vec4 uS;uniform vec4 uG;uniform vec3 uAm[3];uniform vec4 uE;uniform float uL;
out vec4 o;
vec3 L(vec3 c){return pow(c,vec3(2.2));}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float line(float v,float e){float w=fwidth(v)+1e-4;return smoothstep(e-w,e+w,v);}
void main(){
 if(uG.y>.5&&(!(vM==1||vM==2||vM==3||vM==14)||vL.y<-1.3))discard;
 if(uS.z>.5){o=vec4(0.,0.,0.,uG.w);return;}
 vec3 N=normalize(vN),c=uC[vM];float ks=.05,sh=14.,wr=.3,skin=0.;
 if(vM==1||vM==4){c=L(texture(uX,vU).rgb);ks=.075;sh=11.;}
 else if(vM==2){float t=line(vU.y,.905);c=mix(c,uC[3],t*uQ.x);if(uQ.y>.5&&vC.r>.5){float b=line(vU.y,.52)*(1.-line(vU.y,.8));vec3 bc=mix(uC[1],vec3(1.),(line(vU.y,.545)*(1.-line(vU.y,.565))+line(vU.y,.755)*(1.-line(vU.y,.775)))*.8);c=mix(c,bc,b);}ks=.075;sh=11.;}
 else if(vM==5){float a=line(vU.y,uK.x);vec3 s=uC[5];float d=vU.y-uK.x;s=mix(s,uC[3],uQ.x*(line(d,.16)*(1.-line(d,.34))+line(d,.5)*(1.-line(d,.6))));s=mix(s,vec3(.86),line(vU.y,uK.y));s*=1.-.35*(1.-smoothstep(0.,.1,abs(vU.y-uK.y)))*step(uK.y,8.9);
  s*=.93+.07*step(.5,fract(vU.x*46.));c=mix(uC[0]*(1.-.3*(1.-smoothstep(0.,.18,uK.x-vU.y))*step(uK.x,9.)),s,a);skin=1.-a;ks=mix(.1,.03,a);sh=mix(18.,8.,a);}
 else if(vM==6){float f=vU.y;if(uQ.z>1.5)c=mix(c,uC[4],smoothstep(.25,.95,f));else if(uQ.z>.5)c=mix(c,uC[4],line(f,.62));float w=abs(vU.x-.5)*4.;float st=(smoothstep(.05,.032,abs(f-(.4+.3*(w-.9)*(w-.9)+.12*(w-.9))))+smoothstep(.026,.012,abs(f-(.53+.3*(w-.9)*(w-.9)+.12*(w-.9)))))*smoothstep(.42,.5,w)*smoothstep(1.5,1.4,w);c=mix(c,uC[4],clamp(st,0.,1.)*step(uQ.z,.5));ks=.42;sh=34.;}
 else if(vM==8){ks=.25;sh=26.;}
 else if(vM==7){ks=.05;}
 else if(vM==9){ks=uQ.w>.5?.14:.09;sh=16.;skin=uQ.w>.5?0.:1.;}
 else if(vM==10){skin=uK.z>.5?0.:1.;if(uK.z>.5){c*=1.-.25*line(vU.y,5.62);if(uK.w>.5)c=mix(c,uC[3],line(vU.y,5.45)*(1.-line(vU.y,5.85)));}ks=mix(.05,.1,skin);sh=16.;}
 else if(vM==0||vM==13){skin=1.;ks=.1;sh=16.;}
 else if(vM==11){c=L(texture(uX,vU).rgb);skin=1.;ks=.085;sh=20.;
  if(uL>.01){vec2 e=vec2((abs(vU.x-.5)-uE.x)/uE.z,(vU.y-uE.y)/uE.w);float r=dot(e,e);if(r<1.){float lp=mix(-1.15,.42-.5*e.x*e.x,uL),k=smoothstep(1.,.82,r);float cov=uL>.86?1.:line(lp-e.y,0.);c=mix(c,uC[11]*(.97-.05*e.y),cov*k);float w=.13;c=mix(c,vec3(.012,.006,.005),smoothstep(w,w*.5,abs(e.y-lp))*step(abs(e.x),.86));}}}
 else if(vM==14){c=uC[2]*.16;}
 else if(vM==12||vM==15){vec3 hc=vC.a>.5?L(vC.rgb):uC[vM];float s=n1(vU.x*9.+3.*n1(vU.y*3.))*.6+n1(vU.x*31.)*.4;c=hc*(.62+.76*s)+.006*s;ks=.16;sh=9.;N=normalize(N+vec3((s-.5)*.35,0.,0.));wr=.25;}
 vec3 K=normalize(vec3(-.52,.72,.52)),V=vec3(0.,0.,1.);float d=dot(N,K),w=clamp((d+wr)/(1.+wr),0.,1.);
 vec3 am=mix(uAm[1],uAm[0],N.y*.5+.5);float ao=mix(.35,1.,vA);
 vec3 dif=uAm[2]*w*mix(.62,1.,vA);
 if(vM==11||vM==13){am=mix(am,vec3(.46,.41,.42),.6);w=clamp((d+.62)/1.62,0.,1.);dif=uAm[2]*w*mix(.7,1.,vA);}
 if(skin>.5){float t=clamp(1.-abs(d-.02)*2.6,0.,1.);dif+=vec3(.16,.035,.01)*t*uAm[2];}
 vec3 col=c*(am*ao+dif);
 float fr=pow(clamp(1.-max(N.z,0.),0.,1.),2.6);
 float r=(max(dot(N,normalize(vec3(.85,.35,-.42))),0.)+max(dot(N,normalize(vec3(-.9,.28,-.38))),0.)*.75)*fr;
 col+=r*uG.x*(vec3(.16)+c*1.5)*mix(.4,1.,vA);
 vec3 Hh=normalize(K+V);float sp=pow(max(dot(N,Hh),0.),sh)*ks+pow(max(dot(N,normalize(vec3(.6,.5,.65))),0.),sh*1.5)*ks*.35;col+=sp*uAm[2]*mix(.5,1.,vA);
 col=col/(1.+max(col-.72,0.)*.55);
 o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1.);}`;
function init(){if(gl||DEAD)return!!gl;try{const OP={alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'},saf=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
  if(typeof OffscreenCanvas!=='undefined'&&OffscreenCanvas.prototype.transferToImageBitmap&&!saf)try{glc=new OffscreenCanvas(GSZ[0],GSZ[1]);gl=glc.getContext('webgl2',OP)}catch(e){gl=null}
  if(!gl){glc=document.createElement('canvas');glc.width=GSZ[0];glc.height=GSZ[1];gl=glc.getContext('webgl2',OP)}if(!gl){DEAD=true;return false}
  const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  PR=gl.createProgram();gl.attachShader(PR,S(gl.VERTEX_SHADER,VS));gl.attachShader(PR,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(PR);if(!gl.getProgramParameter(PR,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(PR));
  U={};for(const n of['uB','uT','uV','uF','uS','uSc','uK','uX','uC','uQ','uG','uAm','uE','uL'])U[n]=gl.getUniformLocation(PR,n);
  glc.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;BODY=BODY1=null;for(const c of ALLC)c.clear();for(const f of M3.onLost)f()});
  gl.useProgram(PR);gl.uniform1i(U.uX,0);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);BODY=null;return true}catch(e){console.error('3D',e);gl=null;DEAD=true;return false}}
// guarda com limite: descarta o que não é usado há mais tempo
const ALLC=[];
class LRU{constructor(n,del){this.n=n;this.m=new Map();this.del=del;ALLC.push(this)}get(k){const v=this.m.get(k);if(v!==undefined){this.m.delete(k);this.m.set(k,v)}return v}set(k,v){this.m.set(k,v);if(this.m.size>this.n){const f=this.m.keys().next().value;const o=this.m.get(f);this.m.delete(f);if(o&&this.del&&gl)this.del(o)}return v}clear(){this.m.clear()}}
function upload(G){if(!G)return null;const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,G.v,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,G.i,gl.STATIC_DRAW);
 const at=(l,n,t,nm,off,int)=>{gl.enableVertexAttribArray(l);if(int)gl.vertexAttribIPointer(l,n,t,32,off);else gl.vertexAttribPointer(l,n,t,nm,32,off)};
 at(0,3,gl.FLOAT,false,0);at(1,4,gl.BYTE,true,12);at(2,2,gl.FLOAT,false,16);at(3,4,gl.UNSIGNED_BYTE,false,24,true);at(4,4,gl.UNSIGNED_BYTE,true,28);gl.bindVertexArray(null);return{vao,vb,ib,n:G.i.length}}
const freeM=m=>{gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib)},freeT=t=>gl.deleteTexture(t.t);
let BODY=null,BODY1=null;const HEADS=new LRU(130,freeM),HAIRS=new LRU(150,freeM),BEARDS=new LRU(90,freeM),HTEX=new LRU(100,freeT),KTEX=new LRU(80,freeT);
function tex(cv0){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv0);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 if(tex.an===undefined)tex.an=gl.getExtension('EXT_texture_filter_anisotropic');if(tex.an)gl.texParameterf(gl.TEXTURE_2D,tex.an.TEXTURE_MAX_ANISOTROPY_EXT,4);return{t}}

// tons de pele com a luz 3D (mesma ordem do jogo: 0 clara ... 7 negra retinta)
M3.SK3=['#edc2a2','#d9a47c','#c48a60','#a66d45','#7f4e30','#5a3622','#f1cfbb','#3f271b'];

/* ================= 2. ROSTOS =================
   Cada jogador tem estrutura de rosto própria (maxilar, queixo, nariz, boca, olhos, sobrancelhas), sempre a mesma para o
   mesmo nome. Os craques têm os traços ajustados à mão; cabelo, barba, pele e olhos vêm do cadastro do jogo. */
const STAR={
 'Cristiano Ronaldo':{jw:1.0,ck:1.45,ch:1.35,cn:1.15,br:1.05,nl:1.0,nw:.95,lp:.9,ba:.35,ey:.92},'Lionel Messi':{jw:.98,ck:.8,ch:.7,cn:.9,nl:1.12,nw:1.0,lp:.8,br:1.0,ey:.88,fw:1.02},'Neymar':{jw:.95,ck:1.1,ch:1.1,cn:.95,nl:.95,lp:1.1,br:1.05,ey:1.0},
 'Kylian Mbappé':{jw:1.03,ck:1.15,ch:.7,cn:1.1,nl:.95,nw:1.28,lp:1.25,br:1.15,ey:.95,ea:1.12},'Vinícius Júnior':{jw:.93,ck:1.2,ch:1.25,cn:.9,nl:.95,nw:1.3,lp:1.4,br:.95,ey:1.0,jl:1.05},'Jude Bellingham':{jw:.98,ck:1.2,ch:1.1,cn:1.1,nl:1.0,nw:1.2,lp:1.3,br:1.1,ey:.98,jl:1.04},
 'Erling Haaland':{jw:1.08,ck:1.1,ch:1.1,cn:1.25,nl:1.05,nw:1.05,lp:1.05,br:.7,ba:.3,ey:.85,jl:1.1,fw:.97},'Lamine Yamal':{jw:.95,ck:.95,ch:.8,cn:.9,nl:.95,nw:1.15,lp:1.25,br:1.2,ey:1.08},'Mohamed Salah':{jw:.97,ck:1.2,ch:1.3,cn:1.05,nl:1.12,nw:1.12,lp:1.1,br:1.25,ey:1.05},
 'Kevin De Bruyne':{jw:.97,ck:.9,ch:.9,cn:.95,nl:1.02,nw:1.0,lp:.9,br:.65,ey:.95},'Harry Kane':{jw:.99,ck:.9,ch:1.15,cn:1.3,nl:1.15,nw:.98,lp:.75,br:.95,ey:.85,jl:1.08},'Robert Lewandowski':{jw:1.0,ck:1.3,ch:1.3,cn:1.1,nl:1.05,nw:.95,lp:.8,br:.9,ey:.85},
 'Rodri':{jw:1.02,ck:1.0,ch:.9,cn:1.1,nl:1.1,nw:1.0,lp:.85,br:1.15,ey:.9},'Pedri':{jw:.94,ck:.95,ch:1.05,cn:.9,nl:1.08,nw:1.0,lp:.95,br:1.2,ey:.98},'Gavi':{jw:.95,ck:.95,ch:.8,cn:.95,nl:1.0,nw:1.0,lp:1.0,br:1.15,ey:1.0},'Raphinha':{jw:.97,ck:1.15,ch:1.2,cn:1.0,nl:1.05,nw:1.12,lp:1.1,br:1.05,ey:.95},
 'Bukayo Saka':{jw:.97,ck:1.0,ch:.7,cn:.95,nl:.95,nw:1.3,lp:1.35,br:1.0,ey:1.08},'Virgil van Dijk':{jw:1.08,ck:1.25,ch:1.1,cn:1.25,nl:1.0,nw:1.15,lp:1.15,br:.95,ey:.9,jl:1.08},'Luka Modrić':{jw:.93,ck:1.3,ch:1.5,cn:1.0,nl:1.2,nw:1.0,lp:.8,br:.8,ey:.9,jl:1.06},'Antoine Griezmann':{jw:.96,ck:1.05,ch:1.1,cn:.95,nl:1.08,lp:.9,br:.85,ey:.92},
 'Ousmane Dembélé':{jw:.94,ck:1.1,ch:1.2,cn:.95,nl:.98,nw:1.25,lp:1.3,ey:1.0},'Phil Foden':{jw:.95,ck:.9,ch:.9,cn:.95,nl:1.0,lp:.9,br:.75,ey:.95},'Cole Palmer':{jw:.94,ck:.95,ch:1.0,cn:.95,nl:1.08,lp:.95,br:.7,ey:.9,jl:1.06},'Declan Rice':{jw:1.0,ck:1.0,ch:.95,cn:1.1,nl:1.05,lp:.95,br:.85,ey:.9},
 'Martin Ødegaard':{jw:.95,ck:1.0,ch:1.0,cn:.95,nl:1.02,lp:.95,br:.7,ey:.95},'Bruno Fernandes':{jw:.96,ck:1.1,ch:1.25,cn:1.0,nl:1.12,lp:.85,br:1.15,ey:.9},'Rúben Dias':{jw:1.05,ck:1.05,ch:.9,cn:1.2,nl:1.08,lp:.9,br:1.25,ba:.3,ey:.88},'Thibaut Courtois':{jw:.98,ck:1.1,ch:1.2,cn:1.1,nl:1.2,lp:.85,br:.9,ey:.88,jl:1.1},
 'Alisson':{jw:1.05,ck:1.05,ch:.8,cn:1.1,nl:1.05,lp:.9,br:.95,ey:.9},'Alisson Becker':{jw:1.05,ck:1.05,ch:.8,cn:1.1,nl:1.05,lp:.9,br:.95,ey:.9},'Gianluigi Donnarumma':{jw:1.03,ck:.95,ch:.8,cn:1.1,nl:1.12,lp:1.0,br:1.2,ey:.95,jl:1.06},'Federico Valverde':{jw:.98,ck:1.15,ch:1.2,cn:1.05,nl:1.05,lp:.95,br:1.1,ey:.92},
 'Achraf Hakimi':{jw:.98,ck:1.1,ch:1.0,cn:1.05,nl:1.02,nw:1.12,lp:1.15,br:1.15,ey:1.0},'Marquinhos':{jw:.99,ck:1.1,ch:1.0,cn:1.05,nl:1.02,nw:1.1,lp:1.05,br:1.0,ey:.95},'Estêvão':{jw:.94,ck:.95,ch:.8,cn:.9,nl:.92,nw:1.25,lp:1.3,br:1.0,ey:1.08},'Endrick':{jw:1.04,ck:1.0,ch:.6,cn:1.05,nl:.92,nw:1.3,lp:1.3,br:1.0,ey:.98},'Rodrygo':{jw:.94,ck:1.05,ch:1.0,cn:.92,nl:.95,nw:1.2,lp:1.25,ey:1.02},
 'Florian Wirtz':{jw:.95,ck:.95,ch:.95,cn:.95,nl:1.02,lp:.95,br:.8,ey:.95},'Jamal Musiala':{jw:.95,ck:1.0,ch:.8,cn:.9,nl:.95,nw:1.12,lp:1.2,br:1.0,ey:1.06},'Alexander Isak':{jw:.94,ck:1.15,ch:1.2,cn:1.0,nl:1.02,nw:1.15,lp:1.2,ey:.98,jl:1.06},'Viktor Gyökeres':{jw:1.03,ck:1.1,ch:1.05,cn:1.15,nl:1.02,lp:.9,br:.9,ey:.88},'Julián Álvarez':{jw:.97,ck:1.0,ch:.9,cn:.95,nl:1.02,lp:.95,br:1.1,ey:.95},
 'Lautaro Martínez':{jw:1.02,ck:1.05,ch:.9,cn:1.05,nl:1.05,lp:.95,br:1.2,ey:.92},'Son Heung-min':{jw:.98,ck:1.1,ch:.8,cn:.95,nl:.88,nw:1.05,lp:1.05,br:.95,ey:.72,es:.02},'Khvicha Kvaratskhelia':{jw:.96,ck:1.15,ch:1.3,cn:1.0,nl:1.2,lp:.9,br:1.15,ey:.95}};
const FPC=new Map();
function sigOf(b){return[b.sk|0,b.hc|0,b.hs|0,b.bd|0,b.ey|0].join('.')}
const NAMES=new Map();// visual -> nome (jogadores em campo), para os cartões que não trazem o nome
function facePar(b){const nm=b.fn||NAMES.get(sigOf(b))||'';const key=(nm||sigOf(b))+'|'+(b.sk|0);let F=FPC.get(key);if(F)return F;
 const r=rngS('rosto'+(nm||sigOf(b))),v=(m,d)=>m+(r()+r()-1)*d,sk=b.sk|0,dark=sk===5||sk===7||sk===4,mid=sk===3||sk===2;
 F={jw:v(1,.09),jl:v(1.02,.09),nl:v(dark?.95:1.04,.17),nw:v(dark?1.22:mid?1.1:1,.14),nb:v(.2,.7),lp:v(dark?1.28:mid?1.08:.9,.2),lw:v(1.02,.1),br:v(b.hc===3||b.hc===6||b.hc===8?.8:1,.25),ba:v(-.1,.35),ck:v(1.05,.35),ch:v(.95,.45),cn:v(1.05,.25),ey:v(.96,.12),ew:v(1,.07),es:v(0,.03),fw:v(1,.035),ea:v(1,.16),bt:v(1.05,.4)};
 const S=STAR[nm];if(S)Object.assign(F,S);
 // rosto fofo: as diferenças entre jogadores continuam, mas nenhuma chega a endurecer o rosto
 {const so=(k,a,m=1)=>{F[k]=m+(F[k]-1)*a};so('jw',.55);so('jl',.45);so('nl',.55,.96);so('nw',.55,.98);so('lp',.6);so('lw',.7);so('br',.6,1.02);so('ck',.35,1.02);so('cn',.45,.95);so('ey',.7,1.02);so('ew',.6);so('fw',.6);so('ea',.6,1.02);so('bt',.4);F.ba*=.45;F.es*=.6}
 F.sm=r();F.k=key;if(FPC.size>900)FPC.clear();FPC.set(key,F);return F}

function paintHead(b,F,S){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),sk=M3.SK3[b.sk|0]||M3.SK3[1],hcol=HAIR[b.hc|0]||HAIR[0],fc=b.fc!=null&&b.fc>=0?HAIR[b.fc]||hcol:hcol,dk=(b.sk|0)===5||(b.sk|0)===7,lt=(b.sk|0)===0||(b.sk|0)===6||(b.sk|0)===1;
 const R=rngS('pele'+F.k),P=(X,Y)=>{const u=M3.faceUV(X,Y,F);return[u[0]*S,u[1]*S]},D=(th,y)=>{const u=M3.dirUV(th*RAD,y);return[u[0]*S,u[1]*S]},px=S/3.2;
 x.fillStyle=sk;x.fillRect(0,0,S,S);
 const spot=(X,Y,r,ry,col,a)=>{const[p,q]=P(X,Y);x.save();x.translate(p,q);x.scale(1.1,ry/r);const G=x.createRadialGradient(0,0,0,0,0,r*px),C=hx(col);G.addColorStop(0,`rgba(${C},${a})`);G.addColorStop(.5,`rgba(${C},${a*.55})`);G.addColorStop(1,`rgba(${C},0)`);x.fillStyle=G;x.beginPath();x.arc(0,0,r*px,0,7);x.fill();x.restore()};
 const shd=mixH(sk,dk?'#1a0c06':'#8a4326',.5),hot=dk?'#8a2f22':(b.sk|0)===4||(b.sk|0)===3?'#c4442e':'#ee5a4c',hi=mixH(sk,'#fff1df',.55);
 // pele de boneco: lisa, com bochechas coradas e luz suave
 for(const s of[-1,1]){spot(s*.76,-.44,.42,.32,hot,lt?.34:.24);spot(s*.76,-.44,.2,.15,hot,lt?.14:.1);spot(s*.46,.02,.36,.3,shd,.12);spot(s*.6,-.2,.26,.12,hi,.22);spot(s*1.0,-.85,.4,.4,shd,.12);spot(s*.92,.75,.4,.5,shd,.08)}
 spot(0,-.33,.2,.14,hot,lt?.26:.16);spot(-.03,-.3,.09,.07,'#ffffff',lt?.3:.2);spot(0,.8,.75,.32,hi,.2);spot(0,-1.12,.3,.16,hi,.16);spot(0,-.5,.17,.045,shd,.34);spot(0,-1.45,.8,.1,shd,.34);
 // sardas nos ruivos claros
 if(lt&&((b.hc|0)===4||(b.hc|0)===7)){x.fillStyle=rgba('#a5562a',.35);for(let i=0;i<70;i++){const X=(R()*2-1)*.85,Y=-.48+R()*.34,[p,q]=P(X,Y);x.beginPath();x.arc(p,q,px*(.008+R()*.01),0,7);x.fill()}}
 // caminho suave por pontos do rosto
 const path=(pts,close)=>{const n=pts.length,G=i=>pts[close?(i+n)%n:cl(i,0,n-1)];x.beginPath();const m=close?n:n-1;for(let i=0;i<m;i++){const a=G(i-1),q=G(i),r=G(i+1),d=G(i+2);for(let k=0;k<6;k++){const t=k/6,t2=t*t,t3=t2*t,f=j=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-d[j])*t2+(3*q[j]-a[j]-3*r[j]+d[j])*t3);const z=P(f(0),f(1));i||k?x.lineTo(z[0],z[1]):x.moveTo(z[0],z[1])}}if(close)x.closePath();else{const z=P(...pts[n-1]);x.lineTo(z[0],z[1])}};
 /* --- couro cabeludo: degradês raspados e base escura sob o cabelo --- */
 const hs=M3.hsMap(b.hs|0);if(hs>=0){let Dd=null;try{Dd=h3def(hs)}catch(e){}
  const area=(ef,off)=>{x.beginPath();let f=true;for(let a=-180;a<=180;a+=4){const w=M3.warp(sp3([0,0,0],a,cl(ef(a)+off,-60,86),17)),az=Math.atan2(w[0],w[2]);const q=D(a>=180?180:a<=-180?-180:az/RAD,w[1]);f?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]);f=false}x.lineTo(S,0);x.lineTo(0,0);x.closePath()};
  if(Dd){for(const s of Dd.stub){x.fillStyle=rgba(s.col||hcol,Math.min(.9,s.a*1.45));for(const o of[-2.5,0,2.5]){x.globalAlpha=.4;area(s.ef,o);x.fill()}x.globalAlpha=1}
   for(const k of Dd.cap){x.fillStyle=mixH(k.col||hcol,'#000000',.25);x.globalAlpha=.95;area(k.ef,1.5);x.fill();x.globalAlpha=1}
   // pontinhos do cabelo raspado
   if(Dd.stub.length&&S>=512){x.fillStyle=rgba(mixH(hcol,'#000000',.3),.28);const s=Dd.stub[0];for(let i=0;i<1500;i++){const a=R()*360-180,e=R()*70-15;if(e<s.ef(a)+2)continue;const w=M3.warp(sp3([0,0,0],a,e,17)),q=D(Math.atan2(w[0],w[2])/RAD,w[1]);x.fillRect(q[0],q[1],S/512*1.1,S/512*1.1)}}}}
 /* --- barba: sombra pintada e base dos fios --- */
 const Bd=M3.bdDef(b.bd|0);if(Bd){const bc=mixH(fc,'#000000',.08);
  const reg=(t0,t1,top,bot,a,dots)=>{const m=(o)=>{x.beginPath();for(let t=t0;t<=t1+.1;t+=(t1-t0)/40){const A=Math.abs(t),q=D(t,M3.BY(top(A)+o));t===t0?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1])}for(let t=t1;t>=t0-.1;t-=(t1-t0)/40){const A=Math.abs(t),q=D(t,Math.max(-1.55,M3.BY(Math.max(top(A)+.2,bot(A)+1.5))));x.lineTo(q[0],q[1])}x.closePath()};
   x.fillStyle=rgba(bc,1);for(const o of[-.55,0,.55,1.1]){x.globalAlpha=a*.32;m(o);x.fill()}x.globalAlpha=1;
   if(dots&&S>=512){x.fillStyle=rgba(mixH(bc,'#000000',.35),.4);for(let i=0;i<2600;i++){const t=t0+(t1-t0)*R(),A=Math.abs(t),y=-3+R()*20;if(y<top(A)+.3||y>bot(A)+1)continue;const q=D(t,M3.BY(y));x.fillRect(q[0],q[1],S/512,S/512*1.5)}}};
  if(Bd.j){const j=Bd.j,X=BD_TX[j.tx]||BD_TX.full,s=Math.min(j.span||97,95);const A=X.dots?X.d*1.05:.95;if(j.top==='chin')reg(-26,26,bdTopFn(j),bdBotFn({...j,L:0}),A,1);else reg(-s,s,bdTopFn(j),bdBotFn({...j,L:0}),A,1)}
  if(Bd.s){const yb=Bd.s==='short'?3:8.5;for(const s of[1,-1])reg(s>0?82:-96,s>0?96:-82,()=>-4,()=>yb-1.5,.9,1)}
  if(Bd.ch){reg(-96,-38,BD_T.full,a=>BD_B0(a)-1.5,.95);reg(38,96,BD_T.full,a=>BD_B0(a)-1.5,.95)}
  for(const[k,T]of[[Bd.m,BD_M],[Bd.c,BD_C]])if(k&&T[k]){x.fillStyle=bc;x.globalAlpha=.92;x.beginPath();T[k].forEach((p,i)=>{const q=D(p[0],Math.max(-1.5,M3.BY(p[1])));i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.fill();x.lineJoin='round';x.lineWidth=px*.02;x.strokeStyle=rgba(bc,.5);x.stroke();x.globalAlpha=1}}
 /* --- boca: sorriso --- */
 {const w=.3*F.lw,f=F.lp,dkl=mixH(sk,dk?'#2a0c0a':'#6a1f1a',.8),ll=mixH(sk,dk?'#b05a52':'#e0665c',dk?.42:.46),open=(F.sm>.5||(Bd&&Bd.j))&&!b.gls,c0=-.655,m0=-.742;x.lineCap='round';x.lineJoin='round';
  if(open){// sorriso aberto com dentes
   const lo=-.865-.02*f;x.fillStyle='#4a1210';path([[-w,c0],[-w*.5,-.7],[0,-.712],[w*.5,-.7],[w,c0],[w*.72,-.79],[w*.3,lo+.012],[0,lo],[-w*.3,lo+.012],[-w*.72,-.79]],true);x.fill();x.save();x.clip();
   x.fillStyle='#fbf8f2';path([[-w*1.1,c0+.05],[w*1.1,c0+.05],[w*.95,-.735],[w*.45,-.782],[0,-.79],[-w*.45,-.782],[-w*.95,-.735]],true);x.fill();spot(0,lo-.0,.15,.07,'#e2706a',.95);x.restore();
   x.strokeStyle=rgba(mixH(ll,'#000000',.12),.85);x.lineWidth=px*.03;path([[-w*.72,-.8],[-w*.3,lo-.004],[0,lo-.016],[w*.3,lo-.004],[w*.72,-.8]]);x.stroke();x.strokeStyle=rgba(dkl,.85);x.lineWidth=px*.02;path([[-w*1.04,c0+.008],[-w*.5,-.697],[0,-.71],[w*.5,-.697],[w*1.04,c0+.008]]);x.stroke()}
  else{x.fillStyle=rgba(ll,.8);path([[-w*.86,-.69],[-w*.4,-.665],[0,-.685],[w*.4,-.665],[w*.86,-.69],[w*.5,-.735],[0,m0],[-w*.5,-.735]],true);x.fill();
   x.fillStyle=ll;path([[-w*.84,-.7],[-w*.45,-.732],[0,m0],[w*.45,-.732],[w*.84,-.7],[w*.5,-.8-.015*f],[0,-.822-.03*f],[-w*.5,-.8-.015*f]],true);x.fill();spot(0,-.785,.12,.03,'#ffffff',.3);
   x.strokeStyle=rgba(dkl,.9);x.lineWidth=px*.026;path([[-w*1.06,c0+.004],[-w*.55,-.722],[0,m0],[w*.55,-.722],[w*1.06,c0+.004]]);x.stroke()}
  for(const s of[-1,1]){x.strokeStyle=rgba(shd,.42);x.lineWidth=px*.02;path([[s*(w*1.06+.035),c0+.04],[s*(w*1.06+.05),c0+.005],[s*(w*1.06+.035),c0-.035]]);x.stroke()}}
 /* --- narinas discretas --- */
 for(const s of[-1,1]){x.fillStyle=rgba(mixH(sk,'#2a0f08',.75),.6);const X=s*.075*F.nw;path([[X-.032,-.452],[X,-.438],[X+.034,-.452],[X,-.464]],true);x.fill()}
 /* --- olhos grandes --- */
 const iris=EYES[b.ey|0]||EYES[0],li=mixH(iris,'#ffffff',.3);
 for(const s of[-1,1]){const cx=.48*s,cy=.005,w=.258*F.ew,h=.235*F.ey,es=F.es||0;
  const up=[[cx-s*w,cy-.03],[cx-s*w*.8,cy+h*.56],[cx-s*w*.25,cy+h*.98],[cx+s*w*.35,cy+h*.96+es*.5],[cx+s*w*.84,cy+h*.5+es],[cx+s*w*1.03,cy-.012+es]],lo=[[cx+s*w*1.03,cy-.012+es],[cx+s*w*.76,cy-h*.6],[cx+s*w*.1,cy-h*.86],[cx-s*w*.62,cy-h*.66],[cx-s*w,cy-.03]];
  spot(cx,cy+.06,.36,.3,shd,.16);
  x.save();path([...up,...lo.slice(1,-1)],true);x.fillStyle='#fbf8f4';x.fill();x.clip();
  const circ=(X,Y,r,ry)=>{x.beginPath();for(let i=0;i<=28;i++){const a=i/28*2*PI,q=P(X+Math.cos(a)*r,Y+Math.sin(a)*(ry||r));i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.closePath()};
  const ix=cx-s*.024,iy=cy+.014,ir=.182;circ(ix,iy,ir,ir*1.06);x.fillStyle=mixH(iris,'#000000',.62);x.fill();circ(ix,iy,ir*.86,ir*.92);x.fillStyle=iris;x.fill();
  // brilho em meia-lua na parte de baixo da íris
  x.save();circ(ix,iy,ir*.84,ir*.9);x.clip();spot(ix,iy-.115,.15,.115,li,.95);x.restore();
  circ(ix,iy+.006,ir*.5,ir*.54);x.fillStyle='#0a0708';x.fill();
  x.strokeStyle='rgba(30,16,14,.3)';x.lineWidth=px*.085;path(up);x.stroke();
  circ(ix-.06,iy+.076,.05);x.fillStyle='#ffffff';x.fill();circ(ix+.066,iy-.072,.024);x.globalAlpha=.85;x.fill();x.globalAlpha=1;x.restore();
  // cílios de cima, grossos e arredondados
  x.lineCap='round';x.lineJoin='round';x.strokeStyle='#1c100d';x.lineWidth=px*.04;path(up);x.stroke();x.lineWidth=px*.03;path([[cx+s*w*.8,cy+h*.52+es],[cx+s*w*1.02,cy+.03+es],[cx+s*w*1.14,cy+.045+es]]);x.stroke();
  x.strokeStyle=rgba(mixH(sk,'#2a0f08',.6),.45);x.lineWidth=px*.014;path(lo);x.stroke();
  x.strokeStyle=rgba(shd,.5);x.lineWidth=px*.018;path([[cx-s*w*.7,cy+h*.98+.03],[cx,cy+h+.062],[cx+s*w*.75,cy+h*.86+.05]]);x.stroke();
  // sobrancelha macia e arredondada
  const ba=F.ba*.05,t=.078*F.br,bcol=mixH(fc===hcol?hcol:hcol,sk,(b.hc===8||b.hc===6)?.45:.12),bk=lum(bcol)>.5?mixH(bcol,'#5a3a1a',.4):bcol,by=.365+(F.ey-1)*.12;
  const bl=[[cx-s*.21,by-ba],[cx-s*.06,by+.045-ba*.5],[cx+s*.1,by+.052],[cx+s*.23,by+.02],[cx+s*.31,by-.04]],bt=bl.map(([X,Y],i)=>[X,Y+t*[.86,1.12,1.02,.8,.28][i]]);
  x.fillStyle=bk;x.strokeStyle=bk;x.lineWidth=px*.022;x.globalAlpha=.95;path([...bl,...bt.reverse()],true);x.fill();x.stroke();x.globalAlpha=1;
  if(S>=512){x.strokeStyle=rgba(mixH(bk,'#000000',.3),.35);x.lineWidth=px*.007;for(let i=0;i<16;i++){const k=i/15,X=cx+s*(-.18+.42*k),Y=by+.05*Math.sin(Math.min(1,k*1.2)*PI*.6)-ba*(1-k);const a=P(X,Y+t*.15),q=P(X+s*.03,Y+t*(.95-k*.4));x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(q[0],q[1]);x.stroke()}}
  // óculos (técnicos)
  if(b.gls){x.strokeStyle='#141414';x.lineWidth=px*.035;path([[cx-.29,.2],[cx,.27],[cx+.29,.2],[cx+.29,-.14],[cx,-.24],[cx-.29,-.14]],true);x.stroke();x.fillStyle='rgba(210,230,255,.1)';x.fill();x.beginPath();let q=P(cx+s*.3,.12);x.moveTo(q[0],q[1]);q=D(s*88,.12);x.lineTo(q[0],q[1]);x.stroke();if(s>0){x.beginPath();q=P(-.17,.1);x.moveTo(q[0],q[1]);q=P(.17,.1);x.lineTo(q[0],q[1]);x.stroke()}}}
 return c}
const lum=h=>{const c=hx(h);return(.3*c[0]+.59*c[1]+.11*c[2])/255};

/* ================= 3. UNIFORMES ================= */
let FONT_OK=false;
function paintKit(k,S){const c=document.createElement('canvas');c.width=S*2;c.height=S*1.5;const x=c.getContext('2d'),c1=k.c1,c2=k.c2,W=4.7,H=7.46,V=k.pat||'plain',v=hash([c1,c2,k.logo].join())%6,lt=lum(c1)>.55;
 const zone=(X,Y,w,h,uw,uh,fn)=>{x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.setTransform(w/uw,0,0,h/uh,X+w/2,Y);fn();x.restore()};
 for(const side of[0,1])zone(S*side,0,S,S,W,H,()=>{const f=!side,m=f?1:-1;
  x.fillStyle=c1;x.fillRect(-3,-.1,6,9);
  if(k.suit){paintSuit(x,k,f);return}
  // desenho tom sobre tom (uniformes lisos têm textura de camisa moderna)
  const tn=(a)=>x.fillStyle=lt?`rgba(0,0,0,${a*.75})`:`rgba(255,255,255,${a})`;
  if(V==='plain'||V==='sleeves'){
   if(v===0){for(let y=.4;y<8.4;y+=.62){tn(.055);x.beginPath();x.moveTo(-2.8,y+.55);x.lineTo(0,y);x.lineTo(2.8,y+.55);x.lineTo(2.8,y+.83);x.lineTo(0,y+.28);x.lineTo(-2.8,y+.83);x.fill()}}
   else if(v===1){for(let X=-2.75;X<2.8;X+=.46){tn(.05);x.fillRect(X,0,.23,8.3)}}
   else if(v===2){tn(.05);for(let i=0;i<9;i++)for(let j=0;j<14;j++)if((i+j)%2){const X=-2.75+i*.62,y=j*.62;x.beginPath();x.moveTo(X,y);x.lineTo(X+.62,y+.31);x.lineTo(X,y+.62);x.fill()}}
   else if(v===3){const G=x.createLinearGradient(0,0,0,8.3);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,lt?'rgba(0,0,0,.09)':'rgba(0,0,0,.24)');x.fillStyle=G;x.fillRect(-3,0,6,9)}
   else if(v===4){for(let y=.3;y<8.4;y+=.5){tn(.05);x.beginPath();for(let X=-2.8;X<=2.81;X+=.2)x.lineTo(X,y+.09*Math.sin(X*4));for(let X=2.8;X>=-2.81;X-=.2)x.lineTo(X,y+.22+.09*Math.sin(X*4));x.fill()}}
   else{tn(.055);for(let i=-9;i<10;i++){x.beginPath();x.moveTo(i*.7,0);x.lineTo(i*.7+.3,0);x.lineTo(i*.7+.3+2.6,8.4);x.lineTo(i*.7+2.6,8.4);x.fill()}}}
  x.fillStyle=c2;
  switch(V){case'vstripes':{const w=W/7;for(let i=-3;i<=3;i+=2)x.fillRect(i*w-w/2,-.1,w,9);if(!f){x.fillRect(-W/2-.1,-.1,.01,9)}break}
   case'pin':for(let X=-2.6;X<2.7;X+=.4)x.fillRect(X,-.1,.055,9);break;case'hoops':for(let y=.5;y<8.4;y+=1.5)x.fillRect(-3,y,6,.75);break;case'thoops':for(let y=.4;y<8.4;y+=.55)x.fillRect(-3,y,6,.14);break;
   case'halves':if(f)x.fillRect(0,-.1,3,9);else x.fillRect(-3,-.1,3,9);break;case'diag':x.beginPath();x.moveTo(2.8*m,-.1);x.lineTo(2.8*m,8.4);x.lineTo(-2.8*m,8.4);x.fill();break;
   case'band':x.fillRect(-3,2.35,6,1.35);break;case'cband':x.fillRect(-.72,-.1,1.44,9);break;case'cross':x.fillRect(-.45,-.1,.9,9);x.fillRect(-3,2.6,6,.95);break;
   case'sash':x.beginPath();x.moveTo(-2.4*m,.2);x.lineTo(-1.1*m,-.1);x.lineTo(2.8*m,6.4);x.lineTo(2.8*m,8.2);x.lineTo(-2.4*m,2.1);x.fill();break;
   case'checks':{const n=.92;for(let i=-3;i<3;i++)for(let j=0;j<9;j++)if((i+j)&1)x.fillRect(i*n,j*n,n,n);break}
   case'fade':{const G=x.createLinearGradient(0,1.5,0,8.2);G.addColorStop(0,rgba(c2,0));G.addColorStop(1,c2);x.fillStyle=G;x.fillRect(-3,-.1,6,9);break}}
  // painel lateral, vivos e barra
  if(!k.ref&&(v%2===0)&&V!=='vstripes'&&V!=='checks'){x.fillStyle=c2;x.fillRect(-2.36,2.0,.13,6.3);x.fillRect(2.23,2.0,.13,6.3)}
  x.fillStyle='rgba(0,0,0,.12)';x.fillRect(-3,7.16,6,.045);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(-3,7.205,6,.04);
  // costura dos ombros
  x.strokeStyle='rgba(0,0,0,.14)';x.lineWidth=.035;x.beginPath();x.moveTo(-2.3,.95);x.quadraticCurveTo(-1.6,.55,-1,.25);x.moveTo(2.3,.95);x.quadraticCurveTo(1.6,.55,1,.25);x.stroke();
  if(!f&&!k.ref){x.fillStyle=c2;x.fillRect(-.17,.12,.34,.95);x.fillStyle=mixH(c1,'#000000',.35);x.fillRect(-.03,.12,.06,.95)}
  // dobras do tecido
  const soft=(X,Y,L,w,a,col,o)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(L,w);const G=x.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,`rgba(${col},${o})`);G.addColorStop(.6,`rgba(${col},${o*.35})`);G.addColorStop(1,`rgba(${col},0)`);x.fillStyle=G;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()};
  const fold=(X,Y,L,a,o,w)=>{soft(X,Y,L,w,a,'0,0,0',o);soft(X+Math.sin(a)*w*.9,Y-Math.cos(a)*w*.9,L*.9,w*.8,a,'255,255,255',o*.8)};
  const Rr=rngS(k.key+side);for(const s of[-1,1]){fold(s*1.45,2.6,1.1,s*.85,.15,.2);fold(s*1.3,3.3,1.2,s*1.0,.1,.2);fold(s*1.15,5.5+Rr()*.3,1.2,-s*.55,.12,.2);fold(s*.9,6.3,1.1,-s*.3,.1,.18);fold(s*(.7+Rr()*.4),4.8,1.0,s*.4,.08,.18)}
  // número, nome e escudo
  const ink=k.ink||(lum(c1)>.55?'#141414':'#ffffff'),busy=V==='vstripes'||V==='checks'||V==='halves'||V==='hoops'||V==='diag'||V==='cband'||V==='pin',ol=lum(ink)>.5?'#111111':'#ffffff';
  const txt=(t,X,Y,sz,mw,o)=>{x.save();x.translate(X,Y);x.scale(.02,.02);x.font=`800 ${sz*50}px 'Barlow Condensed',Impact,sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';const w=x.measureText(t).width/50;if(w>mw)x.scale(mw/w,1);if(o){x.strokeStyle=ol;x.lineWidth=o*50;x.strokeText(t,0,0)}x.fillStyle=ink;x.fillText(t,0,0);x.restore()};
  if(!f&&k.num!=null&&k.num!==''){txt(String(k.num),0,4.95,3.3,2.35,busy?.28:0);if(k.nm)txt(k.nm,0,1.88,.7,2.55,busy?.15:0)}
  if(f){if(k.nat&&k.num!=null&&k.num!=='')txt(String(k.num),0,4.35,1.4,1.2,busy?.2:0);
   if(k.logo){const im=crestImg(k.logo);if(im){try{const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,sz=.92,a=iw/ih;x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=S*.006;x.drawImage(im,.84-sz*Math.min(1,a)/2,1.72,sz*Math.min(1,a),sz/Math.max(1,a));x.shadowBlur=0}catch(e){}}else k.wait=true}
   // etiqueta da casa: a bola do jogo, do outro lado do peito
   x.strokeStyle=busy?ink:(rgbDist2(c1,c2)>90?c2:ink);x.lineWidth=.065;x.beginPath();x.moveTo(-1.02,2.2);x.lineTo(-.83,1.96);x.lineTo(-.64,2.2);x.moveTo(-1.02,2.41);x.lineTo(-.83,2.17);x.lineTo(-.64,2.41);x.stroke();
   if(k.ref){x.fillStyle=c2;x.fillRect(.55,2.1,.85,.95);x.fillStyle=c1;x.fillRect(.62,2.45,.71,.05)}}});
 // calção: perna direita e perna esquerda
 for(const side of[0,1])zone(S*side,S,S,S/2,6.9,3.29,()=>{const sh=k.sh;x.fillStyle=sh;x.fillRect(-4,-.1,8,4);const l2=lum(sh)>.55,ac=rgbDist2(sh,c2)>80?c2:rgbDist2(sh,c1)>80?c1:(l2?'#222222':'#ffffff');
  if(!k.suit){x.fillStyle=ac;if(v%3!==1)x.fillRect(-.13,-.1,.26,4);else{x.fillRect(-.24,-.1,.12,4);x.fillRect(.12,-.1,.12,4)}x.fillStyle='rgba(0,0,0,.16)';x.fillRect(-4,2.68,8,.06)}
  const G=(X,a,w)=>{const q=x.createLinearGradient(X-w,0,X+w,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,`rgba(0,0,0,${a})`);q.addColorStop(1,`rgba(255,255,255,${a*.5})`);x.fillStyle=q;x.fillRect(X-w,.3,2*w,2.5)};G(1.1,.09,.3);G(-1.3,.08,.35);G(2.6,.07,.3);
  if(k.suit||k.ref)return;const ink=l2?'#141414':'#ffffff';
  if(side===0&&k.num!=null&&k.num!==''){x.save();x.translate(1.72,2.2);x.scale(.02,.02);x.font="800 58px 'Barlow Condensed',Impact,sans-serif";x.textAlign='center';x.fillStyle=ink;x.fillText(String(k.num),0,0);x.restore()}
  if(side===1&&k.logo){const im=crestImg(k.logo);if(im){try{x.drawImage(im,-2.12,1.42,.8,.8)}catch(e){}}else k.wait=true}});
 return c}
const rgbDist2=(a,b)=>{const A=hx(a),C=hx(b);return Math.hypot(A[0]-C[0],A[1]-C[1],A[2]-C[2])};
function paintSuit(x,k,f){const dk=mixH(k.c1,'#000000',.4),lt=mixH(k.c1,'#ffffff',.12);x.fillStyle=k.c1;x.fillRect(-3,-.1,6,9);
 x.fillStyle=rgba(lt,.25);for(let X=-2.7;X<2.8;X+=.36)x.fillRect(X,0,.03,9);
 if(!f){x.fillStyle=dk;x.fillRect(-.03,1,.06,8);x.fillRect(-.9,0,1.8,.32);x.fillRect(-.04,6.4,.08,2);return}
 x.fillStyle=k.shirt||'#f4f4f4';x.beginPath();x.moveTo(-.95,-.1);x.lineTo(.95,-.1);x.lineTo(.06,4.5);x.lineTo(-.06,4.5);x.fill();x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.moveTo(-.95,-.1);x.lineTo(-.5,-.1);x.lineTo(-.04,4.5);x.fill();
 x.fillStyle=k.c2;x.beginPath();x.moveTo(-.2,.12);x.lineTo(.2,.12);x.lineTo(.13,.5);x.lineTo(.27,3.4);x.lineTo(0,3.95);x.lineTo(-.27,3.4);x.lineTo(-.13,.5);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-.16,.46,.32,.05);
 x.fillStyle=dk;for(const s of[-1,1]){x.beginPath();x.moveTo(s*.8,-.1);x.lineTo(s*1.45,.35);x.lineTo(s*1.2,1.7);x.lineTo(s*1.5,1.95);x.lineTo(s*.08,4.7);x.lineTo(s*.05,4.3);x.fill()}
 x.strokeStyle=rgba('#000000',.4);x.lineWidth=.04;x.beginPath();x.moveTo(.05,4.6);x.lineTo(.12,8.3);x.stroke();x.fillStyle='rgba(0,0,0,.65)';for(const y of[5,6.1]){x.beginPath();x.arc(.02,y,.1,0,7);x.fill()}
 x.fillStyle=dk;x.fillRect(-1.9,5.6,1.0,.1);x.fillRect(.95,5.6,1.0,.1);x.fillStyle=k.shirt||'#f4f4f4';x.fillRect(-1.75,2.35,.55,.13);
 if(k.logo){const im=crestImg(k.logo);if(im)try{x.drawImage(im,1.35,1.95,.8,.8)}catch(e){}else k.wait=true}}
M3.onLost=[];
Object.assign(M3,{init,paintHead,paintKit,facePar,sigOf,NAMES,hx,mixH,linH,lum});

M3._={get gl(){return gl},get glc(){return glc},U,LRU,upload,freeM,freeT,HEADS,HAIRS,BEARDS,HTEX,KTEX,tex,hash,rngS,cl,mix,sm,RAD,PI,rgba,rgbDist2,get BODY(){return BODY||(BODY=upload(M3.body()))},get BODY1(){return BODY1||(BODY1=upload(M3.body(1)))},get u(){return U},get PR(){return PR}};
})();
