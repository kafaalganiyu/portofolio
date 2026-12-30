/* ==========================================================================
   KAFA AL GANIYU — PORTFOLIO INTERACTION ENGINE
   Shared across index.html, experience.html, organization.html, project-1..4
   ========================================================================== */

(() => {
  const tr = (str) => (window.kafaI18n && window.kafaI18n.t ? window.kafaI18n.t(str) : str);

  // 1. Optional Background Music Toggle (muted off by default)
  let isMuted = true;
  try {
    const saved = localStorage.getItem('kafa_muted');
    if (saved === 'false') isMuted = false;
  } catch (_) {}

  let bgMusic = document.getElementById('bgMusic');
  if (!bgMusic && document.getElementById('muteToggle')) {
    bgMusic = document.createElement('audio');
    bgMusic.id = 'bgMusic';
    bgMusic.src = 'public/The%20Deli%20-%20Day%20in%20the%20life.mp3';
    bgMusic.loop = true;
    bgMusic.preload = 'metadata';
    bgMusic.setAttribute('playsinline', '');
    document.body.appendChild(bgMusic);
  }
  if (bgMusic) {
    bgMusic.volume = 0.35;
    bgMusic.muted = isMuted;
  }

  const speakerOnSvg = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 6h3l4-3v10L5 10H2V6zm9 0h1v4h-1V6zm2-2h1v8h-1V4z"/></svg>';
  const speakerMuteSvg = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 6h3l4-3v10L5 10H2V6zm9 0l1.5 1.5L14 6l1 1-1.5 1.5L15 10l-1 1-1.5-1.5L11 11l-1-1 1.5-1.5L10 7l1-1z"/></svg>';

  const muteBtn = document.getElementById('muteToggle');
  const syncMuteBtn = () => {
    if (!muteBtn) return;
    muteBtn.classList.toggle('muted', isMuted);
    muteBtn.setAttribute('aria-pressed', String(!isMuted));
    muteBtn.setAttribute('title', isMuted ? 'Play Background Music' : 'Mute Background Music');
    const labelText = tr(isMuted ? 'MUTED' : 'SOUND');
    muteBtn.innerHTML = (isMuted ? speakerMuteSvg : speakerOnSvg) + '<span>' + labelText + '</span>';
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
          bgMusic.play().catch(() => {});
        }
      }
      syncMuteBtn();
    });
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Project Category Filter
  const filterTabs = document.querySelectorAll('.filter-tab[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  if (filterTabs.length && projectCards.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach(t => t.classList.toggle('active', t === tab));
        projectCards.forEach(card => {
          const cats = (card.dataset.category || '').split(/\s+/);
          card.classList.toggle('is-hidden', !(filter === 'all' || cats.includes(filter)));
        });
      });
    });
  }

  // 4. Scroll Progress & Back-to-Top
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Reveal IntersectionObserver (immediately reveals items inside/above viewport)
  const reveals = document.querySelectorAll('.reveal');
  const revealVisible = () => {
    const thresholdY = window.innerHeight * 1.12;
    reveals.forEach(r => {
      if (r.classList.contains('in')) return;
      const rect = r.getBoundingClientRect();
      if (rect.top <= thresholdY) r.classList.add('in');
    });
  };
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04 });
    reveals.forEach(r => io.observe(r));
    revealVisible();
    window.addEventListener('load', revealVisible, { once: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisible, 60));
    window.addEventListener('scroll', revealVisible, { passive: true });
    setTimeout(revealVisible, 350);
  } else {
    reveals.forEach(r => r.classList.add('in'));
  }

  // 6. Global Lightbox Modal (Certificates & Gallery)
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
  };

  window.closeLightbox = function () {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      window.closeLightbox();
    }
  });

  // 7. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'kafaalganiyu.work@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyBtn.textContent = tr('Copied!');
      setTimeout(() => {
        copyBtn.textContent = tr('Copy');
      }, 1800);
    });
  }

  // 8. Contact Form Mailto Handler
  window.handleContactSubmit = function (e) {
    e.preventDefault();
    const nameEl = document.getElementById('cName');
    const emailEl = document.getElementById('cEmail');
    const topicEl = document.getElementById('cTopic');
    const msgEl = document.getElementById('cMessage');
    const successBox = document.getElementById('formSuccessMsg');

    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const topic = topicEl ? topicEl.value.trim() : 'Portfolio Inquiry';
    const msg = msgEl ? msgEl.value.trim() : '';

    if (successBox) successBox.style.display = 'block';

    const subject = encodeURIComponent('[' + topic + '] Inquiry from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\nMessage:\n' + msg);
    const mailtoUrl = 'mailto:kafaalganiyu.work@gmail.com?subject=' + subject + '&body=' + body;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 180);
  };
})();
