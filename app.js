/* تشغيل الشاشات: الكفر، الرئيسية، القسم، المنتج، البورد، والتنقل بينهم (الماب والمسار في map.js) */
(function () {
  const $ = (s) => document.querySelector(s);
  const icon = (name) => `assets/icons/icon-${name}.svg`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const screens = ['intro', 'splash', 'home', 'section', 'item', 'board', 'map', 'route'];
  const sec = (id) => SECTIONS.find((x) => x.id === id);
  // data-layer = اسم الطبقة لما الشاشة تتصدّر لـFigma (ما بيأثرش على شكل الأبليكيشن)
  const goBtn = (secId, layer = 'go') => `<button class="btn-go" data-go="${secId}" data-layer="${layer}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
      وديني هناك</button>`;
  function wireGo(root) {
    root.querySelectorAll('[data-go]').forEach((b) =>
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); location.hash = '#route/' + b.dataset.go; }));
  }

  function show(name) {
    screens.forEach((s) => { $('#screen-' + s).hidden = s !== name; });
    $('#tabbar').hidden = name === 'intro' || name === 'splash';
  }
  function setTab(tab) {
    document.querySelectorAll('.tabbar a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- Home ---------- */
  function tile(s) {
    return `<a class="tile" href="#section/${s.id}" data-layer="tile-${s.id}">
      <span class="num floor-${s.floor}" title="${FLOORS[s.floor].ar}">${s.num}</span>
      <img src="${icon(s.icon)}" alt="">
      ${esc(s.ar)}<span class="en">${esc(s.en)}</span></a>`;
  }
  // البحث يتجاهل الفرق بين أ/إ/آ/ا و ة/ه و ى/ي
  const norm = (t) => String(t).toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
  function renderHome(q) {
    q = norm(q || '');
    const list = SECTIONS.filter((s) => !q ||
      [s.ar, s.en].concat(s.items.flatMap((i) => [i.ar, i.en])).some((t) => norm(t).includes(q)));
    $('#sections-grid').innerHTML = list.map(tile).join('');
    $('#search-empty').hidden = list.length > 0;
  }
  $('#search').addEventListener('input', (e) => renderHome(e.target.value));
  $('#open-map').addEventListener('click', () => { location.hash = '#map'; });

  /* ---------- Section ---------- */
  function photo(item) {
    // لو الصورة موجودة تظهر، لو مش موجودة يظهر مستطيل رمادي عليه الأيقونة وكلمة "صورة"
    return `<div class="photo ph" data-src="${esc(item.photo || '')}"><img src="${icon(item.icon)}" alt="">صورة</div>`;
  }
  function loadPhotos(root) {
    root.querySelectorAll('.ph[data-src]').forEach((box) => {
      const src = box.dataset.src; if (!src) return;
      const im = new Image();
      im.onload = () => { im.className = 'photo'; im.alt = ''; box.replaceWith(im); };
      im.src = src;
    });
  }
  function renderSection(id) {
    const s = SECTIONS.find((x) => x.id === id);
    if (!s) { location.hash = '#home'; return; }
    const f = FLOORS[s.floor];
    $('#sec-top').innerHTML = `${esc(s.ar)}<span class="en">${esc(s.en)}</span>`;
    const cards = s.items.map((it) => `
      <article class="card" data-item="#item/${s.id}/${it.id}" data-layer="card-${it.id}" tabindex="0">
        ${photo(it)}
        <div class="card-body">
          <h3 class="card-title">${esc(it.ar)}<span class="en">${esc(it.en)}</span></h3>
          <p class="card-text">${esc(it.short)}</p>
          ${goBtn(s.id, 'go-' + it.id)}
        </div>
      </article>`).join('');
    const body = $('#section-body');
    body.innerHTML = `
      <div class="sec-head">
        <div class="sec-icon"><img src="${icon(s.icon)}" alt=""></div>
        <div>
          <h1 class="sec-name">${esc(s.ar)}<span class="en">${esc(s.en)}</span></h1>
          <span class="chip floor-${s.floor}"><b>${s.num}</b>${f.ar} · ${f.en}</span>
        </div>
      </div>
      ${s.about ? `<p class="sec-about">${esc(s.about)}</p>` : ''}
      ${cards}`;
    body.scrollTop = 0;
    loadPhotos(body);
    wireGo(body);
    body.querySelectorAll('[data-item]').forEach((c) => {
      const open = () => { location.hash = c.dataset.item; };
      c.addEventListener('click', open);
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
  }

  /* ---------- Item ---------- */
  function renderItem(secId, itemId) {
    const s = sec(secId), it = s && s.items.find((i) => i.id === itemId);
    if (!it) { location.hash = '#home'; return; }
    const f = FLOORS[s.floor];
    $('#item-top').innerHTML = `${esc(s.ar)}<span class="en">${esc(s.en)}</span>`;
    const body = $('#item-body');
    body.innerHTML = `
      ${photo(it)}
      <h1 class="item-name">${esc(it.ar)}<span class="en">${esc(it.en)}</span></h1>
      <a class="chip floor-${s.floor}" href="#section/${s.id}"><b>${s.num}</b>${esc(s.ar)} · ${f.ar}</a>
      <p class="item-text">${esc(it.long)}</p>
      ${goBtn(s.id)}`;
    body.scrollTop = 0;
    loadPhotos(body);
    wireGo(body);
  }

  /* ---------- Board ---------- */
  // صورة المجسم مقصوصة لكل لوحة (من غير ما الصورة نفسها تتغير)، وعليها دبابيس بأرقام الأقسام
  function renderBoard() {
    const [IW, IH] = BOARD.size;
    $('#board-views').innerHTML = BOARD.views.map((v) => {
      const [cx, cy, cw, ch] = v.crop;
      const pins = v.pins.map((p, i) => {
        const s = sec(p.id);
        const left = ((p.at[0] - cx) / cw) * 100, top = ((p.at[1] - cy) / ch) * 100;
        return `<button class="pin floor-${s.floor}" data-layer="pin-${v.id}-${i}" style="left:${left}%;top:${top}%;animation-delay:${0.15 + i * 0.08}s"
          data-pin="${v.id}:${i}" aria-label="${esc(s.ar)}">${s.num}</button>`;
      }).join('');
      return `<figure class="bview">
        <figcaption>${esc(v.ar)}<span class="en">${esc(v.en)}</span></figcaption>
        <div class="bcrop" style="aspect-ratio:${cw} / ${ch}">
          <img src="${BOARD.image}" alt="" style="width:${(IW / cw) * 100}%;left:${(-cx / cw) * 100}%;top:${(-cy / ch) * 100}%">
          ${pins}
        </div>
      </figure>`;
    }).join('');
    document.querySelectorAll('#board-views [data-pin]').forEach((b) => b.addEventListener('click', () => {
      const [vid, i] = b.dataset.pin.split(':');
      openSheet(BOARD.views.find((v) => v.id === vid).pins[+i], b);
    }));
  }

  /* اللوحة اللي بتطلع من تحت */
  function openSheet(pin, btn) {
    const s = sec(pin.id), f = FLOORS[s.floor];
    document.querySelectorAll('.pin.on').forEach((p) => p.classList.remove('on'));
    btn.classList.add('on');
    $('#sheet').innerHTML = `
      <span class="sheet-grip"></span>
      <button class="sheet-x" data-layer="sheet-close" aria-label="قفل"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="sheet-head">
        <div class="sec-icon"><img src="${icon(s.icon)}" alt=""></div>
        <div>
          <h2 class="sec-name">${esc(s.ar)}<span class="en">${esc(s.en)}</span></h2>
          <span class="chip floor-${s.floor}"><b>${s.num}</b>${f.ar} · ${f.en}</span>
        </div>
      </div>
      ${pin.note ? `<p class="sheet-note">${esc(pin.note)}</p>` : ''}
      <div class="sheet-btns">
        ${goBtn(s.id, 'sheet-go')}
        <a class="btn-line" data-layer="sheet-open" href="#section/${s.id}">افتح القسم</a>
      </div>`;
    wireGo($('#sheet'));
    $('#sheet').querySelector('.sheet-x').addEventListener('click', closeSheet);
    $('#sheet-back').hidden = false; $('#sheet').hidden = false;
    void $('#sheet').offsetHeight; // عشان الحركة تشتغل
    $('#sheet').classList.add('open'); $('#sheet-back').classList.add('open');
  }
  function closeSheet() {
    $('#sheet').classList.remove('open'); $('#sheet-back').classList.remove('open');
    $('#sheet').hidden = true; $('#sheet-back').hidden = true;
    document.querySelectorAll('.pin.on').forEach((p) => p.classList.remove('on'));
  }
  $('#sheet-back').addEventListener('click', closeSheet);
  renderBoard();

  document.querySelectorAll('[data-back]').forEach((b) =>
    b.addEventListener('click', () => { if (history.length > 1) history.back(); else location.hash = '#home'; }));

  /* ---------- التنقل ---------- */
  function route() {
    const h = location.hash.replace('#', '') || 'intro';
    const [page, id] = h.split('/');
    if (page !== 'route') MapView.stop();
    closeSheet();
    if (page === 'intro' || page === 'splash') show(page);
    else if (page === 'section') { renderSection(id); show('section'); setTab('home'); }
    else if (page === 'item') { renderItem(id, h.split('/')[2]); show('item'); setTab('home'); }
    else if (page === 'board') { show('board'); setTab('board'); }
    else if (page === 'map') { MapView.renderMap(); show('map'); setTab('map'); }
    else if (page === 'route') { show('route'); setTab('map'); MapView.renderRoute(id, h.split('/')[2]); }
    else { show('home'); setTab('home'); }
  }
  window.addEventListener('hashchange', route);

  renderHome();
  // الترتيب: صفحة التعريف ← الكفر ("ابدأ") ← الرئيسية
  route();
})();
