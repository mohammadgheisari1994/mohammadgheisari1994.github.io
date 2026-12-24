// One cloud of particles sits behind the whole page. In the header it is an eye; as you scroll it
// dives through the pupil, becomes a figure for each project, and closes as the eye again.
// Shapes: 0 eye, 2 circuit board, 3 speech wave, 4 weld, 5 strand with one ring per job, 6 skill clusters.
const V = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const H = `#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 P;uniform float E;
`;
const POINTS = `#version 300 es
precision highp float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 C;uniform vec3 P;uniform float N;uniform float D;uniform float B;uniform int A0;uniform int A1;uniform float K;uniform float Q;uniform float E;out vec3 col;out float sh;
float h(float n){return fract(sin(n)*43758.5453123);}
vec3 iris(float t,float f){float edge=.30+.16*(h(f*3.7)-.5)+.05*sin(f*.7);
 vec3 gold=mix(vec3(1.,.36,.04),vec3(1.,.80,.30),smoothstep(0.,.22,t));
 vec3 sea=mix(vec3(.10,.95,.86),vec3(.04,.38,1.),smoothstep(.32,.70,t));sea=mix(sea,vec3(.12,.09,.75),smoothstep(.72,1.,t));
 return mix(gold,sea,smoothstep(edge-.05,edge+.07,t));}

const vec3 BLUE=vec3(.07,.24,1.),CYAN=vec3(.08,.80,.95),GOLD=vec3(1.,.60,.14);
float a,b,c,d,id;
float rnd(uint x){x=x*747796405u+2891336453u;x=((x>>((x>>28u)+4u))^x)*277803737u;x=(x>>22u)^x;return float(x>>8u)/16777216.;}
mat2 rot(float x){return mat2(cos(x),-sin(x),sin(x),cos(x));}
void eye(out vec3 p,out vec3 k,out float I,out float s){
 if(a<.86){float u=a/.86;float f=floor(u*1400.);float fa=f/1400.*6.28318;float t=pow(b,.82);float bun=h(f*1.17);
  float r=mix(B,1.,t);fa+=.055*sin(t*7.+bun*6.28)*(.4+bun)+.035*sin(floor(fa*9.)+t*4.)+(c-.5)*.007;
  float z=.13*exp(-pow((t-.27)/.09,2.))-.10*t+.05*sin(bun*40.+t*9.)+(d-.5)*.03;
  p=vec3(cos(fa)*r,sin(fa)*r,z);k=iris(t,f);k=mix(k,mix(BLUE,CYAN,.25+.4*bun)*.8,(1.-E)*.08);
  I=(.22+1.7*pow(bun,3.))*(.6+.3*sin(t*22.+bun*20.));I*=smoothstep(1.,.86,t)*.92+.08;I*=1.+1.3*exp(-pow((t-.26)/.10,2.));s=.0052*(.5+c);}
 else if(a<.92){float fa=(a-.86)/.06*6.28318;float r=1.+(b-.5)*.07*(1.+c);p=vec3(cos(fa)*r,sin(fa)*r,-.12);k=vec3(.10,.22,1.);I=.55;s=.006;}
 else{float r=1.08+pow(b,2.2)*2.6;float fa=(a-.92)/.08*6.28318+T*.05/(r*r)*(.5+c)*4.;p=vec3(cos(fa)*r,sin(fa)*r,(c-.5)*1.6);k=mix(vec3(.12,.35,1.),vec3(1.,.55,.15),step(.86,d));I=.9*exp(-(r-1.)*.9);s=.004+.007*d*d;}}
void board(out vec3 p,out vec3 k,out float I,out float s){vec2 q;s=.0055;k=mix(BLUE,CYAN,.35);I=.75;
 float f=floor(b*130.);vec2 st=vec2(floor(h(f*2.1)*22.)/22.,floor(h(f*1.3)*22.)/22.)*2.-1.;float L=.25+.8*h(f*3.7),dir=sign(h(f*7.7)-.5);
 vec2 e=vec2(L,clamp(L-L*.4,0.,.16)*dir);bool sw=h(f*5.1)<.5;
 if(a<.60){float t=c*L;q=vec2(t,clamp(t-L*.4,0.,.16)*dir)+(d-.5)*.006;if(sw)q=q.yx;q+=st;float u=fract(c-T*.22-h(f*9.));I=.30+2.4*pow(u,14.);k=mix(BLUE,CYAN,.25+.75*pow(u,6.));}
 else if(a<.74){q=(d<.5?vec2(0):(sw?e.yx:e))+st+vec2(cos(c*6.283),sin(c*6.283))*(.016+.004*fract(d*7.));k=CYAN;I=.8;}
 else if(a<.90){float n=floor(b*4.);vec2 o=n<1.?vec2(-.45,.40):n<2.?vec2(-.30,-.52):n<3.?vec2(.52,-.42):vec2(.06,.02);vec2 z=n<1.?vec2(.24,.17):n<2.?vec2(.16,.16):n<3.?vec2(.20,.27):vec2(.13,.10);
  float t=c*4.;vec2 r=t<1.?vec2(t*2.-1.,1.):t<2.?vec2(1.,t*2.-3.):t<3.?vec2(5.-t*2.,-1.):vec2(-1.,7.-t*2.);q=o+r*z;if(d>.55){vec2 o2=abs(r.y)==1.?vec2(0,r.y):vec2(r.x,0);float g=floor(c*44.)/44.*4.;vec2 r2=g<1.?vec2(g*2.-1.,1.):g<2.?vec2(1.,g*2.-3.):g<3.?vec2(5.-g*2.,-1.):vec2(-1.,7.-g*2.);q=o+r2*z+o2*fract(d*13.)*.05;}k=mix(CYAN,vec3(.7,.9,1.),.4);I=.9;}
 else{vec2 o=vec2(.46,.36);float bl=.75+.25*sin(T*3.);if(d<.45){q=o+(vec2(b,c)*2.-1.)*.05*vec2(1.,.6)+.03*sin(vec2(c,b)*9.);I=1.7*bl;}
  else{float t=c*4.;vec2 r=t<1.?vec2(t*2.-1.,1.):t<2.?vec2(1.,t*2.-3.):t<3.?vec2(5.-t*2.,-1.):vec2(-1.,7.-t*2.);float mn=min(abs(r.x),abs(r.y));q=o+r*(.15+(b-.5)*.006);I=mn>.55?1.5:0.;}k=GOLD;s=.007;}
 if(max(abs(q.x),abs(q.y))>1.06)I=0.;p=vec3(q,(a>.74&&a<.90)?.05:0.);p.xy=rot(.42+.10*sin(T*.2))*p.xy;p.yz=rot(-.80)*p.yz;}
void wave(out vec3 p,out vec3 k,out float I,out float s){float f=floor(b*52.);float v=f/51.-.5;float x=(a*2.-1.)*1.25;float en=exp(-x*x*2.1);
 float y=en*(.60*sin(x*(5.2+v*3.4)+T*1.1+v*5.)*(.35+.65*sin(v*5.+T*.45))+.13*sin(x*17.-T*2.2+v*8.))+v*.22;p=vec3(x,y+(c-.5)*.006,v*.8);
 bool g=abs(v)<.012;k=g?GOLD:mix(BLUE,CYAN,.5+.5*sin(v*7.+x*2.));I=g?3.:.30+.85*en;s=g?.0075:.005;p.xz=rot(.35+.15*sin(T*.23))*p.xz;}
void weld(out vec3 p,out vec3 k,out float I,out float s){float x=a*2.4-1.2,y=(floor(b*84.)/83.*2.-1.)*.95;if(d<.30)y=(b*2.-1.)*.13;
 float g=exp(-y*y*75.);float z=g*(.15+.035*sin(x*46.-y*y*170.));float tx=fract(T*.085+.45)*3.2-1.5,bh=tx-x;
 float ht=bh>0.?exp(-bh*2.2)*exp(-y*y/(.012+.07*bh)):0.;ht+=exp(-((x-tx)*(x-tx)+y*y)*70.);p=vec3(x,y,z);
 k=mix(mix(BLUE,CYAN,g*.75),mix(GOLD,vec3(1.,.9,.65),clamp(ht*1.1-.35,0.,1.)),clamp(ht*1.7,0.,1.));I=.26+.55*g+2.3*ht;s=.0055;p.xy=rot(.38)*p.xy;p.yz=rot(-.92+.06*sin(T*.3))*p.yz;}
void strand(out vec3 p,out vec3 k,out float I,out float s){float t=a*2.-1.;if(c<.80){float f=floor(b*9.);float an=t*4.4+f*.698+T*.22;float r=.17+.09*sin(t*3.2+f*1.3+T*.3)+(d-.5)*.02;
  p=vec3(cos(an)*r,t*1.15,sin(an)*r);k=mix(BLUE,CYAN,.5+.5*sin(f*2.+t*5.));I=.42;s=.0052;}
 else{float n=floor(b*5.);float an=a*6.283;float r=.34+.02*sin(an*3.+T)+(d-.5)*.022;p=vec3(cos(an)*r,.88-n*.44,sin(an)*r);k=n<1.?GOLD:mix(BLUE,CYAN,.75);I=n<1.?.95:.42;s=.0056;}p.yz=rot(.38)*p.yz;p.xy=rot(-.10)*p.xy;}
vec3 fib(float n){float y=1.-(n+.5)/9.*2.;float r=sqrt(1.-y*y);float t=n*2.39996;return vec3(cos(t)*r,y,sin(t)*r)*.82;}
void clusters(out vec3 p,out vec3 k,out float I,out float s){float n=floor(b*9.);vec3 o=fib(n);vec3 u=vec3(sin(c*3.14159)*cos(d*6.283),sin(c*3.14159)*sin(d*6.283),cos(c*3.14159));s=.0055;
 if(a<.50){p=o+u*.17*pow(fract(a*91.),.6);k=mix(CYAN,BLUE,fract(a*91.));I=.34;}
 else if(a<.56){p=o+u*.045;k=mix(CYAN,vec3(.8,.95,1.),.5);I=.55;}
 else if(a<.80){vec3 e=fib(mod(n+(d<.5?2.:3.),9.));p=mix(o,e,c)+(fract(a*77.)-.5)*.012+normalize(o+e+.01)*.10*sin(c*3.1416);float w=fract(c-T*.18-n*.3);k=mix(BLUE,CYAN,w);I=.35+1.8*pow(w,12.);}
 else{p=u*(1.02+.05*fract(a*51.));k=BLUE;I=.30;s=.0045;}p.xz=rot(T*.13)*p.xz;p.yz=rot(.30)*p.yz;}
void shape(int n,out vec3 p,out vec3 k,out float I,out float s){if(n==0)eye(p,k,I,s);else if(n==2)board(p,k,I,s);else if(n==3)wave(p,k,I,s);else if(n==4)weld(p,k,I,s);else if(n==5)strand(p,k,I,s);else clusters(p,k,I,s);}
void main(){id=float(gl_VertexID);uint n=uint(gl_VertexID)*4u;a=rnd(n);b=rnd(n+1u);c=rnd(n+2u);d=rnd(n+3u);
 vec3 p,k0;float I,s;shape(A0,p,k0,I,s);
 if(K>0.&&A1!=A0){vec3 p1,k1;float I1,s1;shape(A1,p1,k1,I1,s1);float m=clamp(K*1.7-h(id*5.1)*.7,0.,1.);m=m*m*(3.-2.*m);float arc=m*(1.-m)*4.;
  p=mix(p,p1,m);p+=arc*.42*(vec3(h(id*1.1),h(id*1.7),h(id*2.3))-.5);p.xy=rot(arc*.55)*p.xy;k0=mix(k0,k1,m);I=mix(I,I1,m)*(1.-.35*arc);s=mix(s,s1,m);}
 if(T<5.){float k=clamp((T-.15-d*.9-length(p.xy)*.35)/1.9,0.,1.);k=1.-pow(1.-k,4.);float sa=c*6.28,sb=acos(2.*a-1.);vec3 q=vec3(sin(sb)*cos(sa+T*.6),sin(sb)*sin(sa+T*.6),cos(sb))*(2.2+3.*b);
  q.xy=rot((1.-k)*3.)*q.xy;p=mix(q,p,k);I*=mix(.25,1.,k);}
 float cd=length(p.xy-C.xy);float wv=exp(-pow((cd-C.z*1.5)/.10,2.))*exp(-C.z*1.6);p.z+=wv*.45;p.xy+=normalize(p.xy-C.xy+1e-4)*wv*.07;I*=1.+3.*wv;
 vec2 dv=p.xy-M*.9;float push=exp(-dot(dv,dv)*26.);p.xy+=normalize(dv+1e-4)*push*.055;p.z+=push*.34;I*=1.+push*1.2;
 float yaw=clamp(M.x,-2.4,1.6)*.34*Q,pit=-clamp(M.y,-1.4,1.4)*.30*Q;p.xz=rot(yaw)*p.xz;p.yz=rot(pit)*p.yz;
 float w=3.4/max(3.4-p.z,.4);vec2 sc=p.xy*w*P.z+P.xy+vec2(clamp(M.x,-2.,1.6),clamp(M.y,-1.,1.))*P.z*.06*Q;
 gl_Position=vec4(sc.x*R.y/R.x,sc.y,0,1);float px=min(s*w*P.z*R.y*.5,14.);gl_PointSize=max(px,1.);sh=min(px,1.);col=k0*I*D*sh*sh;}`;
const DOT = `#version 300 es
precision highp float;in vec3 col;in float sh;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float a=max(0.,1.-dot(u,u));o=vec4(col*a,1.);}`;
const BACK = H+`void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec2 q=(u-P.xy)/P.z;float r=length(q);float on=smoothstep(.8,2.6,T);
 vec3 c=vec3(.004,.006,.020)+vec3(.012,.035,.15)*exp(-r*.95)*on*mix(.55,1.,E);c+=vec3(.05,.022,.004)*exp(-abs(r-.55)*3.)*on*E;c*=mix(1.,smoothstep(.22,.75,r),on*E);o=vec4(c,1);}`;
// A detection frame locks on to the eye and follows it: the same mark that flags the defect on the circuit board.
const GLINT = H+`uniform float B;void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec2 g=clamp(M,vec2(-2.,-1.),vec2(1.6,1.));float on=smoothstep(2.1,3.2,T);
 vec2 q=(u-P.xy)/P.z-g*.075;float px=2./(R.y*P.z);float h=1.03+.55*pow(1.-on,3.)+.10*(B-.33);
 vec2 a=abs(q);float edge=abs(max(a.x,a.y)-h);float line=smoothstep(.0065+px,.0065,edge)*step(h*.80,min(a.x,a.y));
 vec3 c=vec3(1.,.66,.20)*line*1.15;float r=length(q-vec2(.03,-.05));c+=vec3(.05,.092,.165)*smoothstep(.05,0.,abs(r-.78))*smoothstep(.2,.95,dot(normalize(q),normalize(vec2(.6,-.8))));
 o=vec4(c*on*E*E*E*E,1);}`;
const DOWN = `#version 300 es
precision highp float;uniform sampler2D A;uniform vec2 S;uniform vec2 K;uniform float H;out vec4 o;void main(){vec2 u=gl_FragCoord.xy/S;vec4 c=vec4(0);
 if(K.x+K.y==0.){vec2 e=1./S;c=(texture(A,u+e*vec2(.25,.25))+texture(A,u-e*vec2(.25,.25))+texture(A,u+e*vec2(-.25,.25))+texture(A,u+e*vec2(.25,-.25)))*.25;if(H>0.)c.rgb=max(c.rgb-.55,0.)+c.rgb*.12;c.rgb=min(c.rgb,vec3(H>0.?6.:1.6));}
 else{float w[5]=float[5](.227,.1946,.1216,.054,.0162);c=texture(A,u)*w[0];for(int i=1;i<5;i++){vec2 d=K*float(i)*1.6/S;c+=(texture(A,u+d)+texture(A,u-d))*w[i];}}o=c;}`;
const POST = `#version 300 es
precision highp float;uniform sampler2D A;uniform sampler2D B1;uniform sampler2D B2;uniform sampler2D L1;uniform sampler2D L2;uniform sampler2D L3;uniform vec2 S;uniform float T;uniform vec4 U;uniform vec3 X;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/S;vec2 v=u-.5;vec3 a=texture(A,u).rgb;a.r=texture(A,u-v*.0028).r;a.b=texture(A,u+v*.0028).b;
 vec3 b=texture(B1,u).rgb*.75+texture(B2,u).rgb*1.05;vec2 e=(u*2.-1.)*vec2(S.x/S.y,1.);float d=length(e-U.xy)/U.z;b*=mix(1.,.10+.9*smoothstep(.55,1.25,d),U.w);
 float lo=smoothstep(-.42,-.86,e.y)*U.w;a*=1.-.78*lo;b*=1.-.7*lo;
 // Out of focus behind text: three copies, each softer, so the blur widens step by step like a lens
 // instead of fading one picture into another. The brighter the glow, the more it is held back.
 float sc=mix(X.x,1.,smoothstep(X.y,X.z,u.x)),f=1.-sc,q=f*3.;
 a=mix(mix(mix(a,texture(L1,u).rgb,clamp(q,0.,1.)),texture(L2,u).rgb,clamp(q-1.,0.,1.)),texture(L3,u).rgb,clamp(q-2.,0.,1.));
 a*=mix(1.,.34,f);a/=1.+max(a.r,max(a.g,a.b))*5.4*f*f;b*=sc*sc;
 vec3 c=a+b*.8;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./1.35));
 float n=fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.022;c*=1.-dot(v,v)*.45;o=vec4(c,1);}`;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v)), mix = (a, b, k) => a + (b - a) * k;
const wide = () => innerWidth >= 1088;

// Where each shape stands. at: [x, y, size] in half-screen-heights. dim: brightness behind text. pupil: iris opening.
const scenes = {
    eye: { shape: 0, at: (r) => (r > 1.05 ? [r * 0.46, 0.11, Math.min(0.78, r * 0.5)] : [0, 0.25, r * 0.80]), dim: 1, pupil: 0, eye: 1 },
    dive: { shape: 0, at: (r) => inside(r, 0.36, 0), dim: 0.8, quiet: 1, pupil: 0.52, eye: 0 },
    deep: { shape: 0, still: 1, at: (r) => inside(r, 0.46, 0.12), dim: 0.7, quiet: 1, pupil: 0.52, eye: 0 },
    board: { shape: 2, at: (r) => side(r, 0.88), dim: 1, eye: 0 },
    wave: { shape: 3, at: (r) => side(r, 0.84), dim: 1, eye: 0 },
    weld: { shape: 4, at: (r) => side(r, 0.80), dim: 1, eye: 0 },
    strand: { shape: 5, at: (r) => side(r, 1.45), dim: 1, eye: 0 },
    clusters: { shape: 6, at: (r) => side(r, 0.76), dim: 1, eye: 0 },
    close: { shape: 0, at: (r) => (r > 1.05 ? [0, 0.17, 0.72] : [0, 0.24, r * 0.84]), dim: 1, pupil: 0, eye: 1 }
};
// On wide screens a shape gets the free space right of the text. On phones it gets half a screen above
// the text (see the CSS) and fades as the text arrives.
let gap = [0.6, 1];
// Zoomed into the eye. On wide screens the iris curves through the free space; on phones it surrounds the text.
const inside = (r, part, y) => (wide() ? [-0.5 * r, y, ((gap[0] + (1 - gap[0]) * part + 0.5) * r) / 0.52] : [0, y, Math.max(1.02, r * 1.3)]);
const side = (r, s) => (wide() ? [(gap[0] + 1) * 0.5 * r, 0.02, s * clamp((1 - gap[0]) * r * 0.92, 0.35, 0.95)] : [0, 0.44, Math.min(s, 1) * r * 0.86]);

export function startEye() {
    const canvas = document.getElementById("eye"), toggle = document.getElementById("motion"), main = document.querySelector("main");
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) { document.body.classList.add("no-eye"); return; }
    const float = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");

    function program(vertex, fragment) {
        const p = gl.createProgram();
        for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
            gl.attachShader(p, shader);
        }
        gl.linkProgram(p);
        const cache = {};
        return { p, u: (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n))) };
    }
    const back = program(V, BACK), points = program(POINTS, DOT), glint = program(V, GLINT), down = program(V, DOWN), post = program(V, POST);

    function target(w, h) {
        const t = gl.createTexture(), f = gl.createFramebuffer();
        gl.bindTexture(gl.TEXTURE_2D, t);
        if (float) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
        return { t, f, w, h };
    }

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let W, HH, rt = [], quality = 1, time = 0, last = 0, frame = 0, slow = 0, paused = false, pupil = 0.34, flow = 0, focus = 1;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, seen: -9 }, click = { x: 9, y: 9, age: 99 };
    let view = { from: scenes.eye, to: scenes.eye, k: 0, at: [0, 0, 1], dim: 1, eye: 1, open: 0, lit: 1 };

    function size() {
        const d = Math.min(devicePixelRatio || 1, 2) * quality;
        W = canvas.width = Math.max(2, Math.round(innerWidth * d));
        HH = canvas.height = Math.max(2, Math.round(innerHeight * d));
        rt.forEach((r) => { gl.deleteTexture(r.t); gl.deleteFramebuffer(r.f); });
        const half = [W >> 2 || 1, HH >> 2 || 1], small = [W >> 4 || 1, HH >> 4 || 1], eighth = [W >> 3 || 1, HH >> 3 || 1];
        rt = [target(W, HH), target(...half), target(...half), target(...small), target(...small), target(...eighth), target(...eighth), target(...half), target(...half), target(...half)];
    }

    // Each element with data-scene pulls its shape in while its top edge travels up the screen.
    const stops = [...document.querySelectorAll("[data-scene]")].map((el) => ({ el, scene: scenes[el.dataset.scene] }));
    let held = null, warpAt = 0;
    function look() {
        gap[0] = (main.getBoundingClientRect().right / innerWidth) * 2 - 1;
        const ratio = innerWidth / innerHeight;
        let i = 0, k = 0;
        for (let n = 1; n < stops.length; n++) {
            const p = clamp((innerHeight * 0.95 - stops[n].el.getBoundingClientRect().top) / (innerHeight * 0.65), 0, 1);
            if (p <= 0) break;
            if (p >= 1) { i = n; k = 0; } else { i = n - 1; k = p; break; }
        }
        const next = stops[k > 0 ? i + 1 : i], top = next.el.getBoundingClientRect().top / innerHeight, ease = (v) => v * v * (3 - 2 * v);
        // Bright while the shape has the screen to itself, faint once text is over it.
        const lit = wide() ? 1 : next.scene.still ? 0 : next.scene.quiet ? ease(clamp((top - 0.02) / 0.6, 0, 1))
            : ease(clamp((0.6 - top) / 0.35, 0, 1)) * ease(clamp((top + 0.24) / 0.36, 0, 1));
        const from = stops[i].scene, to = (stops[i + 1] || stops[i]).scene, e = k * k * (3 - 2 * k), a = from.at(ratio), b = to.at(ratio);
        view = {
            from, to, k, lit,
            at: [mix(a[0], b[0], e), mix(a[1], b[1], e), Math.exp(mix(Math.log(a[2]), Math.log(b[2]), e))],
            dim: mix(from.dim, to.dim, e), eye: mix(from.eye, to.eye, e), open: mix(from.pupil || 0, to.pupil || 0, e)
        };
        // Diving in or out, the iris passes behind the contact links: dim it on the way.
        if (from.shape === to.shape && from.eye !== to.eye) view.dim *= 1 - 0.68 * ease(Math.min(1, 3 * Math.min(k, 1.15 - k)));
        
        if (!held) return;
        const w = clamp((performance.now() - warpAt) / 1200, 0, 1), m = ease(w), was = held, now = view;
        if (w >= 1) { held = null; return; }
        const chief = (v) => (v.k < 0.5 ? v.from : v.to);
        view = {
            from: chief(was), to: chief(now), k: w,
            at: [mix(was.at[0], now.at[0], m), mix(was.at[1], now.at[1], m), Math.exp(mix(Math.log(was.at[2]), Math.log(now.at[2]), m))],
            dim: mix(was.dim, now.dim, m), eye: mix(was.eye, now.eye, m), open: mix(was.open, now.open, m), lit: mix(was.lit, now.lit, m)
        };
    }

    const triangle = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
    function common(p) {
        const [x, y, s] = view.at;
        gl.useProgram(p.p);
        gl.uniform2f(p.u("R"), W, HH);
        gl.uniform1f(p.u("T"), time);
        gl.uniform3f(p.u("P"), x, y, s);
        gl.uniform2f(p.u("M"), (pointer.x - x) / s, (pointer.y - y) / s);
        gl.uniform3f(p.u("C"), (click.x - x) / s, (click.y - y) / s, click.age);
        gl.uniform1f(p.u("E"), view.eye);
    }
    function pass(to, texture, kx, ky, glow = 1) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, to.f);
        gl.viewport(0, 0, to.w, to.h);
        gl.useProgram(down.p);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(down.u("A"), 0);
        gl.uniform2f(down.u("S"), to.w, to.h);
        gl.uniform2f(down.u("K"), kx, ky);
        gl.uniform1f(down.u("H"), glow);
        triangle();
    }
    function draw(settled = true) {
        look();
        if (settled) focus = view.lit;
        const [x, y, s] = view.at, count = Math.round((innerWidth < 800 ? 110000 : 240000) * clamp(quality * 1.1, 0.4, 1));
        gl.bindFramebuffer(gl.FRAMEBUFFER, rt[0].f);
        gl.viewport(0, 0, W, HH);
        gl.disable(gl.BLEND);
        common(back); triangle();
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        common(points);
        gl.uniform1i(points.u("A0"), view.from.shape);
        gl.uniform1i(points.u("A1"), view.to.shape);
        gl.uniform1f(points.u("K"), view.k);
        gl.uniform1f(points.u("Q"), mix(0.6, 1, view.eye));
        gl.uniform1f(points.u("B"), mix(pupil, view.open || pupil, view.open ? clamp(view.open / 0.52, 0, 1) : 0));
        gl.uniform1f(points.u("D"), 1.25 * Math.min(2.2, 216000 / count + 0.1) * view.dim);
        gl.drawArrays(gl.POINTS, 0, count);
        common(glint); gl.uniform1f(glint.u("B"), pupil); triangle();
        gl.disable(gl.BLEND);
        // Three steps out of focus, then the bloom. Skipped while the whole picture is sharp.
        if (focus < 0.999 || (wide() && view.eye < 1)) {
            pass(rt[1], rt[0].t, 0, 0, 0);
            pass(rt[2], rt[1].t, 0.35, 0); pass(rt[7], rt[2].t, 0, 0.35);
            pass(rt[2], rt[7].t, 1, 0); pass(rt[8], rt[2].t, 0, 1);
            pass(rt[5], rt[8].t, 0.6, 0); pass(rt[6], rt[5].t, 0, 0.6); pass(rt[5], rt[6].t, 1, 0); pass(rt[6], rt[5].t, 0, 1);
        }
        pass(rt[1], rt[0].t, 0, 0); pass(rt[2], rt[1].t, 1, 0); pass(rt[1], rt[2].t, 0, 1); pass(rt[3], rt[1].t, 1, 0);
        pass(rt[4], rt[3].t, 0, 1); pass(rt[3], rt[4].t, 1.5, 0); pass(rt[4], rt[3].t, 0, 1.5);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, W, HH);
        gl.useProgram(post.p);
        [rt[0], rt[1], rt[4], rt[7], rt[8], rt[6]].forEach((r, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, r.t); gl.uniform1i(post.u(["A", "B1", "B2", "L1", "L2", "L3"][i]), i); });
        gl.uniform2f(post.u("S"), W, HH);
        gl.uniform1f(post.u("T"), time);
        gl.uniform4f(post.u("U"), x + clamp((pointer.x - x) / s, -2, 1.6) * s * 0.045, y + clamp((pointer.y - y) / s, -1, 1) * s * 0.045, pupil * s, view.eye * clamp((time - 1.6) / 1.4, 0, 1));
        // Behind text the light is turned down; on wide screens only on the text side.
        const quiet = Math.min(1, (1 - view.eye) * 1.7);
        if (wide()) gl.uniform3f(post.u("X"), mix(1, 0, quiet), (gap[0] + 1) / 2 - 0.02, (gap[0] + 1) / 2 + 0.08);
        else gl.uniform3f(post.u("X"), mix(1, focus, quiet), 2, 3);
        triangle();
    }

    function advance(dt) {
        time += dt;
        click.age += dt;
        const [x, y, s] = view.at;
        if (time - pointer.seen > 2.5) {
            // Nobody moving: the eye looks around by itself in small jumps.
            const k = Math.floor(time / 1.7), random = (n) => (Math.sin(k * n) * 43758.5) % 1;
            pointer.tx = x + (random(12.9) * 0.9 - 0.15) * s;
            pointer.ty = y + random(78.2) * 0.55 * s;
        }
        const f = 1 - Math.exp(-dt * 7);
        pointer.x += (pointer.tx - pointer.x) * f;
        pointer.y += (pointer.ty - pointer.y) * f;
        const near = Math.exp(-(((pointer.x - x) / s) ** 2 + ((pointer.y - y) / s) ** 2) * 1.6);
        pupil += (0.30 + 0.13 * near + 0.012 * Math.sin(time * 1.7) + 0.12 * Math.exp(-click.age * 2) - pupil) * (1 - Math.exp(-dt * 4));
    }
    function tick(now) {
        frame = requestAnimationFrame(tick);
        const gap = now - last;
        last = now;
        if (document.hidden) return;
        const dt = Math.min(0.05, gap / 1000 || 0.016);
        look();
        advance(dt);
        // The lens needs a moment too, so a quick scroll never snaps from sharp to soft.
        focus += (view.lit - focus) * (1 - Math.exp(-dt * 3.2));
        draw(false);
        // Slow machine: fewer pixels and particles, never a stuttering page.
        slow = gap > 26 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5);
        if (slow > 40 && quality > 0.4) { quality *= 0.8; slow = 0; size(); }
    }
    function setPaused(value) {
        paused = value;
        toggle.setAttribute("aria-pressed", String(value));
        cancelAnimationFrame(frame);
        if (value) { time = Math.max(time, 7); draw(); } else { last = performance.now(); frame = requestAnimationFrame(tick); }
    }
    const spot = (e) => [(e.clientX * 2 - innerWidth) / innerHeight, 1 - (e.clientY * 2) / innerHeight];
    addEventListener("pointermove", (e) => { [pointer.tx, pointer.ty] = spot(e); pointer.seen = time; }, { passive: true });
    addEventListener("pointerdown", (e) => { if (!e.target.closest("a, button, summary")) { [click.x, click.y] = spot(e); click.age = 0; } });
    addEventListener("resize", () => { size(); if (paused) draw(); });
    addEventListener("scroll", () => { if (paused && !flow) flow = requestAnimationFrame(() => { flow = 0; draw(); }); }, { passive: true });
    toggle.addEventListener("click", () => setPaused(!paused));
    still.addEventListener("change", () => setPaused(still.matches));
    window.eyeStill = (t, scale) => { cancelAnimationFrame(frame); quality = scale; time = t; pointer.seen = 1e9; [pointer.x, pointer.y] = [0.2, 0.1]; pupil = 0.35; size(); draw(); gl.finish(); return canvas.toDataURL(); };
    size();
    if (!location.search.includes("hold")) setPaused(still.matches);
    return { warp() { if (!paused) { held = view; warpAt = performance.now(); } } };
}
