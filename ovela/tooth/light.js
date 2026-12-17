// The cut compresses each front half against a shared section plane. The
// lower layers retain a little relief to make the cut surface easier to read.
export const vertex = `
attribute vec3 position, normal;
attribute float exposure;
uniform mat3 basis;
uniform vec2 scale, cut;
uniform float layer;
varying vec3 N, P, local;
varying float ao;
void main(){
  vec3 p=position;
  vec3 n=normal;
  // The reveal travels from the occlusal surface towards the root tips.
  float travel = (p.y+.29)*.128;
  float openShell = cut.x + travel*(4.*cut.x*(1.-cut.x));
  float openCore = cut.y + travel*(4.*cut.y*(1.-cut.y));
  openCore *= smoothstep(.55,.98,openShell);
  float f=layer<0.5 ? 1.-.965*openShell : layer<1.5 ? 1.-.72*openShell-.19*openCore : 1.-.88*openShell+.59*openCore;
  if(p.z>0.0) {
    n.z/=f;
    p.z*=f;
  }
  p.y+=.22;
  local=position;
  N=basis*normalize(n);
  P=basis*p;
  ao=exposure;
  gl_Position=vec4(P.xy*scale,-P.z*.21,1.-P.z*.095);
}`;

export const fragment = `
precision highp float;
uniform float layer;
uniform vec2 cut;
varying vec3 N, P, local;
varying float ao;

float softbox(vec3 ray,vec3 direction,vec2 size) {
  vec3 axis=normalize(direction);
  vec3 u=normalize(cross(vec3(0,1,0),axis));
  vec3 v=cross(axis,u);
  vec2 q=abs(vec2(dot(u,ray),dot(v,ray))) / size;
  float distance=pow(q.x,5.)+pow(q.y,5.);
  return max(0.,dot(ray,axis))*(1.-smoothstep(.12,1.55,distance));
}
void main(){
  vec3 n=normalize(N);
  vec3 view=normalize(vec3(0,0,10.5)-P);
  vec3 ray=reflect(-view,n);
  float facing=clamp(dot(n,view),0.,1.);
  float edge=pow(1.-facing,2.5);
  float key=dot(n,normalize(vec3(-.68,1.,.68)));
  float broad=smoothstep(-.68,1.035,key);
  float side=pow(max(0.,dot(n,normalize(vec3(.85,.5,.25)))),3.);
  float bounce=clamp(-n.y*.66-n.x*.36,0.,1.);
  float enamel=1.-step(.5,layer);
  float dentin=step(.5,layer)-step(1.5,layer);

  vec3 color;
  if(layer<.5){
    // Blue reflected fill, warm porcelain at the key and satin back light.
    color=mix(vec3(.352,.484,.65),vec3(.963,.96,.941),broad);
    color+=vec3(.075,.11,.132)*side;
    color+=vec3(.235,.241,.23)*bounce;
    color+=vec3(.05,.063,.085)*facing;
    color=mix(color,vec3(.745,.842,.92),edge*.79);
    color*=.65+.35*ao;
    color+=vec3(.075,.069,.055)*cut.x*smoothstep(.0,.2,local.z);
  } else if(layer<1.5){
    color=mix(vec3(.66,.33,.12),vec3(1.,.839,.44),broad);
    color+=vec3(.11,.08,.041)*side;
    color+=vec3(.15,.09,.072)*bounce;
    color=mix(color,vec3(1.,.905,.67),edge*.74);
    color*=.95+.05*ao;
    color+=vec3(.035,.028,.045)*sin(1.1+local.y*3.+local.x*1.3);
    float section=smoothstep(.0,.30,local.z);
    color+=vec3(.052,.063,.087)*section;
    color*=1.-.146*exp(-9.*abs(local.z));
    // Subtle radial channels in the dentin.
    vec2 r=vec2(local.x-.046,local.y-.03);
    float angle=atan(r.x,r.y);
    float striae=sin(angle*97.+length(r)*4.)*sin(angle*143.-length(r)*5.);
    color+=(.014*striae)*smoothstep(.17,.45,length(r))*section;
  } else {
    color=mix(vec3(.62,.10,.157),vec3(1.,.48,.414),broad);
    color+=vec3(.18,.08,.072)*side;
    color=mix(color,vec3(1.,.72,.582),edge*.68);
    color*=.85+.15*ao;
    color+=vec3(.05,.055,.039)*smoothstep(.02,.34,local.z);
  }
  float gloss=.67*softbox(ray,vec3(-.95,1.,.54),vec2(.30,.49))+
    .42*softbox(ray,vec3(.87,.54,-.31),vec2(.15,.56))+
    .33*softbox(ray,vec3(-.57,.24,-.6),vec2(.14,.52))+
    .15*softbox(ray,vec3(.52,-1.,.36),vec2(.67,.15));
  float halo=pow(max(0.,dot(ray,normalize(vec3(-.61,.82,.19)))),6.);
  color+=vec3(.057,.069,.088)*halo*(.58+.42*enamel);
  color=mix(color,vec3(1.),gloss*(.44+.47*enamel+.06*dentin));
  color+=gloss*(.17+.24*enamel);
  color=min(color,.86)+ .14*(1.-exp(-max(color-.86,0.)*6.2));
  gl_FragColor=vec4(color,1.);
}`;
