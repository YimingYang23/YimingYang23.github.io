(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  // One shared tracking image per production page. Local previews never count.
  const counter = document.querySelector('[data-counter-src]');
  if (counter && location.hostname === 'yimingyang23.github.io') counter.src = counter.dataset.counterSrc;
  const t = (en, cn) => zh ? cn : en;
  document.querySelector('.publication-tools').hidden = false;
  const papers = [...document.querySelectorAll('.paper')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#paper-search');
  const selectedButton = document.querySelector('#selected-papers');
  let selectedOnly = false;
  let topic = 'All';
  function filter() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    papers.forEach(paper => {
      const match = (!selectedOnly || paper.dataset.selected === 'true') && (topic === 'All' || paper.dataset.topic === topic) && paper.textContent.toLocaleLowerCase().includes(query);
      paper.hidden = !match;
      if (match) count++;
    });
    document.querySelector('#result-count').textContent = zh ? `${count} 篇论文` : `${count} ${count === 1 ? 'paper' : 'papers'}`;
    document.querySelector('#empty-results').hidden = count !== 0;
  }
  filters.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.filter;
    filters.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    filter();
  }));
  search.addEventListener('input', filter);
  selectedButton.addEventListener('click', () => {
    selectedOnly = !selectedOnly;
    selectedButton.setAttribute('aria-pressed', String(selectedOnly));
    filter();
  });
  const copy = document.querySelector('#copy-citation');
  let toastTimer;
  copy.addEventListener('click', async () => {
    const toast = document.querySelector('#toast');
    try {
      await navigator.clipboard.writeText(document.querySelector('#copo-bib').textContent);
      toast.textContent = t('Citation copied', '引用已复制');
    } catch (_) {
      toast.textContent = t('Please select the citation text or download the .bib file.', '请选中引用文本复制，或下载 .bib 文件。');
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  });
  const demoData = JSON.parse(document.querySelector('#demo-data').textContent);
  const tabs = [...document.querySelectorAll('.demo-tabs [role="tab"]')];
  const panels = [...document.querySelectorAll('.demo-panel')];
  function selectTab(tab) {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !active;
      if (!active) panel.querySelector('video').pause();
    });
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index + tabs.length - 1) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); selectTab(next); next.focus(); }
    });
  });
  document.querySelectorAll('[data-demo]').forEach(link => link.addEventListener('click', () => {
    selectTab(document.getElementById('tab-' + link.dataset.demo));
  }));
  const film = document.querySelector('#video-agentic');
  const editions = document.querySelectorAll('[data-film]');
  const chapters = document.querySelector('.film-chapters');
  let pendingSeek = null;
  film.addEventListener('loadedmetadata', () => {
    if (pendingSeek !== null) {
      film.currentTime = pendingSeek;
      pendingSeek = null;
    }
  });
  const highlights = {
    en: [
      [0, 'Braking distance'], [56.5833, 'Camera and LiDAR'],
      [108.2083, 'Mapping lane connections'], [248.6667, 'Generating alternatives'],
      [276.625, 'Checking the driving plan'], [351, 'Choosing a trajectory'],
      [420.5833, 'When slowing down helps']
    ],
    zh: [
      [0, '驾驶场景与任务'], [129.62, '用拓扑推理描述场景'],
      [421.96, 'DriveHarness 的工作流程'], [509.79, '生成候选轨迹'],
      [660.62, '碰撞与安全距离检查'], [964.25, '学习如何给轨迹打分'],
      [1212.96, '真实驾驶场景演示']
    ]
  };
  function renderChapters(lang) {
    chapters.lang = lang;
    chapters.replaceChildren(...highlights[lang].map(([start, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      const time = document.createElement('span');
      time.textContent = [Math.floor(start / 60), Math.floor(start % 60)]
        .map(part => String(part).padStart(2, '0')).join(':');
      button.append(time, label);
      button.addEventListener('click', () => {
        if (film.readyState === 0) pendingSeek = start;
        else film.currentTime = start;
        film.play().catch(() => {});
      });
      return button;
    }));
    updateChapter();
  }
  function updateChapter() {
    const active = highlights[chapters.lang].filter(([start]) => start <= film.currentTime).length - 1;
    Array.from(chapters.children).forEach((button, i) => {
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  renderChapters(zh ? 'zh' : 'en');
  film.addEventListener('timeupdate', updateChapter);
  editions.forEach(option => option.addEventListener('click', () => {
    if (option.getAttribute('aria-pressed') === 'true') return;
    film.pause();
    pendingSeek = null;
    const lang = option.dataset.film;
    const base = 'assets/demos/agentic-' + lang;
    film.lang = option.lang;
    film.poster = base + '.webp';
    film.src = base + '.mp4';
    film.load();
    document.querySelector('#panel-agentic .open-video').href = film.src;
    editions.forEach(button => button.setAttribute('aria-pressed', String(button === option)));
    renderChapters(lang);
  }));
  panels.forEach(panel => {
    const video = panel.querySelector('video');
    const buttons = [...panel.querySelectorAll('[data-scene]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.scene);
      const item = demoData[panel.dataset.project][index];
      video.pause();
      video.poster = item.poster;
      video.querySelector('source').src = item.src;
      video.load();
      video.play().catch(() => {});
      panel.querySelector('.open-video').href = item.src;
      const label = zh ? item.label.replace('Scene', '场景') : item.label;
      panel.querySelector('.scene-status').textContent = `${label} · ${index + 1} / ${buttons.length}`;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    }));
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) panels.forEach(panel => panel.querySelector('video').pause());
  });
  document.querySelectorAll('.language-switch a').forEach(link => link.addEventListener('click', () => {
    link.href = link.pathname + location.hash;
  }));
})();
