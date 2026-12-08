/* Integration Career Institute – interactivity: toppers reel, gallery & lightbox, tabs, menu, reveal, counters, WhatsApp form */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- Toppers (verified against the result posters) ---------- */
  const toppers = [
    { name:'Nandini Jangid',      img:'nandini-jangid',      cls:'Class 12 Science',    pct:'90.20', marks:[['Maths',96]], note:'Class 10: Maths 100' },
    { name:'Deepanshu Choudhary', img:'deepanshu-choudhary', cls:'Class 10',            pct:'90.2',  marks:[['Maths',99],['Science',96]] },
    { name:'Kartik',              img:'kartik',              cls:'Class 12 Humanities', pct:'90',    marks:[['History',97],['Geography',94],['Pol. Science',91]] },
    { name:'Aditya Mishra',       img:null,                  cls:'Class 10',            pct:'100',   unit:'', sub:'in Maths &amp; Science', marks:[['Maths',100],['Science',100]] },
    { name:'Tanishq Sharma',      img:'tanishq-sharma',      cls:'Class 10',            pct:'89.4',  marks:[] },
    { name:'Harsh Yadav',         img:'harsh-yadav',         cls:'Class 12 Humanities', pct:'88.80', marks:[['Economics',91],['Geography',98],['Pol. Science',90]] },
    { name:'Aditya Choudhary',    img:'aditya-choudhary',    cls:'Class 10',            pct:'88.6',  marks:[['Maths',92],['Science',91]] },
    { name:'Mohit Suthar',        img:'mohit-suthar',        cls:'Class 12 Science',    pct:'88',    marks:[['Maths',86],['Physics',81],['Chemistry',93]] },
    { name:'Devesh Narnoliya',    img:'devesh-narnoliya',    cls:'Class 12 Humanities', pct:'87.20', marks:[['History',88],['Geography',98],['Pol. Science',85]] },
    { name:'Shagun Sharma',       img:'shagun-sharma',       cls:'Class 12 Humanities', pct:'87',    marks:[['English',93],['History',90],['Geography',86],['Pol. Science',93]] },
    { name:'Kanishka Kanwar',     img:'kanishka-kanwar',     cls:'Class 10',            pct:'87',    marks:[] },
    { name:'Devansh Verma',       img:'devansh-verma',       cls:'Class 10',            pct:'86.4',  marks:[['Maths',87],['Science',86]] },
    { name:'Mayank Choudhary',    img:'mayank-choudhary',    cls:'Class 10',            pct:'85.4',  marks:[] },
    { name:'Abhinav',             img:'abhinav',             cls:'Class 12 Humanities', pct:'80.40', marks:[['History',90],['Geography',90],['Pol. Science',72]] }
  ];
  const initials = n => n.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
  const card = (t, dup) => {
    const face = t.img
      ? `<img class="face" src="images/${t.img}.jpg" alt="${dup ? '' : esc(t.name)}" width="104" height="104" loading="lazy">`
      : `<div class="face face-mono" aria-hidden="true">${esc(initials(t.name))}</div>`;
    const unit = t.unit === undefined ? '<small>%</small>' : t.unit;
    const marks = t.marks.length
      ? `<ul class="marks ${t.marks.length === 1 ? 'one' : ''}">${t.marks.map(m => `<li><span>${esc(m[0])}</span><b>${m[1]}</b></li>`).join('')}</ul>`
      : '';
    return `<article class="frame" ${dup ? 'aria-hidden="true"' : ''}>
      ${face}
      <h3 class="font-bold text-lg leading-tight">${esc(t.name)}</h3>
      <p class="text-xs text-[#f3dca0] mt-1">${esc(t.cls)}</p>
      <div class="pct">${esc(t.pct)}${unit}</div>
      ${t.sub ? `<p class="text-xs text-white/80 mt-1">${t.sub}</p>` : ''}
      ${marks}
      ${t.note ? `<p class="text-[11px] text-[#FFD60A] mt-3">${esc(t.note)}</p>` : ''}
    </article>`;
  };
  document.getElementById('track').innerHTML = toppers.map(t => card(t,false)).join('') + toppers.map(t => card(t,true)).join('');
  const reel = document.getElementById('reel');
  reel.addEventListener('touchstart', () => reel.classList.add('paused'), { passive:true });
  reel.addEventListener('touchend', () => setTimeout(() => reel.classList.remove('paused'), 3000), { passive:true });

  /* ---------- Gallery + lightbox ---------- */
  const photos = [
    { id:'building',    cat:'building', cap:'Our building – 15-C, Sunder Nagar, Vaishali Nagar West' },
    { id:'signboard',   cat:'building', cap:'The yellow Integration Career Institute signboard' },
    { id:'classroom-1', cat:'class',    cap:'Students busy in a class test' },
    { id:'classroom-3', cat:'class',    cap:'A focused study session in our classroom' },
    { id:'classroom-2', cat:'class',    cap:'Clean classroom with benches and whiteboard' },
    { id:'classroom-5', cat:'class',    cap:'Spacious, well-lit classroom' },
    { id:'classroom-4', cat:'class',    cap:'Partitioned study room for small batches' },
    { id:'banner',      cat:'posters',  cap:'Class VI to XII – Maths by Om Suthar Sir' },
    { id:'pamphlet',    cat:'posters',  cap:'Admissions open: batches, features and Our Shining Stars' }
  ];
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = photos.map((p,i) => `<button type="button" class="g-item" data-cat="${p.cat}" data-open="${p.id}"><img src="images/${p.id}.jpg" alt="${esc(p.cap)}" loading="lazy"><span>${esc(p.cap)}</span></button>`).join('');

  let list = photos.slice(), idx = 0;
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lbCount = document.getElementById('lbCount');
  function showLb() { const p = list[idx]; lbImg.src = `images/${p.id}.jpg`; lbImg.alt = p.cap; lbCap.textContent = p.cap; lbCount.textContent = `${idx+1} / ${list.length}`; }
  function openLb(id) {
    const visible = [...grid.querySelectorAll('.g-item')].filter(b => b.style.display !== 'none').map(b => b.dataset.open);
    list = photos.filter(p => visible.includes(p.id));
    idx = list.findIndex(p => p.id === id);
    if (idx < 0) { list = photos.slice(); idx = list.findIndex(p => p.id === id); }
    showLb(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; document.getElementById('lbClose').focus();
  }
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const step = d => { idx = (idx + d + list.length) % list.length; showLb(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openLb(b.dataset.open); });
  document.getElementById('lbClose').onclick = closeLb;
  document.getElementById('lbPrev').onclick = () => step(-1);
  document.getElementById('lbNext').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key==='Escape') closeLb(); if (e.key==='ArrowLeft') step(-1); if (e.key==='ArrowRight') step(1); });
  let tx = null;
  lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive:true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null; });

  document.getElementById('gFilters').addEventListener('click', e => {
    const b = e.target.closest('.chip-btn'); if (!b) return;
    document.querySelectorAll('#gFilters .chip-btn').forEach(x => x.setAttribute('aria-pressed', x === b));
    grid.querySelectorAll('.g-item').forEach(it => it.style.display = (b.dataset.f === 'all' || it.dataset.cat === b.dataset.f) ? '' : 'none');
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => { const open = menu.classList.toggle('hidden') === false; menuBtn.setAttribute('aria-expanded', open); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded','false'); }));

  /* ---------- Tabs ---------- */
  const tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
    const on = t === tab; t.setAttribute('aria-selected', on);
    document.getElementById(t.getAttribute('aria-controls')).classList.toggle('active', on);
  })));

  /* ---------- Scroll reveal + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold:.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const end = +en.target.dataset.count, t0 = performance.now();
    (function tick(t) { const p = Math.min((t - t0) / 1200, 1); en.target.textContent = Math.round(end * p); if (p < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold:.6 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Form -> WhatsApp ---------- */
  const form = document.getElementById('demoForm');
  const show = (id, bad) => document.querySelector(`.err[data-for="${id}"]`).classList.toggle('hidden', !bad);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('sName').value.trim();
    const cls = document.getElementById('sClass').value;
    const phone = document.getElementById('sPhone').value.replace(/[\s\-]/g,'').replace(/^(\+91|91|0)/,'');
    const okName = /^[A-Za-zऀ-ॿ][A-Za-zऀ-ॿ .'-]{1,}$/.test(name), okCls = cls !== '', okPhone = /^[6-9]\d{9}$/.test(phone);
    show('sName', !okName); show('sClass', !okCls); show('sPhone', !okPhone);
    if (!(okName && okCls && okPhone)) return;
    const msg = `Namaste Om Suthar Sir,\nI would like to book the 3-Day Free Demo at Integration Career Institute.\n\nStudent Name: ${name}\nClass/Stream: ${cls}\nParent Phone: +91 ${phone}`;
    window.open('https://wa.me/919587488284?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
  document.getElementById('yr').textContent = new Date().getFullYear();
