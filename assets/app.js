(() => {
  const data = window.PORTFOLIO;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);

  let projectView = "executive";
  let activeSymptom = data.symptoms[0].id;

  const setProfile = () => {
    $$('[data-name]').forEach(el => { el.textContent = data.profile.name; });
    const statement = $('[data-statement]');
    if (statement) statement.textContent = data.profile.statement;
    $$('[data-email]').forEach(el => { el.href = `mailto:${data.profile.email}`; });
    $$('[data-github]').forEach(el => { el.href = data.profile.github; });
    $$('[data-linkedin]').forEach(el => { el.href = data.profile.linkedin; });
    $('#year').textContent = new Date().getFullYear();
  };

  const renderProof = () => {
    $('[data-proof]').innerHTML = data.proof.map(item => `
      <div class="proof-item"><b>${escapeHTML(item.value)}</b><span>${escapeHTML(item.label)}</span></div>
    `).join('');
  };

  const renderSymptoms = () => {
    $('[data-symptoms]').innerHTML = data.symptoms.map(item => `
      <button class="symptom-button ${item.id === activeSymptom ? 'active' : ''}" type="button" role="tab" aria-selected="${item.id === activeSymptom}" data-symptom="${item.id}">
        <span>${item.number}</span><b>${escapeHTML(item.short)}</b><span>→</span>
      </button>
    `).join('');
    $$('[data-symptom]').forEach(button => button.addEventListener('click', () => {
      activeSymptom = button.dataset.symptom;
      renderSymptoms();
      renderDiagnostic(true);
    }));
  };

  const renderDiagnostic = (focus = false) => {
    const item = data.symptoms.find(symptom => symptom.id === activeSymptom);
    const result = $('[data-diagnostic-result]');
    result.innerHTML = `
      <p class="result-kicker">TRACE ${escapeHTML(item.number)} / LIKELY ENGAGEMENT</p>
      <p class="result-signal">${escapeHTML(item.signal)}</p>
      <div class="result-grid">
        <div class="result-block"><small>WHAT I TRACE</small><p>${escapeHTML(item.trace)}</p></div>
        <div class="result-block"><small>HOW I RESPOND</small><p>${escapeHTML(item.response)}</p></div>
        <div class="result-block"><small>RELATED EVIDENCE</small><div class="evidence-chips">${item.evidence.map(e => `<span>${escapeHTML(e)}</span>`).join('')}</div></div>
        <div class="result-block"><small>A USEFUL FIRST STEP</small><p>A focused diagnostic that defines the failure, evidence and smallest useful intervention.</p></div>
      </div>
      <a class="result-link" href="#${escapeHTML(item.project)}">Open related case evidence ↓</a>
    `;
    if (focus) result.focus({ preventScroll: true });
  };

  const renderMethod = () => {
    $('[data-method]').innerHTML = data.method.map(item => `
      <article class="method-step"><span class="num">${escapeHTML(item.number)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>
    `).join('');
  };

  const projectDetail = project => {
    if (projectView === 'technical') {
      return `
        <div class="detail-block"><small>ARCHITECTURE</small><p>${escapeHTML(project.technical.architecture)}</p></div>
        <div class="detail-block"><small>DESIGN DECISIONS</small><p>${escapeHTML(project.technical.decisions)}</p></div>
        <div class="detail-block"><small>TECHNOLOGY</small><div class="stack">${project.technical.stack.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div></div>
        ${project.diagram ? `<figure class="project-diagram"><div class="diagram-scroll"><img src="${escapeHTML(project.diagram.src)}" alt="${escapeHTML(project.diagram.alt)}" loading="lazy" decoding="async"></div><figcaption><a href="${escapeHTML(project.diagram.src)}" target="_blank" rel="noreferrer">Open the diagram full size ↗</a></figcaption></figure>` : ''}
      `;
    }
    return `
      <div class="detail-block"><small>THE PROBLEM</small><p>${escapeHTML(project.executive.problem)}</p></div>
      <div class="detail-block"><small>MY INTERVENTION</small><p>${escapeHTML(project.executive.intervention)}</p></div>
      <div class="detail-block"><small>OPERATIONAL VALUE</small><p>${escapeHTML(project.executive.value)}</p></div>
    `;
  };

  const renderProjects = () => {
    $('[data-projects]').innerHTML = data.projects.map((project, index) => `
      <article class="project ${index === 0 ? 'open' : ''}" id="${escapeHTML(project.slug)}">
        <button class="project-summary" type="button" aria-expanded="${index === 0}" data-project-toggle>
          <span class="project-number">${escapeHTML(project.number)}</span>
          <b class="project-title">${escapeHTML(project.title)}</b>
          <span class="project-sector">${escapeHTML(project.sector)}</span>
          <span class="project-toggle" aria-hidden="true">+</span>
        </button>
        <div class="project-detail"><div class="project-detail-inner"><div class="detail-grid">
          ${projectDetail(project)}
          ${project.links.length ? `<div class="project-links">${project.links.map(link => `<a href="${escapeHTML(link.url)}" target="_blank" rel="noreferrer">${escapeHTML(link.label)} ↗</a>`).join('')}</div>` : ''}
        </div></div></div>
      </article>
    `).join('');
    $$('[data-project-toggle]').forEach(button => button.addEventListener('click', () => {
      const project = button.closest('.project');
      const isOpen = project.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    }));
  };

  const setupViewSwitch = () => {
    $$('[data-view]').forEach(button => button.addEventListener('click', () => {
      projectView = button.dataset.view;
      $$('[data-view]').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      $('[data-view-note]').textContent = projectView === 'executive'
        ? 'Business problem, intervention and operational value.'
        : 'Architecture, design decisions and technology.';
      const openSlugs = $$('.project.open').map(item => item.id);
      renderProjects();
      $$('.project').forEach((item, index) => {
        const shouldOpen = openSlugs.includes(item.id) || (!openSlugs.length && index === 0);
        item.classList.toggle('open', shouldOpen);
        $('[data-project-toggle]', item).setAttribute('aria-expanded', String(shouldOpen));
      });
    }));
  };

  const renderExperience = () => {
    $('[data-experience]').innerHTML = data.experience.map(item => `
      <article class="career-item reveal"><span class="career-period">${escapeHTML(item.period)}</span><div><h3>${escapeHTML(item.organization)}</h3><p class="career-role">${escapeHTML(item.role)}</p><p class="career-summary">${escapeHTML(item.summary)}</p></div></article>
    `).join('');
  };

  const renderCredentials = () => {
    const root = $('[data-credentials]');
    const credentials = data.credentials;
    if (!root || !credentials) return;
    const prep = $('[data-credentials-prep]');
    if (prep && credentials.inPreparation) {
      const p = credentials.inPreparation;
      prep.innerHTML = `<small>${escapeHTML(p.issuer)}</small><b>${escapeHTML(p.name)}</b><span>${escapeHTML(p.note)}</span>`;
    }
    const titles = Object.fromEntries(data.projects.map(project => [project.slug, project.title]));
    const credential = item => {
      const body = `<b>${escapeHTML(item.name)}</b><span>${escapeHTML(item.issuer)} · ${escapeHTML(item.date)}</span>`;
      return item.url
        ? `<li><a class="credential-link" href="${escapeHTML(item.url)}" target="_blank" rel="noreferrer">${body}<i aria-hidden="true">Verify ↗</i></a></li>`
        : `<li><div class="credential-link record">${body}</div></li>`;
    };
    root.innerHTML = credentials.domains.map(domain => `
      <div class="credential-row" role="row">
        <h3 role="cell">${escapeHTML(domain.title)}</h3>
        <div role="cell" data-label="Credentials"><ul class="credential-list">${domain.credentials.map(credential).join('')}</ul></div>
        <div role="cell" data-label="Built evidence">${domain.evidence.length
          ? `<ul class="evidence-list">${domain.evidence.map(slug => `<li><a href="#${escapeHTML(slug)}" data-evidence="${escapeHTML(slug)}">${escapeHTML(titles[slug] || slug)} →</a></li>`).join('')}</ul>`
          : '<span class="evidence-none">—</span>'}</div>
      </div>`).join('');
    $$('[data-evidence]').forEach(link => link.addEventListener('click', () => {
      const project = document.getElementById(link.dataset.evidence);
      if (!project) return;
      project.classList.add('open');
      $('[data-project-toggle]', project).setAttribute('aria-expanded', 'true');
    }));
    const link = $('[data-credly-link]');
    if (link && credentials.profileUrl) link.href = credentials.profileUrl;
  };

  const setupTheme = () => {
    const saved = localStorage.getItem('edm-theme');
    if (saved) document.documentElement.dataset.theme = saved;
    $('[data-theme-toggle]').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('edm-theme', next);
    });
  };

  const setupBrief = () => {
    $('[data-brief-form]').addEventListener('submit', event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const problem = form.get('problem');
      const stage = form.get('stage');
      const context = form.get('context') || 'I will provide more context when we speak.';
      if (!problem || !stage) return event.currentTarget.reportValidity();
      const subject = `Consulting inquiry: ${problem}`;
      const body = `Hello Eric,\n\nThe problem: ${problem}\nCurrent stage: ${stage}\nContext: ${context}\n\nI would like to discuss a focused diagnostic and possible next step.\n`;
      window.location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  };

  const setupReveal = () => {
    if (!('IntersectionObserver' in window)) return $$('.reveal').forEach(el => el.classList.add('visible'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .09 });
    $$('.reveal').forEach(el => observer.observe(el));
  };

  setProfile();
  renderProof();
  renderSymptoms();
  renderDiagnostic();
  renderMethod();
  renderProjects();
  renderCredentials();
  renderExperience();
  setupViewSwitch();
  setupTheme();
  setupBrief();
  setupReveal();
})();
