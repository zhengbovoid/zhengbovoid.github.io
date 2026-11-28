(function () {
  const CATALOG = window.STORE_CATALOG || { apps: [], upcoming: [] };
  const STORAGE_THEME = 'void_store_theme_v1';

  const heroStats = document.getElementById('hero-stats');
  const categoryBar = document.getElementById('category-bar');
  const appsGrid = document.getElementById('apps-grid');
  const liveCount = document.getElementById('live-count');
  const labGrid = document.getElementById('lab-grid');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const shareStoreBtn = document.getElementById('share-store-btn');
  const toastEl = document.getElementById('toast');

  let activeCategory = '全部';
  let toastTimer = null;

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function copyLink(url, msg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(
        () => showToast(msg),
        () => fallbackCopy(url, msg)
      );
    } else {
      fallbackCopy(url, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch {
      showToast('请从浏览器地址栏复制链接');
    }
    document.body.removeChild(ta);
  }

  function initTheme() {
    let saved = '';
    try {
      saved = localStorage.getItem(STORAGE_THEME) || '';
    } catch {
      saved = '';
    }
    if (!saved) {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      saved = prefersDark ? 'dark' : 'light';
    }
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = theme === 'dark' ? '#0C0D10' : '#F5F5F7';
    }
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore storage failures
    }
  }

  function renderStats() {
    const categories = new Set(CATALOG.apps.map((a) => a.category));
    heroStats.innerHTML = `
      <span class="stat-chip">${CATALOG.apps.length} 款已上线</span>
      <span class="stat-chip">${categories.size} 个分类</span>
      <span class="stat-chip">免安装 · 手机直开</span>
    `;
  }

  function renderCategories() {
    const cats = ['全部', ...Array.from(new Set(CATALOG.apps.map((a) => a.category)))];
    categoryBar.innerHTML = cats
      .map(
        (c) =>
          `<button class="cat-pill ${c === activeCategory ? 'active' : ''}" data-cat="${esc(c)}" type="button">${esc(c)}</button>`
      )
      .join('');
  }

  function renderApps() {
    const list =
      activeCategory === '全部'
        ? CATALOG.apps
        : CATALOG.apps.filter((a) => a.category === activeCategory);

    liveCount.textContent = `${list.length} 款`;
    appsGrid.innerHTML = list
      .map(
        (app) => `
        <article class="app-card">
          <div class="app-card-top">
            <div class="app-icon-box" aria-hidden="true">${app.iconSvg}</div>
            <div class="app-header-info">
              <div class="app-cat-tag">${esc(app.category)}</div>
              <h3 class="app-name">${esc(app.name)}</h3>
              <p class="app-tagline">${esc(app.tagline)}</p>
            </div>
            <a class="open-cta" href="${esc(app.url)}">打开</a>
          </div>
          <p class="app-desc">${esc(app.description)}</p>
          <div class="feature-pills">
            ${(app.features || []).map((f) => `<span class="feature-pill">${esc(f)}</span>`).join('')}
          </div>
          <div class="app-card-foot">
            <span class="stack-badge">${esc(app.stack)}</span>
            <div class="foot-actions">
              <button class="foot-link" data-share-url="${esc(app.url)}" data-share-name="${esc(app.name)}" type="button">复制链接</button>
              <a class="foot-link" href="${esc(app.repo)}" target="_blank" rel="noopener">GitHub 源码 ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderLab() {
    labGrid.innerHTML = (CATALOG.upcoming || [])
      .map(
        (item) => `
        <article class="lab-card">
          <div class="lab-emoji" aria-hidden="true">${esc(item.emoji)}</div>
          <div>
            <div class="lab-title-row">
              <span class="lab-title">${esc(item.name)}</span>
              <span class="soon-tag">筹备中</span>
            </div>
            <p class="lab-desc">${esc(item.desc)}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Events
  themeToggleBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  shareStoreBtn.addEventListener('click', () => {
    copyLink('https://zhengbovoid.github.io/', '已复制商店链接，直接发到微信即可！');
  });

  categoryBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategories();
    renderApps();
  });

  appsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-share-url]');
    if (!btn) return;
    copyLink(btn.dataset.shareUrl, `已复制「${btn.dataset.shareName}」链接！`);
  });

  initTheme();
  renderStats();
  renderCategories();
  renderApps();
  renderLab();
})();
