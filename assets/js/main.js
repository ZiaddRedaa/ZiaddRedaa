
(function(){
  "use strict";

  /* ---------- THEME TOGGLE ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', function(){
    const cur = root.getAttribute('data-theme');
    root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  });

  /* ---------- TERMINAL BOOT TYPING ---------- */
  const termLines = [
    { text: '> initializing profile.exe', cls: '' },
    { text: '> loading stack: ASP.NET Core, C#, SQL Server', cls: '' },
    { text: '> connecting to Database... <span class="ok">OK</span>', cls: '' },
    { text: '> establishing ETL pipelines processing... <span class="ok">OK</span>', cls: '' },
    { text: '> status: <span class="ok">READY FOR DEPLOYMENT</span>', cls: '' }
  ];
  const termEl = document.getElementById('terminalBody');
  let lineIdx = 0, charIdx = 0;
  function typeTerminal(){
    if(lineIdx >= termLines.length){
      termEl.insertAdjacentHTML('beforeend', '<span class="caret"></span>');
      return;
    }
    const full = termLines[lineIdx].text;
    if(charIdx === 0){ termEl.insertAdjacentHTML('beforeend', '<div class="prompt-line" data-i="'+lineIdx+'"></div>'); }
    const lineDiv = termEl.querySelector('[data-i="'+lineIdx+'"]');
    // reveal progressively by plain-text length, then swap in HTML at the end for colored spans
    const plain = full.replace(/<[^>]+>/g,'');
    if(charIdx <= plain.length){
      lineDiv.textContent = plain.slice(0, charIdx);
      charIdx++;
      setTimeout(typeTerminal, 16 + Math.random()*18);
    } else {
      lineDiv.innerHTML = full; // apply final HTML (colored OK/status)
      lineIdx++; charIdx = 0;
      setTimeout(typeTerminal, 220);
    }
  }
  setTimeout(typeTerminal, 500);

  /* ---------- SCROLL PROGRESS BAR ---------- */
  const progressBar = document.getElementById('progressBar');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    progressBar.style.width = (max > 0 ? (scrolled/max)*100 : 0) + '%';
  }

  /* ---------- 3D ROBOT: EYES + HEAD TRACK THE MOUSE ---------- */
  const isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  const botFloat = document.getElementById('mouseBotFloat');
  const botRig = document.getElementById('mouseBotRig');
  const botSvg = document.getElementById('mouseBotSvg');
  const botPupilL = document.getElementById('botPupilL');
  const botPupilR = document.getElementById('botPupilR');

  if(botFloat && botRig && !isTouchDevice){
    let lastMouseX = window.innerWidth / 2;
    let lastMouseY = window.innerHeight / 3;
    let botTicking = false;

    function updateBot(){
      botTicking = false;

      // tilt the whole head/body toward the cursor (3D look)
      const rigRect = botFloat.getBoundingClientRect();
      const cx = rigRect.left + rigRect.width / 2;
      const cy = rigRect.top + rigRect.height / 2;
      const nx = (lastMouseX - cx) / window.innerWidth;
      const ny = (lastMouseY - cy) / window.innerHeight;
      const rotY = Math.max(-24, Math.min(24, nx * 60));
      const rotX = Math.max(-16, Math.min(16, -ny * 50));
      botRig.style.transform =
        'perspective(600px) rotateX(' + rotX.toFixed(1) + 'deg) rotateY(' + rotY.toFixed(1) + 'deg)';

      // move the pupils to look directly at the cursor
      if(botSvg && botPupilL && botPupilR){
        const svgRect = botSvg.getBoundingClientRect();
        const scaleX = svgRect.width / 120;
        const scaleY = svgRect.height / 140;
        [[botPupilL, 44, 53], [botPupilR, 76, 53]].forEach(function(eye){
          const el = eye[0], ex = eye[1], ey = eye[2];
          const eyeScreenX = svgRect.left + ex * scaleX;
          const eyeScreenY = svgRect.top + ey * scaleY;
          const dx = lastMouseX - eyeScreenX;
          const dy = lastMouseY - eyeScreenY;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const maxOffset = 4.5;
          const offset = Math.min(maxOffset, dist / 14);
          el.setAttribute('cx', (ex + (dx / dist) * offset).toFixed(2));
          el.setAttribute('cy', (ey + (dy / dist) * offset).toFixed(2));
        });
      }
    }

    window.addEventListener('mousemove', function(e){
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      if(!botTicking){ botTicking = true; requestAnimationFrame(updateBot); }
    }, { passive:true });

    // idle blink, on a random loop
    (function scheduleBlink(){
      const delay = 2400 + Math.random() * 3200;
      setTimeout(function(){
        botRig.classList.add('is-blinking');
        setTimeout(function(){ botRig.classList.remove('is-blinking'); }, 140);
        scheduleBlink();
      }, delay);
    })();
  } else if(botFloat){
    // no real mouse on touch devices — the tracking gag doesn't apply, so hide it
    botFloat.style.display = 'none';
  }

  /* ---------- MOBILE BURGER MENU ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const navLinksEl = document.getElementById('navLinks');
  if(burgerBtn && navLinksEl){
    burgerBtn.addEventListener('click', function(){
      const open = navLinksEl.classList.toggle('is-open');
      burgerBtn.classList.toggle('is-open', open);
      burgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinksEl.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinksEl.classList.remove('is-open');
        burgerBtn.classList.remove('is-open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- CV MENU ---------- */
  const cvDropdown = document.querySelector('.cv-dropdown');
  const cvButton = cvDropdown && cvDropdown.querySelector('.cv-btn');
  if(cvDropdown && cvButton){
    cvButton.addEventListener('click', function(){
      const open = cvDropdown.classList.toggle('is-open');
      cvButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function(event){
      if(!cvDropdown.contains(event.target)){
        cvDropdown.classList.remove('is-open');
        cvButton.setAttribute('aria-expanded', 'false');
      }
    });
  }
  function selectCV(event) {
  event.preventDefault();
  
  // يمكنك استبدال هذه النافذة بـ Custom Modal إن أردت
  const choice = confirm("Press OK for Backend CV, or Cancel for Data Engineering CV");
  
  if (choice) {
    window.location.href = "image/CV/Ziad Reda - Backend.pdf";
  } else {
    window.location.href = "image/CV/Ziad Reda - Data Engineering.pdf";
  }
}
  /* ---------- NAV SCROLL-SPY ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function updateSpy(){
    let activeIdx = 0;
    sections.forEach((sec, i) => {
      if(sec.getBoundingClientRect().top <= window.innerHeight*0.35) activeIdx = i;
    });
    navLinks.forEach((a,i) => a.classList.toggle('active', i === activeIdx));
  }

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.16, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- PARALLAX BLOBS (ambient, all sections) ---------- */
  const blobs = document.querySelectorAll('.blob');
  const heroEl = document.getElementById('hero');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- LOCAL PARALLAX (photo wrappers, viewport-relative) ---------- */
  const localParallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  function layoutLocalParallax(){
    const vh = window.innerHeight;
    localParallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax || 0);
      const rect = el.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height/2) - vh/2;
      el.style.transform = 'translate3d(0,' + (-centerOffset*speed).toFixed(1) + 'px,0)';
    });
  }

  /* ---------- HORIZONTAL SCROLL + ZOOM (PROJECTS) ---------- */
  const hWrapper = document.getElementById('hscrollWrapper');
  const hTrack = document.getElementById('hscrollTrack');
  const hFill = document.getElementById('hscrollFill');
  const cards = Array.from(document.querySelectorAll('.project-card'));
  let hActive = window.innerWidth > 640 && !reduceMotion;
  
  // Ensure wrapper has correct height for scroll distance (400vh needed for smooth horizontal scroll)
  if(hWrapper && hActive) {
    hWrapper.style.height = '400vh';
  }

  function layoutHorizontal(){
    if(!hWrapper || !hTrack) return;
    
    const vh = window.innerHeight;
    const scrollY = window.scrollY || window.pageYOffset;

    // Use getBoundingClientRect() instead of offsetTop: offsetTop is relative to the
    // nearest positioned ancestor (the #projects section has position:relative), which
    // gave the wrong value and broke the horizontal-scroll progress calculation.
    const wrapperTop = hWrapper.getBoundingClientRect().top + scrollY;
    const wrapperHeight = hWrapper.getBoundingClientRect().height;

    let progress = (scrollY - wrapperTop) / (wrapperHeight - vh);
    progress = Math.max(0, Math.min(1, progress));

    const trackWidth = hTrack.scrollWidth;
    const viewportWidth = hWrapper.clientWidth;
    const maxTranslate = Math.max(0, trackWidth - viewportWidth);
    const translateX = -progress * maxTranslate;

    if(hActive){
      hTrack.style.transform = 'translate3d(' + translateX + 'px,0,0)';
    } else {
      hTrack.style.transform = 'none';
    }
    if(hFill) hFill.style.width = (progress*100) + '%';

    // zoom / active-state effect based on distance from viewport center
    const center = viewportWidth/2;
    cards.forEach(card => {
      const cardCenter = card.offsetLeft + card.offsetWidth/2 + translateX;
      const dist = Math.abs(cardCenter - center);
      const norm = Math.min(1, dist / (viewportWidth*0.6));
      const scale = hActive ? (1 - norm*0.16) : 1;
      card.style.transform = 'scale(' + scale.toFixed(3) + ')';
      card.classList.toggle('is-active', norm < 0.35 || !hActive);
    });
  }

  /* ---------- TIMELINE DRAW-ON-SCROLL ---------- */
  const timelineEl = document.getElementById('timeline');
  const timelineFill = document.getElementById('timelineFill');
  function layoutTimeline(){
    if(!timelineEl || !timelineFill) return;
    const rect = timelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    let prog = (vh*0.75 - rect.top) / rect.height;
    prog = Math.max(0, Math.min(1, prog));
    timelineFill.style.height = (prog*100) + '%';
  }

  /* ---------- MAIN SCROLL LOOP ---------- */
  let ticking = false;
  function onScroll(){
    if(!ticking){
      requestAnimationFrame(() => {
        updateProgress();
        updateSpy();
        if(!reduceMotion){
          layoutHorizontal();
          layoutTimeline();
          layoutLocalParallax();
        }

        const scrollY = window.scrollY || window.pageYOffset;
        if(!reduceMotion){
          blobs.forEach(b => {
            const speed = parseFloat(b.dataset.speed || 0.1);
            b.style.transform = 'translate3d(0,' + (scrollY*speed).toFixed(1) + 'px,0)';
          });
        }

        ticking = false;
      });
      ticking = true;
    }
  }
  
  // Register scroll event listener
  window.addEventListener('scroll', onScroll, { passive:true });
  
  // Register resize event listener
  window.addEventListener('resize', function(){
    hActive = window.innerWidth > 640 && !reduceMotion;
    layoutHorizontal();
    layoutTimeline();
    layoutLocalParallax();
  });
  
  // Trigger initial layout calculations
  onScroll();
  layoutHorizontal();
  layoutTimeline();
  layoutLocalParallax();

  /* ---------- STATIC IMAGES: auto placeholder if file not found yet ---------- */
  document.querySelectorAll('.photo-frame').forEach(frame => {
    const img = frame.querySelector('img.user-photo');
    if(!img) return;
    frame.classList.add('no-image'); // assume missing until proven otherwise
    img.addEventListener('load', () => { if(img.naturalWidth > 0) frame.classList.remove('no-image'); });
    img.addEventListener('error', () => frame.classList.add('no-image'));
    if(img.complete && img.naturalWidth > 0) frame.classList.remove('no-image');
  });

  /* ---------- PHOTO ZOOM-IN ON SCROLL REVEAL ---------- */
  const imgIO = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in-view'); imgIO.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal-img').forEach(el => imgIO.observe(el));

  /* ---------- COUNT-UP NUMBERS (CP stats) ---------- */
  document.querySelectorAll('.cp-stat .num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting){
          const dur = 900;
          const start = performance.now();
          function step(t){
            const p = Math.min(1, (t - start) / dur);
            el.textContent = Math.floor(p * target);
            if(p < 1) requestAnimationFrame(step); else el.textContent = target;
          }
          requestAnimationFrame(step);
          countIO.unobserve(el);
        }
      });
    }, { threshold: 0.6 });
    countIO.observe(el);
  });

  /* ---------- MAGNETIC BUTTONS (contact links + CTAs) ---------- */
  if(!isTouchDevice){
    document.querySelectorAll('.contact-link, .btn, .nav-cta').forEach(btn => {
      let rect = null;
      btn.addEventListener('mouseenter', () => { rect = btn.getBoundingClientRect(); });
      btn.addEventListener('mousemove', (e) => {
        if(!rect) rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;
        btn.style.transform = 'translate(' + (x*0.22).toFixed(1) + 'px,' + (y*0.35).toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; rect = null; });
    });
  }

  /* ---------- PROJECT CARD NAVIGATION ---------- */
  function navigateOnInteract(card, targetKey, ignoreSelector){
    const navigate = (e) => {
      if(e.target.closest(ignoreSelector)) return;
      const target = card.getAttribute(targetKey);
      if(target){ window.location.href = target; }
    };

    card.addEventListener('click', navigate);
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        navigate(e);
      }
    });
  }

  document.querySelectorAll('.project-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    navigateOnInteract(card, 'data-project-link', '.project-link');
  });

  document.querySelectorAll('.cert-item').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    navigateOnInteract(card, 'data-cert-link', 'a');
  });

  /* ---------- HERO CURSOR SPOTLIGHT ---------- */
  const heroSpotlight = document.getElementById('heroSpotlight');
  if(heroSpotlight && heroEl && !isTouchDevice){
    let heroRect = null;
    heroEl.addEventListener('mouseenter', () => { heroRect = heroEl.getBoundingClientRect(); });
    heroEl.addEventListener('mousemove', (e) => {
      if(!heroRect) heroRect = heroEl.getBoundingClientRect();
      const x = ((e.clientX - heroRect.left) / heroRect.width * 100).toFixed(1) + '%';
      const y = ((e.clientY - heroRect.top) / heroRect.height * 100).toFixed(1) + '%';
      heroSpotlight.style.setProperty('--sx', x);
      heroSpotlight.style.setProperty('--sy', y);
    });
  }

  /* ---------- 3D TILT ON HOVER (cards without a competing scroll transform) ---------- */
  if(!isTouchDevice){
    document.querySelectorAll('.cert-item, .edu-card').forEach(card => {
      card.style.transition = 'transform .18s ease';
      let cardRect = null;
      card.addEventListener('mouseenter', () => { cardRect = card.getBoundingClientRect(); });
      card.addEventListener('mousemove', (e) => {
        if(!cardRect) cardRect = card.getBoundingClientRect();
        const x = (e.clientX - cardRect.left) / cardRect.width - 0.5;
        const y = (e.clientY - cardRect.top) / cardRect.height - 0.5;
        card.style.transform = 'perspective(600px) rotateX(' + (y*-6).toFixed(2) + 'deg) rotateY(' + (x*8).toFixed(2) + 'deg) translateZ(2px)';
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; cardRect = null; });
    });
  }

  /* ---------- SMOOTH SCROLLING FOR ANCHOR LINKS (Browser Native + CSS) ----------
     Uses native HTML scroll-behavior: smooth for better performance and reliability */
  // Anchor links now use the browser's native smooth scroll (defined in CSS: html { scroll-behavior: smooth; })

})();

