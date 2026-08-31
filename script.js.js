/* ==========================================================================
   Digital AI Academy — script.js
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Theme toggle (light / dark) ---------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('daa-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('daa-theme', next);
  });

  /* ---------------- Mobile nav ---------------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- Active nav link on scroll ---------------- */
  const sections = ['home','about','blog','ai-tools','digital-marketing','featured-articles','contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const setActive = () => {
    let current = sections[0];
    const scrollPos = window.scrollY + 130;
    sections.forEach(sec => { if (sec.offsetTop <= scrollPos) current = sec; });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current.id);
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------------- Blog data ---------------- */
  const posts = [
    {
      title: 'Digital Marketing কী এবং কেন শিখবেন?',
      category: 'Digital Marketing',
      excerpt: 'আজকের ব্যবসায় Digital Marketing কেন অপরিহার্য এবং কোথা থেকে শুরু করবেন, তার সহজ গাইড।'
    },
    {
      title: 'Beginners-এর জন্য Top 10 AI Tools',
      category: 'AI Tools',
      excerpt: 'কাজ দ্রুত ও সহজ করতে নতুনদের জন্য সেরা ১০টি AI Tool-এর তালিকা ও ব্যবহার।'
    },
    {
      title: 'Social Media Marketing শেখার Complete Guide',
      category: 'Social Media Marketing',
      excerpt: 'Facebook, Instagram-এ ব্র্যান্ড তৈরি করার ধাপে ধাপে সম্পূর্ণ গাইডলাইন।'
    },
    {
      title: 'AI দিয়ে Content Creation করার সহজ উপায়',
      category: 'Content Marketing',
      excerpt: 'AI Tools ব্যবহার করে দ্রুত মানসম্মত কনটেন্ট তৈরি করার প্র্যাকটিক্যাল টিপস।'
    },
    {
      title: 'SEO-এর Basic Concepts for Beginners',
      category: 'SEO',
      excerpt: 'সার্চ ইঞ্জিনে ভালো র‍্যাংক পেতে জানা দরকার এমন বেসিক SEO ধারণা।'
    },
    {
      title: 'Students কীভাবে Digital Skills শিখতে পারে?',
      category: 'Tutorials',
      excerpt: 'পড়াশোনার পাশাপাশি Digital Skills শেখার বাস্তবসম্মত পথনির্দেশনা।'
    },
    {
      title: 'Freelancing শুরু করার আগে যা জানা জরুরি',
      category: 'Freelancing',
      excerpt: 'নতুন ফ্রিল্যান্সারদের জন্য দরকারি প্রস্তুতি, প্ল্যাটফর্ম ও সাধারণ ভুল এড়ানোর উপায়।'
    },
    {
      title: 'কাজের গতি বাড়ানোর ৭টি Digital Marketing Tips',
      category: 'Tips & Tricks',
      excerpt: 'প্রতিদিনের কাজকে সহজ ও কার্যকর করার ছোট ছোট কিন্তু কার্যকরী টিপস।'
    }
  ];

  const blogGrid = document.getElementById('blogGrid');
  const blogEmpty = document.getElementById('blogEmpty');
  const searchInput = document.getElementById('blogSearch');
  const categoryButtons = document.querySelectorAll('.category-card');
  let activeFilter = 'all';

  function renderPosts(){
    const query = searchInput.value.trim().toLowerCase();
    const filtered = posts.filter(p => {
      const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
      const matchesQuery = !query || p.title.toLowerCase().includes(query) || p.excerpt.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    blogGrid.innerHTML = filtered.map(p => `
      <article class="blog-card">
        <div class="blog-thumb"><span>${p.category}</span></div>
        <div class="blog-body">
          <h3>${p.title}</h3>
          <p>${p.excerpt}</p>
          <a href="#" class="read-more">Read More →</a>
        </div>
      </article>
    `).join('');

    blogEmpty.hidden = filtered.length !== 0;
  }

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderPosts();
    });
  });

  searchInput.addEventListener('input', renderPosts);
  renderPosts();

  /* ---------------- Newsletter form ---------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterNote = document.getElementById('newsletterNote');
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    newsletterNote.hidden = false;
    newsletterForm.reset();
  });

  /* ---------------- Contact form ---------------- */
  const contactForm = document.getElementById('contactForm');
  const contactNote = document.getElementById('contactNote');
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    contactNote.hidden = false;
    contactForm.reset();
  });

  /* ---------------- Hero neural-network canvas ---------------- */
  const canvas = document.getElementById('networkCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w, h, nodes;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize(){
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width * devicePixelRatio;
      h = canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      const count = Math.round((rect.width * rect.height) / 9000);
      nodes = Array.from({ length: Math.max(18, Math.min(46, count)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        r: (Math.random() * 1.6 + 1) * devicePixelRatio
      }));
    }

    function step(){
      ctx.clearRect(0, 0, w, h);
      const linkDist = 150 * devicePixelRatio;

      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++){
        for (let j = i + 1; j < nodes.length; j++){
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist){
            ctx.strokeStyle = `rgba(0, 194, 184, ${(1 - dist / linkDist) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fill();
      });

      if (!reduceMotion) requestAnimationFrame(step);
    }

    resize();
    step();
    window.addEventListener('resize', () => { resize(); });
  }

});
