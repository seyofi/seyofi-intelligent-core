(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const $ = (id) => document.getElementById(id);

  /* ---------- the two languages: Arabic lives in the page, English here ---------- */
  const en = {
    skip: 'Skip to content', navServices: 'What we launch', navStudio: 'Website studio', navWork: 'Our work', navProcess: 'How we work',
    cta: 'Start your project', ctaWork: 'See what we launched', h1: 'From idea<br>to launch', lead: 'We build stores, websites, apps and systems, and launch them ready to work.',
    scrollHint: 'Scroll down', tunnelTitle: 'Everything a launch needs, in one place', tunnelText: 'Design, development, publishing and follow-up after go-live.',
    servicesTitle: 'What we launch', s1: 'Systems', s1t: 'Systems that run your work: orders, purchasing, customers and reports.', s1p: 'From 1,990 SAR',
    s2: 'Apps', s2t: 'Mobile and web apps your customers or team use every day.', s2p: 'From 1,990 SAR', s3: 'Websites and stores', s3t: 'Company websites and online stores in Arabic and English.', s3p: '399 – 1,990 SAR',
    s4: 'Smart solutions', s4t: 'AI inside your work: it summarises, sorts and answers, as you need.', s4p: 'Priced by need',
    trustLine: '12+ launches · 3 markets (Gulf, Egypt, new) · maintenance from 149 SAR/month',
    compareTitle: 'How we compare', cmp1h: 'No deposit', cmp1t: 'You pay after the first screen is approved, not before',
    cmp2h: 'First screen in two days', cmp2t: 'No weeks of waiting before you see anything',
    cmp3h: 'Prices stated upfront', cmp3t: '399 to 1,990 SAR, no behind-the-scenes negotiation',
    filAll: 'All', filWomen: "Women's", filCompany: 'Company sites', filStore: 'Stores', filSystem: 'Systems', filAi: 'AI tools',
    faqTitle: 'Frequently asked', faq1q: 'Do I pay a deposit?', faq1a: 'No, never a deposit. We build your first screen within two days with no commitment, and you pay after approving it, before delivery.',
    faq2q: 'How long does delivery take?', faq2a: 'The first screen in about two days. The full project in one to two weeks depending on its size.',
    faq3q: 'Are the images real or AI-generated?', faq3a: 'Every concept is clearly labelled when its images are AI-generated. For your real project we use your own photos, or generate images and tell you so.',
    faq4q: "What if I don't like the design?", faq4a: 'You approve the first screen before any payment. If you don’t like it, we revise it or stop work with no financial obligation on you.',
    openLive: 'Open the live demo →',
    studioTitle: 'Website studio', studioText: 'A section dedicated to websites: a design with your own identity, built for the phone first.',
    t1: 'Online store', t2: 'Company website', t3: 'Launch page', t4: 'Booking portal', t5: 'WordPress sites',
    workTitle: 'What we launched', w1: 'Mansoob', w1t: 'A site for an engineering office. A concept to show the approach, not a client.',
    w2: 'Daftar', w2t: '21 administrative forms across 5 categories, in a single file that works offline.', w3: 'Mizan', w3t: 'Compare supplier quotations and pick the one that weighs most.',
    open: 'Open the site', openDemo: 'Open the live demo', altMansoob: 'Home page of the Mansoob site', w5: 'Najr', w5t: 'An immersive coffee store: from the ringing mortar to the roast, the dallah and the cup. A concept to show the approach, not a client.', altNajr: 'Home page of the Najr store', studioLatest: 'Latest from the studio: the ABAQ WordPress store', t6: 'Women’s businesses', w7: 'ABAQ on WordPress', w7t: 'A women’s perfume store: a 3D bottle of refracting glass with a liquid that moves as the bottle moves, perfumes and prices managed from the dashboard, with a filter and a shopping bag. A concept, not a client; its images are AI-generated and no payment is taken.', altAbaq: 'Home page of the ABAQ perfume store on WordPress', w8: 'Lujain', w8t: 'A landing page for a silver-jewellery shop: a 3D ring and a live preview of a necklace with the customer’s name. A concept, not a client; its images are AI-generated.', altLujain: 'Home page of the Lujain jewellery landing page', w9: 'Bahaa', w9t: 'A landing page for a beauty salon: a tabbed price list, bridal packages and a booking that arrives on WhatsApp. A concept, not a client; its images are AI-generated.', altBahaa: 'Home page of the Bahaa salon landing page', w6: 'Mansoob on WordPress', w6t: 'A theme for an engineering office: a 3D villa rises from its drawing as you scroll, and its texts and projects are edited in the dashboard. A concept, not a client; the building images are AI-generated.', tryWp: 'Try the dashboard', code: 'Code on GitHub', altMansoobWp: 'Home page of the Mansoob WordPress theme', w4: 'Thanya', w4t: 'An immersive abaya store. A concept to show the approach, not a client.', altThanya: 'Home page of the Thanya store', altSanad: 'Daftar system page', altMizan: 'Mizan system page',
    w11: 'Lumea', w11t: 'An interior-design studio in the UAE. A concept to show the approach, not a client.', altLumea: 'Home page of the Lumea studio',
    w12: 'Verdex', w12t: 'A legal & corporate consultancy in Qatar. A concept to show the approach, not a client.', altVerdex: 'Home page of the Verdex consultancy',
    w13: 'Lunoir', w13t: 'A women’s fashion store in Egypt, dark editorial style. A concept to show the approach, not a client.', altLunoir: 'Home page of the Lunoir store',
    w14: 'Forma', w14t: 'A fitness club in the UAE, bold black/lime design. A concept to show the approach, not a client.', altForma: 'Home page of the Forma club',
    w15: 'Domora', w15t: 'A landing page for a Dubai real-estate broker, calm and luxurious. A concept to show the approach, not a client.', altDomora: 'Home page of the Domora landing page',
    w16: 'Learnix', w16t: 'A landing page for an online digital-marketing course. A concept to show the approach, not a client.', altLearnix: 'Home page of the Learnix landing page',
    w19: 'Gulf Business Bilingual Chatbot', w19t: 'A skill for AI coding agents that adds an Arabic and English chatbot to any website. It answers from the business’s own facts, knows opening hours in Riyadh time and sends a ready booking to WhatsApp, with no API key and no monthly fee. Free on Agensi.', altGbot: 'Arabic and English chatbot on a cleaning company website',
    w20: 'ZATCA Invoice Checker', w20t: 'Checks Saudi e-invoices, credit notes and QR codes offline against more than 60 ZATCA rules, and explains every error in Arabic and English with the fix. Free on Agensi.', altZatca: 'ZATCA Invoice Checker for Saudi e-invoicing',
    w21: 'Odoo ZATCA Readiness Audit', w21t: 'Audits an Odoo 16 to 20 database, read-only: company data, national address, taxes, customers and invoice QR codes, with every problem explained in Arabic and English and where to fix it in Odoo. Coming soon on Agensi.', altOdooZatca: 'Odoo readiness audit for Saudi e-invoicing', openSkill: 'Open the skill page',
    w18: 'Ofuq Advisory & Training', w18t: 'A bilingual Arabic/English site for a consulting and training firm in Kuwait: eight pages, a quote request with file upload, and cinematic photos with a light Kuwaiti touch. A concept to show the approach, not a client; its images are AI-generated.', altOfuq: 'Home page of the Ofuq Advisory & Training site',
    w17: 'Cafino', w17t: 'A landing page for a café in Doha, warm tone with classic Arabic calligraphy. A concept to show the approach, not a client.', altCafino: 'Home page of the Cafino landing page',
    w10: 'Skyra flight booking', w10t: 'An immersive flight-booking portal: search and compare flights, a dynamic details page per destination with three fare tiers, and a services page comparing the packages in full. A concept, not a client; its images are AI-generated, and no payment is taken.', altSkyra: 'Home page of the Skyra flight-booking portal',
    processTitle: 'How we work', p1: 'Idea', p1t: 'You describe what you want and for whom; we write down what will be built.',
    p2: 'Design', p2t: 'You see the product and approve it before any code is written.', p3: 'Build', p3t: 'We build and test on phone and computer.',
    p4: 'Launch', p4t: 'We publish it and hand you how to run and change it.',
    navContact: 'Contact us', contactText: 'Describe what you want to launch, and leave your number or e-mail so we can reply.',
    whatsapp: 'WhatsApp', email: 'E-mail', kind: 'Project type', k3: 'App', k4: 'Internal system', k5: 'General question',
    nameLabel: 'Name', phoneLabel: 'Mobile number', ideaLabel: 'Your message', ideaPh: 'Example: I want a store for a coffee roastery in Riyadh with a monthly subscription',
    sendWhatsapp: 'Send on WhatsApp', sendEmail: 'Send by e-mail', note: 'Your message opens ready in WhatsApp or your e-mail, and reaches us when you press Send there. This site stores nothing.', footer: 'From idea to launch',
  };
  const say = {
    ar: { needName: 'اكتب اسمك.', needReach: 'اكتب رقم جوالك أو بريدك لنرد عليك.', badPhone: 'الرقم غير مكتمل. مثال: 0501234567', badMail: 'البريد غير صحيح. مثال: name@example.com', needIdea: 'اكتب رسالتك في سطر على الأقل.', ready: { whatsapp: 'رسالتك جاهزة في واتساب. اضغط «إرسال» هناك لتصلنا.', email: 'رسالتك جاهزة في بريدك. اضغط «إرسال» هناك لتصلنا.' }, again: 'لم يُفتح؟ اضغط هنا', name: 'الاسم', phone: 'الجوال', mail: 'البريد', title: 'Seyofi Intelligent Core — من الفكرة إلى الإطلاق', head: 'رسالة من الموقع', kind: 'النوع', idea: 'الرسالة', switch: 'English', words: ['متجر إلكتروني', 'تطبيق', 'موقع شركة', 'نظام مشتريات', 'لوحة تحكم', 'حجز مواعيد', 'مساعد ذكي', 'صفحة إطلاق', 'إدارة طلبات', 'تقارير', 'هوية بصرية', 'ربط وتكامل', 'بحث ذكي', 'مخزون'] },
    en: { needName: 'Write your name.', needReach: 'Write your mobile number or e-mail so we can reply.', badPhone: 'The number is incomplete. Example: 0501234567', badMail: 'That e-mail is not valid. Example: name@example.com', needIdea: 'Write at least one line.', ready: { whatsapp: 'Your message is ready in WhatsApp. Press Send there to reach us.', email: 'Your message is ready in your e-mail. Press Send there to reach us.' }, again: 'Did not open? Press here', name: 'Name', phone: 'Mobile', mail: 'E-mail', title: 'Seyofi Intelligent Core — From idea to launch', head: 'Message from the website', kind: 'Type', idea: 'Message', switch: 'العربية', words: ['Online store', 'App', 'Company site', 'Purchasing', 'Dashboard', 'Booking', 'Smart assistant', 'Launch page', 'Orders', 'Reports', 'Identity', 'Integrations', 'Smart search', 'Inventory'] },
  };
  const ar = {};
  document.querySelectorAll('[data-i]').forEach((el) => { ar[el.dataset.i] ??= el.innerHTML; });
  document.querySelectorAll('[data-ph]').forEach((el) => { ar[el.dataset.ph] = el.placeholder; });
  document.querySelectorAll('[data-alt]').forEach((el) => { ar[el.dataset.alt] = el.alt; });
  const text = { ar, en };
  let lang = 'ar';

  function setLang(next) {
    lang = next;
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach((el) => { el.innerHTML = text[next][el.dataset.i]; });
    document.querySelectorAll('[data-ph]').forEach((el) => { el.placeholder = text[next][el.dataset.ph]; });
    document.querySelectorAll('[data-alt]').forEach((el) => { el.alt = text[next][el.dataset.alt]; });
    document.title = say[next].title;
    const button = $('lang');
    button.textContent = say[next].switch;
    button.lang = next === 'ar' ? 'en' : 'ar';
    document.querySelector('nav').setAttribute('aria-label', next === 'ar' ? 'الأقسام' : 'Sections');
    $('status').textContent = '';
    fields.forEach((id) => showError(id, ''));
    buildWords();
    scrolled();
    dispatchEvent(new Event('langchange'));
    try { localStorage.setItem('sic-lang', next); } catch { /* private mode */ }
  }

  /* ---------- word corridor: scrolling moves the visitor forward through the words ---------- */
  const space = $('space'), STEP = 190;
  let words = [];
  function buildWords() {
    const list = say[lang].words, wide = innerWidth > 700;
    space.textContent = '';
    words = Array.from({ length: wide ? 34 : 22 }, (_, i) => {
      const el = document.createElement('span');
      el.textContent = list[i % list.length];
      space.append(el);
      const angle = i * 2.39996, reach = 0.24 + ((i * 7) % 10) / 55;
      return { el, x: Math.cos(angle) * innerWidth * (wide ? reach : reach * 1.1), y: Math.sin(angle) * innerHeight * reach, z: -i * STEP };
    });
  }
  function corridor(p) {
    const camera = p * (words.length * STEP + 500) + 150;
    for (const w of words) {
      const z = w.z + camera - 300;
      const alpha = z > 420 || z < -3400 ? 0 : Math.min((z + 3400) / 2000, (420 - z) / 260, 1);
      w.el.style.opacity = (alpha * (1 - clamp((p - 0.78) / 0.14))).toFixed(3);
      w.el.style.transform = `translate(-50%, -50%) translate3d(${w.x}px, ${w.y}px, ${z}px)`;
    }
    const end = clamp((p - 0.74) / 0.16);
    const box = $('tunnel-end');
    box.style.opacity = end;
    box.style.transform = `scale(${0.86 + end * 0.14})`;
  }

  /* ---------- website studio: the stacked screens fan out ---------- */
  const screens = [...document.querySelectorAll('.deck figure')];
  function fan(p) {
    const open = still ? 0.8 : clamp(p * 1.35);
    const e = 1 - (1 - open) ** 3, spread = Math.min(innerWidth * 0.17, 250);
    const upright = innerWidth < 700; // a phone has height to spare, so the screens fan up and down
    for (const f of screens) {
      const s = Number(f.dataset.slot), a = Math.abs(s);
      f.style.transform = upright
        ? `translate(-50%, -50%) translate3d(0, ${s * Math.min(innerHeight * 0.1, 86) * e - (1 - e) * s * 10}px, ${-a * 90 * e - a * 12}px) rotateX(${-s * 11 * e + (1 - e) * 28}deg)`
        : `translate(-50%, -50%) translate3d(${s * spread * e}px, ${a * 14 * e - (1 - e) * s * 12}px, ${-a * 190 * e - a * 12}px) rotateY(${-s * 19 * e}deg) rotateX(${(1 - e) * 28}deg)`;
    }
  }

  /* ---------- one scroll handler for the pinned sections ---------- */
  const progress = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  function scrolled() {
    if (!still) corridor(progress($('tunnel')));
    fan(progress($('studio')));
    const r = $('process').getBoundingClientRect();
    $('rail').style.setProperty('--p', clamp((innerHeight * 0.85 - r.top) / (r.height * 0.9)).toFixed(3));
  }
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scrolled(); }); } }, { passive: true });
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; buildWords(); } scrolled(); });

  /* ---------- cards lean towards the pointer ---------- */
  if (!still && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 11}deg`);
        card.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
      });
      card.addEventListener('pointerleave', () => { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); });
    });
  }

  /* ---------- contact: the message opens ready in the visitor's own WhatsApp or e-mail ---------- */
  const fields = ['name', 'phone', 'mail', 'idea'];
  function showError(id, message) {
    $(`${id}-error`).textContent = message;
    if (message) $(id).setAttribute('aria-invalid', 'true'); else $(id).removeAttribute('aria-invalid');
  }
  // Arabic and Persian keyboard digits are accepted and sent as 0-9
  const latin = (v) => v.replace(/[٠-٩۰-۹]/g, (d) => d.charCodeAt(0) & 15);
  $('brief').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = say[lang], channel = e.submitter?.value || 'whatsapp';
    const v = Object.fromEntries(fields.map((id) => [id, $(id).value.trim()]));
    v.phone = latin(v.phone);
    const badPhone = v.phone && (/[^\d\s()+-]/.test(v.phone) || v.phone.replace(/\D/g, '').length < 9);
    const errors = {
      name: v.name ? '' : t.needName,
      phone: !v.phone && !v.mail ? t.needReach : badPhone ? t.badPhone : '',
      mail: v.mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.mail) ? t.badMail : '',
      idea: v.idea ? '' : t.needIdea,
    };
    fields.forEach((id) => showError(id, errors[id]));
    const status = $('status');
    status.textContent = '';
    const first = fields.find((id) => errors[id]);
    if (first) { $(first).focus(); return; }
    const kind = document.querySelector('input[name="kind"]:checked + span').textContent;
    const body = [[t.name, v.name], [t.phone, v.phone], [t.mail, v.mail], [t.kind, kind], [t.idea, v.idea]]
      .filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n');
    // the number and address come from the links in the page, so they are changed in one file
    const url = channel === 'email'
      ? `${$('mail-link').getAttribute('href')}?subject=${encodeURIComponent(`${t.head} — ${kind}`)}&body=${encodeURIComponent(body)}`
      : `${$('wa-link').getAttribute('href')}?text=${encodeURIComponent(`${t.head}\n${body}`)}`;
    const link = Object.assign(document.createElement('a'), { href: url, textContent: t.again, target: channel === 'email' ? '_self' : '_blank', rel: 'noopener' });
    status.append(`${t.ready[channel]} `, link);
    link.click();
  });

  /* ---------- work filters: tabs show only the launches matching the chosen category ---------- */
  const filterButtons = [...document.querySelectorAll('.filter')];
  const launchItems = [...document.querySelectorAll('#launches .launch')];
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => { b.classList.toggle('on', b === btn); b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      const cat = btn.dataset.cat;
      launchItems.forEach((item) => { item.classList.toggle('hide', cat !== 'all' && !item.dataset.cat.split(' ').includes(cat)); });
    });
  });

  $('lang').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
  let saved = new URLSearchParams(location.search).get('lang');
  if (!saved) { try { saved = localStorage.getItem('sic-lang'); } catch { /* private mode */ } }
  if (saved === 'ar') { buildWords(); scrolled(); } else setLang('en');
})();
