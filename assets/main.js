/* ==========================================================================
   KAFA AL GANIYU — CLEAN EDITORIAL PORTFOLIO INTERACTION ENGINE
   Shared across index.html, experience.html, organization.html, project-1..4
   ========================================================================== */

(() => {
  const tr = (str) => (window.kafaI18n && window.kafaI18n.t ? window.kafaI18n.t(str) : str);

  // 1. Optional Background Audio Toggle (muted off unless toggled by user or prior pref)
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

  // 3. Project Filter Tabs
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

  // 4. Scroll Progress, Transparent-to-Solid Top Nav & Back-to-Top
  const progressBar = document.getElementById('scrollProgress');
  const totopBtn = document.getElementById('totop');
  const topNav = document.getElementById('topNav');
  const updateScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = scrolled + '%';
    if (totopBtn) totopBtn.classList.toggle('show', window.scrollY > 420);
    if (topNav) topNav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (totopBtn) {
    totopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Reveal IntersectionObserver (also immediately reveals elements above or inside viewport)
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

  // 7. All Skills Modal
  const skillsModal = document.getElementById('skillsModal');
  window.openSkillsModal = function () {
    if (!skillsModal) return;
    skillsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  window.closeSkillsModal = function () {
    if (!skillsModal) return;
    skillsModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal && lightboxModal.classList.contains('active')) window.closeLightbox();
      if (skillsModal && skillsModal.classList.contains('active')) window.closeSkillsModal();
    }
  });

  // 8. Clean Interactive Message Form (#message)
  const topicPills = document.querySelectorAll('.topic-pill[data-topic]');
  let selectedTopic = 'Data analytics project';
  topicPills.forEach(pill => {
    pill.addEventListener('click', () => {
      topicPills.forEach(p => p.classList.toggle('active', p === pill));
      selectedTopic = pill.dataset.topic || pill.textContent.trim();
    });
  });

  const dayPickerRow = document.getElementById('dayPickerRow');
  let selectedCallDay = '';
  if (dayPickerRow) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const base = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const label = dayNames[d.getDay()] + ' ' + d.getDate();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-pill';
      btn.dataset.day = label;
      btn.innerHTML = '<span>' + dayNames[d.getDay()] + '</span><strong>' + d.getDate() + '</strong>';
      btn.addEventListener('click', () => {
        const wasActive = btn.classList.contains('active');
        dayPickerRow.querySelectorAll('.day-pill').forEach(b => b.classList.remove('active'));
        if (!wasActive) {
          btn.classList.add('active');
          selectedCallDay = label;
        } else {
          selectedCallDay = '';
        }
      });
      dayPickerRow.appendChild(btn);
    }
  }

  const msgTextarea = document.getElementById('cMessage');
  const charCount = document.getElementById('charCount');
  if (msgTextarea && charCount) {
    msgTextarea.addEventListener('input', () => {
      charCount.textContent = msgTextarea.value.length + '/1000';
    });
  }

  window.handleContactSubmit = function (e) {
    if (e) e.preventDefault();
    const nameEl = document.getElementById('cName');
    const msgEl = document.getElementById('cMessage');
    const successBox = document.getElementById('formSuccessMsg');

    const name = nameEl ? nameEl.value.trim() : '';
    const msg = msgEl ? msgEl.value.trim() : '';
    if (!msg && msgEl) {
      msgEl.focus();
      return;
    }

    if (successBox) successBox.style.display = 'block';

    const subject = encodeURIComponent('[' + selectedTopic + '] Inquiry' + (name ? ' from ' + name : ''));
    const bodyLines = [
      'Topic: ' + selectedTopic,
      selectedCallDay ? 'Preferred call day: ' + selectedCallDay : '',
      name ? 'Name / Organization: ' + name : '',
      '',
      msg
    ].filter((line, idx, arr) => !(line === '' && idx < 3 && arr[idx] === ''));
    const mailtoUrl = 'mailto:kafaalganiyu.work@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(bodyLines.join('\n'));

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 180);
  };
})();
