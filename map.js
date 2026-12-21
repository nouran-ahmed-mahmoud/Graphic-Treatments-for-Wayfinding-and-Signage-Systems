/* الماب والمسار — المرحلة 4
   - الماب مرسومة SVG من بيانات MAP في data.js
   - المسار بيتحسب بأقصر طريق (Dijkstra) على نقط الممرات بس
   - لو القسم في الدور الأول: المسار يروح للسلم أو المصعد، وبعدين الماب تتبدل وتكمل */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (n) => `assets/icons/icon-${n}.svg`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svc = (id) => SERVICES.find((s) => s.id === id);
  const sec = (id) => SECTIONS.find((s) => s.id === id);

  /* كل حاجة ممكن نروح لها: الأقسام + الخدمات */
  function place(floor, slot) {
    const id = MAP[floor][slot], s = sec(id) || svc(id);
    return { id, slot, floor, s, isSection: !!sec(id), ...MAP.slots[slot] };
  }
  function findTarget(key) {
    // key = اسم القسم (kitchen) ، أو خدمة ودورها (restroom-first)
    const m = key.match(/^(.*)-(ground|first)$/);
    const [id, fl] = m ? [m[1], m[2]] : [key, null];
    for (const floor of fl ? [fl] : ['ground', 'first']) {
      for (const slot in MAP[floor]) if (MAP[floor][slot] === id) return place(floor, slot);
    }
    return null;
  }
  const center = (r) => [r[0] + r[2] / 2, r[1] + r[3] / 2];

  /* ---------- أقصر طريق ---------- */
  const graph = {};
  MAP.edges.forEach(([a, b]) => {
    const d = Math.hypot(MAP.nodes[a][0] - MAP.nodes[b][0], MAP.nodes[a][1] - MAP.nodes[b][1]);
    (graph[a] = graph[a] || []).push([b, d]); (graph[b] = graph[b] || []).push([a, d]);
  });
  function shortest(from, to) {
    const dist = { [from]: 0 }, prev = {}, todo = new Set(Object.keys(MAP.nodes));
    while (todo.size) {
      let u = null;
      todo.forEach((n) => { if (dist[n] !== undefined && (u === null || dist[n] < dist[u])) u = n; });
      if (u === null || u === to) break;
      todo.delete(u);
      (graph[u] || []).forEach(([v, w]) => {
        if (dist[u] + w < (dist[v] ?? Infinity)) { dist[v] = dist[u] + w; prev[v] = u; }
      });
    }
    const path = [to];
    while (path[0] !== from) path.unshift(prev[path[0]]);
    return path.map((n) => MAP.nodes[n]);
  }
  /* مقطع المسار في دور واحد: من نقطة البداية لحد جوه المكان */
  // آخر نقطة: جوه المكان بخطوة بعد الباب، عشان النقطة المتحركة ما تغطيش الأيقونة
  function inward(t) {
    const c = center(t.rect), dx = c[0] - t.door[0], dy = c[1] - t.door[1], l = Math.hypot(dx, dy) || 1;
    return [t.door[0] + dx / l * 16, t.door[1] + dy / l * 16];
  }
  function leg(startPts, startNode, target, end) {
    return [...startPts, ...shortest(startNode, target.node), target.door, end || inward(target)];
  }
  function plan(target, via) {
    const gatePts = [MAP.gate, MAP.nodes.g];
    if (target.floor === 'ground') return [{ floor: 'ground', pts: leg(gatePts, 'g', target), target }];
    const core = place('ground', via === 'elevator' ? 'EL' : 'ST');
    const coreUp = place('first', core.slot);
    return [
      { floor: 'ground', pts: leg(gatePts, 'g', core, center(core.rect)), target: core },
      { floor: 'first', pts: [center(coreUp.rect), ...leg([coreUp.door], coreUp.node, target)], target }
    ];
  }

  /* ---------- رسم الدور ---------- */
  function floorSVG(floor, opts = {}) {
    const [W, H] = MAP.size, o = MAP.outline;
    let g = `<svg class="map-svg" viewBox="0 0 ${W} ${H}" xmlns="${NS}" role="img" aria-label="ماب ${FLOORS[floor].ar}">
      <rect id="floor-bg" x="${o[0]}" y="${o[1]}" width="${o[2]}" height="${o[3]}" class="m-corridor"/>`;
    for (const slot in MAP.slots) {
      const p = place(floor, slot), r = p.rect, [cx, cy] = center(r);
      const kind = p.isSection ? `m-sec m-${floor}` : 'm-svc';
      const hit = opts.tap && !['stairs', 'elevator'].includes(p.id);
      const key = p.isSection ? p.id : `${p.id}-${floor}`;
      const small = r[2] < 60;
      const isz = small ? 30 : 46;
      g += `<g id="area-${p.id}" class="m-area${hit ? ' m-hit' : ''}" ${hit ? `data-target="${key}" tabindex="0"` : ''}>
        <rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" class="${kind}"/>
        <image href="${icon(p.s.icon)}" x="${cx - isz / 2}" y="${cy - isz / 2 - (small ? 4 : 8)}" width="${isz}" height="${isz * 0.8}"/>
        <text x="${cx}" y="${cy + (small ? 22 : 30)}" class="m-label${small ? ' sm' : ''}">${esc(p.s.ar)}</text>
        ${p.isSection ? `<circle cx="${r[0] + 18}" cy="${r[1] + 18}" r="11" class="m-num m-${floor}"/><text x="${r[0] + 18}" y="${r[1] + 22}" class="m-num-t m-${floor}">${p.s.num}</text>` : ''}
      </g>`;
    }
    // الحيطة الخارجية + المدخل
    g += `<rect x="${o[0]}" y="${o[1]}" width="${o[2]}" height="${o[3]}" class="m-wall"/>`;
    if (floor === 'ground') {
      g += `<rect x="166" y="${o[1] + o[3] - 3}" width="28" height="6" class="m-corridor"/>
        <text x="180" y="${o[1] + o[3] + 22}" class="m-gate">GATE 2</text>
        <path d="M180 ${o[1] + o[3] + 4} l-6 8 h12 Z" class="m-gate-arrow"/>`;
    }
    g += `<text x="${o[0] + o[2] - 6}" y="${o[1] + o[3] + 22}" class="m-note">توزيع تصوري</text>`;
    g += `<g id="route-layer"></g></svg>`;
    return g;
  }

  function keyHTML(floor) {
    const rows = [];
    for (const slot in MAP.slots) {
      const p = place(floor, slot);
      rows.push(`<div class="key-row">
        ${p.isSection ? `<span class="num floor-${floor}">${p.s.num}</span>` : '<span class="num key-svc"></span>'}
        <img src="${icon(p.s.icon)}" alt=""><span>${esc(p.s.ar)}<span class="en">${esc(p.s.en)}</span></span></div>`);
    }
    return `<h3 class="key-h">المفتاح<span class="en">Key</span></h3>
      <div class="key-floors"><span><i class="sw floor-ground"></i>الدور الأرضي</span><span><i class="sw floor-first"></i>الدور الأول</span><span><i class="sw key-svc"></i>خدمات</span></div>
      <div class="key-grid">${rows.join('')}</div>`;
  }

  /* ---------- شاشة الماب ---------- */
  let mapFloor = 'ground';
  function renderMap(floor) {
    mapFloor = floor || mapFloor;
    document.querySelectorAll('#map-floors button').forEach((b) => b.classList.toggle('on', b.dataset.floor === mapFloor));
    document.getElementById('map-canvas').innerHTML = floorSVG(mapFloor, { tap: true });
    document.getElementById('map-key').innerHTML = keyHTML(mapFloor);
    document.querySelectorAll('#map-canvas [data-target]').forEach((el) => {
      const go = () => { location.hash = '#route/' + el.dataset.target; };
      el.addEventListener('click', go);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    });
  }
  document.querySelectorAll('#map-floors button').forEach((b) =>
    b.addEventListener('click', () => renderMap(b.dataset.floor)));

  /* ---------- شاشة المسار ---------- */
  let anim = null, timer = null;
  function stop() { cancelAnimationFrame(anim); clearTimeout(timer); }

  function steps(target, via) {
    const name = target.s.ar;
    const list = [{ floor: 'ground', t: 'ابدأ من GATE 2 وادخل في الممر اللي قدامك' }];
    if (target.floor === 'first') {
      const v = via === 'elevator' ? 'المصعد' : 'السلم';
      list.push({ floor: 'ground', t: `امشي لحد ${v}` });
      list.push({ floor: 'first', t: `اطلع ب${v} للدور الأول` });
    }
    list.push({ floor: target.floor, t: `كمّل في الممر لحد ${name}${target.isSection ? ` (رقم ${target.s.num})` : ''}` });
    list.push({ floor: target.floor, t: `وصلت! ${name} قدامك`, end: true });
    return list;
  }

  function drawLeg(svg, pts, onDone) {
    const layer = svg.querySelector('#route-layer');
    const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
    layer.innerHTML = `<path class="r-edge" d="${d}"/><path class="r-line" d="${d}"/>
      <circle class="r-start" cx="${pts[0][0]}" cy="${pts[0][1]}" r="5"/>
      <circle id="route-dot" class="r-dot" cx="${pts[0][0]}" cy="${pts[0][1]}" r="8"/>`;
    const edge = layer.querySelector('.r-edge'), line = layer.querySelector('.r-line'), dot = layer.querySelector('#route-dot');
    const L = line.getTotalLength(), dur = Math.max(1400, L * 5.5);
    [edge, line].forEach((p) => { p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const off = L * (1 - e);
      edge.style.strokeDashoffset = off; line.style.strokeDashoffset = off;
      const p = line.getPointAtLength(L * e); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      if (k < 1) anim = requestAnimationFrame(tick); else onDone && onDone();
    };
    anim = requestAnimationFrame(tick);
  }

  function renderRoute(key, via) {
    stop();
    const target = findTarget(key);
    const box = document.getElementById('route-body');
    if (!target) { location.hash = '#map'; return; }
    document.getElementById('route-title').innerHTML = `الطريق إلى ${esc(target.s.ar)}<span class="en">Route to ${esc(target.s.en)}</span>`;

    // الدور الأول: لازم تختار سلم ولا مصعد الأول
    if (target.floor === 'first' && !via) {
      box.innerHTML = `<div class="choose">
        <p class="choose-q">${esc(target.s.ar)} في <b>الدور الأول</b>. تحب تطلع بإيه؟</p>
        <a class="choose-btn" data-layer="choose-stairs" href="#route/${key}/stairs"><img src="${icon('stairs')}" alt="">السلم<span class="en">Stairs</span></a>
        <a class="choose-btn" data-layer="choose-elevator" href="#route/${key}/elevator"><img src="${icon('elevator')}" alt="">المصعد<span class="en">Elevator</span></a>
      </div>`;
      return;
    }

    const legs = plan(target, via), list = steps(target, via);
    current = legs;
    box.innerHTML = `
      <div class="route-floor" id="route-floor"></div>
      <div class="map-wrap" id="route-canvas"></div>
      <ol class="steps" id="route-steps">${list.map((s, i) => `<li data-i="${i}" data-floor="${s.floor}">${esc(s.t)}</li>`).join('')}</ol>
      <div class="route-btns">
        <button class="btn-go" id="route-again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4"/></svg>إعادة</button>
        ${target.isSection ? `<a class="btn-line" data-layer="route-open" href="#section/${target.id}">افتح القسم</a>` : ''}
      </div>`;
    document.getElementById('route-again').addEventListener('click', () => play(legs));
    play(legs);
  }
  let current = null;

  // الخطوات اللي في الدور الحالي تنور، واللي خلصت تبهت، ولما نوصل آخر خطوة تنور لوحدها
  function mark(floor, finished) {
    const items = [...document.querySelectorAll('#route-steps li')];
    items.forEach((li, i) => {
      const f = li.dataset.floor, last = i === items.length - 1;
      li.classList.toggle('done', finished ? !last : (floor === 'first' && f === 'ground'));
      li.classList.toggle('now', finished ? last : (f === floor && !last));
    });
  }
  // يرسم الدور بتاع المقطع ويعلّم المكان اللي رايحين له
  function showLeg(lg) {
    document.getElementById('route-floor').innerHTML =
      `<span class="chip floor-${lg.floor}">${FLOORS[lg.floor].ar} · ${FLOORS[lg.floor].en}</span>`;
    const canvas = document.getElementById('route-canvas');
    canvas.innerHTML = floorSVG(lg.floor);
    canvas.querySelector(`#area-${lg.target.id}`)?.classList.add('m-target');
    mark(lg.floor, false);
    return canvas;
  }
  function floorChange(canvas, lg) {
    const v = lg.target.id === 'elevator' ? 'المصعد' : 'السلم';
    canvas.insertAdjacentHTML('beforeend', `<div class="floor-change"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 11l7-7 7 7"/></svg>اطلع ب${v} للدور الأول</div>`);
  }

  function play(legs) {
    stop();
    let i = 0;
    const next = () => {
      const lg = legs[i], canvas = showLeg(lg);
      drawLeg(canvas.querySelector('svg'), lg.pts, () => {
        i++;
        if (i < legs.length) { floorChange(canvas, lg); timer = setTimeout(next, 1400); } // الماب تتبدل للدور الأول
        else mark(lg.floor, true);
      });
    };
    next();
  }

  /* لملفات Figma: يوقف المسار عند نسبة معينة (k من 0 لـ 1) ويرسمه خط عادي من غير حركة */
  function partial(pts, k) {
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = seg.reduce((a, b) => a + b, 0) * k;
    const out = [pts[0]];
    for (let i = 0; i < seg.length; i++) {
      if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue; }
      const t = seg[i] ? left / seg[i] : 0;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]);
      break;
    }
    return out;
  }
  function freeze(legIndex, k, withFloorChange) {
    stop();
    const lg = current[legIndex], canvas = showLeg(lg);
    const p = partial(lg.pts, k), end = p[p.length - 1];
    const d = 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join(' L');
    canvas.querySelector('#route-layer').innerHTML = `
      ${p.length > 1 ? `<path id="route-line-edge" class="r-edge" d="${d}"/><path id="route-line" class="r-line" d="${d}"/>` : ''}
      <circle id="route-start" class="r-start" cx="${p[0][0]}" cy="${p[0][1]}" r="5"/>
      <circle id="route-dot" class="r-dot" cx="${end[0].toFixed(1)}" cy="${end[1].toFixed(1)}" r="8"/>`;
    if (k >= 1 && legIndex === current.length - 1) mark(lg.floor, true);
    if (withFloorChange) floorChange(canvas, lg);
  }

  window.MapView = { renderMap, renderRoute, stop, findTarget, plan, freeze, floorSVG };
})();
