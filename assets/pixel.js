/* ==========================================================================
   KAFA AL GANIYU — 16-BIT PIXEL INTERACTIVE UI & AUDIO ENGINE
   Shared across index.html, experience.html, organization.html, project-1..4
   ========================================================================== */

(() => {
  // 1. Preloader (snappy, doesn't block on audio buffering)
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');
  if (preloader) {
    const finishPreloader = () => {
      if (preloaderProgress) preloaderProgress.style.width = '100%';
      setTimeout(() => preloader.classList.add('fade-out'), 220);
    };
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
      finishPreloader();
    } else {
      document.addEventListener('DOMContentLoaded', finishPreloader, { once: true });
      setTimeout(finishPreloader, 700);
    }
  }

  // 2. Audio State (BGM + 8-Bit SFX, Unmuted by Default with Mute Toggle)
  let isMuted = false;
  try {
    isMuted = localStorage.getItem('kafa_muted') === 'true';
  } catch (_) {}

  let audioCtx = null;
  function ensureAudioCtx() {
    if (isMuted) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playBlip(freq = 540, duration = 0.05, type = 'square', gainVal = 0.04) {
    if (isMuted) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  // 3. Background Music (Autoplay + Seamless Start on First Interaction if Blocked)
  let bgMusic = document.getElementById('bgMusic');
  if (!bgMusic) {
    bgMusic = document.createElement('audio');
    bgMusic.id = 'bgMusic';
    bgMusic.src = 'public/The%20Deli%20-%20Day%20in%20the%20life.mp3';
    bgMusic.loop = true;
    bgMusic.autoplay = true;
    bgMusic.preload = 'metadata';
    bgMusic.setAttribute('playsinline', '');
    document.body.appendChild(bgMusic);
  }
  bgMusic.volume = 0.42;
  bgMusic.muted = isMuted;

  let musicStarted = false;
  const unlockEvents = ['pointerdown', 'keydown', 'touchstart', 'click'];
  const removeUnlock = () => {
    unlockEvents.forEach(ev => document.removeEventListener(ev, unlockAudio));
  };

  const tryPlayMusic = () => {
    if (!bgMusic || isMuted) return;
    if (!bgMusic.paused) {
      musicStarted = true;
      removeUnlock();
      return;
    }
    const p = bgMusic.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        musicStarted = true;
        removeUnlock();
      }).catch(() => {
        // Browser autoplay policy blocked before user gesture; retry on first interaction
      });
    }
  };

  function unlockAudio(e) {
    if (isMuted) return;
    if (e && e.target && e.target.closest && e.target.closest('#muteToggle')) return;
    ensureAudioCtx();
    if (!musicStarted || bgMusic.paused) {
      tryPlayMusic();
    }
  }

  if (!isMuted) {
    tryPlayMusic();
    window.addEventListener('load', tryPlayMusic, { once: true });
    unlockEvents.forEach(ev => document.addEventListener(ev, unlockAudio, { passive: true }));
  }

  // Mute Toggle Button UI
  const speakerOnSvg = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 6h3l4-3v10L5 10H2V6zm9 0h1v4h-1V6zm2-2h1v8h-1V4z"/></svg>';
  const speakerMuteSvg = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 6h3l4-3v10L5 10H2V6zm9 0l1.5 1.5L14 6l1 1-1.5 1.5L15 10l-1 1-1.5-1.5L11 11l-1-1 1.5-1.5L10 7l1-1z"/></svg>';

  const tr = (str) => (window.kafaI18n && window.kafaI18n.t ? window.kafaI18n.t(str) : str);

  const muteBtn = document.getElementById('muteToggle');
  const syncMuteBtn = () => {
    if (!muteBtn) return;
    muteBtn.classList.toggle('muted', isMuted);
    muteBtn.setAttribute('aria-pressed', String(isMuted));
    muteBtn.setAttribute('title', isMuted ? 'Unmute Music & SFX' : 'Mute Music & SFX');
    const labelText = tr(isMuted ? 'MUTED' : 'SOUND');
    muteBtn.innerHTML = (isMuted ? speakerMuteSvg : speakerOnSvg) +
      '<span class="mute-label">' + labelText + '</span>';
  };
  syncMuteBtn();
  window.addEventListener('kafa:langchange', syncMuteBtn);

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      try { localStorage.setItem('kafa_muted', String(isMuted)); } catch (_) {}
      if (bgMusic) {
        bgMusic.muted = isMuted;
        if (!isMuted && bgMusic.paused) {
          tryPlayMusic();
        }
      }
      syncMuteBtn();
      if (!isMuted) {
        ensureAudioCtx();
        playBlip(660, 0.06);
      }
    });
  }

  // Play SFX on interactive pixel elements
  document.addEventListener('click', (e) => {
    if (e.target.closest('#muteToggle')) return;
    const btn = e.target.closest('a, button, .filter-tab, .inv-slot, .gallery-item, .gallery-card, .sql-gallery-item, .showcase-card, .cert-thumb-box');
    if (btn) playBlip(640, 0.055);
  });

  // 4. Mobile Nav Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      playBlip(480, 0.045);
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('mobile-open'));
    });
  }

  // 5. Hero RPG Command Menu (Hover + Keyboard Arrow Navigation + Live Mission Preview)
  const menuLinks = Array.from(document.querySelectorAll('.arcade-menu-link'));
  const previewText = document.getElementById('menuPreviewText');
  if (menuLinks.length > 0) {
    const activateMenu = (index, withSound = false) => {
      menuLinks.forEach((l, i) => l.classList.toggle('active', i === index));
      const target = menuLinks[index];
      if (previewText && target && target.dataset.preview) {
        previewText.textContent = tr(target.dataset.preview);
      }
      if (withSound) playBlip(420, 0.035);
    };

    menuLinks.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => activateMenu(idx, true));
      item.addEventListener('focus', () => activateMenu(idx, false));
    });

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (window.scrollY > 420) return;

      const currentIdx = Math.max(0, menuLinks.findIndex(l => l.classList.contains('active')));
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activateMenu((currentIdx + 1) % menuLinks.length, true);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activateMenu((currentIdx - 1 + menuLinks.length) % menuLinks.length, true);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        playBlip(740, 0.075);
        menuLinks[currentIdx].click();
      }
    });
  }

  // 6. Project Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  if (filterTabs.length && projectCards.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach(t => t.classList.toggle('active', t === tab));
        projectCards.forEach(card => {
          const cats = (card.dataset.category || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  // 7. Scroll Progress & Back-to-Top
  const progressBar = document.getElementById('scrollProgress');
  const totopBtn = document.getElementById('totop');
  const updateScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = scrolled + '%';
    if (totopBtn) totopBtn.classList.toggle('show', window.scrollY > 420);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (totopBtn) {
    totopBtn.addEventListener('click', () => {
      playBlip(700, 0.055);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 8. Reveal IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(r => io.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('in'));
  }

  // 9. Global Lightbox Modal
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  window.openLightbox = function (src, title, desc) {
    if (!lightboxModal) return;
    if (lightboxImg) lightboxImg.src = src;
    if (lightboxTitle) lightboxTitle.textContent = tr(title || '');
    if (lightboxDesc) lightboxDesc.textContent = tr(desc || '');
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    playBlip(720, 0.055);
  };

  window.closeLightbox = function () {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
    playBlip(360, 0.045);
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      window.closeLightbox();
    }
  });

  // 10. Contact Form Mailto Handler
  window.handleContactSubmit = function (e) {
    e.preventDefault();
    const nameEl = document.getElementById('cName');
    const emailEl = document.getElementById('cEmail');
    const msgEl = document.getElementById('cMessage');
    const successBox = document.getElementById('formSuccessMsg');

    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const msg = msgEl ? msgEl.value.trim() : '';

    if (successBox) successBox.style.display = 'block';
    playBlip(780, 0.085);

    const subject = encodeURIComponent('Portfolio Contact Inquiry from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + msg);
    const mailtoUrl = 'mailto:kafaalganiyu.work@gmail.com?subject=' + subject + '&body=' + body;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 220);
  };
})();
