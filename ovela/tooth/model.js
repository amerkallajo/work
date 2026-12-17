import { vertex, fragment } from './light.js';

const poses = [
  { yaw: -0.43, pitch: 0.48, roll: -0.19, dentin: 0, pulp: 0 },
  { yaw: 0.22, pitch: 0.19, roll: -0.085, dentin: 1, pulp: 0 },
  { yaw: -0.105, pitch: 0.084, roll: 0.036, dentin: 1, pulp: 1 },
];

let pending;
function sculpture() {
  if (!pending)
    pending = new Promise((resolve, reject) => {
      const worker = new Worker(new URL('./surface-worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = (event) => {
        worker.terminate();
        resolve(event.data);
      };
      worker.onerror = (event) => {
        event.preventDefault();
        worker.terminate();
        reject(new Error('3D unavailable'));
      };
    });
  return pending;
}

function basis({ yaw, pitch, roll }) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cx = Math.cos(pitch),
    sx = Math.sin(pitch),
    cz = Math.cos(roll),
    sz = Math.sin(roll);
  return [
    cz * cy - sz * sx * sy,
    sz * cy + cz * sx * sy,
    -cx * sy,
    -sz * cx,
    cz * cx,
    sx,
    cz * sy + sz * sx * cy,
    sz * sy - cz * sx * cy,
    cx * cy,
  ];
}

function setup(gl, data) {
  const program = gl.createProgram();
  function attach(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, vertex);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);
  const attrs = ['position', 'normal', 'exposure'].map((name) => gl.getAttribLocation(program, name));
  for (const i of attrs) gl.enableVertexAttribArray(i);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const scale = uniform('scale'),
    angle = uniform('basis'),
    cut = uniform('cut'),
    layer = uniform('layer');
  const buffer = (target, array) => {
    const value = gl.createBuffer();
    gl.bindBuffer(target, value);
    gl.bufferData(target, array, gl.STATIC_DRAW);
    return value;
  };
  const meshes = data.map(({ vertices, indices }) => ({
    v: buffer(gl.ARRAY_BUFFER, vertices),
    i: buffer(gl.ELEMENT_ARRAY_BUFFER, indices),
    count: indices.length,
  }));
  return {
    paint(pose, width, height, moving) {
      const zoom = Math.min(0.568, (width / height) * 0.75);
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(angle, false, basis(pose));
      gl.uniform2f(scale, (zoom * height) / width, zoom);
      gl.uniform2f(cut, pose.dentin, pose.pulp);
      for (let i = 0; i < 3; i++) {
        const mesh = meshes[i + (moving ? 3 : 0)];
        if ((i === 1 && pose.dentin === 0) || (i === 2 && pose.pulp === 0)) continue;
        gl.uniform1f(layer, i);
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh.v);
        gl.vertexAttribPointer(attrs[0], 3, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(attrs[1], 3, gl.FLOAT, false, 28, 12);
        gl.vertexAttribPointer(attrs[2], 1, gl.FLOAT, false, 28, 24);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.i);
        gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
      }
    },
    free() {
      for (const { v, i } of meshes) {
        gl.deleteBuffer(v);
        gl.deleteBuffer(i);
      }
      gl.deleteProgram(program);
    },
  };
}

export function mount(container) {
  const host = document.createElement('div'),
    canvas = document.createElement('canvas'),
    shadow = document.createElement('div'),
    still = document.createElement('img');
  host.style.cssText =
    'position:relative;width:100%;height:100%;aspect-ratio:1;isolation:isolate;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom;cursor:grab;overflow:hidden';
  host.setAttribute('aria-hidden', 'true');
  host.dir = 'ltr';
  shadow.style.cssText =
    'pointer-events:none;position:absolute;left:50%;width:60%;height:10%;top:84%;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(40,94,143,.22),rgba(53,106,159,.086) 36%,transparent 71%)';
  const fill =
    'position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain;max-width:none;pointer-events:none';
  canvas.style.cssText = fill + ';visibility:hidden;pointer-events:auto';
  still.style.cssText = fill;
  still.alt = '';
  still.draggable = false;
  const fallbackBox = document.createElement('div');
  fallbackBox.style.cssText =
    'pointer-events:none;position:absolute;top:50%;left:50%;aspect-ratio:1;overflow:hidden;transform:translate(-50%,-50%)';
  fallbackBox.append(still);
  host.append(shadow, fallbackBox, canvas);
  container.append(host);
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let pose = { ...poses[0] },
    selected = 0,
    renderer,
    disposed = false,
    frame = 0,
    motion = null,
    dragging = null;
  let gl;
  try {
    gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    gl = null;
  }
  const turns = [];
  function sprite(index) {
    if (turns[index]) return turns[index];
    const image = document.createElement('img');
    image.alt = '';
    image.draggable = false;
    image.style.cssText = fill + ';width:600%;height:400%;right:auto;bottom:auto;visibility:hidden';
    image.onload = () => {
      if (!disposed && !renderer) fallback();
    };
    image.src = new URL('./turn-' + index + '.webp', import.meta.url).href;
    fallbackBox.append(image);
    turns[index] = image;
    return image;
  }
  // Even without WebGL, the angle controls step through pre-rendered views of
  // the same mesh. Fetch a turntable only when someone rotates the fallback.
  function fallback() {
    canvas.style.visibility = 'hidden';
    fallbackBox.style.display = 'block';
    const src = new URL('./view-' + selected + '.webp', import.meta.url).href;
    if (still.src !== src) still.src = src;
    const yaw = pose.yaw - poses[selected].yaw;
    const index = ((Math.round((yaw * 12) / Math.PI) % 24) + 24) % 24;
    const image = index ? sprite(selected) : null;
    for (const item of turns) if (item) item.style.visibility = 'hidden';
    still.style.visibility = 'visible';
    if (image?.naturalWidth) {
      image.style.left = -100 * (index % 6) + '%';
      image.style.top = -100 * Math.floor(index / 6) + '%';
      image.style.visibility = 'visible';
      still.style.visibility = 'hidden';
    }
  }
  fallback();

  let width = 0,
    height = 0;
  function paint() {
    if (disposed) return;
    if (!renderer) return fallback();
    if (!width || !height) return;
    const moving = !!motion || !!dragging;
    const ratio = moving
      ? Math.min(1.25, 440 / Math.max(width, height))
      : Math.min(2, devicePixelRatio || 1, 1300 / Math.max(width, height));
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    renderer.paint(pose, w, h, moving);
    canvas.style.visibility = 'visible';
    fallbackBox.style.display = 'none';
  }
  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    fallbackBox.style.width = Math.min(height, width * 1.32) + 'px';
    shadow.style.width = Math.min(60, (58 * height) / width) + '%';
    shadow.style.top = 45 + 39 * Math.min(1, (width / height) * 1.32) + '%';
    paint();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  async function start() {
    try {
      const data = await sculpture();
      if (disposed || gl.isContextLost()) return;
      renderer = setup(gl, data);
      paint();
    } catch {
      fallback();
    }
  }
  if (gl) {
    canvas.addEventListener('webglcontextlost', (event) => {
      if (disposed) return;
      event.preventDefault();
      renderer = null;
      fallback();
    });
    canvas.addEventListener('webglcontextrestored', start);
    start();
  }

  function draw(time) {
    frame = 0;
    if (motion) {
      const { start, from, to, duration } = motion;
      const t = Math.max(0, Math.min(1, (time - start) / duration));
      const s = t * t * (3 - 2 * t);
      for (const key of Object.keys(pose)) pose[key] = from[key] + (to[key] - from[key]) * s;
      if (t >= 1) {
        pose = to;
        motion = null;
      } else frame = requestAnimationFrame(draw);
    }
    paint();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function move(to, duration) {
    if (disposed) return;
    const delta = to.yaw - pose.yaw;
    to.yaw = pose.yaw + Math.atan2(Math.sin(delta), Math.cos(delta));
    if (reduced.matches || !renderer) {
      motion = null;
      pose = to;
      paint();
    } else {
      motion = { start: performance.now(), from: { ...pose }, to, duration };
      schedule();
    }
  }

  host.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    if (motion) {
      pose.dentin = motion.to.dentin;
      pose.pulp = motion.to.pulp;
      schedule();
    }
    motion = null;
    dragging = { x: event.clientX, y: event.clientY, yaw: pose.yaw, pitch: pose.pitch, id: event.pointerId };
    host.setPointerCapture(event.pointerId);
    host.style.cursor = 'grabbing';
  });
  host.addEventListener('pointermove', (event) => {
    if (dragging?.id !== event.pointerId) return;
    const unit = 5 / Math.max(200, Math.min(host.clientWidth, host.clientHeight));
    pose.yaw = dragging.yaw + (event.clientX - dragging.x) * unit;
    pose.pitch = Math.max(-0.75, Math.min(1.18, dragging.pitch + (event.clientY - dragging.y) * unit * 0.67));
    schedule();
  });
  host.addEventListener('lostpointercapture', () => {
    dragging = null;
    host.style.cursor = 'grab';
    schedule();
  });
  return {
    select(index) {
      if (!Number.isInteger(index) || !poses[index] || disposed) return;
      selected = index;
      move({ ...poses[index] }, 850);
    },
    rotate(degrees) {
      if (!Number.isFinite(degrees)) return;
      const next = { ...(motion?.to || pose) };
      next.yaw += (degrees * Math.PI) / 180;
      move(next, 330);
    },
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer?.free();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      host.remove();
    },
  };
}
