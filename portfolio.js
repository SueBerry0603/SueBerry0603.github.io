(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const menu = one('.nav-toggle');
  if (menu) {
    const show = open => {
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
    };
    menu.onclick = () => show(menu.getAttribute('aria-expanded') !== 'true');
    document.addEventListener('click', e => {
      if (!menu.contains(e.target)) show(false);
    });
    document.addEventListener('focusin', e => {
      if (!e.target.closest('.bar')) show(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        show(false);
        menu.focus();
      }
    });
  }

  const tabs = all('.types button');
  function pick(tab) {
    for (const item of tabs) {
      const selected = item === tab;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      item.setAttribute('aria-selected',String(selected));
      item.tabIndex = selected ? 0 : -1;
    }
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => pick(tab);
    tab.onkeydown = e => {
      const next = {Home:0, End:tabs.length-1, ArrowRight:i+1, ArrowLeft:i-1}[e.key];
      if (next == null) return;
      e.preventDefault();
      const item = tabs[(next + tabs.length) % tabs.length];
      pick(item);
      item.focus();
    };
  });

  const reader = one('.reading');
  if (reader) {
    // Browsers may ignore the download attribute between file URLs.
    // Only the offline reader loads this byte-identical, inline PDF.
    if (location.protocol === 'file:') {
      const local = document.createElement('script');
      local.src = 'assets/research/local-download.js';
      document.head.append(local);
    }
    const sheets = one('.sheets');
    const pages = all('[data-pdf-page]');
    const links = all('[data-sheet]');
    const turns = all('[data-read]');
    const mode = one('#text-mode');
    const sizes = [100, 100];
    let page = 1;
    let text = 0;

    const fromHash = () => pages.findIndex(p => '#'+p.id === location.hash) + 1;
    function showPage(n, move = true) {
      if (n < 1 || n > pages.length) return;
      page = n;
      pages.forEach((el, i) => {
        el.hidden = i+1 !== page;
        if (i+1 === page) links[i].setAttribute('aria-current','page');
        else links[i].removeAttribute('aria-current');
      });
      all('.pager').forEach(el => el.textContent = page + ' / ' + pages.length);
      turns.forEach(button => {
        const dest = page + Number(button.dataset.read);
        button.disabled = dest < 1 || dest > pages.length;
      });
      sheets.scrollLeft = 0;
      if (move) {
        const hash = '#' + pages[page-1].id;
        if (location.hash !== hash) {
          try { history.replaceState(null,'',hash); }
          catch { location.hash = hash; }
        }
        reader.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    function zoom(n) {
      const scale = Math.max(80, Math.min(text ? 180 : 240, n));
      sizes[text] = scale;
      sheets.style.setProperty('--scale',sizes[0]+'%');
      sheets.style.setProperty('--font-scale',sizes[1]/100);
      one('#actual-size').textContent = scale + '%';
      one('#zoom-out').disabled = scale <= 80;
      one('#zoom-in').disabled = scale >= (text ? 180 : 240);
    }
    links.forEach(a => a.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      showPage(Number(a.dataset.sheet));
    });
    turns.forEach(button => button.onclick = () => showPage(page + Number(button.dataset.read)));
    one('#zoom-out').onclick = () => zoom(sizes[text]-20);
    one('#zoom-in').onclick = () => zoom(sizes[text]+20);
    one('#actual-size').onclick = () => zoom(100);
    function setView(value) {
      text = value;
      mode.setAttribute('aria-pressed', String(!!text));
      mode.textContent = text ? '原版' : '文字版';
      reader.classList.toggle('as-text',!!text);
      zoom(sizes[text]);
    }
    mode.onclick = () => {
      setView(1-text);
      showPage(page);
    };
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        showPage(page + (e.key === 'ArrowRight' ? 1 : -1));
      }
    });
    window.addEventListener('hashchange', () => showPage(fromHash() || 1, !!fromHash()));
    setView(matchMedia('(max-width: 600px)').matches ? 1 : 0);
    showPage(fromHash() || 1,false);
    if (fromHash()) window.addEventListener('load', () => showPage(page), {once:true});
  }

  const fullscreen = one('#fullscreen');
  if (fullscreen) {
    const trial = document.body;
    const frame = one('iframe');
    const sync = () => {
      one('#fullscreen span').textContent = (document.fullscreenElement || trial.classList.contains('expanded')) ? '退出全屏' : '全屏';
      frame.focus();
    };
    fullscreen.onclick = async () => {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (trial.classList.contains('expanded')) trial.classList.remove('expanded');
      else {
        try { await trial.requestFullscreen(); }
        catch { trial.classList.add('expanded'); }
      }
      sync();
    };
    document.addEventListener('fullscreenchange',sync);
    frame.addEventListener('load', () => frame.focus());
  }
})();
