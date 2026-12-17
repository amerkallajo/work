// A small, local soundscape. No audio, microphone access or clock before opt-in.
const between = (low, high) => low + Math.random() * (high - low);

function forest(ctx) {
  const volume = ctx.createGain();
  volume.gain.value = 0;
  volume.connect(ctx.destination);

  // Independent bands of moving air. Different playback rates and slowly
  // changing filters let the near trees move faster than the distant stream.
  const noise = ctx.createBuffer(1, 24000 * 13, 24000);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = between(-1, 1);

  function rustle(pan, speed, low, high, level) {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    source.playbackRate.value = speed;
    const floor = ctx.createBiquadFilter();
    floor.type = 'highpass';
    floor.frequency.value = low;
    const canopy = ctx.createBiquadFilter();
    canopy.frequency.value = high;
    const gain = ctx.createGain();
    gain.gain.value = level;
    const position = ctx.createStereoPanner();
    position.pan.value = pan;
    source.connect(floor).connect(canopy).connect(gain).connect(position).connect(volume);
    source.start(0, between(0, noise.duration));
    return () => {
      const gust = between(0.72, 1.28);
      const time = ctx.currentTime;
      gain.gain.setTargetAtTime(level * gust, time, 1.3);
      canopy.frequency.setTargetAtTime(high * gust, time, 1.8);
      position.pan.setTargetAtTime(pan + between(-0.19, 0.19), time, 2.2);
    };
  }

  const layers = [
    rustle(-0.48, 0.84, 100, 540, 0.085),
    rustle(0.44, 1.07, 150, 790, 0.062),
    rustle(-0.74, 1.22, 620, 3400, 0.018),
    rustle(0.72, 0.93, 490, 2700, 0.023),
  ];

  // A diffuse tail from the opposite hillside, shared across the birds.
  const echo = ctx.createConvolver();
  const impulse = ctx.createBuffer(2, Math.floor(0.72 * ctx.sampleRate), ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const channel = impulse.getChannelData(c);
    for (let i = Math.floor(ctx.sampleRate * 0.045); i < channel.length; i++) {
      channel[i] = between(-1, 1) * Math.exp((-8 * i) / channel.length);
    }
  }
  echo.buffer = impulse;
  const reflected = ctx.createGain();
  reflected.gain.value = 0.32;
  echo.connect(reflected).connect(volume);

  // Short curved whistles with individual attacks, pitch bends and rests.
  function call(start, side, pitch, loudness) {
    const position = ctx.createStereoPanner();
    position.pan.value = side;
    position.connect(volume);
    position.connect(echo);
    const notes = Math.floor(between(3, 7));
    let time = start;
    for (let n = 0; n < notes; n++) {
      const note = ctx.createOscillator();
      const envelope = ctx.createGain();
      const length = between(0.07, 0.21);
      const base = pitch * between(0.86, 1.12);
      const turn = base * between(1.04, 1.34);
      const level = loudness * between(0.45, 1);
      note.frequency.setValueAtTime(base, time);
      note.frequency.exponentialRampToValueAtTime(turn, time + length * between(0.22, 0.74));
      note.frequency.exponentialRampToValueAtTime(base * between(0.77, 1.08), time + length);
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(level, time + 0.018);
      envelope.gain.linearRampToValueAtTime(level * 0.42, time + length * 0.68);
      envelope.gain.exponentialRampToValueAtTime(0.00001, time + length);
      note.connect(envelope).connect(position);
      note.start(time);
      note.stop(time + length);
      time += length + between(0.01, 0.12);
    }
  }

  let nextCall = ctx.currentTime + 1.2;
  return {
    volume: volume.gain,
    breathe() {
      layers.forEach((update) => update());
      if (nextCall > ctx.currentTime + 3) return;
      const start = Math.max(ctx.currentTime + 0.1, nextCall);
      const side = between(0.35, 0.8) * (Math.random() < 0.5 ? -1 : 1);
      call(start, side, between(1520, 2120), 0.018);
      if (Math.random() < 0.55) call(start + between(1.4, 2.8), -side, between(2250, 2680), 0.009);
      nextCall = start + between(7, 18);
    },
  };
}

export function setupSound(button, onLabel, offLabel) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  let ctx, scene, pulse, pause;
  let enabled = false;
  function label() {
    button.title = enabled ? offLabel : onLabel;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-pressed', String(enabled));
  }
  function unavailable() {
    enabled = false;
    clearInterval(pulse);
    clearTimeout(pause);
    button.disabled = true;
    label();
    ctx?.close().catch(() => {});
    ctx = null;
  }
  function sync() {
    if (!ctx) return;
    clearTimeout(pause);
    clearInterval(pulse);
    const audible = enabled && !document.hidden;
    scene.volume.setTargetAtTime(audible ? 1 : 0, ctx.currentTime, audible ? 0.55 : 0.065);
    if (audible) {
      ctx.resume().catch(unavailable);
      scene.breathe();
      pulse = setInterval(scene.breathe, 2600);
    } else {
      pause = setTimeout(() => ctx.suspend().catch(unavailable), 430);
    }
  }
  label();
  if (!Audio) return unavailable();
  button.addEventListener('click', () => {
    try {
      ctx ??= new Audio();
      scene ??= forest(ctx);
      enabled = !enabled;
      label();
      sync();
    } catch {
      unavailable();
    }
  });
  document.addEventListener('visibilitychange', sync);
}
