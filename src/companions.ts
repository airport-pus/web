// The body has a fixed studio light. Project the eyes and the two trails
// separately so that turning the head changes their spacing and depth.
export function createCompanionRenderer(root: HTMLElement) {
  const greeting = root.querySelector<HTMLElement>('.greeting');
  const actors = Array.from(root.querySelectorAll<HTMLCanvasElement>('.companion canvas')).map(
    (canvas, index) => ({
      canvas,
      index,
      traveller: canvas.closest<HTMLElement>('[data-mood]'),
      ctx: canvas.getContext('2d'),
      visible: false,
      resting: canvas.parentElement?.classList.contains('resting') ?? false,
      time: 0,
      yaw: 0,
      pitch: 0,
      roll: -0.14,
      confirmedAt: null as number | null,
    }),
  );
  const { sin, cos, exp, PI } = Math;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 480;
  const light = sprite.getContext('2d');
  if (!light) return;
  light.scale(3, 3);
  light.translate(80, 80);
  light.beginPath();
  light.arc(0, 0, 78, 0, 2 * PI);
  light.clip();
  light.fillStyle = '#edefff';
  light.fillRect(-80, -80, 160, 160);
  const glow = (x: number, y: number, r: number, color: string) => {
    const g = light.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(0.43, color + 'b0');
    g.addColorStop(1, color + '00');
    light.fillStyle = g;
    light.fillRect(-80, -80, 160, 160);
  };
  glow(-66, 35, 99, '#96baff');
  glow(52, 56, 85, '#9db9ff');
  glow(-15, 84, 88, '#b6a0f6');
  glow(71, -38, 79, '#c9f2e7');
  glow(2, -30, 52, '#f9f8ff');
  const rim = light.createRadialGradient(0, 0, 0, 0, 0, 78);
  rim.addColorStop(0, '#fff0');
  rim.addColorStop(0.78, '#fff0');
  rim.addColorStop(0.91, '#94a0eb18');
  rim.addColorStop(0.985, '#ffffff60');
  rim.addColorStop(1, '#ffffffdd');
  light.fillStyle = rim;
  light.fillRect(-80, -80, 160, 160);

  // Time is measured from the first visible frame, independent of input.
  let lastTime = 0;
  function glide(time: number, start: number, end: number) {
    const u = Math.max(0, Math.min(1, (time - start) / (end - start)));
    return u * u * (3 - 2 * u);
  }
  // The queue faces right. The leader looks back as more travellers join.
  function travellerPose(expression: string, focus: number) {
    switch (expression) {
      case 'scan':
        return { yaw: -0.46 + 0.25 * focus, pitch: -0.03 - 0.1 * focus, roll: -0.13 + 0.22 * focus };
      case 'question':
        return { yaw: 0.28, pitch: -0.1, roll: 0.18 };
      case 'lead': // Static queue when reduced motion is enabled.
      case 'check-line':
        return { yaw: -0.39, pitch: -0.05, roll: -0.2 };
      case 'waiting':
        return { yaw: 0.22, pitch: -0.04, roll: 0.05 };
      case 'tired':
        return { yaw: 0.1, pitch: 0.13, roll: 0.07 };
      case 'curious':
        return { yaw: 0.34, pitch: -0.12, roll: -0.16 };
      case 'read':
        return { yaw: -0.49 + 0.64 * focus, pitch: 0.27, roll: 0.07 };
      case 'reply':
      case 'confirm':
        return { yaw: 0.3, pitch: 0.02, roll: -0.11 };
      case 'notice':
        return { yaw: -0.24, pitch: 0.26, roll: 0.1 };
      default:
        return { yaw: -0.04, pitch: -0.06, roll: 0.03 };
    }
  }

  function render(now: number, still: boolean) {
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
    lastTime = now;
    let active = false;
    for (const a of actors) {
      const { ctx: c, canvas, index } = a;
      if (!c || !a.visible) continue;
      const hero = index === 0 && a.resting;
      const { resting, traveller } = a;
      if (traveller?.style.opacity === '0') continue;
      const expression = traveller?.dataset.expression ?? traveller?.dataset.mood;
      if (still && resting) {
        canvas.parentElement?.removeAttribute('data-live');
        if (hero) greeting?.style.removeProperty('translate');
        continue;
      }
      active = true;
      if (!still) a.time += dt;
      const t = still ? 0 : resting ? a.time : now / 1000 + index * 1.7;
      const phase = t % 7.2;
      const pose = (start: number, peak: number, hold: number, end: number) =>
        glide(phase, start, peak) - glide(phase, hold, end);
      // Doze, lift out of the pillow, look at the logo, wink and settle.
      const nod = resting ? pose(0.24, 1.28, 1.45, 2.05) : 0;
      const awake = resting ? pose(2.12, 2.5, 5.33, 6.14) : 1;
      const glance = resting ? pose(2.75, 3.12, 3.5, 3.95) : 0;
      const hop = resting ? pose(3.95, 4.18, 4.24, 4.59) : 0;
      // Travellers react to the film timeline, the greeting has its own clock.
      const face = expression ? travellerPose(expression, Number(traveller?.dataset.focus ?? 0)) : null;
      // Once the reply lands, nod on the animation clock even if scrolling stops.
      if (expression === 'confirm' && !still) a.confirmedAt ??= now;
      else a.confirmedAt = null;
      const elapsed = a.confirmedAt === null ? 0 : (now - a.confirmedAt) / 1000;
      const dip = glide(elapsed, 0.14, 0.36) - glide(elapsed, 0.45, 0.74);
      const lift =
        glide(elapsed, 0, 0.12) -
        glide(elapsed, 0.12, 0.28) +
        0.55 * (glide(elapsed, 0.6, 0.75) - glide(elapsed, 0.75, 0.88));
      const bow = dip - 0.25 * lift;
      const happy = expression === 'smile';
      const tired = expression === 'tired';
      const wink = !traveller && (still || (resting ? phase > 4.1 && phase < 4.97 : t % 6.8 > 6.1));
      const targetX = face
        ? face.yaw + 0.035 * sin(t * 1.4)
        : resting
          ? 0.06 - 0.41 * glance
          : 0.24 * sin(t * 1.1);
      const targetY = face
        ? face.pitch + 0.025 * sin(t * 1.6)
        : resting
          ? -0.13 + 0.22 * nod + 0.07 * awake
          : 0.08 * sin(t * 1.6) - 0.08;
      const ease = still ? 1 : 1 - exp(-12 * dt);
      const roll = face
        ? face.roll + 0.03 * sin(t * 2)
        : wink
          ? -0.26
          : resting
            ? -0.18 - 0.14 * nod + 0.21 * awake - 0.23 * glance
            : -0.07 + targetX * 0.32 + sin(t * 2) * 0.045;
      a.yaw += ((wink ? 0.12 : targetX) - a.yaw) * ease;
      a.pitch += ((wink ? -0.1 : targetY) - a.pitch) * ease;
      a.roll += (roll - a.roll) * ease;
      const bob = still
        ? 0
        : resting
          ? 2 * sin((4 * PI * phase) / 7.2) + 4 * nod - 8 * awake - 7 * hop
          : 5 * sin(2.6 * t) - 9;
      // Pitch moves the eyes down the sphere while the trails lift behind it.
      const pitch = a.pitch + 0.56 * bow;
      if (hero && greeting) {
        greeting.style.translate = (-4 * glance + 3 * hop).toFixed(2) + '% 0';
        greeting.style.setProperty('--shade', String(0.94 + bob * 0.009));
      }
      c.setTransform(2, 0, 0, 2, 0, 0);
      c.clearRect(0, 0, 240, 240);
      c.translate(120 - 4 * glance, 128 + bob + 15 * bow);
      c.save();
      c.rotate(a.roll + 0.2 + 0.18 * bow);
      // Two flexible contrails, each with a slightly delayed tip.
      for (const i of [0, 1]) {
        c.save();
        c.translate(-38 - i * 17 - a.yaw * 14, -54 + i * 18 - pitch * 12);
        c.rotate(-0.75 + 0.1 * sin(3 * t - i) + (resting ? 0.13 * hop - 0.09 * nod : 0));
        const tail = c.createLinearGradient(-8, -40, 7, 0);
        tail.addColorStop(0, '#ddfaf0');
        tail.addColorStop(0.36, '#bce4e7');
        tail.addColorStop(1, '#809ee6');
        c.fillStyle = tail;
        c.beginPath();
        c.moveTo(-13, 9);
        c.lineTo(-9, -29);
        c.bezierCurveTo(-8, -42, 9, -42, 10, -29);
        c.lineTo(15, 9);
        c.fill();
        c.restore();
      }
      c.restore();
      c.drawImage(sprite, -80, -80, 160, 160);
      c.rotate(a.roll);
      const blink =
        still || wink
          ? 0
          : elapsed > 0 && elapsed < 0.88
            ? glide(elapsed, 0.235, 0.33) - glide(elapsed, 0.455, 0.56)
            : resting
              ? Math.max(1 - awake, pose(2.59, 2.66, 2.69, 2.8))
              : Math.pow(Math.max(0, cos((2 * PI * (t + 0.45)) / 3.65)), 170);
      for (const side of [-1, 1]) {
        const angle = a.yaw + side * 0.247;
        const depth = cos(angle) * cos(pitch);
        c.save();
        c.translate(79 * sin(angle) * cos(pitch), 78 * sin(pitch));
        c.scale(0.5 + 0.5 * depth, 1);
        if (resting) {
          c.save();
          c.translate(13 * side, 15);
          c.scale(1, 0.58);
          const blush = c.createRadialGradient(0, 0, 0, 0, 0, 16);
          blush.addColorStop(0, wink ? '#ff789f85' : '#ff8da96b');
          blush.addColorStop(0.52, '#ff94b13b');
          blush.addColorStop(1, '#ff94b100');
          c.fillStyle = blush;
          c.fillRect(-16, -16, 32, 32);
          c.restore();
        }
        c.shadowBlur = 10;
        c.shadowOffsetY = 3;
        c.shadowColor = '#11143848';
        if (tired || happy || (wink && side === -1) || blink > 0.75) {
          c.lineWidth = 4.5;
          c.lineCap = 'round';
          c.strokeStyle = '#20212c';
          c.beginPath();
          c.moveTo(-9, 3);
          c.quadraticCurveTo(0, happy || wink ? -10 : 3, 9, 3);
          c.stroke();
        } else {
          if (expression === 'waiting') c.scale(1, 0.72);
          c.scale(1, (1 - 0.95 * blink) * (0.85 + 0.15 * depth));
          const eye = c.createRadialGradient(-3, -10, 1, 0, 0, 17);
          eye.addColorStop(0, '#484855');
          eye.addColorStop(0.78, '#171923');
          eye.addColorStop(1, '#404555');
          c.fillStyle = eye;
          c.beginPath();
          c.ellipse(0, 0, 9.5, 15.8, 0, 0, 2 * PI);
          c.fill();
          c.shadowColor = 'transparent';
          c.fillStyle = '#fff';
          c.beginPath();
          c.arc(-2.7 - a.yaw * 2, -8 - pitch * 2, 3, 0, 2 * PI);
          c.fill();
        }
        c.restore();
      }
      const wrapper = canvas.parentElement;
      if (wrapper && !wrapper.hasAttribute('data-live')) wrapper.dataset.live = '';
    }
    return active && !still;
  }
  return { actors, render, greeting };
}

type CompanionRenderer = NonNullable<ReturnType<typeof createCompanionRenderer>>;

export function mountCompanions(renderer: CompanionRenderer, signal: AbortSignal) {
  if (signal.aborted || typeof IntersectionObserver === 'undefined') return;
  const { actors, render, greeting } = renderer;
  if (!greeting) return;
  let frame = 0;

  function animate(now: number) {
    frame = render(now, false) ? requestAnimationFrame(animate) : 0;
  }

  const observer = new IntersectionObserver((entries) => {
    if (signal.aborted) return;
    for (const entry of entries) {
      const actor = actors.find(({ canvas }) => canvas === entry.target);
      if (actor) actor.visible = entry.isIntersecting;
    }
    if (!frame && actors.some((actor) => actor.visible)) frame = requestAnimationFrame(animate);
  });

  for (const { canvas } of actors) observer.observe(canvas);

  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      for (const actor of actors) {
        actor.visible = false;
        actor.canvas.parentElement?.removeAttribute('data-live');
      }
      greeting.style.removeProperty('translate');
      greeting.style.removeProperty('--shade');
    },
    { once: true },
  );
}
