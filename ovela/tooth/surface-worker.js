import { surfaces } from './anatomy.js';
const layers = surfaces();
self.postMessage(
  layers,
  layers.flatMap(({ vertices, indices }) => [vertices.buffer, indices.buffer]),
);
