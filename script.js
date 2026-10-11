  // ---- Theme toggle ----
  const root = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const moonPath = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  const sunPath = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
  function applyTheme(t){
    root.setAttribute('data-theme', t);
    themeIcon.innerHTML = t === 'dark' ? moonPath : sunPath;
  }
  applyTheme('light');
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // ---- Mobile menu ----
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ---- Scroll reveal ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- Work filter ----
const workFilterBtns =
  document.querySelectorAll('[data-work-filter]');
const workCards =
  document.querySelectorAll('[data-work-cat]');
workFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active button
    workFilterBtns.forEach(b =>
      b.classList.remove('active')
    );
    btn.classList.add('active');
    const filter =
      btn.dataset.workFilter;

    // Filter cards
    workCards.forEach(card => {
      const category =
        card.dataset.workCat;
      const match =
        filter === 'all' ||
        category === filter;
      card.classList.toggle(
        'show',
        match
      );
    });
  });
});

// EDUCATION FILTER
const educationFilterBtns =
  document.querySelectorAll(
    '[data-education-filter]'
  );

const formalEducation =
  document.getElementById(
    'formalEducation'
  );

const onlineCoursework =
  document.getElementById(
    'onlineCoursework'
  );

educationFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active button
    educationFilterBtns.forEach(b =>
      b.classList.remove('active')
    );
    btn.classList.add('active');
    const filter =
      btn.dataset.educationFilter;
    if (filter === 'formal') {
      formalEducation.style.display =
        'grid';
      onlineCoursework.classList.remove(
        'active'
      );

    }
    if (filter === 'coursework') {
      formalEducation.style.display =
        'none';
      onlineCoursework.classList.add(
        'active'
      );
    }

  });
});

  // ---- Copy to clipboard ----
  const toast = document.getElementById('toast');
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 1600);
      });
    });
  });

  // ---- Node network canvas ----
  const canvas = document.getElementById('nodeCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [];
  const NODE_COUNT = 26;

  function resize(){
    const rect = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = rect.width * devicePixelRatio;
    h = canvas.height = rect.height * devicePixelRatio;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  }

  function initNodes(){
    nodes = [];
    const rw = canvas.width / devicePixelRatio, rh = canvas.height / devicePixelRatio;
    for (let i = 0; i < NODE_COUNT; i++){
      nodes.push({
        x: Math.random() * rw,
        y: Math.random() * rh,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 1.4
      });
    }
  }

  function getColors(){
    const dark = root.getAttribute('data-theme') === 'dark';
    return {
      line: dark ? 'rgba(124,151,255,0.35)' : 'rgba(52,82,225,0.28)',
      node: dark ? '#7C97FF' : '#3452E1',
      pulse: dark ? '#F2C14E' : '#B8860B'
    };
  }

  let pulseIndex = 0, pulseT = 0;
  function draw(){
    const rw = canvas.width / devicePixelRatio, rh = canvas.height / devicePixelRatio;
    ctx.clearRect(0,0,rw,rh);
    const colors = getColors();

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > rw) n.vx *= -1;
      if (n.y < 0 || n.y > rh) n.vy *= -1;
    });

    for (let i = 0; i < nodes.length; i++){
      for (let j = i+1; j < nodes.length; j++){
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d < 130){
          ctx.strokeStyle = colors.line;
          ctx.globalAlpha = 1 - d/130;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    nodes.forEach((n, idx) => {
      ctx.beginPath();
      ctx.fillStyle = idx === pulseIndex ? colors.pulse : colors.node;
      const r = idx === pulseIndex ? n.r + Math.sin(pulseT)*1.2 + 1.5 : n.r;
      ctx.arc(n.x, n.y, r, 0, Math.PI*2);
      ctx.fill();
    });

    pulseT += 0.12;
    if (pulseT > Math.PI * 4){
      pulseT = 0;
      pulseIndex = Math.floor(Math.random() * nodes.length);
    }

    requestAnimationFrame(draw);
  }

  resize(); initNodes(); draw();
  window.addEventListener('resize', () => { resize(); initNodes(); });

  /* =====================================================
   SKILLS CAROUSEL
===================================================== */
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".carousel-dot");
const prevBtn = document.querySelector(".carousel-prev");
const nextBtn = document.querySelector(".carousel-next");
let currentSlide = 0;

function showSlide(index) {
  // Keep index inside range
  if (index < 0) {
    currentSlide = slides.length - 1;
  } else if (index >= slides.length) {
    currentSlide = 0;
  } else {
    currentSlide = index;
  }

  // Hide all slides
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  // Remove active from all dots
  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  // Show current slide
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}


/* Previous */
prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

/* Next */
nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

/* Dots */
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});