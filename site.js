(function () {
  document.documentElement.classList.add('js');
  const page = document.body.dataset.page || 'home';
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: 'Work', href: 'portfolio.html', key: 'portfolio', num: '01' },
    { label: 'Stack', href: 'services.html', key: 'services', num: '02' },
    { label: 'Systems', href: 'index.html#systems', key: 'systems', num: '03' },
    { label: 'Process', href: 'about.html#process', key: 'process', num: '04' },
    { label: 'About', href: 'about.html', key: 'about', num: '05' }
  ];

  const header = document.querySelector('#header');
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="wrap header-inner">
          <a class="brand" href="index.html" aria-label="Gagan Sharma home">Gagan Sharma<span class="period">.</span><span class="brand-sub">Websites · Funnels · GHL</span></a>
          <button class="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="main-nav">☰</button>
          <nav id="main-nav" class="main-nav" aria-label="Main navigation">
            ${navItems.map(item => `<a href="${item.href}" class="${page === item.key ? 'active' : ''}" ${page === item.key ? 'aria-current="page"' : ''}><span class="nav-number">${item.num}</span>${item.label}</a>`).join('')}
            <a class="button small contact-btn" href="contact.html">Start a project <span class="arrow">↗</span></a>
          </nav>
        </div>
      </header>`;
  }

  const footer = document.querySelector('#footer');
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-top">
            <div>
              <div class="footer-brand">Gagan Sharma<span class="period">.</span></div>
              <p>Websites, landing pages and GoHighLevel systems designed as one connected journey — from first click to follow-up.</p>
            </div>
            <div class="footer-links">
              <div>
                <b>Explore</b>
                <a href="portfolio.html"><span class="fnum">01</span>Work</a>
                <a href="services.html"><span class="fnum">02</span>Stack</a>
                <a href="index.html#systems"><span class="fnum">03</span>Systems</a>
                <a href="about.html#process"><span class="fnum">04</span>Process</a>
                <a href="about.html"><span class="fnum">05</span>About</a>
              </div>
              <div>
                <b>Next step</b>
                <a href="contact.html">Start a project ↗</a>
                <a href="contact.html">Start with the outcome</a>
                <a href="index.html#faq">Questions, answered</a>
                <a href="index.html">Back to top ↑</a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${currentYear} Gagan Sharma</span>
            <span>India · Working worldwide</span>
            <span>Designed & built with intent</span>
          </div>
        </div>
      </footer>`;
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
  }

  const projects = [
    {
      title: 'Dental Studio Website',
      url: 'dental-studio.concept',
      type: 'WordPress',
      desc: 'A calm clinic website concept with simple pathways from treatments to booking.',
      img: 'dental.jpg',
      alt: 'Bright dental clinic interior used in a website concept'
    },
    {
      title: 'Minimal Apparel Store',
      url: 'apparel-store.concept',
      type: 'Shopify',
      desc: 'An editorial storefront concept built around easy browsing and effortless checkout.',
      img: 'fashion.jpg',
      alt: 'Minimal clothing rail in a bright fashion store concept'
    },
    {
      title: 'Skincare Brand Shop',
      url: 'skincare-brand.concept',
      type: 'Shopify',
      desc: 'A product-led beauty shop concept with warm, ingredient-first storytelling.',
      img: 'skincare.jpg',
      alt: 'Skincare products arranged on a warm studio background'
    },
    {
      title: 'Agency CRM Hub',
      url: 'agency-crm.concept',
      type: 'GoHighLevel',
      desc: 'A connected pipeline and onboarding concept for a growing agency team.',
      img: 'crm.jpg',
      alt: 'Laptop showing an abstract CRM dashboard on a tidy desk'
    },
    {
      title: 'Fitness Coaching Funnel',
      url: 'coaching-funnel.concept',
      type: 'GoHighLevel',
      desc: 'A focused inquiry-to-booking funnel concept for a personal coaching brand.',
      img: 'fitness.jpg',
      alt: 'Personal trainer working with a client in a bright studio'
    },
    {
      title: 'B2B Consulting Portal',
      url: 'consulting.concept',
      type: 'WordPress',
      desc: 'A polished advisory website concept designed for clarity, trust and lead capture.',
      img: 'hero-studio.jpg',
      alt: 'Creative studio workspace with laptop and design sketches'
    }
  ];

  function projectCards(items, showType = true) {
    return items.map((p, i) => `
      <article class="project-card reveal" data-type="${p.type}">
        <div class="shot">
          <div class="shot-bar"><span class="dots"><i></i><i></i><i></i></span><span class="shot-url">${p.url}</span></div>
          <img src="assets/${p.img}" alt="${p.alt}" loading="lazy">
        </div>
        <div class="project-copy">
          <span class="concept-pill">Concept project</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-foot">
            <span class="tags" style="margin:0">${showType ? `<span class="tag">${p.type}</span>` : ''}<span class="tag accent-tag">0${i + 1}</span></span>
            <a class="project-link" href="portfolio.html">View concept ↗</a>
          </div>
        </div>
      </article>`).join('');
  }

  document.querySelectorAll('[data-projects]').forEach(el => {
    const mode = el.dataset.projects;
    if (mode === 'featured') el.innerHTML = projectCards(projects.slice(0, 1));
    if (mode === 'home') el.innerHTML = projectCards(projects.slice(1, 4));
    if (mode === 'all') el.innerHTML = projectCards(projects);
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        card.classList.toggle('hidden', filter !== 'All' && card.dataset.type !== filter);
      });
    });
  });

  const workflowSteps = [
    {
      kicker: 'Node 01 / 05 — Trigger',
      status: 'Run log · idle',
      title: 'Form submitted',
      desc: 'A visitor finishes the consultation form. The details are captured cleanly instead of disappearing into an inbox.',
      signal: 'Landing page · /consultation',
      captured: 'Name, email, phone, source',
      next: 'Check service selected',
      node: 'Form'
    },
    {
      kicker: 'Node 02 / 05 — Logic',
      status: 'Run log · checking',
      title: 'Service chosen',
      desc: 'The selected service decides where the lead belongs, which pipeline stage applies and what should happen next.',
      signal: 'Service field = Consultation',
      captured: 'Intent + preferred service',
      next: 'Tag and move pipeline stage',
      node: 'Routing'
    },
    {
      kicker: 'Node 03 / 05 — Action',
      status: 'Run log · updating CRM',
      title: 'Tag + pipeline stage',
      desc: 'GoHighLevel tags the contact and moves the opportunity forward, so the team can see exactly where things stand.',
      signal: 'Contact created or updated',
      captured: 'Tag: consultation-request',
      next: 'Send confirmation + nudge',
      node: 'Pipeline'
    },
    {
      kicker: 'Node 04 / 05 — Action',
      status: 'Run log · sending follow-up',
      title: 'SMS + email nudge',
      desc: 'A timely confirmation and reminder keep the conversation warm while the enquiry is still fresh.',
      signal: 'Workflow enrolment',
      captured: 'Message sent + logged',
      next: 'Offer intro call times',
      node: 'Follow-up'
    },
    {
      kicker: 'Node 05 / 05 — Result',
      status: 'Run log · booked',
      title: 'Intro call booked',
      desc: 'The visitor books a time, receives the calendar confirmation and the pipeline updates automatically.',
      signal: 'Calendar event created',
      captured: 'Intro call booked',
      next: 'Reminder before the call',
      node: 'Booked'
    }
  ];

  const stepButtons = Array.from(document.querySelectorAll('[data-workflow-step]'));
  const wfKicker = document.querySelector('#wfKicker');
  const wfStatus = document.querySelector('#wfStatus');
  const wfTitle = document.querySelector('#wfTitle');
  const wfDesc = document.querySelector('#wfDesc');
  const wfSignal = document.querySelector('#wfSignal');
  const wfCaptured = document.querySelector('#wfCaptured');
  const wfNext = document.querySelector('#wfNext');
  const wfRun = document.querySelector('#wfRun');
  const wfHint = document.querySelector('#wfHint');
  const wfNodes = Array.from(document.querySelectorAll('.wf-node'));

  let wfTimer = null;
  let wfCurrent = 0;

  function stopWorkflow(statusText) {
    if (wfTimer) clearInterval(wfTimer);
    wfTimer = null;
    if (wfRun) wfRun.innerHTML = 'Run demo <span class="arrow">↗</span>';
    if (statusText && wfStatus) wfStatus.textContent = statusText;
  }

  function setWorkflowStep(index, statusText) {
    const step = workflowSteps[index];
    if (!step) return;
    wfCurrent = index;
    stepButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
    wfNodes.forEach((node, i) => node.classList.toggle('active', i === index));
    if (wfKicker) wfKicker.textContent = step.kicker;
    if (wfStatus) wfStatus.textContent = statusText || step.status;
    if (wfTitle) wfTitle.textContent = step.title;
    if (wfDesc) wfDesc.textContent = step.desc;
    if (wfSignal) wfSignal.textContent = step.signal;
    if (wfCaptured) wfCaptured.textContent = step.captured;
    if (wfNext) wfNext.textContent = step.next;
  }

  if (stepButtons.length && wfTitle) {
    setWorkflowStep(0);
    stepButtons.forEach((btn, i) => btn.addEventListener('click', () => {
      stopWorkflow('Run log · manual review');
      setWorkflowStep(i);
      if (wfHint) wfHint.textContent = 'Select Run demo to play the full sequence.';
    }));

    if (wfRun) {
      wfRun.addEventListener('click', () => {
        if (wfTimer) {
          stopWorkflow('Run log · paused');
          if (wfHint) wfHint.textContent = 'Press Run demo to continue.';
          return;
        }
        let index = wfCurrent >= workflowSteps.length - 1 ? 0 : wfCurrent;
        wfRun.innerHTML = 'Pause demo <span class="arrow">↗</span>';
        if (wfHint) wfHint.textContent = 'Watch the lead move from form to booked call.';
        setWorkflowStep(index, 'Run log · running');
        wfTimer = setInterval(() => {
          index += 1;
          if (index >= workflowSteps.length) {
            stopWorkflow('Run log · booked ✓');
            setWorkflowStep(workflowSteps.length - 1, 'Run log · booked ✓');
            if (wfHint) wfHint.textContent = 'Done — the calendar invite and pipeline update are handled.';
            return;
          }
          setWorkflowStep(index);
        }, 1150);
      });
    }
  }

  document.querySelectorAll('form[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('Project inquiry from ' + (data.get('name') || 'Website'));
      const body = encodeURIComponent(
        `Name: ${data.get('name') || ''}\n` +
        `Email: ${data.get('email') || ''}\n` +
        `Project type: ${data.get('type') || ''}\n\n` +
        `${data.get('message') || ''}`
      );
      window.location.href = `mailto:hello@yourdomain.com?subject=${subject}&body=${body}`;
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
})();
