/* ==========================================================================
   KAFA AL GANIYU — 16-BIT PIXEL INTERACTIVE UI ENGINE
   Shared across index.html, experience.html, organization.html, project-1..4
   ========================================================================== */

(() => {
  // 1. Preloader
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');
  if (preloader) {
    const finishPreloader = () => {
      if (preloaderProgress) preloaderProgress.style.width = '100%';
      setTimeout(() => preloader.classList.add('fade-out'), 240);
    };
    if (document.readyState === 'complete') finishPreloader();
    else {
      window.addEventListener('load', finishPreloader);
      setTimeout(finishPreloader, 1400); // safety fallback
    }
  }

  // 2. Optional 8-Bit Chiptune Sound Effects (Web Audio API, zero external assets)
  let sfxEnabled = false;
  try {
    sfxEnabled = localStorage.getItem('kafa_sfx') === 'on';
  } catch (_) {}

  let audioCtx = null;
  function playBlip(freq = 540, duration = 0.045, type = 'square', gainVal = 0.035) {
    if (!sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  const sfxBtn = document.getElementById('sfxToggle');
  function syncSfxBtn() {
    if (!sfxBtn) return;
    sfxBtn.classList.toggle('on', sfxEnabled);
    sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
    sfxBtn.textContent = sfxEnabled ? '♪ SFX: ON' : '♪ SFX: OFF';
  }
  syncSfxBtn();
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      try { localStorage.setItem('kafa_sfx', sfxEnabled ? 'on' : 'off'); } catch (_) {}
      syncSfxBtn();
      if (sfxEnabled) playBlip(660, 0.07, 'square', 0.045);
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.px-btn, .filter-tab, .arcade-menu-link, .px-connect-btn, .contact-pill-btn');
    if (btn && sfxEnabled) playBlip(620, 0.05);
  });

  // 3. Mobile Nav Toggle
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

  // 4. Hero RPG Command Menu (Hover + Keyboard Arrow Navigation + Live Mission Preview)
  const menuLinks = Array.from(document.querySelectorAll('.arcade-menu-link'));
  const previewText = document.getElementById('menuPreviewText');
  if (menuLinks.length > 0) {
    const activateMenu = (index, withSound = false) => {
      menuLinks.forEach((l, i) => l.classList.toggle('active', i === index));
      const target = menuLinks[index];
      if (previewText && target && target.dataset.preview) {
        previewText.textContent = target.dataset.preview;
      }
      if (withSound) playBlip(420, 0.035);
    };

    menuLinks.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => activateMenu(idx, true));
      item.addEventListener('focus', () => activateMenu(idx, false));
    });

    document.addEventListener('keydown', (e) => {
      // Only handle arrows when hero is near viewport and not typing in a form field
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
        playBlip(720, 0.07);
        menuLinks[currentIdx].click();
      }
    });
  }

  // 5. Project Filter Tabs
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

  // 6. Scroll Progress & Back-to-Top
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
      playBlip(680, 0.05);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. Reveal IntersectionObserver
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

  // 8. Global Lightbox Modal
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  window.openLightbox = function (src, title, desc) {
    if (!lightboxModal) return;
    if (lightboxImg) lightboxImg.src = src;
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    if (lightboxDesc) lightboxDesc.textContent = desc || '';
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    playBlip(680, 0.05);
  };

  window.closeLightbox = function () {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
    playBlip(360, 0.04);
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      window.closeLightbox();
    }
  });

  // 9. Contact Form Mailto Handler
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
    playBlip(760, 0.08);

    const subject = encodeURIComponent('Portfolio Contact Inquiry from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + msg);
    const mailtoUrl = 'mailto:alganiyukafaa@gmail.com?subject=' + subject + '&body=' + body;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 220);
  };
})();
