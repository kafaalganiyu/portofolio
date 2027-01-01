/* ==========================================================================
   KAFA AL GANIYU — INTERACTIVE 3D PHYSICS LANYARD BADGE
   Verlet rope physics, textured 2D canvas ribbon, side-release buckle,
   split ring, and 3D-flipped front/back card with drag, flick & tap-to-flip.
   ========================================================================== */

(() => {
  const root = document.getElementById('lanyardStage');
  const canvas = document.getElementById('lanyardCanvas');
  const card = document.getElementById('lanyardCard');
  const inner = document.getElementById('lanyardInner');
  const flipBtn = document.getElementById('lanyardFlipBtn');
  const flipLabel = document.getElementById('lanyardFlipLabel');
  if (!root || !canvas || !card || !inner) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tr = (str) => (window.kafaI18n && window.kafaI18n.t ? window.kafaI18n.t(str) : str);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STRAP_COLOR = '#171717';
  const INK_COLOR = '#a78bfa';
  const STRAP_TEXT = 'kafa al ganiyu';
  const STRAP_LABEL = 'DATA ANALYST';
  const DISPLAY = '"Inter", ui-sans-serif, system-ui, sans-serif';
  const SCRIPT = '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive';

  let showBack = false;
  let spinTarget = 0;
  const spin = { a: 0, v: 0 };

  function syncFlipButton() {
    if (!flipBtn) return;
    flipBtn.setAttribute('aria-pressed', String(showBack));
    card.setAttribute('aria-pressed', String(showBack));
    if (flipLabel) {
      flipLabel.textContent = tr(showBack ? 'Show front' : 'Show back');
    }
    const icon = flipBtn.querySelector('svg');
    if (icon) icon.style.transform = showBack ? 'scaleX(-1)' : 'none';
  }
  window.addEventListener('kafa:langchange', syncFlipButton);

  function flipCard() {
    showBack = !showBack;
    spinTarget = showBack ? Math.PI : 0;
    syncFlipButton();
  }

  if (flipBtn) flipBtn.addEventListener('click', flipCard);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipCard();
    }
  });

  // Physics helpers
  function integrate(pts, dt, gravity, damping) {
    for (const p of pts) {
      if (!p.w) continue;
      const vx = (p.x - p.px) * damping;
      const vy = (p.y - p.py) * damping;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + gravity * dt * dt;
    }
  }

  function solve(pts, links, iterations) {
    for (let k = 0; k < iterations; k++) {
      for (const [i, j, rest] of links) {
        const a = pts[i];
        const b = pts[j];
        const ws = a.w + b.w;
        if (!ws) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1e-6;
        const f = (d - rest) / (d * ws);
        a.x += dx * f * a.w;
        a.y += dy * f * a.w;
        b.x -= dx * f * b.w;
        b.y -= dy * f * b.w;
      }
    }
  }

  function spinStep(s, target, dt, drive) {
    s.v += (-(s.a - target) * 18 - s.v * 3.2 + drive) * dt;
    s.a += s.v * dt;
  }

  function swingAngle(top, bottom) {
    return Math.atan2(bottom.x - top.x, bottom.y - top.y);
  }

  function drawMandala(c2d, cx, cy, r) {
    c2d.save();
    c2d.translate(cx, cy);
    c2d.lineWidth = Math.max(0.8, r * 0.018);
    for (const k of [1, 0.9, 0.62, 0.26]) {
      c2d.beginPath();
      c2d.arc(0, 0, r * k, 0, Math.PI * 2);
      c2d.stroke();
    }
    for (let i = 0; i < 16; i++) {
      c2d.save();
      c2d.rotate((i / 16) * Math.PI * 2);
      c2d.beginPath();
      c2d.ellipse(0, -r * 0.76, r * 0.07, r * 0.13, 0, 0, Math.PI * 2);
      c2d.stroke();
      c2d.rotate(Math.PI / 16);
      c2d.beginPath();
      c2d.arc(0, -r * 0.95, r * 0.018, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }
    for (let i = 0; i < 8; i++) {
      c2d.save();
      c2d.rotate((i / 8) * Math.PI * 2);
      c2d.beginPath();
      c2d.moveTo(0, -r * 0.26);
      c2d.bezierCurveTo(r * 0.12, -r * 0.4, r * 0.1, -r * 0.52, 0, -r * 0.6);
      c2d.bezierCurveTo(-r * 0.1, -r * 0.52, -r * 0.12, -r * 0.4, 0, -r * 0.26);
      c2d.stroke();
      c2d.restore();
    }
    c2d.beginPath();
    c2d.arc(0, 0, r * 0.07, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();
  }

  function makeStrap(length, width, dpr, plain) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(width * dpr));
    c.height = Math.max(1, Math.round(length * dpr));
    const sCtx = c.getContext('2d');
    sCtx.setTransform(0, dpr, -dpr, 0, c.width, 0);
    sCtx.fillStyle = STRAP_COLOR;
    sCtx.fillRect(0, 0, length, width);
    sCtx.strokeStyle = sCtx.fillStyle = INK_COLOR;

    if (!plain) {
      sCtx.save();
      sCtx.beginPath();
      sCtx.rect(0, 0, length, width);
      sCtx.clip();
      sCtx.textBaseline = 'middle';
      const scriptFont = '400 ' + Math.round(width * 0.48) + 'px ' + SCRIPT;
      const labelFont = '700 ' + Math.round(width * 0.34) + 'px ' + DISPLAY;
      sCtx.font = scriptFont;
      const scriptW = sCtx.measureText(STRAP_TEXT).width;
      sCtx.font = labelFont;
      const labelW = sCtx.measureText(STRAP_LABEL).width;
      const gap = width * 0.6;
      let x = width * 0.4;
      let flip = 1;
      while (x < length) {
        sCtx.globalAlpha = 0.5;
        drawMandala(sCtx, x + width * 1.3, width * (0.5 + flip * 0.28), width * 1.35);
        x += width * 2.8;
        sCtx.globalAlpha = 0.92;
        sCtx.font = scriptFont;
        sCtx.fillText(STRAP_TEXT, x, width * 0.52);
        x += scriptW + gap;
        sCtx.font = labelFont;
        sCtx.fillText('-  ' + STRAP_LABEL + '  -', x, width * 0.53);
        x += labelW + sCtx.measureText('-    -').width + gap;
        flip = -flip;
      }
      sCtx.restore();
    }

    sCtx.globalAlpha = 0.35;
    sCtx.lineWidth = 1;
    sCtx.beginPath();
    sCtx.moveTo(0, 1.5);
    sCtx.lineTo(length, 1.5);
    sCtx.moveTo(0, width - 1.5);
    sCtx.lineTo(length, width - 1.5);
    sCtx.stroke();
    return c;
  }

  let cw = 236;
  let ch = Math.round(cw * 1.5);
  let ringR = Math.max(7, Math.round(cw * 0.036));
  let clipH = Math.round(cw * 0.1);
  let sw = Math.max(14, Math.round(cw * 0.1));
  let lowLen = sw * 2.2;
  let arm = ringR * 2 + clipH + ch * 0.55;
  const N = 14;

  let pts = [];
  let links = [];
  let left = [];
  let right = [];
  let low = [];
  let iB = 0;
  let iT = 0;
  let iC = 0;
  let strandRest = 1;
  let dpr = 1;
  let W = 1;
  let H = 1;
  let strapTex = null;
  let plainTex = null;

  const add = (x, y, w) => {
    pts.push({ x, y, px: x, py: y, w });
    return pts.length - 1;
  };

  const strand = (from, to, n, slack) => {
    const a = pts[from];
    const b = pts[to];
    const rest = (Math.hypot(b.x - a.x, b.y - a.y) * slack) / n;
    const ids = [from];
    for (let i = 1; i < n; i++) {
      ids.push(add(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, 1));
    }
    ids.push(to);
    for (let i = 0; i < n; i++) links.push([ids[i], ids[i + 1], rest]);
    return { ids, rest };
  };

  const STEP = 1 / 120;
  const GRAVITY = 2400;
  const ITER = 18;

  const build = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, root.clientWidth);
    H = Math.max(1, root.clientHeight);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    cw = W < 360 ? 200 : 232;
    ch = Math.round(cw * 1.48);
    ringR = Math.max(7, Math.round(cw * 0.036));
    clipH = Math.round(cw * 0.1);
    sw = Math.max(14, Math.round(cw * 0.1));
    lowLen = sw * 2.1;
    arm = ringR * 2 + clipH + ch * 0.55;

    card.style.width = cw + 'px';
    card.style.height = (ch + ringR + clipH) + 'px';
    inner.style.top = (ringR + clipH * 0.6) + 'px';
    inner.style.height = ch + 'px';

    pts = [];
    links = [];
    const cx = W / 2;
    const spread = Math.min(W * 0.2, cw * 0.56);
    const top = -sw * 2;
    const bY = Math.max(H * 0.13, Math.min(H * 0.26, H - (lowLen + ringR * 2 + clipH + ch) - 24));

    const aL = add(cx - spread, top, 0);
    iB = add(cx, bY, 1.4);
    const l = strand(aL, iB, N, 1.03);
    const aR = add(cx + spread, top, 0);
    const r = strand(aR, iB, N, 1.03);
    iT = add(cx, bY + lowLen, 0.8);
    const lo = strand(iB, iT, 3, 1);
    iC = add(cx, bY + lowLen + arm, 0.25);
    links.push([iT, iC, arm]);
    left = l.ids;
    right = r.ids;
    low = lo.ids;
    strandRest = l.rest;

    strapTex = makeStrap(strandRest * N + 4, sw, dpr, false);
    plainTex = makeStrap(lowLen + 4, sw * 0.8, dpr, true);

    if (reduced) {
      for (let i = 0; i < 900; i++) {
        integrate(pts, STEP, GRAVITY, 0.98);
        solve(pts, links, ITER);
      }
    } else {
      pts[iC].x += cw * 0.45;
      pts[iC].px = pts[iC].x - 1.8;
      spin.v = 4.2;
    }
  };

  const ribbon = (ids, tex, rest, light) => {
    const Wt = tex.width;
    for (let i = 0; i < ids.length - 1; i++) {
      const a = pts[ids[i]];
      const b = pts[ids[i + 1]];
      const dx = (b.x - a.x) * dpr;
      const dy = (b.y - a.y) * dpr;
      const len = Math.hypot(dx, dy) || 1e-6;
      const tx = dx / len;
      const ty = dy / len;
      const nx = ty;
      const ny = -tx;
      const v0 = i * rest * dpr;
      const dv = rest * dpr;
      const k = len / dv;
      ctx.setTransform(nx, ny, tx * k, ty * k, a.x * dpr - (nx * Wt) / 2 - tx * k * v0, a.y * dpr - (ny * Wt) / 2 - ty * k * v0);
      const src = Math.min(dv + 1.5, tex.height - v0);
      if (src > 0) ctx.drawImage(tex, 0, v0, Wt, src, 0, v0, Wt, src);
      const shade = 0.24 * (1 - Math.max(0, nx * light));
      ctx.fillStyle = 'rgba(0,0,0,' + shade.toFixed(3) + ')';
      ctx.fillRect(0, v0, Wt, dv + 1);
    }
  };

  const metal = (x0, y0, x1, y1) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, '#e5e7eb');
    g.addColorStop(0.45, '#9ca3af');
    g.addColorStop(0.55, '#6b7280');
    g.addColorStop(1, '#d1d5db');
    return g;
  };

  const draw = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!strapTex || !plainTex) return;
    ctx.imageSmoothingEnabled = true;
    ribbon(left, strapTex, strandRest, -1);
    ribbon(right, strapTex, strandRest, 1);
    ribbon(low, plainTex, (lowLen * 1) / 3, 0);

    const B = pts[iB];
    const T = pts[iT];
    const ang = Math.atan2(T.x - B.x, T.y - B.y);
    const u = sw / 20;
    ctx.setTransform(dpr, 0, 0, dpr, B.x * dpr, B.y * dpr);
    ctx.rotate(-ang);
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 6 * dpr;
    ctx.shadowOffsetY = 2 * dpr;
    ctx.fillStyle = metal(-16 * u, 0, 16 * u, 0);
    ctx.beginPath();
    ctx.roundRect(-15 * u, -14 * u, 30 * u, 17 * u, 3 * u);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-11 * u, 1 * u, 22 * u, 15 * u, [2 * u, 2 * u, 6 * u, 6 * u]);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(24,24,27,0.6)';
    ctx.fillRect(-10 * u, -9 * u, 20 * u, 2.2 * u);
    ctx.fillRect(-5 * u, 6 * u, 10 * u, 3 * u);

    ctx.setTransform(dpr, 0, 0, dpr, T.x * dpr, (T.y + ringR * 0.8) * dpr);
    ctx.lineWidth = Math.max(2.5, ringR * 0.38);
    ctx.strokeStyle = metal(-ringR, -ringR, ringR, ringR);
    ctx.beginPath();
    ctx.arc(0, 0, ringR, 0, Math.PI * 2);
    ctx.stroke();
  };

  const place = () => {
    const T = pts[iT];
    const C = pts[iC];
    const swing = swingAngle(T, C);
    card.style.transform =
      'translate3d(' + (T.x - cw / 2).toFixed(2) + 'px,' + (T.y + ringR).toFixed(2) + 'px,0) rotate(' + (-swing).toFixed(4) + 'rad)';
    inner.style.transform = 'perspective(1100px) rotateY(' + spin.a.toFixed(4) + 'rad)';
    const edge = 1 - Math.abs(Math.cos(spin.a));
    inner.style.setProperty('--lyd-dim', (edge * 0.5).toFixed(3));
    inner.style.setProperty('--lyd-shine', (50 + Math.sin(spin.a) * 70 + swing * 90).toFixed(1) + '%');
  };

  let drag = null;
  const localPos = (e) => {
    const r = root.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  card.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    const [x, y] = localPos(e);
    const T = pts[iT];
    drag = { id: e.pointerId, ox: T.x - x, oy: T.y - y, tx: T.x, ty: T.y, sx: x, sy: y, moved: false };
    pts[iT].w = 0;
    card.setPointerCapture(e.pointerId);
    card.style.cursor = 'grabbing';
  });

  card.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const [x, y] = localPos(e);
    drag.tx = x + drag.ox;
    drag.ty = y + drag.oy;
    if (Math.hypot(x - drag.sx, y - drag.sy) > 5) drag.moved = true;
  });

  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved) flipCard();
    drag = null;
    pts[iT].w = 0.8;
    card.style.cursor = 'grab';
  };
  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);

  let acc = 0;
  let last = performance.now();
  let t = 0;
  const tick = (now) => {
    acc += Math.min(0.05, (now - last) / 1000);
    last = now;
    let steps = 0;
    while (acc >= STEP && steps < 8) {
      acc -= STEP;
      steps++;
      t += STEP;
      if (drag) {
        const T = pts[iT];
        T.px = T.x;
        T.py = T.y;
        T.x += (drag.tx - T.x) * 0.35;
        T.y += (drag.ty - T.y) * 0.35;
      }
      const C = pts[iC];
      if (!reduced && !drag) {
        C.x += (22 * Math.sin(t * 0.7) + 12 * Math.sin(t * 1.9)) * STEP * STEP;
      }
      integrate(pts, STEP, GRAVITY, 0.992);
      solve(pts, links, ITER);
      const vx = (C.x - C.px) / STEP;
      spinStep(spin, spinTarget, STEP, vx * 0.03 + (reduced ? 0 : 0.6 * Math.sin(t * 0.5)));
    }
    draw();
    place();
    requestAnimationFrame(tick);
  };

  build();
  draw();
  place();
  syncFlipButton();
  requestAnimationFrame(tick);

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(() => {
      if (Math.abs(root.clientWidth - W) < 1 && Math.abs(root.clientHeight - H) < 1) return;
      build();
      draw();
      place();
    });
    observer.observe(root);
  }
})();
