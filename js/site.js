/* ==========================================================================
   SHELL WE · marin flower — storefront behaviour
   - closed 3D package → (click) unboxing & assembly → purchase page
   - purchase page → back → the same storyboard played in reverse
   - cart (localStorage) + mock checkout
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------ products */
  const PRODUCTS = {
    'morning-glory': {
      idx: '01', name: 'Morning Glory', kr: '나팔꽃', en: 'morning glory', pc: '2pc', price: 39000,
      embed: 'embeds/morning-glory/index.html',
      kind: 'flat-pack 3d',
      desc: '봉인 스티커가 떨어지고 A3 도안판에서 12피스가 나와 나팔꽃으로 조립됩니다. 완성된 꽃은 구매 페이지에서 계속 회전합니다.',
      hint: '[ 3d ] 봉인된 패키지를 드래그해 돌려 보고, 클릭하면 펼쳐지며 12피스가 조립됩니다 → 완성된 꽃과 구매 페이지',
      story: '신사임당의 초충도에서 모티브를 얻은 종이 나팔꽃은 이른 아침의 맑은 기운과 함께 피어나는 신선한 생명력과 참나의 아름다움을 담았습니다. 짧게 머물다 지기에 더욱 귀하게 여기는 다정한 정취와 하루의 시작이 품은 기쁨을 건넵니다.',
      detail: [
        '해가 뜨면 오므라들고, 이른 아침에만 활짝 피는 나팔꽃. 초충도의 여린 선을 그대로 옮겨 1.2mm 검정 하드보드의 평면 12피스로 다시 피워 냈습니다. 꽃잎 여덟 장에는 자개를 한 조각씩 얹어, 각도에 따라 빛이 다르게 흐릅니다.',
        '접착제는 쓰지 않습니다. 세 장의 Y-리브가 45°씩 어긋나 꽃받침을 만들고, 그 홈에 꽃잎이 차례로 앉습니다. 완성까지 25~35분, 손끝으로만 맞추는 조립입니다.'
      ],
      contents: [
        ['01', 'A3 하드보드 도안판 — 12피스 (꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1)', '1'],
        ['02', '자개 인레이 — 꽃잎 여덟 장 분', '8'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.2 mm'],
        ['조립', '25–35 min · no glue'],
        ['키트', '2pc']
      ]
    },
    'dianthus': {
      idx: '02', name: 'Dianthus', kr: '패랭이꽃', en: 'dianthus', pc: '3pc', price: 39000,
      embed: 'embeds/dianthus/index.html',
      kind: 'flat-pack 3d',
      desc: '톱니 꽃잎 여덟 장과 교차 Y-리브 세 장. 패랭이꽃 패키지가 열리면 12피스가 모여 꽃이 되고, 구매 페이지에서 계속 회전합니다.',
      hint: '[ 3d ] 봉인된 패키지를 드래그해 돌려 보고, 클릭하면 펼쳐지며 12피스가 조립됩니다 → 완성된 꽃과 구매 페이지',
      story: '신사임당의 초충도에서 모티브를 가져온 종이 패랭이꽃은 돌판과 바위 틈에서 굳더디기 없이 피어나는 단정한 절개와 싱그러운 청춘의 생기를 담고 있습니다. 화려함보다 맑고 정갈한 인상을 지녀 오래 이어지는 장수와 단단한 마음가짐의 염원을 전합니다.',
      detail: [
        '톱니처럼 오려 낸 꽃잎 가장자리가 패랭이꽃의 표정을 만듭니다. 바위틈에서도 굳세게 피는 꽃답게, 판에서 떼어 낸 조각들이 서로를 잡아 주며 스스로 서는 구조입니다.',
        '꽃잎 여덟 장의 둥근 아치 안쪽에 자개를 앉히고, 세 장의 교차 Y-리브가 꽃받침을 이룹니다. 각도만 맞추면 힘을 들이지 않고도 단단하게 물립니다.'
      ],
      contents: [
        ['01', 'A3 하드보드 도안판 — 12피스 (톱니 꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1)', '1'],
        ['02', '자개 인레이 — 꽃잎 여덟 장 분', '8'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.2 mm'],
        ['조립', '25–35 min · no glue'],
        ['키트', '3pc']
      ]
    },
    'celosia': {
      idx: '03', name: 'Celosia', kr: '맨드라미', en: 'celosia', pc: '2pc', price: 39000,
      embed: 'embeds/celosia/index.html',
      kind: 'flat-pack 3d',
      desc: '구름 꽃잎 여덟 장이 모여 닭벼슬 모양의 꽃송이가 됩니다. 맨드라미 패키지가 열리면 12피스가 조립되고, 구매 페이지에서 계속 회전합니다.',
      hint: '[ 3d ] 봉인된 패키지를 드래그해 돌려 보고, 클릭하면 펼쳐지며 12피스가 조립됩니다 → 완성된 꽃과 구매 페이지',
      story: '신사임당의 초충도에서 모티브를 가져온 종이 맨드라미는 붉고 선명한 닭벼슬을 닮은 형태에서 비롯된 입신양명과 관운의 길상을 상징합니다. 꽃송이 가득 뾰족한 수많은 씨앗처럼 집안의 번성과 풍요, 시들지 않는 성취의 에너지를 함께 전합니다.',
      detail: [
        '구름처럼 가장자리가 흐르는 꽃잎 여덟 장이 모여 닭벼슬 모양의 꽃송이를 만듭니다. 판을 세우고 여덟 장을 45°씩 돌려 꽂으면, 평면이 순식간에 입체가 됩니다.',
        '꽃잎마다 얹힌 자개가 안쪽을 향해 겹치며 은은하게 빛납니다. 줄기와 꽃받침은 한 장으로 이어져 있어, 조립이 끝나면 꽃이 스스로 서 있습니다.'
      ],
      contents: [
        ['01', 'A3 하드보드 도안판 — 12피스 (구름 꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1)', '1'],
        ['02', '자개 인레이 — 꽃잎 여덟 장 분', '8'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.2 mm'],
        ['조립', '25–35 min · no glue'],
        ['키트', '2pc']
      ]
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const won = (n) => '₩' + n.toLocaleString('ko-KR');

  /* ---------------------------------------------------------------- stage */
  const frame = $('#viewer');
  const frameWrap = $('#frameWrap');
  const loader = $('#loader');
  const stageBgs = $$('.stage-bg');
  const mqBtns = $$('.mq');
  const panel = $('#shopPanel');
  const shopIn = $('#shopIn');
  const prompt = $('#openPrompt');

  let current = 'morning-glory';
  let shopId = null;
  let closing = false;
  let embedReady = false;
  let shopQty = 1;
  let readyPromise = Promise.resolve();
  let readyResolve = null;

  function paintStage(id) {
    const p = PRODUCTS[id];
    $('#stageIdx').textContent = p.idx;
    $('#stageKind').textContent = p.kind;
    $('#stageKicker').textContent = '(marin flower)';
    $('#stageTitle').textContent = p.name;
    $('#stageDesc').textContent = p.desc;
    $('#stageHint').textContent = p.hint;
    $('#stagePrice').textContent = won(p.price);
    if (!shopId) $('#stageHintTop').textContent = '[ drag · click to open ]';
    mqBtns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.p === id)));
    stageBgs.forEach((b) => b.classList.toggle('on', b.dataset.p === id));
    $$('.card').forEach((c) => c.classList.toggle('is-current', c.dataset.p === id));
    $('#stageArtImg').src = 'assets/img/frame-' + id + '.png';
  }

  function loadEmbed(id) {
    const p = PRODUCTS[id];
    embedReady = false;
    frameWrap.classList.remove('on');
    loader.classList.remove('done');
    loader.textContent = 'loading 3d — 패키지를 여는 중';
    readyPromise = new Promise((res) => { readyResolve = res; });
    // never let a slow 2 MB package hold the flow hostage
    setTimeout(() => { if (readyResolve) { readyResolve(); readyResolve = null; } }, 12000);
    frame.src = p.embed + '?embed=1&v=' + Date.now().toString(36);
    showPrompt(false);
  }

  const whenReady = () => readyPromise;

  /* the embed's own API (same origin) + its postMessage mirror */
  function mf() {
    try {
      const w = frame.contentWindow;
      return (w && w.__mf) || null;
    } catch (e) { return null; }
  }

  function setProgress(t) {
    const m = mf();
    if (m) m.setProgress(t);
  }
  function playForward() {
    const m = mf();
    if (m) m.playForward();
  }
  function playReverse() {
    const m = mf();
    if (m) m.playReverse();
  }

  function showPrompt(on) {
    const show = !!on && !shopId;
    prompt.classList.toggle('hide', !show);
    prompt.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('sealed', show);
  }

  function onEmbedReady() {
    embedReady = true;
    frameWrap.classList.add('on');
    loader.classList.add('done');
    if (readyResolve) { readyResolve(); readyResolve = null; }

    const deep = shopFromHash();
    if (deep) {
      if (deep === current) {
        // a shared link straight to the purchase page: show the flower, already open
        setProgress(1);
        enterShop(deep, { push: false });
      } else {
        // the link points at another flower: switch to it, then open on its own ready
        openShop(deep, { instant: true });
      }
      return;
    }
    showPrompt(true);
  }

  function onProgress(t) {
    const top = $('#stageHintTop');
    if (!shopId) {
      if (t > 0.02) showPrompt(false);
      if (t > 0.004 && t < 0.994) top.textContent = '[ ' + String(Math.round(t * 100)).padStart(2, '0') + '% · ' + (closing ? '되감는 중' : '펼치는 중') + ' ]';
      else if (t >= 0.994) top.textContent = '[ 3d · 360° spin ]';
      else top.textContent = '[ drag · click to open ]';
    }
  }

  function onDone(d) {
    if (d.dir === 'forward' && d.t >= 0.999) {
      closing = false;
      enterShop(current, { push: true });
    } else if (d.t <= 0.001) {
      closing = false;
      $('#stageHintTop').textContent = '[ drag · click to open ]';
      showPrompt(!shopId);
    }
  }

  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.source !== 'mf') return;
    if (d.flower && d.flower !== current) return;
    if (d.type === 'ready') onEmbedReady();
    else if (d.type === 'progress') onProgress(d.t);
    else if (d.type === 'click') { showPrompt(false); openShop(current); }
    else if (d.type === 'done') onDone(d);
  });

  frame.addEventListener('load', () => {
    // the embed posts 'ready' itself; this is only a fallback
    setTimeout(() => {
      if (!embedReady && mf()) onEmbedReady();
    }, 2600);
  });

  function setProduct(id, { scroll = false } = {}) {
    if (!PRODUCTS[id]) return;
    const changed = id !== current;
    current = id;
    paintStage(id);
    if (changed || !frame.src) loadEmbed(id);
    if (scroll) {
      const top = $('#stage').getBoundingClientRect().top + window.scrollY - 56;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------- purchase page */
  function renderShop(id) {
    const p = PRODUCTS[id];
    shopQty = 1;
    shopIn.innerHTML = `
      <div class="shop-head">
        <span class="mono dim">[ ${p.idx} ] marin flower · 2026</span>
        <span class="mono dim">${p.kr} · ${p.pc}</span>
      </div>
      <h1 class="shop-title">${p.name}</h1>
      <p class="shop-sub">${p.kr} · ${p.en} · 12 pieces · flat-pack kit</p>
      <div class="shop-price"><b>${won(p.price)}</b><span class="mono">vat included · 배송비 포함</span></div>
      <p class="shop-lede">${p.story}</p>

      <div class="shop-block">
        <div class="shop-hd">[ description ]</div>
        ${p.detail.map((t) => `<p>${t}</p>`).join('')}
      </div>

      <div class="shop-block">
        <div class="shop-hd">[ contents ]</div>
        <ul class="shop-list">
          ${p.contents.map((c) => `<li><span class="n">${c[0]}</span><span>${c[1]}</span><span class="q">${c[2]}</span></li>`).join('')}
        </ul>
      </div>

      <div class="shop-block">
        <div class="shop-hd">[ colophon ]</div>
        <dl class="shop-kv">
          ${p.colophon.map((c) => `<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join('')}
        </dl>
      </div>

      <div class="shop-buy">
        <div class="shop-qty">
          <span class="mono">[ qty ]</span>
          <div class="stepper">
            <button type="button" data-sq="-1" aria-label="수량 줄이기">−</button>
            <span id="shopQty">1</span>
            <button type="button" data-sq="1" aria-label="수량 늘리기">+</button>
          </div>
          <span class="mono line" id="shopLine">${won(p.price)}</span>
        </div>
        <div class="shop-actions">
          <button class="btn" type="button" id="shopAdd">담기 +</button>
          <button class="btn ghost" type="button" id="shopBuy">바로 주문</button>
        </div>
        <p class="shop-demo">assignment demo · 실제 결제·배송은 이루어지지 않습니다</p>
      </div>

      <div class="shop-foot">
        <button class="back-link" type="button" data-back>← BACK TO BOXES</button>
      </div>`;
  }

  function enterShop(id, { push = true } = {}) {
    if (!PRODUCTS[id]) return;
    if (id !== current) setProduct(id);
    shopId = id;
    renderShop(id);
    document.body.classList.add('shop');
    panel.setAttribute('aria-hidden', 'false');
    showPrompt(false);
    $('#stageHintTop').textContent = '[ 3d · 360° spin ]';
    mqBtns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.p === id)));
    if (push && !(history.state && history.state.shop === id)) {
      try { history.pushState({ shop: id }, '', '#shop/' + id); } catch (e) { /* file:// */ }
    }
    scrollTop();
  }

  function exitShop() {
    if (!document.body.classList.contains('shop')) return;
    document.body.classList.remove('shop');
    shopId = null;
    panel.setAttribute('aria-hidden', 'true');
    $('#stageHintTop').textContent = '[ drag · click to open ]';
    paintStage(current);
    scrollTop();
    closing = true;
    playReverse();
  }

  async function openShop(id, { instant = false } = {}) {
    if (!PRODUCTS[id]) return;
    if (document.body.classList.contains('shop') && shopId === id) return;
    if (id !== current) setProduct(id);
    await whenReady();
    if (shopId === id) return;
    if (instant) {
      setProgress(1);
      enterShop(id, { push: true });
      return;
    }
    const m = mf();
    if (m && m.isPlaying && m.isPlaying()) return;   /* already unboxing */
    showPrompt(false);
    closing = false;
    playForward();
  }

  function shopFromHash() {
    const m = /^#shop\/([a-z-]+)$/.exec(location.hash || '');
    return m && PRODUCTS[m[1]] ? m[1] : null;
  }

  function route() {
    const id = shopFromHash();
    if (id) {
      if (shopId !== id) openShop(id, { instant: true });
    } else if (shopId) {
      exitShop();
    }
  }

  function backToBoxes() {
    if (history.state && history.state.shop) { history.back(); return; }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* file:// */ }
    exitShop();
  }

  function scrollTop() {
    const de = document.documentElement;
    const prev = de.style.scrollBehavior;
    de.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    if (prev) de.style.scrollBehavior = prev; else de.style.removeProperty('scroll-behavior');
  }

  /* ------------------------------------------------------------- controls */
  mqBtns.forEach((b) => b.addEventListener('click', () => setProduct(b.dataset.p)));
  $$('.card').forEach((c) => {
    c.addEventListener('click', (e) => {
      if (e.target.closest('[data-add]') || e.target.closest('[data-open]')) return;
      setProduct(c.dataset.p, { scroll: true });
    });
  });
  $$('[data-open]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    openShop(b.dataset.open);
  }));
  $('#replay').addEventListener('click', () => openShop(current));
  $('#toDetail').addEventListener('click', () => openShop(current, { instant: true }));
  $('#backBoxes').addEventListener('click', backToBoxes);
  $('#openPrompt').addEventListener('click', () => openShop(current));

  shopIn.addEventListener('click', (e) => {
    const step = e.target.closest('[data-sq]');
    if (step) {
      shopQty = Math.min(9, Math.max(1, shopQty + Number(step.dataset.sq)));
      $('#shopQty').textContent = shopQty;
      $('#shopLine').textContent = won(PRODUCTS[shopId].price * shopQty);
      return;
    }
    if (e.target.closest('#shopAdd')) { add(shopId, { qty: shopQty }); return; }
    if (e.target.closest('#shopBuy')) { add(shopId, { qty: shopQty, open: false }); openCheckout(); return; }
    if (e.target.closest('[data-back]')) { backToBoxes(); }
  });

  window.addEventListener('popstate', route);
  window.addEventListener('hashchange', route);

  paintStage(current);
  loadEmbed(current);

  /* ---------------------------------------------------------------- cart */
  const KEY = 'shellwe.cart.v1';
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((a, [id, q]) => a + (PRODUCTS[id]?.price || 0) * q, 0);

  const drawer = $('#drawer');
  const scrim = $('#scrim');

  function renderCart() {
    const n = count();
    $('#cartCount').textContent = n;
    const box = $('#cartItems');
    if (!n) {
      box.innerHTML = `<div class="drawer-empty"><span class="mono">[ cart ]</span>장바구니가 비어 있어요.<br />세 송이 중 하나를 골라 담아 보세요.</div>`;
      $('#cartFoot').style.display = 'none';
      return;
    }
    $('#cartFoot').style.display = '';
    box.innerHTML = Object.entries(cart).map(([id, q]) => {
      const p = PRODUCTS[id];
      return `<div class="ci" data-id="${id}">
        <div class="ci-thumb"><img src="assets/img/art-${id}.png" alt="" /></div>
        <div>
          <div class="nm">(marin flower) ${p.name}</div>
          <div class="kr">${p.kr} · ${p.pc}</div>
          <div class="pr">${won(p.price)}</div>
          <div class="qty">
            <button data-q="-1" aria-label="수량 줄이기">−</button><span>${q}</span><button data-q="1" aria-label="수량 늘리기">+</button>
          </div>
        </div>
        <button class="rm" data-rm>remove</button>
      </div>`;
    }).join('');
    $('#sumItems').textContent = won(total());
    $('#sumTotal').textContent = won(total());
  }

  $('#cartItems').addEventListener('click', (e) => {
    const row = e.target.closest('.ci');
    if (!row) return;
    const id = row.dataset.id;
    if (e.target.closest('[data-rm]')) { delete cart[id]; }
    else {
      const qb = e.target.closest('[data-q]');
      if (!qb) return;
      cart[id] = (cart[id] || 0) + Number(qb.dataset.q);
      if (cart[id] <= 0) delete cart[id];
    }
    save(); renderCart();
  });

  function add(id, { qty = 1, open = true } = {}) {
    if (!PRODUCTS[id]) return;
    cart[id] = (cart[id] || 0) + qty;
    save(); renderCart();
    if (open) openCart();
    toast(`${PRODUCTS[id].name} ${qty}개 · 장바구니에 담았습니다`);
  }
  $$('[data-add]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); add(b.dataset.add); }));

  function openCart() {
    drawer.classList.add('on'); scrim.classList.add('on');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }
  function closeCart() {
    drawer.classList.remove('on'); scrim.classList.remove('on');
    drawer.setAttribute('aria-hidden', 'true');
    if (!modal.classList.contains('on')) document.body.classList.remove('lock');
  }
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);

  /* ------------------------------------------------------------- checkout */
  const modal = $('#checkout');
  const orderNum = () => 'SW-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);

  function openCheckout() {
    if (!count()) { toast('장바구니가 비어 있어요'); return; }
    closeCart();
    modal.classList.add('on');
    scrim.classList.add('on');
    document.body.classList.add('lock');
    $('#coStep1').hidden = false;
    $('#coStep2').hidden = true;
    $('#coTitle').textContent = '[ checkout · 주문서 ]';
    renderCoLines();
    setTimeout(() => { const f = $('#f-name'); if (f && !f.value) f.focus(); }, 260);
  }
  function closeCheckout() {
    modal.classList.remove('on'); scrim.classList.remove('on');
    if (!drawer.classList.contains('on')) document.body.classList.remove('lock');
  }

  function renderCoLines() {
    $('#coLines').innerHTML = Object.entries(cart).map(([id, q]) => {
      const p = PRODUCTS[id];
      return `<div class="co-line"><span class="nm">(marin flower) ${p.name}<small>${p.kr} · ${q}개</small></span><span class="v">${won(p.price * q)}</span></div>`;
    }).join('');
    $('#coTotal').textContent = won(total());
  }

  $('#toCheckout').addEventListener('click', openCheckout);
  $('#closeCheckout').addEventListener('click', closeCheckout);
  $('#coBack').addEventListener('click', () => { closeCheckout(); openCart(); });

  $('#coForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const required = ['name', 'phone', 'zip', 'city', 'addr'];
    let bad = null;
    required.forEach((n) => {
      const el = form.elements[n];
      const field = el.closest('.field');
      const ok = String(el.value || '').trim().length > 0;
      field.classList.toggle('err', !ok);
      if (!ok && !bad) bad = el;
    });
    if (bad) { bad.focus(); return; }

    const items = Object.entries(cart).map(([id, q]) => ({ id, q }));
    const sum = total();
    const pay = (form.querySelector('input[name="pay"]:checked') || {}).value || '무통장 입금';
    const num = orderNum();
    const name = String(form.elements.name.value).trim();

    $('#coTitle').textContent = '[ order received · 주문 완료 ]';
    $('#ordBox').innerHTML = `
      <div class="r"><span>주문번호</span><span class="v">${num}</span></div>
      <div class="r"><span>받는 사람</span><span class="v">${escapeHtml(name)}</span></div>
      <div class="r"><span>주소</span><span class="v">${escapeHtml(String(form.elements.city.value).trim())} ${escapeHtml(String(form.elements.addr.value).trim())}</span></div>
      <div class="r"><span>구성</span><span class="v">${items.map((it) => `${PRODUCTS[it.id].name} × ${it.q}`).join(' / ')}</span></div>
      <div class="r"><span>결제 방법</span><span class="v">${pay} (시연)</span></div>
      <div class="r"><span>결제 예정 금액</span><span class="v">${won(sum)}</span></div>
    `;
    $('#coStep1').hidden = true;
    $('#coStep2').hidden = false;
    cart = {}; save(); renderCart();
    toast('시연용 주문이 접수되었습니다');
  });

  $('#ordClose').addEventListener('click', closeCheckout);
  $('#ordContinue').addEventListener('click', () => {
    closeCheckout();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------------------------------------------------------------- toast */
  let toastT = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('on'), 2400);
  }

  /* -------------------------------------------------------------- keyboard */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal.classList.contains('on')) closeCheckout();
    else if (drawer.classList.contains('on')) closeCart();
    else if (document.body.classList.contains('shop')) backToBoxes();
  });

  /* ---------------------------------------------------------------- reveal */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.rv').forEach((el) => io.observe(el));
  } else {
    $$('.rv').forEach((el) => el.classList.add('in'));
  }

  /* ------------------------------------------- pause the turntable offscreen */
  if ('IntersectionObserver' in window) {
    const sio = new IntersectionObserver((es) => {
      es.forEach((en) => {
        if (!embedReady) return;
        const m = mf();
        if (!m) return;
        if (en.isIntersecting) m.resume?.();
        else m.pause?.();
      });
    }, { threshold: 0.02 });
    sio.observe($('#stage'));
  }

  renderCart();
})();
