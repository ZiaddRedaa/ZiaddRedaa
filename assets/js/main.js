
(function(){
  "use strict";

  /* ---------- THEME TOGGLE ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', function(){
    const cur = root.getAttribute('data-theme');
    root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  });

  /* ---------- LANGUAGE TOGGLE ---------- */
  const languageBtn = document.getElementById('languageToggle');
  const translations = {
    "About":"عنّي", "Skills":"المهارات", "Projects":"المشاريع", "What I Do":"ماذا أقدم",
    "Experience":"الخبرة", "Education":"التعليم", "Certificates":"الشهادات", "Achievements":"الإنجازات",
    "Let's talk":"لنتحدث", "Download CV ↓":"تحميل السيرة الذاتية ↓", "Backend CV":"سيرة Backend",
    "Data Engineering CV":"سيرة هندسة البيانات", "Contact Me":"تواصل معي", "Hello, I'm":"مرحبًا، أنا",
    "Software Engineer":"مهندس برمجيات", "Backend & Data Engineer":"مهندس Backend وبيانات",
    "Who is":"من هو", "Ziad":"زياد", "Turning ideas into":"أحوّل الأفكار إلى", "reliable digital products.":"منتجات رقمية موثوقة.",
    "From clean data to scalable systems, I build practical solutions across the stack.":"من البيانات النظيفة إلى الأنظمة القابلة للتوسع، أبني حلولًا عملية عبر مختلف الطبقات.",
    "Data":"البيانات", "Backend":"Backend", "Full-Stack":"Full-Stack", "What I build with.":"التقنيات التي أستخدمها.",
    "Languages":"لغات البرمجة", "Backend Development":"تطوير Backend", "Databases":"قواعد البيانات", "Concepts":"المفاهيم",
    "Tools & Platforms":"الأدوات والمنصات", "Ways of Working":"أساليب العمل", "Frontend Development":"تطوير Frontend",
    "AI & Data":"الذكاء الاصطناعي والبيانات", "Operating Systems":"أنظمة التشغيل", "Internships & Training,":"التدريب والخبرات،",
    "focused on Backend & Data.":"مع التركيز على Backend والبيانات.", "Ordered chronologically — from latest to earliest.":"مرتبة زمنيًا من الأحدث إلى الأقدم.",
    "Five builds, five":"خمسة مشاريع، خمس", "different problems.":"مشكلات مختلفة.", "Scroll down — this section moves sideways.":"مرر لأسفل، هذا القسم يتحرك أفقيًا.",
    "Each card is a real project,":"كل بطاقة تمثل مشروعًا حقيقيًا،", "not a mock-up.":"وليست نموذجًا تجريبيًا.",
    "Recognitions that reflect the journey.":"إنجازات تعكس الرحلة.", "Algorithms, under a clock.":"خوارزميات تحت ضغط الوقت.",
    "Still learning, on purpose.":"ما زلت أتعلم، عن قصد.", "Performance, consistency, and curiosity.":"أداء واستمرارية وفضول.",
    "Let's build":"لنبنِ", "something reliable.":"شيئًا موثوقًا.", "Name":"الاسم", "Location":"الموقع", "University":"الجامعة",
    "Graduation Year":"سنة التخرج", "Specialization":"التخصص", "Experience":"الخبرة", "Focus Areas":"مجالات التركيز",
    "Cairo, Egypt":"القاهرة، مصر", "Helwan University":"جامعة حلوان", "Software Engineering":"هندسة البرمجيات",
    "Backend & Data Engineering":"هندسة Backend والبيانات", "Arabic, English, French":"العربية، الإنجليزية، الفرنسية",
    "View profile ↗":"عرض الملف ↗", "about":"عن المشروع", "Scroll":"مرر", "Currently: Backend AI Engineering Cohort @ FlyRank.ai":"حاليًا: برنامج Backend وAI في FlyRank.ai",
    "COMPETITIVE PROGRAMMING":"البرمجة التنافسية", "DATA WAREHOUSING":"مستودعات البيانات", "ETL / ELT PIPELINES":"خطوط ETL / ELT", "MACHINE LEARNING":"التعلم الآلي",
    "No percentage bars — just the languages, frameworks, and tools I actually":"بدون أشرطة نسب مئوية، فقط اللغات والأطر والأدوات التي أستخدمها فعلًا",
    "reach for, grouped the way I use them.":"وألجأ إليها، مجمعة بالطريقة التي أستخدمها بها.",
    "02 · What I Do":"02 · ماذا أقدم", "03 · Why I Build":"03 · لماذا أبني", "04 · Skills":"04 · المهارات",
    "05 · Experience":"05 · الخبرة", "06 · Projects":"06 · المشاريع", "07 · Education & Training":"07 · التعليم والتدريب",
    "08 · Certificates":"08 · الشهادات", "09 · Competitive Programming":"09 · البرمجة التنافسية",
    "10 · Education & Certifications":"10 · التعليم والشهادات", "11 · Achievements":"11 · الإنجازات", "12 · Contact":"12 · تواصل",
    "Programming was my passion since I was a child. I started learning to code at the age of 8, driven by curiosity and the simple excitement of making an idea come to life.":"كانت البرمجة شغفي منذ الطفولة. بدأت تعلم البرمجة في سن الثامنة بدافع الفضول والحماس البسيط لتحويل الفكرة إلى واقع.",
    "Over time, that curiosity grew into a deeper interest in how software works behind the scenes. I enjoy breaking complex problems into clear steps, designing systems that can grow, and turning raw data into something useful. Today, I bring that same early excitement to backend engineering, data engineering, and full-stack development.":"مع الوقت، تحول هذا الفضول إلى اهتمام أعمق بكيفية عمل البرمجيات خلف الكواليس. أستمتع بتقسيم المشكلات المعقدة إلى خطوات واضحة، وتصميم أنظمة قابلة للنمو، وتحويل البيانات الخام إلى شيء مفيد. اليوم أوجه الحماس نفسه إلى هندسة Backend وهندسة البيانات والتطوير المتكامل.",
    "7 languages":"7 لغات", "core stack":"التقنيات الأساسية", "data layer":"طبقة البيانات", "foundations":"الأساسيات", "workflow":"سير العمل", "process":"المنهجية",
    "Skills":"المهارات", "ECPC EDITIONS ENTERED":"مشاركات ECPC", "AMONG UNIVERSITY TEAMS":"بين فرق الجامعات", "PEOPLE ON THE TEAM":"أفراد الفريق",
    "Top 10%":"أفضل 10%", "Dynamic Programming":"البرمجة الديناميكية", "Graph Theory":"نظرية الرسوم البيانية", "Binary Search":"البحث الثنائي",
    "Two Pointers":"مؤشران", "Number Theory":"نظرية الأعداد", "Greedy":"الخوارزميات الجشعة", "Algorithms":"الخوارزميات",
    "Lap Shop — E-Commerce Admin Dashboard":"Lap Shop — لوحة تحكم التجارة الإلكترونية", "Online Exhibition & Auction System":"نظام المعرض والمزاد الإلكتروني",
    "E-Commerce Platform":"منصة التجارة الإلكترونية", "Hand Sign Language Recognition":"التعرف على لغة الإشارة باليد",
    "SJF vs Priority CPU Scheduling Simulator":"محاكي جدولة المعالج SJF مقابل Priority",
    "A full-featured admin dashboard for managing products, orders, and inventory with a clean backend workflow.":"لوحة تحكم متكاملة لإدارة المنتجات والطلبات والمخزون من خلال سير عمل Backend منظم.",
    "A marketplace experience with user roles, artwork listings, and secure bidding logic.":"منصة سوق تضم أدوار المستخدمين وقوائم الأعمال الفنية ومنطق مزايدة آمن.",
    "A feature-rich online shopping experience with product management and secure checkout.":"تجربة تسوق إلكترونية غنية بالمميزات مع إدارة المنتجات ودفع آمن.",
    "A CNN-driven image classifier for American Sign Language with a strong evaluation focus.":"مصنف صور يعتمد على CNN للغة الإشارة الأمريكية مع تركيز قوي على التقييم.",
    "An interactive desktop app comparing scheduling algorithms with visual performance metrics.":"تطبيق سطح مكتب تفاعلي يقارن خوارزميات الجدولة باستخدام مؤشرات أداء مرئية.",
    "Built CRUD flows for products, orders, and categories.":"بناء عمليات CRUD للمنتجات والطلبات والتصنيفات.", "Designed relational data models and entity relationships.":"تصميم نماذج بيانات علائقية وعلاقات الكيانات.",
    "Used EF Core and SQL Server for reliable data operations.":"استخدام EF Core وSQL Server لتنفيذ عمليات بيانات موثوقة.",
    "Built a relational schema for users, artworks, bids, and roles.":"بناء مخطط علائقي للمستخدمين والأعمال الفنية والمزايدات والأدوار.", "Implemented authentication and authorization for the platform.":"تنفيذ المصادقة والتفويض للمنصة.",
    "Built a responsive frontend with modern View.":"بناء واجهة Frontend متجاوبة بتصميم حديث.", "Implemented secure payment processing and order management.":"تنفيذ معالجة دفع آمنة وإدارة للطلبات.", "Implemented Admin Dashboard for product and user management.":"تنفيذ لوحة تحكم لإدارة المنتجات والمستخدمين.",
    "Built an image preprocessing and augmentation pipeline.":"بناء خط لمعالجة الصور وتحسينها.", "Trained and evaluated a convolutional model with strong accuracy.":"تدريب وتقييم نموذج التفافي بدقة قوية.", "Focused on practical computer-vision experimentation.":"التركيز على تجارب عملية في الرؤية الحاسوبية.",
    "Built a modular JavaFX application with clear simulation logic.":"بناء تطبيق JavaFX معياري بمنطق محاكاة واضح.", "Generated comparative charts and timing metrics for scheduling behavior.":"إنشاء رسوم مقارنة ومؤشرات زمنية لسلوك الجدولة.", "Presented scheduling outcomes in a simple, intuitive dashboard.":"عرض نتائج الجدولة في لوحة بسيطة وسهلة الفهم.",
    "Backend AI Engineering Intern":"متدرب هندسة Backend والذكاء الاصطناعي", "Digital Banking Intern":"متدرب الخدمات المصرفية الرقمية",
    "Cloud Essentials Trainee":"متدرب أساسيات الحوسبة السحابية", "C++ Development Intern":"متدرب تطوير C++",
    "Machine Learning Intern":"متدرب تعلم آلي", "Cybersecurity Fundamentals Trainee":"متدرب أساسيات الأمن السيبراني",
    "Data Engineer Trainee — Microsoft Data Engineer Program":"متدرب هندسة بيانات — برنامج Microsoft لهندسة البيانات",
    "Getting Started with Deep Learning":"مقدمة في التعلم العميق", ".NET Development Diploma":"دبلومة تطوير .NET",
    "Summer 2026":"صيف 2026", "Mar 2026":"مارس 2026", "Aug – Sep 2025":"أغسطس – سبتمبر 2025",
    "Completed hands-on training in digital banking operations and financial technology.":"إتمام تدريب عملي في العمليات المصرفية الرقمية والتكنولوجيا المالية.",
    "Gained practical exposure to banking systems, cybersecurity awareness, and customer-centric digital services.":"اكتساب خبرة عملية في الأنظمة المصرفية والوعي بالأمن السيبراني والخدمات الرقمية التي تركز على العملاء.",
    "Collaborated with mentors on real-world case studies and problem-solving activities.":"التعاون مع المرشدين في دراسات حالة واقعية وأنشطة حل المشكلات.",
    "Strengthened communication, teamwork, and professional workplace skills.":"تطوير مهارات التواصل والعمل الجماعي والمهارات المهنية.",
    "Learned the fundamental concepts of deep learning, neural networks architecture, and model training processes.":"تعلم أساسيات التعلم العميق وبنية الشبكات العصبية وعمليات تدريب النماذج.",
    "Explored supervised learning, model evaluation, and applied AI concepts to practical scenarios.":"استكشاف التعلم الموجه وتقييم النماذج وتطبيق مفاهيم الذكاء الاصطناعي على سيناريوهات عملية.",
    "Developed a strong foundation in C#, OOP principles, ASP.NET Core backend applications, and SQL databases.":"بناء أساس قوي في C# ومبادئ OOP وتطبيقات Backend باستخدام ASP.NET Core وقواعد بيانات SQL.",
    "Applied software engineering practices to build structured, production-ready applications.":"تطبيق ممارسات هندسة البرمجيات لبناء تطبيقات منظمة وجاهزة للإنتاج.",
    "View profile ↗":"عرض الملف الشخصي ↗", "Reach out by email or phone — I usually reply within a day.":"تواصل معي عبر البريد أو الهاتف، وعادةً أرد خلال يوم.",
    "Open to backend / .NET internships and entry-level roles.":"منفتح على فرص التدريب والوظائف المبتدئة في Backend و.NET.",
    "Programming has been my passion since I was a child. I started learning to code at the age of 8, driven by curiosity and the simple excitement of making an idea come to life.":"كانت البرمجة شغفي منذ الطفولة. بدأت تعلم البرمجة في سن الثامنة بدافع الفضول والحماس لتحويل الفكرة إلى واقع.",
    "Over time, that curiosity grew into a deeper interest in how software works behind the scenes.":"مع الوقت، تحول هذا الفضول إلى اهتمام أعمق بكيفية عمل البرمجيات خلف الكواليس."
  };

  const terminalTranslations = {
    "> initializing profile.exe": "> جارٍ تشغيل profile.exe",
    "> loading stack: ASP.NET Core, C#, SQL Server": "> جارٍ تحميل التقنيات: ASP.NET Core و C# و SQL Server",
    '> connecting to Database... <span class="ok">OK</span>': '> جارٍ الاتصال بقاعدة البيانات... <span class="ok">تم</span>',
    '> establishing ETL pipelines processing... <span class="ok">OK</span>': '> جارٍ إنشاء خطوط معالجة ETL... <span class="ok">تم</span>',
    '> status: <span class="ok">READY FOR DEPLOYMENT</span>': '> الحالة: <span class="ok">جاهز للنشر</span>'
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  function translatePage(isArabic){
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.querySelectorAll('body *').forEach(function(element){
      element.childNodes.forEach(function(node){
        if(node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
        if(!originalText.has(node)) originalText.set(node, node.textContent);
        const source = originalText.get(node);
        const leading = source.match(/^\s*/)[0];
        const trailing = source.match(/\s*$/)[0];
        const clean = source.trim();
        node.textContent = leading + (isArabic && translations[clean] ? translations[clean] : clean) + trailing;
      });
      ['aria-label', 'alt', 'title'].forEach(function(attribute){
        if(!element.hasAttribute(attribute)) return;
        if(!originalAttributes.has(element)) originalAttributes.set(element, {});
        const saved = originalAttributes.get(element);
        if(saved[attribute] === undefined) saved[attribute] = element.getAttribute(attribute);
        const source = saved[attribute];
        element.setAttribute(attribute, isArabic && translations[source] ? translations[source] : source);
      });
    });
    if(languageBtn){
      languageBtn.textContent = isArabic ? 'English' : 'عربي';
      languageBtn.setAttribute('aria-label', isArabic ? 'Switch to English' : 'Switch to Arabic');
    }
    localStorage.setItem('portfolio-language', isArabic ? 'ar' : 'en');
  }
  const savedLanguage = localStorage.getItem('portfolio-language') || 'en';
  if(languageBtn){
    languageBtn.addEventListener('click', function(){ translatePage(root.lang !== 'ar'); });
    translatePage(savedLanguage === 'ar');
  }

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
    const source = termLines[lineIdx].text;
    const full = root.lang === 'ar' && terminalTranslations[source] ? terminalTranslations[source] : source;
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
    const translateX = root.lang === 'ar'
      ? (progress - 1) * maxTranslate
      : -progress * maxTranslate;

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

