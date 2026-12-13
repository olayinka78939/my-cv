'use strict';

(function () {
  const THEME_KEY = 'olayinka_portfolio_theme';
  let cvState = null;

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }

    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(THEME_KEY, next);
      });
    }
  }

  function initNavigation() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    const links = document.querySelectorAll('.nav-link');

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      links.forEach((link) => {
        link.addEventListener('click', () => {
          menu.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const onScroll = () => {
      const y = window.scrollY + 140;
      let activeId = '';
      for (const sec of sections) {
        if (y >= sec.offsetTop) {
          activeId = sec.id;
        }
      }
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function renderProfileAndMetrics(data) {
    const kpiStrip = document.getElementById('kpiStrip');
    kpiStrip.innerHTML = '';
    data.metrics.forEach((m) => {
      const box = createEl('div', 'kpi-box');
      box.appendChild(createEl('strong', '', m.value));
      box.appendChild(createEl('span', '', m.label));
      kpiStrip.appendChild(box);
    });

    const aboutProse = document.getElementById('aboutProse');
    aboutProse.innerHTML = '';
    data.profile.summary.forEach((paragraph) => {
      aboutProse.appendChild(createEl('p', '', paragraph));
    });
  }

  function renderCompetencies(competencies) {
    const grid = document.getElementById('competenciesGrid');
    grid.innerHTML = '';

    competencies.forEach((item) => {
      const card = createEl('article', 'glass-card comp-card reveal visible');
      const top = createEl('div', 'comp-top');
      top.appendChild(createEl('h3', '', item.title));
      top.appendChild(createEl('span', 'pill-badge', item.badge));
      card.appendChild(top);
      card.appendChild(createEl('p', '', item.summary));

      const tags = createEl('div', 'tag-list');
      item.tags.forEach((tag) => tags.appendChild(createEl('span', 'tag', tag)));
      card.appendChild(tags);
      grid.appendChild(card);
    });
  }

  function renderTimeline(items, filter = 'all') {
    const container = document.getElementById('timelineList');
    container.innerHTML = '';

    const filtered = filter === 'all' ? items : items.filter((item) => item.category === filter);

    filtered.forEach((item) => {
      const card = createEl('article', 'glass-card timeline-card reveal visible');

      const meta = createEl('div', 'timeline-meta');
      meta.appendChild(createEl('span', 'timeline-period', item.period));
      meta.appendChild(createEl('span', 'pill-badge', item.category.toUpperCase()));
      card.appendChild(meta);

      card.appendChild(createEl('h3', '', item.role));
      card.appendChild(createEl('p', 'timeline-org', `${item.organisation} • ${item.location}`));
      card.appendChild(createEl('p', 'timeline-overview', item.overview));

      const cols = createEl('div', 'timeline-columns');

      if (item.highlights && item.highlights.length) {
        const hlWrap = createEl('div');
        hlWrap.appendChild(createEl('h4', 'timeline-subhead', 'Key Responsibilities & Focus'));
        const list = createEl('ul', 'check-list');
        item.highlights.forEach((entry) => list.appendChild(createEl('li', '', entry)));
        hlWrap.appendChild(list);
        cols.appendChild(hlWrap);
      }

      if (item.impacts && item.impacts.length) {
        const impWrap = createEl('div');
        impWrap.appendChild(createEl('h4', 'timeline-subhead', 'Measurable Impact'));
        const impGrid = createEl('div', 'impact-badges');
        item.impacts.forEach((imp) => impGrid.appendChild(createEl('div', 'impact-item', imp)));
        impWrap.appendChild(impGrid);
        cols.appendChild(impWrap);
      }

      card.appendChild(cols);

      if (item.stack && item.stack.length) {
        const tags = createEl('div', 'tag-list');
        item.stack.forEach((s) => tags.appendChild(createEl('span', 'tag', s)));
        card.appendChild(tags);
      }

      container.appendChild(card);
    });
  }

  function openShowcaseModal(project) {
    const modal = document.getElementById('showcaseModal');
    document.getElementById('modalMetric').textContent = project.metric;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalSubtitle').textContent = project.subtitle;
    document.getElementById('modalSummary').textContent = project.summary;

    const list = document.getElementById('modalList');
    list.innerHTML = '';
    project.architecture.forEach((point) => list.appendChild(createEl('li', '', point)));

    const tags = document.getElementById('modalTags');
    tags.innerHTML = '';
    project.tags.forEach((t) => tags.appendChild(createEl('span', 'tag', t)));

    modal.hidden = false;
  }

  function renderShowcase(showcases, filter = 'all') {
    const grid = document.getElementById('showcaseGrid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? showcases : showcases.filter((s) => s.category === filter);

    filtered.forEach((project) => {
      const card = createEl('article', 'glass-card showcase-card reveal visible');
      card.appendChild(createEl('span', 'showcase-metric', project.metric));
      card.appendChild(createEl('h3', '', project.title));
      card.appendChild(createEl('p', 'showcase-subtitle', project.subtitle));
      card.appendChild(createEl('p', '', project.summary));

      const tags = createEl('div', 'tag-list');
      project.tags.forEach((t) => tags.appendChild(createEl('span', 'tag', t)));
      card.appendChild(tags);

      const btn = createEl('button', 'btn btn-glass btn-sm', 'Inspect Architecture');
      btn.type = 'button';
      btn.addEventListener('click', () => openShowcaseModal(project));
      card.appendChild(btn);

      grid.appendChild(card);
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-timeline-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-timeline-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (cvState) {
          renderTimeline(cvState.timeline, btn.getAttribute('data-timeline-filter'));
        }
      });
    });

    document.querySelectorAll('[data-showcase-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-showcase-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (cvState) {
          renderShowcase(cvState.showcases, btn.getAttribute('data-showcase-filter'));
        }
      });
    });
  }

  function initModal() {
    const modal = document.getElementById('showcaseModal');
    const closeBtn = document.getElementById('modalCloseBtn');

    closeBtn.addEventListener('click', () => {
      modal.hidden = true;
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.hidden = true;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        modal.hidden = true;
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('contactStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.className = 'form-status';
      status.textContent = 'Sending...';
      submitBtn.disabled = true;

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim()
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not send message.');
        }
        status.className = 'form-status is-success';
        status.textContent = data.message;
        form.reset();
      } catch (err) {
        status.className = 'form-status is-error';
        status.textContent = err.message;
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  async function loadPortfolioData() {
    try {
      const res = await fetch('/api/cv');
      if (!res.ok) throw new Error('Failed to load CV data');
      cvState = await res.json();
      renderProfileAndMetrics(cvState);
      renderCompetencies(cvState.competencies);
      renderTimeline(cvState.timeline, 'all');
      renderShowcase(cvState.showcases, 'all');
    } catch (err) {
      console.error(err);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('footerYear').textContent = String(new Date().getFullYear());
    document.getElementById('printCvBtn').addEventListener('click', () => window.print());

    initTheme();
    initNavigation();
    initRevealObserver();
    initFilters();
    initModal();
    initContactForm();
    loadPortfolioData();
  });
})();
