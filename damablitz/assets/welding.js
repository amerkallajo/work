// Use the welding photograph's pixel coordinates, including when its parent is mirrored.
export function initWeld(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const x = 408, y = 812
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const random = (min, max) => min + Math.random() * (max - min)
  const sparks = []
  let visible = false, frame, lastTime, elapsed = 0, nextBurst = 0, emission = 0

  canvas.style.mixBlendMode = 'screen'

  // Different launch angles and speeds keep the streams from reading as a flat fan.
  function ignite(burst) {
    const direction = Math.random() < 0.38 ? -1 : 1
    const angle = random(-0.2, burst ? 1.45 : 1.1)
    const speed = random(495, burst ? 1710 : 1210)
    sparks.push({
      x: x + random(-6, 6), y: y + random(-4, 4),
      vx: direction * speed * Math.cos(angle), vy: -speed * Math.sin(angle),
      age: 0, life: random(0.36, 0.84), width: random(1.45, 3.6),
      floor: Math.random() < 0.5 ? random(826, 908) : Infinity,
    })
  }

  function drawSparks(dt) {
    ctx.lineCap = 'round'
    for (let i = sparks.length - 1; i >= 0; i--) {
      const spark = sparks[i]
      spark.age += dt
      const heat = 1 - spark.age / spark.life
      if (heat <= 0 || spark.y > 1030 || spark.x < -24) {
        sparks.splice(i, 1)
        continue
      }

      spark.vy += 1730 * dt
      spark.vx *= 1 - 0.56 * dt
      spark.x += spark.vx * dt
      spark.y += spark.vy * dt
      if (spark.y > spark.floor) {
        spark.y = spark.floor
        spark.vy *= -0.37
        spark.vx *= 0.64
        spark.floor = Infinity
      }

      const trail = Math.min(spark.age, 0.005 + heat * 0.046)
      ctx.beginPath()
      ctx.moveTo(spark.x - spark.vx * trail, spark.y - spark.vy * trail)
      ctx.lineTo(spark.x, spark.y)
      ctx.strokeStyle = '#ff590e'
      ctx.globalAlpha = heat * 0.2
      ctx.lineWidth = spark.width * 4.5
      ctx.stroke()
      ctx.globalAlpha = Math.min(1, heat * 2.4)
      ctx.lineWidth = spark.width
      ctx.stroke()
      ctx.strokeStyle = '#fff4af'
      ctx.globalAlpha = heat
      ctx.lineWidth = spark.width * 0.53
      ctx.stroke()
    }
  }

  function glow(radius, height, offset, intensity, color) {
    ctx.save()
    ctx.translate(x, y + offset)
    ctx.scale(radius, height)
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, '#fff')
    gradient.addColorStop(0.3, color)
    gradient.addColorStop(1, 'transparent')
    ctx.fillStyle = gradient
    ctx.globalAlpha = intensity
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }

  function render(time) {
    const dt = Math.min(0.05, (time - lastTime) / 1000)
    lastTime = time
    elapsed += dt
    if (elapsed >= nextBurst) {
      nextBurst = elapsed + random(0.36, 0.93)
      emission = 1
    }

    // A continuous spray punctuated by short, brighter volleys at the arc.
    const count = Math.floor(dt * (77 + 720 * emission) + Math.random())
    for (let i = 0; i < count; i++) ignite(emission > 0.1)
    const light = 0.39 + 0.08 * Math.sin(elapsed * 16) + emission * 0.52
    emission *= Math.exp(-dt * 11)
    ctx.clearRect(0, 0, 1536, 1024)
    glow(220, 198, -35, light * 0.61, '#638bff')
    glow(110, 97, 0, light, '#b8e3ff')
    glow(87, 30, 103, light, '#ff943e')
    drawSparks(dt)
    frame = requestAnimationFrame(render)
  }

  function update() {
    const running = visible && !document.hidden && !canvas.hidden && !motion.matches
    if (running && frame === undefined) {
      lastTime = performance.now()
      frame = requestAnimationFrame(render)
    } else if (!running && frame !== undefined) {
      cancelAnimationFrame(frame)
      frame = undefined
      ctx.clearRect(0, 0, 1536, 1024)
      sparks.length = 0
      nextBurst = 0
    }
  }

  new ResizeObserver(() => {
    const scale = Math.min(1, canvas.clientWidth * devicePixelRatio / 1536)
    if (!scale) return
    canvas.width = Math.round(1536 * scale)
    canvas.height = Math.round(1024 * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.globalCompositeOperation = 'lighter'
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }).observe(canvas)
  new MutationObserver(update).observe(canvas, { attributeFilter: ['hidden'] })
  document.addEventListener('visibilitychange', update)
  motion.addEventListener('change', update)
}
