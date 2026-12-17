// Original illustrative two-rooted molar. Distances are normalized design units.
const clamp = (x) => Math.min(1, Math.max(0, x));
function ramp(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}
function join(a, b, r) {
  if (Math.abs(a - b) >= r) return Math.min(a, b);
  const blend = 1 - Math.abs(a - b) / r;
  return Math.min(a, b) - blend * blend * r * 0.25;
}
const trim = (a, b, r) => -join(-a, -b, r);
const sq = (a) => a * a;
const bell = (u, v) => Math.exp(-u * u - v * v);
const oval = (x, z) => Math.sqrt(x * x + z * z);
const squircle = (x, z) => Math.sqrt(Math.sqrt(x * x * x * x + z * z * z * z));

// Both the pulp canals and the root surfaces follow the same curved axes.
function root(x, y, z, side, layer) {
  const length = side < 0 ? 1.54 : 1.42;
  const t = clamp((0.07 - y) / (length + 0.07));
  const axis = side < 0 ? -0.365 - 0.47 * t + 0.32 * t * t * t : 0.365 + 0.18 * t + 0.085 * t * t;
  const tilt = side < 0 ? -0.026 : 0.041;
  const dx = x - axis;
  const dz = z - tilt * t * (1 - t) * 4;
  if (layer === 2) {
    const radius = 0.018 + 0.114 * (1 - t) * (1 - t) + 0.043 * (1 - t);
    const inner = dx + side * 0.065 * ramp((y + 0.42) / 0.55);
    const canal = oval(inner, (dz - 0.012) * 0.86) - radius;
    return trim(trim(canal, -length + 0.062 - y, 0.031), y - 0.14, 0.14);
  }
  const taper = 1 - t;
  const width = 0.079 + 0.287 * taper + 0.035 * taper * (1 - taper) - layer * (0.024 + 0.02 * taper);
  const depth = 0.087 + 0.48 * taper - 0.037 * layer;
  // A faint longitudinal concavity on the inside of each root.
  const flute = 0.035 * taper * Math.exp(-sq(dz / 0.18)) * clamp(0.5 - dx * side * 2);
  const contour = oval(dx, dz * (width / depth)) - width + flute;
  return trim(trim(contour, -length + 0.036 * layer - y, 0.124 - 0.026 * layer), y - 0.14, 0.13);
}

function shape(x, y, z, layer) {
  const pulp = layer === 2;
  const bridge = ramp((y + 0.91) / 0.79);
  const roots =
    y < 0.45
      ? join(root(x, y, z, -1, layer), root(x, y, z, 1, layer), 0.075 + bridge * (pulp ? 0.31 : 0.58))
      : 2;
  if (y < -0.57) return roots;
  const u = x + 0.03 * z - 0.023;
  const v = z - 0.044 * x;
  if (pulp) {
    // Four small pulp horns extend towards the cusps.
    const outline = squircle(u, v * 1.16) - (0.438 + 0.042 * ramp((y + 0.13) / 0.46));
    const horns = Math.abs(u) - 0.302;
    const roof =
      0.308 +
      0.147 * bell(horns / 0.155, (Math.abs(v) - 0.21) / 0.165) +
      0.117 * bell(horns / 0.176, v / 0.41) -
      0.035 * u;
    const chamber = trim(trim(outline, y - roof, 0.202), -y - 0.076, 0.157);
    return join(roots, chamber, 0.18);
  }

  // The crown narrows at its neck. The enamel cap thins towards the roots.
  const rise = ramp((y + 0.06) / 0.812);
  const thin = layer * ramp((y + 0.08) / 0.72);
  const width = 0.738 + 0.236 * rise - 0.044 * layer - 0.092 * thin;
  const depth = 0.631 + 0.181 * rise - 0.053 * layer - 0.077 * thin;
  const groove =
    0.061 * bell((u + 0.042 * y - 0.068) / 0.155, (y - 0.85) / 0.45) +
    0.031 * bell((v - 0.024) / 0.122, (y - 0.83) / 0.34);
  const contour = squircle(u, (v * width) / depth) - width + groove + 0.039 * u * v + 0.022 * u;
  let crown = trim(contour, -0.287 - y + 0.044 * layer, 0.32);
  if (y > 0.25) {
    // Each cusp has a different height, radius and orientation. The shallow
    // grooves between them meet asymmetrically in a central fossa.
    const a = u + 0.034 * v;
    const b = v - 0.058 * Math.sin(u * 5);
    const cusps =
      0.293 * bell((a + 0.513) / 0.356, (v - 0.405) / 0.345) +
      0.237 * bell((a - 0.497) / 0.352, (v - 0.392) / 0.327) +
      0.321 * bell((a + 0.465) / 0.342, (v + 0.396) / 0.326) +
      0.267 * bell((a - 0.462) / 0.324, (v + 0.418) / 0.327);
    const ridges =
      0.095 * bell((Math.abs(a) - 0.663) / 0.225, v / 0.49) +
      0.045 * bell((Math.abs(v) - 0.592) / 0.19, a / 0.52);
    const fissure =
      0.06 * bell((a + 0.033 * Math.sin(10 * v)) / 0.079, b / 0.645) + 0.045 * bell(b / 0.066, a / 0.765);
    const roof = 0.776 + cusps + ridges - fissure - 0.163 * layer;
    crown = trim(crown, y - roof, 0.363 - 0.075 * layer);
  }
  return join(crown, roots, 0.255);
}

// Surface nets place one vertex in each cell crossed by the zero set. A quad
// surrounds each sign-changing edge. All three surfaces share a coordinate
// system so a section can open in the shader without swapping geometries.
function buildLayer(layer, step) {
  const nx = Math.ceil(2.19 / step),
    ny = Math.ceil(2.95 / step),
    nz = Math.ceil(1.96 / step);
  const slice = nx * ny;
  const values = new Float32Array(slice * nz);
  const ids = new Uint32Array(values.length);
  const offsets = [0, 1, nx, nx + 1, slice, slice + 1, slice + nx, slice + nx + 1];
  const axes = [1, nx, slice];
  const vertices = [],
    indices = [];
  const v = (corners) => corners.map((c) => offsets[c]);
  const starts = v([0, 2, 4, 6, 0, 1, 4, 5, 0, 1, 2, 3]);
  const ends = v([1, 3, 5, 7, 2, 3, 6, 7, 4, 5, 6, 7]);
  const cx = [0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1];
  const cy = [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1];
  const cz = [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0];
  const ox = -nx * 0.5 * step,
    oy = -1.655,
    oz = -nz * 0.5 * step;
  const f = (x, y, z) => shape(x, y, z, layer);
  for (let k = 0; k < nz; k++) {
    const z = oz + k * step;
    for (let j = 0; j < ny; j++) {
      const y = oy + j * step;
      for (let i = 0; i < nx; i++) values[i + j * nx + k * slice] = f(ox + i * step, y, z);
    }
  }
  const eps = 0.014;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const id = i + j * nx + k * slice;
        const inside = values[id] < 0;
        let c = 1;
        while (c < 8 && values[id + offsets[c]] < 0 === inside) c++;
        if (c === 8) continue;
        let sx = 0,
          sy = 0,
          sz = 0,
          n = 0;
        for (let e = 0; e < 12; e++) {
          const a = values[id + starts[e]],
            b = values[id + ends[e]];
          if (a < 0 === b < 0) continue;
          const t = a / (a - b);
          sx += e < 4 ? t : cx[e];
          sy += e >= 4 && e < 8 ? t : cy[e];
          sz += e >= 8 ? t : cz[e];
          n++;
        }
        const x = ox + (i + sx / n) * step,
          y = oy + (j + sy / n) * step,
          z = oz + (k + sz / n) * step;
        let dx = f(x + eps, y, z) - f(x - eps, y, z);
        let dy = f(x, y + eps, z) - f(x, y - eps, z);
        let dz = f(x, y, z + eps) - f(x, y, z - eps);
        const m = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        dx /= m;
        dy /= m;
        dz /= m;
        const exposure = clamp(f(x + dx * 0.24, y + dy * 0.24, z + dz * 0.24) / 0.24);
        const a = vertices.length / 7;
        ids[id] = a;
        vertices.push(x, y, z, dx, dy, dz, exposure);
        for (let axis = 0; axis < 3; axis++) {
          if (values[id + axes[axis]] < 0 === inside) continue;
          const p = axes[(axis + 1) % 3],
            q = axes[(axis + 2) % 3];
          const b = ids[id - p],
            c = ids[id - p - q],
            d = ids[id - q];
          if (inside) indices.push(a, b, c, a, c, d);
          else indices.push(a, d, c, a, c, b);
        }
      }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function surfaces() {
  // A lighter set of the same surfaces is used only during interaction.
  return [0.027, 0.032, 0.025, 0.057, 0.058, 0.038].map((step, i) => buildLayer(i % 3, step));
}
