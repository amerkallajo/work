// Luma Atelier · Procedural surfaces of revolution in WebGL, with a studio
// environment evaluated from the reflection vector. Dimensions use shade radii.
const vertex = `
attribute vec3 position, normal, detail;
uniform mat3 orbit;
uniform vec2 scale;
varying vec3 P, N, D;
void main(){
  P=position; N=normal; D=detail;
  vec3 p=orbit*P;
  gl_Position=vec4((p.xy-vec2(0.,.09))*scale,-p.z*.11,1.-p.z*.115);
}`;

const fragment = `
precision highp float;
varying vec3 P, N, D;
uniform vec3 eye;
uniform float finish, level, warmth, night;
float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float lobe(float v,float c,float width){
  float t=(v-c)/width;
  return exp(-t*t);
}
void main() {
  vec3 n=normalize(N), v=normalize(eye-P), r=reflect(-v,n);
  float edge=pow(1.-abs(dot(v,n)),3.);
  float grain=hash(gl_FragCoord.xy)-.5;
  float noise=hash(vec2(floor(P.y*1250.),floor(D.y*10.)))-.5;
  float a=atan(r.x,r.z+0.000001);
  float wall=smoothstep(.04,.65,length(r.xz));
  float y=r.y;
  // Large silk on the left, flag across the front, tall reflector on the right.
  float key=lobe(a,-1.18,.74)*(.42+.58*lobe(y,.54,.73));
  float window=lobe(a,-1.42,.34)*lobe(y,.41,.69);
  float strip=lobe(a,2.24,.31)*lobe(y,.23,.95);
  float ceiling=lobe(y,.96,.29);
  float floorLight=lobe(y,-.76,.4);
  float reflection=(.48*key+.43*window+.62*strip)*wall+.31*ceiling+.24*floorLight;
  vec3 tint=mix(vec3(.99,.88,.72),vec3(1.,.51,.19),warmth);
  vec3 color;
  if(D.x<.5) {
    // Milled metal. A broad highlight rides on much finer machining marks.
    float sat=.135+.115*(1.+n.y)+.11*max(-n.x,0.)+.1*floorLight;
    float spec=reflection+wall*(.13*lobe(a,.94,.76)+.10*lobe(a,-2.63,.19));
    float bands=.86+.14*smoothstep(-.05,.05,y);
    vec3 gold=vec3(1.,.729,.405)*(sat+spec)*bands;
    gold+=vec3(.29,.32,.38)*pow(spec,2.)+.07*edge;
    vec3 black=vec3(.069,.065,.060)+vec3(.22,.21,.205)*spec+.125*edge+.04*n.y;
    vec3 pearl=vec3(1.,.953,.857)*(.645+.18*n.y-.08*n.x+.20*spec)+.055*edge;
    float m=D.z>1.5 ? 0. : finish;
    color=m<.5?gold:(m<1.5?black:pearl);
    float bounce=smoothstep(.04,.9,-n.y)*level*(1.16-.66*dot(P.xz,P.xz));
    color*=mix(1.,.51+.08*spec,night);
    color+=tint*bounce*(m<.5?.7:.36);
    color*=min(1.,D.z);
    color+=((m<.5?.05:.023)*noise+.034*grain)*(.38+spec);
  } else if(D.x<1.5) {
    // Fluted opal shell. The core scatters light, grooves catch the studio
    // and the top edge of the glass is shaded by the metal above it.
    float rib=D.y;
    float rim=pow(1.-clamp(abs(dot(v,n)),0.,1.),1.8);
    float sheen=reflection*.22+pow(max(0.,dot(r,normalize(vec3(-.6,.6,.48)))),24.)*.25;
    float center=pow(max(0.,1.-D.z*D.z),.66);
    float light=level*(.63+.59*center+.14*rib-.17*rim);
    vec3 shell=vec3(.76,.71,.64)*(.73+.14*n.y-.07*n.x+.07*rib);
    shell*=.56+.44*smoothstep(-.02,.37,1.-D.z);
    vec3 glow=(.64+.29*center+.09*rib)*tint+vec3(.3,.31,.32)*light*light;
    glow.g+=.09;glow.b+=.045;
    color=mix(shell*(1.-.6*night),glow,min(1.,sqrt(level)*1.1));
    color+=sheen*(.84-.35*level)*(1.-.66*night)+rim*.085+grain*.022;
    color*=.81+.19*smoothstep(.0,.11,1.-D.z);
  } else {
    // Braided textile flex and dark compression rings.
    float weave=sin(P.y*505.+D.y*9.)*sin(P.y*405.-D.y*7.);
    color=vec3(1.,.9,.81)*(1.-.41*night)*(.064+.05*weave+.18*reflection+.047*edge+.08*grain)*D.z;
  }
  gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`;

// A profile is a sequence of [radius, height, occlusion] rings, top to bottom.
// Shared normals join the rings smoothly. Repeated radii make crisp seams.
function fixture(model) {
  const vertices = [],
    indices = [];
  function turn(profile, material = 0, ribs = 0, depth = 0) {
    const steps = ribs ? ribs * 10 : 144;
    const start = vertices.length / 9;
    for (let i = 0; i < profile.length; i++) {
      const [radius, y, shade = 1] = profile[i];
      const next = profile[Math.min(i + 1, profile.length - 1)];
      const prev = profile[Math.max(i - 1, 0)];
      const dy = prev[1] - next[1],
        dr = next[0] - prev[0];
      const norm = Math.hypot(dr, dy) || 1;
      for (let j = 0; j <= steps; j++) {
        const angle = (j * Math.PI * 2) / steps;
        const x = Math.sin(angle),
          z = Math.cos(angle);
        const fade = material === 1 ? Math.min(1, radius / 0.21) : 1;
        const ridge = Math.cos(ribs * angle) * fade;
        const slope = depth * ribs * Math.sin(ribs * angle) * fade;
        const r = radius * (1 + depth * ridge);
        vertices.push(
          x * r,
          y,
          z * r,
          ((x + z * slope) * dy) / norm,
          dr / norm,
          ((z - x * slope) * dy) / norm,
          material,
          material === 1 ? ridge : angle,
          shade,
        );
        if (i && j) {
          const k = start + i * (steps + 1) + j;
          indices.push(k - steps - 2, k - 1, k, k - steps - 2, k, k - steps - 1);
        }
      }
    }
  }
  function ring(radius, y, height, shade = 1, material = 0, ribs = 0) {
    const bevel = Math.min(0.008, height * 0.22);
    turn(
      [
        [0, y, shade],
        [radius - bevel, y, shade],
        [radius, y - bevel, shade],
        [radius, y - height + bevel, shade],
        [radius - bevel, y - height, shade],
        [0, y - height, shade],
      ],
      material,
      ribs,
      ribs ? 0.0026 : 0,
    );
  }
  function glass(rx, ry, y, from, to, ribs) {
    const rows = [];
    for (let i = 0; i <= 36; i++) {
      const a = from + ((to - from) * i) / 36;
      rows.push([rx * Math.sin(a), y + ry * Math.cos(a), Math.cos(a)]);
    }
    turn(rows, 1, ribs, 0.006);
  }
  const cap = model === 'globe' ? 0.78 : model === 'disc' ? 0.24 : 0.6;
  turn(
    [
      [0.009, 6],
      [0.009, cap + 0.12],
    ],
    2,
  );
  ring(0.031, cap + 0.28, 0.08, 0.72, 2);
  ring(0.056, cap + 0.245, 0.085);
  ring(0.058, cap + 0.175, 0.027, 0.58, 2);
  ring(0.092, cap + 0.15, 0.142, 1, 0, 66);
  ring(0.105, cap + 0.035, 0.018, 2);
  ring(0.117, cap + 0.018, 0.025, 0.75, 2);
  if (model === 'globe') {
    turn([
      [0, 0.785, 0.65],
      [0.102, 0.785, 0.7],
      [0.14, 0.783],
      [0.214, 0.76],
      [0.24, 0.745],
      [0.249, 0.724],
      [0.249, 0.703],
      [0.232, 0.697],
      [0, 0.697, 0.45],
    ]);
    ring(0.242, 0.703, 0.023, 2);
    glass(0.754, 0.73, -0.009, 0.28, Math.PI, 84);
  } else if (model === 'disc') {
    turn([
      [0, 0.24, 0.46],
      [0.13, 0.24, 0.7],
      [0.18, 0.233],
      [0.21, 0.2],
      [0.24, 0.15],
      [0.3, 0.096],
      [0.42, 0.054],
      [0.58, 0.036],
      [0.83, 0.023],
      [0.98, 0.01],
      [1, 0.002],
      [1, -0.018],
      [0.99, -0.025],
      [0.49, -0.047],
      [0.28, -0.091],
      [0, -0.091],
    ]);
    ring(0.996, -0.016, 0.013, 2);
    ring(0.36, -0.055, 0.046, 0.74);
    glass(0.432, 0.394, -0.214, 1, Math.PI, 60);
  } else {
    const rows = [
      [0, 0.6, 0.4],
      [0.12, 0.6, 0.7],
    ];
    for (let i = 0; i <= 48; i++) {
      const a = 0.148 + ((Math.PI / 2 - 0.148) * i) / 48;
      rows.push([Math.sin(a), 0.674 * Math.cos(a) - 0.065, Math.min(1, 0.79 + i * 0.04)]);
    }
    rows.push([1, -0.076], [0.997, -0.082], [0.983, -0.084], [0.976, -0.079], [0.75, -0.044], [0, -0.044]);
    turn(rows);
    ring(0.99, -0.078, 0.014, 2);
    glass(0.748, 0.509, -0.015, 1.45, Math.PI, 88);
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function mountLamp(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('WebGL unavailable');
  const program = gl.createProgram();
  function compile(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER, vertex);
  compile(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const points = gl.createBuffer(),
    faces = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, points);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
  ['position', 'normal', 'detail'].forEach((name, i) => {
    const a = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, i * 12);
  });
  const uniform = (name) => gl.getUniformLocation(program, name);
  const U = Object.fromEntries(
    ['orbit', 'scale', 'eye', 'warmth', 'level', 'finish', 'night'].map((n) => [n, uniform(n)]),
  );
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const state = { model: 'dome', finish: 'brass', brightness: 84, kelvin: 2700, size: 45 };
  let yaw = 0,
    pitch = 0.072,
    drag = null,
    count = 0,
    disposed = false;
  function draw() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || disposed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.25, 1800 / Math.max(w, h));
    const cw = Math.round(w * dpr),
      ch = Math.round(h * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    gl.viewport(0, 0, cw, ch);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      e = Math.cos(pitch),
      t = Math.sin(pitch);
    gl.uniformMatrix3fv(U.orbit, false, [c, -t * s, e * s, 0, e, t, -s, -t * c, e * c]);
    gl.uniform3f(U.eye, (s * e) / 0.115, t / 0.115, (c * e) / 0.115);
    const factor = 1 + (state.size - 45) * 0.008;
    // Keep room for the bottom controls, including at the largest size.
    const bottomExtent = state.model === 'globe' ? 0.84 : state.model === 'disc' ? 0.72 : 0.64;
    const clearance = Math.min(h * 0.26, 60);
    const available = (h - 2 * clearance) / (1.12 * bottomExtent);
    const diameter =
      Math.min(w * (w <= 520 ? 0.79 : 0.71), h * (state.model === 'globe' ? 0.91 : 1.04), available) *
      factor;
    gl.uniform2f(U.scale, diameter / w, diameter / h);
    gl.uniform1f(U.night, state.night ? 1 : 0);
    gl.uniform1f(U.finish, ['brass', 'black', 'pearl'].indexOf(state.finish));
    gl.uniform1f(U.warmth, Math.min(1, Math.max(0, (4000 - state.kelvin) / 1800)));
    gl.uniform1f(U.level, Math.min(1, Math.max(0, state.brightness / 100)));
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
  }
  function update(patch = {}) {
    if (disposed) return;
    const changed = !count || (patch.model && patch.model !== state.model);
    Object.assign(state, patch);
    if (changed) {
      const shape = fixture(state.model);
      count = shape.indices.length;
      gl.bufferData(gl.ARRAY_BUFFER, shape.vertices, gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.indices, gl.STATIC_DRAW);
    }
    draw();
  }
  function move(x, y) {
    yaw = x;
    pitch = Math.min(0.59, Math.max(-0.55, y));
    draw();
  }
  function reset() {
    move(0, 0.072);
  }
  const events = new AbortController();
  const on = (event, listener) => canvas.addEventListener(event, listener, { signal: events.signal });
  on('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, yaw, pitch, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  });
  on('pointermove', (e) => {
    if (drag?.id === e.pointerId)
      move(drag.yaw - (e.clientX - drag.x) * 0.007, drag.pitch + (e.clientY - drag.y) * 0.004);
  });
  on('lostpointercapture', () => {
    drag = null;
  });
  on('keydown', (e) => {
    if (e.key === 'Home') reset();
    else if (e.key === 'ArrowRight') move(yaw - 0.17, pitch);
    else if (e.key === 'ArrowLeft') move(yaw + 0.17, pitch);
    else if (e.key === 'ArrowUp') move(yaw, pitch + 0.079);
    else if (e.key === 'ArrowDown') move(yaw, pitch - 0.079);
    else return;
    e.preventDefault();
  });
  on('webglcontextlost', () => canvas.dispatchEvent(new Event('lampfallback')));
  const observer = new ResizeObserver(draw);
  observer.observe(canvas);
  update();
  return {
    update,
    reset,
    dispose() {
      disposed = true;
      observer.disconnect();
      events.abort();
      gl.deleteBuffer(points);
      gl.deleteBuffer(faces);
      gl.deleteProgram(program);
    },
  };
}
