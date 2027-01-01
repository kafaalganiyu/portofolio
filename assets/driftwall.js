/* ==========================================================================
   KAFA AL GANIYU — DRIFT WALL (Vanilla JS port of React Bits <DriftWall />)
   3D perspective drifting columns with pointer parallax, per-column hover
   deceleration, and Z-lift tile focus for the Analytical Toolkit.
   ========================================================================== */

(() => {
  const host = document.getElementById('toolkitDriftWall');
  if (!host) return;

  const ITEMS = [
    { image: 'public/powerbi.png', title: 'Power BI', tag: 'BI & DAX' },
    { image: 'public/sql.png', title: 'PostgreSQL', tag: 'Relational SQL' },
    { image: 'public/knime.png', title: 'KNIME', tag: 'ETL & Analytics' },
    { image: 'public/excel.png', title: 'Excel', tag: 'Data Modeling' },
    { image: 'public/tableau.png', title: 'Tableau', tag: 'Visual BI' },
    { image: 'public/looker.png', title: 'Looker Studio', tag: 'Dashboards' },
    { image: 'public/sheets.png', title: 'Google Sheets', tag: 'Validation' },
    { image: 'public/notion.png', title: 'Notion', tag: 'Documentation' },
    { image: 'public/powerbi.png', title: 'Power Query', tag: 'Data Prep' }
  ];

  const CFG = {
    columns: 3,
    tileWidth: 144,
    tileHeight: 96,
    gap: 14,
    radius: 12,
    tilt: 16,
    turn: -14,
    roll: 0,
    perspective: 1200,
    depth: 90,
    speed: 32,
    direction: 'up',
    variance: 0.45,
    parallax: 0.6,
    pauseOnHover: false,
    lift: 52,
    fade: 0.64,
    dim: 0.78,
    overlayColor: '#1f1f1f'
  };

  const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = mq ? mq.matches : false;
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', (e) => {
      reduced = e.matches;
      root.classList.toggle('drift-wall--reduced', reduced);
    });
  }

  const columnFactor = (index, variance) => {
    const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
    return 1 + variance * pseudo;
  };

  const columnItems = Array.from({ length: CFG.columns }, () => []);
  ITEMS.forEach((item, i) => columnItems[i % CFG.columns].push(item));

  const root = document.createElement('div');
  root.className = 'drift-wall' + (reduced ? ' drift-wall--reduced' : '');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', 'Analytical Toolkit drifting wall');
  root.style.setProperty('--dw-tile-w', CFG.tileWidth + 'px');
  root.style.setProperty('--dw-tile-h', CFG.tileHeight + 'px');
  root.style.setProperty('--dw-gap', CFG.gap + 'px');
  root.style.setProperty('--dw-radius', CFG.radius + 'px');
  root.style.setProperty('--dw-perspective', CFG.perspective + 'px');
  root.style.setProperty('--dw-lift', CFG.lift + 'px');
  root.style.setProperty('--dw-dim', String(CFG.dim));
  root.style.setProperty('--dw-gray', '0');
  root.style.setProperty('--dw-overlay', CFG.overlayColor);
  root.style.setProperty('--dw-edge', Math.max(0, (1 - CFG.fade) * 100) + '%');

  const plane = document.createElement('div');
  plane.className = 'drift-wall__plane';
  root.appendChild(plane);
  host.appendChild(root);

  let containerHeight = host.clientHeight || 330;
  const tracks = [];
  let columnMeta = [];
  let offsets = [];
  let velocities = [];

  const dirSign = CFG.direction === 'up' ? 1 : -1;
  const baseVelocities = columnItems.map((_, c) => {
    const altSign = c % 2 === 0 ? 1 : -1;
    return CFG.speed * columnFactor(c, CFG.variance) * dirSign * altSign;
  });

  let activeId = null;
  let hoveredCol = -1;
  let wallHovered = false;
  const pointer = { x: 0, y: 0 };
  const pointerDamped = { x: 0, y: 0 };

  function setActive(id, colIndex) {
    if (activeId === id) return;
    if (activeId) {
      const prev = plane.querySelector('[data-tile-id="' + activeId + '"]');
      if (prev) prev.classList.remove('is-active');
    }
    activeId = id;
    hoveredCol = colIndex;
    if (id) {
      const next = plane.querySelector('[data-tile-id="' + id + '"]');
      if (next) next.classList.add('is-active');
    }
  }

  function release() {
    setActive(null, -1);
  }

  function buildColumns() {
    plane.innerHTML = '';
    tracks.length = 0;
    const unit = CFG.tileHeight + CFG.gap;
    columnMeta = columnItems.map((col) => {
      const copyHeight = Math.max(unit, col.length * unit);
      const copies = Math.max(2, Math.ceil((containerHeight * 1.8) / copyHeight) + 1);
      return { copyHeight, copies };
    });

    offsets = columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
    velocities = columnItems.map(() => 0);

    columnItems.forEach((col, c) => {
      const colEl = document.createElement('div');
      colEl.className = 'drift-wall__col';
      const trackEl = document.createElement('div');
      trackEl.className = 'drift-wall__track';

      for (let copyIdx = 0; copyIdx < columnMeta[c].copies; copyIdx++) {
        col.forEach((item, itemIdx) => {
          const id = c + '-' + copyIdx + '-' + itemIdx;
          const tile = document.createElement('div');
          tile.className = 'drift-wall__tile';
          tile.setAttribute('tabindex', '0');
          tile.setAttribute('role', 'button');
          tile.setAttribute('aria-label', item.title);
          tile.dataset.tileId = id;
          tile.dataset.col = String(c);

          tile.innerHTML =
            '<span class="drift-wall__inner drift-wall__tool-card">' +
              '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy" decoding="async" draggable="false">' +
              '<span class="drift-wall__tool-meta">' +
                '<strong>' + item.title + '</strong>' +
                '<small>' + item.tag + '</small>' +
              '</span>' +
              '<span class="drift-wall__overlay" aria-hidden="true"></span>' +
            '</span>';

          tile.addEventListener('focus', () => setActive(id, c));
          tile.addEventListener('blur', release);
          trackEl.appendChild(tile);
        });
      }

      colEl.appendChild(trackEl);
      plane.appendChild(colEl);
      tracks.push(trackEl);
    });
  }

  buildColumns();

  if (window.ResizeObserver) {
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.contentRect?.height || 330;
      if (Math.abs(h - containerHeight) > 24) {
        containerHeight = h;
        buildColumns();
      }
    });
    ro.observe(root);
  }

  root.addEventListener('pointerenter', () => {
    wallHovered = true;
  });

  root.addEventListener('pointermove', (e) => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (CFG.parallax > 0 && !reduced) {
      pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
    }
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const tile = hit && hit.closest ? hit.closest('[data-tile-id]') : null;
    if (!tile) return;
    setActive(tile.dataset.tileId, Number(tile.dataset.col));
  });

  root.addEventListener('pointerleave', () => {
    wallHovered = false;
    pointer.x = 0;
    pointer.y = 0;
    release();
  });

  function applyPlaneTransform(px, py) {
    plane.style.transform =
      'translate(-50%, -50%) scale(1.12) ' +
      'rotateX(' + (CFG.tilt + py).toFixed(3) + 'deg) ' +
      'rotateY(' + (CFG.turn + px).toFixed(3) + 'deg) ' +
      'rotateZ(' + CFG.roll + 'deg) ' +
      'translateZ(' + (-CFG.depth) + 'px)';
  }

  let lastTs = null;
  function animate(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, ts - lastTs) / 1000);
    lastTs = ts;

    const maxTilt = CFG.parallax * 8;
    const targetX = pointer.x * maxTilt;
    const targetY = -pointer.y * maxTilt;
    const damp = 1 - Math.exp(-dt / 0.12);
    pointerDamped.x += (targetX - pointerDamped.x) * damp;
    pointerDamped.y += (targetY - pointerDamped.y) * damp;
    applyPlaneTransform(pointerDamped.x, pointerDamped.y);

    if (!reduced) {
      for (let c = 0; c < tracks.length; c++) {
        const meta = columnMeta[c];
        if (!meta) continue;
        const paused = wallHovered && CFG.pauseOnHover;
        const factor = paused || hoveredCol === c ? 0 : 1;
        const target = baseVelocities[c] * factor;

        const ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
        velocities[c] += (target - velocities[c]) * ease;
        let next = (offsets[c] || 0) + velocities[c] * dt;
        next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
        offsets[c] = next;

        tracks[c].style.transform = 'translate3d(0, ' + (-next).toFixed(2) + 'px, 0)';
      }
    } else {
      for (let c = 0; c < tracks.length; c++) {
        tracks[c].style.transform = 'translate3d(0, ' + (-(offsets[c] || 0)).toFixed(2) + 'px, 0)';
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
