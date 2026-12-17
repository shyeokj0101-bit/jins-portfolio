/* ==========================================================================
   SHELL WE · marine flower — storefront behaviour
   - closed 3D package → (click) unboxing & assembly → purchase page
   - purchase page → back → the same storyboard played in reverse
   - cart (localStorage) + mock checkout
   ========================================================================== */
(() => {
  'use strict';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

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
        '해가 뜨면 오므라들고, 이른 아침에만 활짝 피는 나팔꽃. 초충도의 여린 선을 그대로 옮겨 1.5mm 검정 하드보드의 평면 12피스로 다시 피워 냈습니다. 꽃잎 여덟 장에는 자개를 한 조각씩 얹어, 각도에 따라 빛이 다르게 흐릅니다.',
        '접착제는 쓰지 않습니다. 세 장의 Y-리브가 45°씩 어긋나 꽃받침을 만들고, 그 홈에 꽃잎이 차례로 앉습니다. 완성까지 25~35분, 손끝으로만 맞추는 조립입니다.'
      ],
      contents: [
        ['01', 'A3 하드보드 도안판 — 12피스 (꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1) ×2', '1 ×2'],
        ['02', '자개 접착 — 꽃잎 여덟 장 분 ×2', '8 ×2'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.5 mm'],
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
        ['01', 'A3 하드보드 도안판 — 12피스 (톱니 꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1) ×3', '1 ×3'],
        ['02', '자개 접착 — 꽃잎 여덟 장 분 ×3', '8 ×3'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.5 mm'],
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
        ['01', 'A3 하드보드 도안판 — 12피스 (구름 꽃잎 8 · 교차 Y-리브 3 · 줄기·꽃받침 1) ×2', '1 ×2'],
        ['02', '자개 접착 — 꽃잎 여덟 장 분 ×2', '8 ×2'],
        ['03', 'A3 조립 설명서 · 전개 순서와 사양', '1'],
        ['04', 'shell we 봉인 스티커 · 60 × 65 mm', '1'],
        ['05', '보호용 2mm 폼', '1']
      ],
      colophon: [
        ['패키지', '301 × 424 × 5 mm'],
        ['도안판', 'A3 · 297 × 420 mm'],
        ['하드보드', '1.5 mm'],
        ['조립', '25–35 min · no glue'],
        ['키트', '2pc']
      ]
    },
    'morning-glory-spray': {
      idx: '01+', name: 'Morning Glory Room Spray 150ml', kr: '나팔꽃 룸 스프레이', en: 'room spray · 150ml', pc: '150ml', price: 15000,
      thumb: 'assets/img/spray-morning-glory.png?v=1797468240',
    },
    'dianthus-spray': {
      idx: '02+', name: 'Dianthus Room Spray 150ml', kr: '패랭이꽃 룸 스프레이', en: 'room spray · 150ml', pc: '150ml', price: 15000,
      thumb: 'assets/img/spray-dianthus.png?v=1797468240',
    },
    'celosia-spray': {
      idx: '03+', name: 'Celosia Room Spray 150ml', kr: '맨드라미 룸 스프레이', en: 'room spray · 150ml', pc: '150ml', price: 15000,
      thumb: 'assets/img/spray-celosia.png?v=1797468240',
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const won = (n) => '₩' + n.toLocaleString('ko-KR');

  /* ---------------------------------------------------------------- stage
     Three plates, one under the next. Scrolling walks the collection up into
     the middle; the sticky title track centres whichever plate is on stage. */
  const cards = $$('.scard');
  const cardOf = (id) => cards.find((c) => c.dataset.p === id) || null;
  const mqTrack = $('#mqTrack');
  const marqueeBar = $('#marqueeBar');
  const panel = $('#shopPanel');
  const shopIn = $('#shopIn');
  const showcase = $('#showcase');

  const STEPS = ['morning-glory', 'dianthus', 'celosia'];
  const BUILD = Date.now().toString(36);

  /* KakaoTalk's in-app browser is a WKWebView that drops `scroll-snap-stop: always`
     on a nested snap target, so the showcase needs a stop of its own there (see
     kSnapWatch below). Nothing outside KakaoTalk changes: the plate geometry and
     every repair hang off `html.is-kakao`, which the head script sets before the
     first paint. */
  const KAKAO = /KAKAOTALK/i.test(navigator.userAgent);
  if (KAKAO) document.documentElement.classList.add('is-kakao');

  let current = 'morning-glory';
  let shopId = null;
  let closing = false;
  let shopQty = 1;
  let shopAddon = false;
  let shopAddonQty = 1;
  let booted = false;
  let programmaticUntil = 0;
  /* KakaoTalk only: the plate a touch began on, and whether that gesture may still
     be caught once at the plate in between */
  let kStart = -1;
  let kArmed = false;
  let kTimer = 0;
  let kRestIdx = -1;    /* the plate the page last came to rest on */
  let kQuiet = false;   /* the scroll is at rest, no gesture in progress */
  let kQuietT = 0;
  let kFinger = false;  /* a finger is still on the glass: the page is the user's */
  let kPassed = 0;      /* the plate in between this gesture has already reached (+1 down, -1 up) */
  let kPrevY = -1;      /* the scroll position the previous frame of this gesture left at */
  let kPinT = 0;        /* the short hold that keeps a caught plate still */
  let kPinSeq = 0;
  let mqItems = [];
  let mqFirst = true;
  let preloadT = 0;
  let closingT = 0;
  const resting = new Set();   /* boxes sent back to their sealed self while off stage */

  const frames = Object.create(null);   /* id → { el, ready, resolve, promise } */

  /* the embed's own API (same origin) + its postMessage mirror */
  function mfOf(id) {
    try {
      const r = frames[id];
      if (!r) return null;
      const w = r.el.contentWindow;
      return (w && w.__mf) || null;
    } catch (e) { return null; }
  }
  const mf = () => mfOf(current);

  const elOf = (id, sel) => {
    const c = cardOf(id);
    return c ? c.querySelector(sel) : null;
  };
  const hintOf = (id) => elOf(id, '[data-hint]');

  function paintStage(id) {
    cards.forEach((c) => c.classList.toggle('is-active', c.dataset.p === id));
    mqItems.forEach((b) => {
      const on = b.dataset.p === id;
      b.classList.toggle('on', on);
      if (!b.dataset.copy) b.setAttribute('aria-selected', String(on));
    });
    layoutMarquee(!mqFirst);
    mqFirst = false;
  }

  /* ---- marquee: 3-item window centred on the active box ---- */
  function buildMarquee() {
    const orig = $$('.mq', mqTrack);
    if (orig.length >= 2) {
      const headClone = orig[orig.length - 1].cloneNode(true);
      const tailClone = orig[0].cloneNode(true);
      [headClone, tailClone].forEach((c) => {
        c.dataset.copy = '1';
        c.setAttribute('aria-hidden', 'true');
        c.tabIndex = -1;
      });
      mqTrack.insertBefore(headClone, orig[0]);
      mqTrack.appendChild(tailClone);
    }
    mqItems = $$('.mq', mqTrack);
    mqItems.forEach((b) => b.addEventListener('click', () => {
      const i = STEPS.indexOf(b.dataset.p);
      if (i < 0) return;
      setProduct(b.dataset.p, { scroll: true });
    }));
    window.addEventListener('resize', () => layoutMarquee(false));
  }

  function layoutMarquee(animate) {
    if (!mqTrack) return;
    const view = mqTrack.parentElement;
    const active = mqItems.find((b) => !b.dataset.copy && b.dataset.p === current)
                || mqItems.find((b) => b.dataset.p === current);
    if (!view || !active) return;
    if (view.scrollLeft) view.scrollLeft = 0;
    const dx = Math.round(view.clientWidth / 2 - (active.offsetLeft + active.offsetWidth / 2));
    mqTrack.style.transition = animate && !reduced() ? '' : 'none';
    mqTrack.style.transform = `translate3d(${dx}px, 0, 0)`;
  }

  /* the plate height follows the title bar, so every plate is exactly one screen.
     the demo strip and the header stay put above it, so measure the whole stack. */
  /* the whole top is one sticky header, so its height is the offset of the stage */
  function stickyTop() {
    const chrome = $('#topChrome');
    return chrome ? chrome.offsetHeight - marqueeBar.offsetHeight : 0;
  }
  /* two throwaway boxes, one 100dvh tall and one 100svh: their difference is the
     strip the browser's own floating bottom bar takes out of the "small viewport"
     (iOS in-app browsers report a shorter svh than the screen the page paints on) */
  let vpProbe = null;
  function viewportProbe() {
    if (!vpProbe) {
      vpProbe = document.createElement('div');
      vpProbe.setAttribute('aria-hidden', 'true');
      vpProbe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;z-index:-1';
      vpProbe.innerHTML = '<div data-dvh style="height:100dvh"></div><div data-svh style="height:100svh"></div>';
      document.body.appendChild(vpProbe);
    }
    return vpProbe;
  }
  function measureBars() {
    const chrome = $('#topChrome');
    const root = document.documentElement.style;
    /* the plate fills the screen the viewer actually sees. window.innerHeight and
       100dvh (whichever is larger) are that screen; 100svh comes back short in iOS
       in-app browsers, which is how the next plate's "02 / 03" header ended up in
       view under the bar. rounded up, so a fractional height cannot leave a sliver. */
    const probe = viewportProbe();
    const dvh = probe.querySelector('[data-dvh]').getBoundingClientRect().height || 0;
    const svh = probe.querySelector('[data-svh]').getBoundingClientRect().height || 0;
    const inner = window.innerHeight || document.documentElement.clientHeight || 0;
    const vh = Math.ceil(Math.max(inner, dvh));
    if (vh > 0) root.setProperty('--vh', vh + 'px');
    /* whatever the "small viewport" is missing is the browser's floating bar: the
       plate bar reserves that much under its row, so the paper still paints to the
       bottom of the screen but the name, price and button stay clear of the bar. */
    const vinset = svh > 0 && dvh > svh + 1 ? Math.round(dvh - svh) : 0;
    root.setProperty('--vinset', vinset + 'px');
    root.setProperty('--mqh', marqueeBar.offsetHeight + 'px');
    root.setProperty('--stick', ((chrome ? chrome.offsetHeight : 0) - marqueeBar.offsetHeight) + 'px');
  }

  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* scroll a plate up to the top of the stage area */
  function scrollToCard(i, smooth) {
    const c = cards[Math.min(cards.length - 1, Math.max(0, i))];
    if (!c) return;
    const y = Math.round(c.getBoundingClientRect().top + window.scrollY - stickyTop() - marqueeBar.offsetHeight);
    kArmed = false;   /* a move we asked for is never a swipe to be caught */
    kPinEnd();        /* and it owns the page from here, not a hold we left behind */
    programmaticUntil = performance.now() + (smooth ? 1200 : 300);
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduced() ? 'smooth' : 'auto' });
  }

  /* ---- KakaoTalk: one plate per swipe ----------------------------------------
     The plates snap one to a screen, and `scroll-snap-stop: always` is what makes
     a fling stop at the next plate instead of running through it. KakaoTalk's
     WKWebView drops that stop, so a single swipe from Morning Glory flies over
     Dianthus and comes to rest on Celosia (the two ends only stop because the page
     runs out). The gesture's start is known, so the swipe is caught at the plate in
     between — and caught *where that plate is*, not a third of a plate past it:
     the moment the scroll reaches the plate it is set down exactly there
     (kSnapStop, an instant set plus a short hold) and the fling has nothing left to
     carry it. A smooth scroll back from further on was what the user saw as
     "여기서 한번 멈추고": the momentum died at the catch point, the page hung there
     with the next box peeking out, and only then slid to the plate. It happens once
     per gesture, never per frame and never under a finger that is still dragging —
     such a swipe is caught the moment the finger lifts, while the page is still
     near the plate; a drag that carried a whole plate further is not snatched back
     under the finger, and if it comes to rest a plate on the settle check returns
     it as before (kSnapRest). */
  function cardSnapTop(i) {
    const c = cards[Math.min(cards.length - 1, Math.max(0, i))];
    if (!c) return 0;
    return Math.round(c.getBoundingClientRect().top + window.scrollY - stickyTop() - marqueeBar.offsetHeight);
  }
  function nearestCardIdx() {
    return Math.max(0, cards.indexOf(activeFromScroll()));
  }
  function kSnapCancel() {
    clearTimeout(kTimer);
    kTimer = 0;
    kArmed = false;
  }
  /* let go of a hold we are still keeping */
  function kPinEnd() {
    kPinSeq++;
    if (kPinT) cancelAnimationFrame(kPinT);
    kPinT = 0;
  }
  /* put the plate down where it is, and keep it there for the few frames a
     WKWebView fling can still be coasting. An instant set at the plate is the stop
     itself; the hold is only there for momentum the set did not take, and it can
     never move the page anywhere but this one plate (no overshoot is left to show,
     which is what made the catch look like two stops). */
  function kSnapStop(i) {
    const y = Math.max(0, cardSnapTop(i));
    kArmed = false;
    programmaticUntil = performance.now() + 700;
    window.scrollTo({ top: y, behavior: 'auto' });
    kPinEnd();
    const seq = kPinSeq;
    const from = performance.now();
    let still = 0;
    const pin = () => {
      kPinT = 0;
      if (seq !== kPinSeq) return;
      if (kFinger) { kPinEnd(); return; }   /* a new drag on the glass owns the page */
      const drift = window.scrollY - y;
      if (Math.abs(drift) > 0.5) { window.scrollTo({ top: y, behavior: 'auto' }); still = 0; }
      else still++;
      const t = performance.now();
      /* held while a fling it did not take is still pushing (each frame puts the
         plate back, so nothing of it is ever seen), and let go as soon as the page
         stays put on its own — or at the cap, so it can never stick. */
      if ((t - from < 240 || still < 6) && t - from < 1300) { kPinT = requestAnimationFrame(pin); return; }
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: 'auto' });
      kPinEnd();
    };
    kPinT = requestAnimationFrame(pin);
  }
  function kSnapCatch(dir, at) {
    if (!kArmed || kStart < 0) return;
    const mid = Math.min(cards.length - 1, Math.max(0, kStart + dir));
    kSnapCancel();
    if (mid === kStart) return;
    if (at) kSnapStop(mid); else scrollToCard(mid, true);
    if (current !== STEPS[mid]) setProduct(STEPS[mid]);
  }
  function kSnapWatch() {
    /* The finger lands on the 3D viewer, and the viewer is an iframe: a touch that
       starts inside it never reaches this window, so a gesture going unheard is not
       proof that there is none. When the page was at rest and the scroll now moves,
       the plate it rested on (kRestIdx, set by kSettle) is where the swipe began. */
    if (kStart < 0) {
      if (!kQuiet || kRestIdx < 0) return;
      kStart = kRestIdx;
      kArmed = true;
      kQuiet = false;
      kPassed = 0;
      kPrevY = window.scrollY;
    }
    if (!kArmed) return;
    /* the repair is the phone layout only, exactly like css/style.css */
    if (window.innerWidth >= 920 || document.body.classList.contains('is-brand') || document.body.classList.contains('lock')) { kSnapCancel(); return; }
    const y = window.scrollY;
    const prev = kPrevY < 0 ? y : kPrevY;
    kPrevY = y;
    const t1 = cardSnapTop(1);
    const gap = t1 - cardSnapTop(0);
    const edge = cards.length - 1;
    const dir = kStart === 0 ? 1 : kStart === edge ? -1 : 0;
    if (gap > 120 && dir) {
      /* did this frame reach the plate in between, or did an earlier one */
      const now = dir > 0 ? prev < t1 && y >= t1 : prev > t1 && y <= t1;
      if (now) kPassed = dir;
      const over = dir > 0 ? y - t1 : t1 - y;   /* how far past that plate the page is */
      /* caught as it is reached; under a finger, caught the moment the finger is
         off — but only while the page is still beside the plate, so a drag is not
         pulled back from under the hand that is still dragging it */
      if (kPassed === dir && !kFinger && over >= 0 && (now || over <= gap * 0.3)) {
        kSnapCatch(dir, true);
        return;
      }
    }
    /* where the swipe comes to rest, in case it outran the check above */
    clearTimeout(kTimer);
    kTimer = setTimeout(kSnapRest, 170);
  }
  /* the scroll has gone quiet: the plate it came to rest on is where the next
     swipe starts, whether or not its touchstart was ever heard here */
  function kSettle() {
    kQuietT = 0;
    if (performance.now() < programmaticUntil) { kQuietT = setTimeout(kSettle, 200); return; }
    kQuiet = true;
    kRestIdx = nearestCardIdx();
    kPassed = 0;
    if (!kArmed) kStart = -1;
  }
  function kSnapRest() {
    kTimer = 0;
    if (!kArmed || kStart < 0) return;
    if (performance.now() < programmaticUntil) return;
    const end = nearestCardIdx();
    if (Math.abs(end - kStart) >= 2) kSnapCatch(end > kStart ? 1 : -1);
    else kSnapCancel();
  }

  function activeFromScroll() {
    const mid = window.innerHeight * 0.5;
    let best = cards[0], bestD = Infinity;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs((r.top + r.bottom) / 2 - mid);
      if (d < bestD) { bestD = d; best = c; }
    });
    return best;
  }

  let scrollRaf = 0;
  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      if (document.body.classList.contains('shop')) return;
      if (performance.now() < programmaticUntil) {
        /* even a move we made ourselves has to be remembered as a rest once it is
           over, or the swipe after it would start from an unknown plate */
        if (KAKAO) { kQuiet = false; clearTimeout(kQuietT); kQuietT = setTimeout(kSettle, 200); }
        return;
      }
      const c = activeFromScroll();
      if (c && c.dataset.p !== current) setProduct(c.dataset.p);
      if (KAKAO) {
        kSnapWatch();            /* reads the rest state from before this event */
        kQuiet = false;
        clearTimeout(kQuietT);
        kQuietT = setTimeout(kSettle, 200);
      }
      if (window.innerWidth < 920) return;
      const mid = window.innerHeight * 0.5;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const prog = ((r.top + r.height / 2) - mid) / Math.max(1, window.innerHeight);
        const y = Math.max(-44, Math.min(44, Math.round(prog * -48)));
        const bg = card.querySelector('.stage-bg');
        if (bg) bg.style.setProperty('--bg-y', y + 'px');
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* KakaoTalk: a swipe is the unit the plates are caught in, so note the plate each
     touch begins on. The finger usually lands on the 3D viewer, which is an iframe:
     its touchstart never bubbles up here, so the same listener is put on the frame's
     own window when it loads (kHookFrame), and the plate the page last rested on
     stands in when a gesture is not heard at all (kSnapWatch / kSettle). Any tap or
     click (a title, a button, the logo) is not a swipe: it cancels the catch before
     the handler it belongs to moves the page. */
  function kGestureStart() {
    clearTimeout(kTimer);
    kTimer = 0;
    kPinEnd();
    kFinger = true;
    kPassed = 0;
    kPrevY = window.scrollY;
    const off = window.innerWidth >= 920 || performance.now() < programmaticUntil
      || document.body.classList.contains('shop') || document.body.classList.contains('is-brand')
      || document.body.classList.contains('lock');
    kArmed = !off;
    kStart = off ? -1 : nearestCardIdx();
    kQuiet = false;
  }
  /* the finger is off the glass: a fling that is still travelling from here is
     caught at the plate it is heading for (kSnapWatch), a drag that stopped short
     is left to the snap */
  function kFingerUp(e) {
    if (e && e.touches && e.touches.length) return;   /* another finger still down */
    kFinger = false;
    kPrevY = -1;
  }
  function kHookFrame(el) {
    if (!KAKAO || !el) return;
    let w = null;
    try { w = el.contentWindow; } catch (e) { return; }
    if (!w || w.__mfKakaoTouch) return;
    try {
      w.__mfKakaoTouch = 1;
      w.addEventListener('touchstart', kGestureStart, { passive: true, capture: true });
      w.addEventListener('touchend', kFingerUp, { passive: true, capture: true });
      w.addEventListener('touchcancel', kFingerUp, { passive: true, capture: true });
      w.addEventListener('click', () => { kArmed = false; }, true);
    } catch (e) { /* a frame we may not reach: kRestIdx still covers the swipe */ }
  }
  if (KAKAO) {
    window.addEventListener('touchstart', kGestureStart, { passive: true, capture: true });
    window.addEventListener('touchend', kFingerUp, { passive: true, capture: true });
    window.addEventListener('touchcancel', kFingerUp, { passive: true, capture: true });
    window.addEventListener('click', () => { kArmed = false; }, true);
  }

  /* ---- one viewer per flower, built on demand and kept alive ---- */
  function ensureFrame(id) {
    if (frames[id]) return frames[id];
    const p = PRODUCTS[id];
    const holder = elOf(id, '[data-frame]');
    if (!holder) return { el: null, ready: false, promise: Promise.resolve() };
    const el = document.createElement('iframe');
    el.className = 'stage-iframe';
    el.dataset.p = id;
    el.title = p.name + ' 3D 패키지 뷰어';
    el.setAttribute('loading', 'eager');
    el.setAttribute('allow', 'fullscreen');
    const rec = { el, ready: false, resolve: null };
    rec.promise = new Promise((res) => { rec.resolve = res; });
    /* never let a slow package hold the flow hostage */
    setTimeout(() => { if (rec.resolve) { rec.resolve(); rec.resolve = null; } }, 14000);
    el.addEventListener('load', () => {
      kHookFrame(el);
      setTimeout(() => { if (!rec.ready && mfOf(id)) markReady(id); }, 80);
    });
    el.src = p.embed + '?embed=1&v=' + BUILD;
    holder.appendChild(el);
    frames[id] = rec;
    return rec;
  }

  function markReady(id) {
    const rec = frames[id];
    if (!rec || rec.ready) return;
    rec.ready = true;
    if (rec.resolve) { rec.resolve(); rec.resolve = null; }
    const holder = elOf(id, '[data-frame]');
    if (holder) holder.classList.add('on');
    const ld = elOf(id, '[data-loader]');
    if (ld) ld.classList.add('done');
    if (id !== current) return;
    if (!booted) { booted = true; bootRoute(); } else { showPrompt(true); }
    schedulePreload();
  }

  /* build the remaining viewers right away once the first box is up (desktop only;
     on mobile WKWebView like KakaoTalk, keeping only 1 active 3D iframe prevents lag) */
  function schedulePreload() {
    clearTimeout(preloadT);
    preloadT = setTimeout(() => {
      STEPS.forEach((id, idx) => {
        if (id !== current && !frames[id]) {
          setTimeout(() => ensureFrame(id), idx * 100);
        }
      });
    }, 50);
  }

  function activateFrame(id) {
    Object.keys(frames).forEach((k) => {
      const on = k === id;
      const el = frames[k].el;
      if (el) el.classList.toggle('on', on);
      const holder = elOf(k, '[data-frame]');
      if (holder) holder.classList.toggle('on', on && frames[k].ready);
      const m = mfOf(k);
      if (!m) return;
      if (on) { m.resume && m.resume(); } else { m.pause && m.pause(); }
    });
    const ld = elOf(id, '[data-loader]');
    const rec = frames[id];
    if (ld) ld.classList.toggle('done', !!(rec && rec.ready));
  }

  function setProgress(t) {
    const m = mf();
    if (m) m.setProgress(t);
  }
  function playForward() {
    const idx = STEPS.indexOf(current);
    if (idx >= 0) scrollToCard(idx, true);
    document.body.classList.add('is-unboxing');
    const m = mf();
    if (m) m.playForward();
  }
  function playReverse() {
    const m = mf();
    if (m) m.playReverse();
  }

  function showPrompt(on) {
    const show = !!on && !shopId;
    cards.forEach((c) => {
      const p = c.querySelector('[data-prompt]');
      if (!p) return;
      const vis = show && c.dataset.p === current;
      p.classList.toggle('hide', !vis);
      p.setAttribute('aria-hidden', String(!vis));
    });
    document.body.classList.toggle('sealed', show);
  }

  function bootRoute() {
    const deep = shopFromHash();
    if (!deep) { showPrompt(true); return; }
    if (deep === current) {
      // a shared link straight to the purchase page: show the flower, already open
      setProgress(1);
      enterShop(deep, { push: false });
    } else {
      // the link points at another flower: switch to it, then open on its own ready
      openShop(deep, { instant: true });
    }
  }

  function onProgress(t) {
    const enterAt = current === 'morning-glory' ? 0.76 : 0.85;
    document.body.classList.toggle('is-unboxing', !closing && !shopId && t > 0.01 && t < enterAt);
    if (!closing && !shopId && t >= enterAt) {
      enterShop(current, { push: true });
    }
    const top = hintOf(current);
    if (!shopId && top) {
      if (t > 0.02) showPrompt(false);
      if (t > 0.004 && t < 0.994) top.textContent = '[ ' + String(Math.round(t * 100)).padStart(2, '0') + '% · ' + (closing ? '되감는 중' : '펼치는 중') + ' ]';
      else if (t >= 0.994) top.textContent = '[ 3d · 360° spin ]';
      else top.textContent = '[ drag · click to open ]';
    }
  }

  function onDone(d) {
    if (d.dir === 'forward' && d.t >= 0.999) {
      closing = false;
      if (!shopId) enterShop(current, { push: true });
    } else if (d.t <= 0.001) {
      closing = false;
      const top = hintOf(current);
      if (top) top.textContent = '[ drag · click to open ]';
      showPrompt(!shopId);
    }
  }

  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.source !== 'mf') return;
    const id = d.flower;
    if (!PRODUCTS[id]) return;
    if (d.type === 'ready') { markReady(id); return; }
    if (id !== current) return;
    if (d.type === 'progress') onProgress(d.t);
    else if (d.type === 'click') { showPrompt(false); openShop(id); }
    else if (d.type === 'done') onDone(d);
  });

  /* a box the visitor has turned and then left goes back to its resting pose —
     the slightly angled home view it starts in — so it is never found mid-spin
     when they come back. A box they left in the middle of its unboxing (they
     scrolled on to the next package before the flower had finished opening) is
     closed back up into the sealed package they started from, and its shop entry
     is cancelled with it. Never the box on stage, never one under a hand. */
  function restCard(id) {
    if (!id || id === current) return;
    if (document.body.classList.contains('shop')) return;
    const m = mfOf(id);
    if (!m || !m.orbit) return;
    const o = m.orbit();
    if (o.drag) return;
    const t = m.getProgress ? m.getProgress() : 0;
    if (t > 0.02) {
      if (m.restClosed) m.restClosed(560);
      else if (m.resetHome) m.resetHome();
      resting.add(id);
      const h = hintOf(id);
      if (h) h.textContent = '[ drag · click to open ]';
      return;
    }
    if (m.easeHome) m.easeHome(620);
    else if (m.resetHome) m.resetHome();
  }

  function setProduct(id, { scroll = false } = {}) {
    if (!PRODUCTS[id]) return;
    const prev = current;
    current = id;
    paintStage(id);
    ensureFrame(id);
    activateFrame(id);
    /* a box that was still closing itself while off stage is simply found
       sealed: a viewer the browser froze in the background finishes the job here
       instead of showing a half-opened package */
    if (resting.has(id)) {
      resting.delete(id);
      const mr = mfOf(id);
      if (mr && mr.getProgress && mr.getProgress() > 0.02 && mr.resetHome) mr.resetHome();
    }
    if (prev && prev !== id) {
      restCard(prev);
      if (!shopId) document.body.classList.remove('is-unboxing');
    }
    if (!shopId) {
      const rec = frames[id];
      showPrompt(!!(rec && rec.ready));
    }
    if (scroll) scrollToCard(STEPS.indexOf(id), true);
  }

  /* ------------------------------------------------------- purchase page */
  function renderShop(id) {
    const p = PRODUCTS[id];
    const spray = PRODUCTS[id + '-spray'];
    shopQty = 1;
    shopAddon = false;
    shopAddonQty = 1;
    shopIn.innerHTML = `
      <div class="shop-head">
        <span class="mono dim">[ ${p.idx} ] marine flower · 2026</span>
        <span class="mono dim">${p.kr} · ${p.pc}</span>
      </div>
      <h1 class="shop-title">${p.name}</h1>
      <p class="shop-sub">${p.kr} · ${p.en} · 12 pieces · flat-pack kit</p>
      <div class="shop-price"><b>${won(p.price)}</b><span class="mono">vat included · 배송비 포함</span></div>


      <div class="shop-addon">
        <div class="shop-addon-hd">
          <span class="mono">[ add-on · 150ml ]</span>
          <span class="mono dim">꽃 위에 뿌려 향을 함께 느끼는 전용 룸 스프레이</span>
        </div>
        <div class="shop-addon-opts" role="radiogroup" aria-label="룸 스프레이 추가 선택">
          <button type="button" class="addon-opt is-on" data-addon="0">
            <span class="addon-opt-main"><span class="addon-opt-label">미선택</span></span>
            <span class="mono">+0원</span>
          </button>
          <button type="button" class="addon-opt" data-addon="1">
            <span class="addon-opt-main">
              <img class="addon-thumb" src="${spray.thumb}" alt="${p.name} Room Spray 150ml" width="44" height="44" />
              <span class="addon-opt-label">${p.name} Room Spray 150ml 추가</span>
            </span>
            <span class="mono">+15,000원</span>
          </button>
        </div>
        <div class="shop-addon-qty" id="shopAddonQtyWrap" hidden>
          <span class="mono">룸 스프레이 150ml</span>
          <div class="stepper">
            <button type="button" data-aq="-1" aria-label="룸 스프레이 수량 줄이기">−</button>
            <span id="shopAddonQty">1</span>
            <button type="button" data-aq="1" aria-label="룸 스프레이 수량 늘리기">+</button>
          </div>
          <span class="mono line" id="shopAddonLine">₩15,000</span>
        </div>
      </div>

      <div class="shop-buy">
        <div class="shop-qty">
          <span class="mono">종이꽃 (${p.kr})</span>
          <div class="stepper">
            <button type="button" data-sq="-1" aria-label="수량 줄이기">−</button>
            <span id="shopQty">1</span>
            <button type="button" data-sq="1" aria-label="수량 늘리기">+</button>
          </div>
          <span class="mono line" id="shopFlowerLine">${won(p.price)}</span>
        </div>
        <div class="shop-summary" id="shopSummary">
          <span id="shopSummaryItems">종이꽃 1개</span>
          <b id="shopLine">${won(p.price)}</b>
        </div>
        <div class="shop-actions">
          <button class="btn" type="button" id="shopAdd">담기 +</button>
          <button class="btn ghost" type="button" id="shopBuy">바로 주문</button>
        </div>
        <p class="shop-demo">assignment demo · 실제 결제·배송은 이루어지지 않습니다</p>
      </div>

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

      <div class="shop-block shop-lookbook">
        <div class="shop-hd">[ styling · 실물 연출 ]</div>
        <div class="look-grid">
          ${[1,2,3,4,5,6].map((n) => `
            <button class="look-item" type="button" data-look="${n - 1}" aria-label="연출 이미지 ${n} 크게 보기">
              <img src="assets/img/look-0${n}.webp?v=1796693833" alt="marine flower 실물 연출 ${n}" loading="lazy" />
            </button>
          `).join('')}
        </div>
        <p class="look-note">※ 위 사진은 연출을 위한 이미지로 실제 제품 개수와 무관합니다.</p>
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
    document.documentElement.style.scrollSnapType = 'none';
    clearTimeout(closingT);
    document.body.classList.remove('is-closing', 'is-unboxing');
    document.body.classList.add('shop');
    panel.setAttribute('aria-hidden', 'false');
    showPrompt(false);
    const hint = hintOf(id);
    if (hint) hint.textContent = '[ 3d · 360° spin ]';
    if (push && !(history.state && history.state.shop === id)) {
      try { history.pushState({ shop: id }, '', '#shop/' + id); } catch (e) { /* file:// */ }
    }
    scrollTop();
  }

  function exitShop() {
    if (!document.body.classList.contains('shop')) return;
    const returnId = shopId || current;
    programmaticUntil = performance.now() + 1000;
    current = returnId;
    document.documentElement.style.scrollSnapType = '';
    const rootEl = document.documentElement;
    const prevSnap = rootEl.style.scrollSnapType;
    const prevBehavior = rootEl.style.scrollBehavior;
    rootEl.style.scrollSnapType = 'none';
    rootEl.style.scrollBehavior = 'auto';
    if (marqueeBar) marqueeBar.style.transition = 'none';
    const bars = $$('.scard-bar');
    bars.forEach((b) => { b.style.transition = 'none'; });
    const wraps = $$('.stage-stack');
    wraps.forEach((w) => { w.style.transition = 'none'; });
    const actCard = cardOf(returnId);
    const sf = actCard ? actCard.querySelector('.stage-frame') : null;
    const sEls = actCard ? [actCard.querySelector('.stage'), actCard.querySelector('.stage-iframe')].filter(Boolean) : [];
    sEls.forEach((el) => { el.style.transition = 'none'; el.style.animation = 'none'; });
    if (sf) { sf.style.transition = 'none'; sf.style.animation = 'none'; sf.style.opacity = '0'; }

    clearTimeout(closingT);
    document.body.classList.remove('is-closing', 'is-unboxing', 'shop', 'is-back-blur');
    shopId = null;
    panel.setAttribute('aria-hidden', 'true');
    const hint = hintOf(returnId);
    if (hint) hint.textContent = '[ drag · click to open ]';
    paintStage(returnId);
    closing = false;
    measureBars();
    layoutMarquee(false);
    const idx = STEPS.indexOf(returnId);
    const snap = () => {
      programmaticUntil = performance.now() + 600;
      measureBars();
      scrollToCard(idx, false);
      if (current !== returnId) { current = returnId; paintStage(returnId); layoutMarquee(false); }
    };
    snap();
    const m = mfOf(returnId);
    if (m && m.resetHome) m.resetHome();
    else setProgress(0);
    requestAnimationFrame(snap);
    setTimeout(() => {
      snap();
      if (marqueeBar) marqueeBar.style.transition = '';
      bars.forEach((b) => { b.style.transition = ''; });
      wraps.forEach((w) => { w.style.transition = ''; });
      sEls.forEach((el) => { el.style.transition = ''; el.style.animation = ''; });
      rootEl.style.scrollSnapType = prevSnap;
      rootEl.style.scrollBehavior = prevBehavior;
    }, 120);
    if (sf) {
      setTimeout(() => {
        if (document.body.classList.contains('shop')) { sf.style.transition = ''; sf.style.opacity = ''; return; }
        sf.style.transition = 'opacity .24s ease';
        sf.style.opacity = '1';
        setTimeout(() => {
          if (!document.body.classList.contains('shop')) { sf.style.transition = ''; sf.style.animation = ''; sf.style.opacity = ''; }
        }, 260);
      }, 150);
    }
  }

  async function openShop(id, { instant = false } = {}) {
    if (!PRODUCTS[id]) return;
    if (document.body.classList.contains('shop') && shopId === id) return;
    if (id !== current) setProduct(id);
    await ensureFrame(id).promise;
    if (shopId === id) return;
    if (current !== id) return;   /* the visitor moved on to another box meanwhile */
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
  $$('[data-open]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    openShop(b.dataset.open, { instant: true });
  }));
  $$('[data-open-shop]').forEach((b) => b.addEventListener('click', () => openShop(b.dataset.openShop, { instant: true })));
  $$('[data-back]').forEach((b) => b.addEventListener('click', backToBoxes));
  cards.forEach((c) => {
    const p = c.querySelector('[data-prompt]');
    if (p) p.addEventListener('click', () => openShop(c.dataset.p));
  });

  /* ------------------------------------------------------ styling lightbox
     The six styling shots open enlarged and can be walked through: swipe on a
     phone, the ‹ › edges or the arrow keys on a desktop, Esc / a tap to close. */
  const LOOKS = [1, 2, 3, 4, 5, 6].map((n) => `assets/img/look-0${n}.webp?v=1796693833`);
  const LOOK_MS = 320;
  const LOOK_EASE = 'cubic-bezier(.22,.68,.28,1)';

  const lookModal = document.createElement('div');
  lookModal.className = 'look-modal';
  lookModal.setAttribute('role', 'dialog');
  lookModal.setAttribute('aria-modal', 'true');
  lookModal.setAttribute('aria-label', '실물 연출 사진 크게 보기');
  lookModal.innerHTML = `
    <button class="look-close" type="button" aria-label="닫기">×</button>
    <div class="look-stage">
      <div class="look-slide"><img alt="" draggable="false" /></div>
      <div class="look-slide"><img alt="" draggable="false" /></div>
    </div>
    <button class="look-nav look-prev" type="button" aria-label="이전 사진">‹</button>
    <button class="look-nav look-next" type="button" aria-label="다음 사진">›</button>
    <div class="look-count"><b>1</b><i> / ${LOOKS.length}</i></div>`;
  document.body.appendChild(lookModal);
  const lookStage = lookModal.querySelector('.look-stage');
  const lookSlides = $$('.look-slide', lookModal);
  const lookCount = lookModal.querySelector('.look-count b');
  const lookPrev = lookModal.querySelector('.look-prev');
  const lookNext = lookModal.querySelector('.look-next');
  let lookIdx = 0;        // photo shown now
  let lookFront = 0;      // which of the two layers holds it
  let lookOpen = false;
  let lookBusy = false;   // a slide is animating
  let lookQueued = 0;     // a press that arrived mid-slide
  let lookDrag = null;
  let lookSwiped = false; // a swipe just ran, so swallow the click behind it
  const lookW = () => lookStage.clientWidth || 1;

  function lookLabel(i) { return `marine flower 실물 연출 ${i + 1}`; }

  function lookOpenAt(i) {
    lookIdx = (i + LOOKS.length) % LOOKS.length;
    lookFront = 0;
    lookSlides.forEach((s, k) => {
      s.style.transition = 'none';
      s.style.transform = 'translate3d(0,0,0)';
      s.style.opacity = k === 0 ? '1' : '0';
    });
    const im = lookSlides[0].querySelector('img');
    im.src = LOOKS[lookIdx];
    im.alt = lookLabel(lookIdx);
    lookCount.textContent = lookIdx + 1;
    lookBusy = false;
    lookQueued = 0;
    lookDrag = null;
    lookSwiped = false;
    lookOpen = true;
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty('--look-sbw', (sbw > 0 ? sbw : 0) + 'px');
    document.documentElement.classList.add('look-open');
    lookModal.classList.add('on');
  }

  function lookClose() {
    if (!lookOpen) return;
    lookOpen = false;
    lookDrag = null;
    lookBusy = false;
    lookModal.classList.remove('on');
    document.documentElement.classList.remove('look-open');
  }

  function lookSettle(dir) {
    const w = lookW();
    const out = lookSlides[lookFront];
    const inn = lookSlides[1 - lookFront];
    const nextIdx = (lookIdx + dir + LOOKS.length) % LOOKS.length;
    lookBusy = true;
    lookCount.textContent = nextIdx + 1;
    out.style.transition = `transform ${LOOK_MS}ms ${LOOK_EASE}`;
    inn.style.transition = `transform ${LOOK_MS}ms ${LOOK_EASE}`;
    out.style.transform = `translate3d(${-dir * w}px,0,0)`;
    inn.style.transform = 'translate3d(0,0,0)';
    setTimeout(() => {
      out.style.transition = 'none';
      out.style.transform = 'translate3d(0,0,0)';
      out.style.opacity = '0';
      lookIdx = nextIdx;
      lookFront = 1 - lookFront;
      lookBusy = false;
      if (lookQueued) { const q = lookQueued; lookQueued = 0; lookGo(q); }
    }, LOOK_MS + 20);
  }

  function lookSnapBack(dir) {
    const out = lookSlides[lookFront];
    const inn = lookSlides[1 - lookFront];
    lookBusy = true;
    out.style.transition = `transform ${LOOK_MS}ms ${LOOK_EASE}`;
    inn.style.transition = `transform ${LOOK_MS}ms ${LOOK_EASE}`;
    out.style.transform = 'translate3d(0,0,0)';
    inn.style.transform = `translate3d(${dir * lookW()}px,0,0)`;
    setTimeout(() => {
      inn.style.transition = 'none';
      inn.style.opacity = '0';
      lookBusy = false;
    }, LOOK_MS + 20);
  }

  function lookGo(dir) {
    if (!lookOpen) return;
    if (lookBusy) { lookQueued = dir; return; }
    const ni = (lookIdx + dir + LOOKS.length) % LOOKS.length;
    const inn = lookSlides[1 - lookFront];
    const im = inn.querySelector('img');
    im.src = LOOKS[ni];
    im.alt = lookLabel(ni);
    inn.style.transition = 'none';
    inn.style.transform = `translate3d(${dir * lookW()}px,0,0)`;
    inn.style.opacity = '1';
    void inn.offsetWidth;
    lookSettle(dir);
  }

  lookPrev.addEventListener('click', (e) => { e.stopPropagation(); lookGo(-1); });
  lookNext.addEventListener('click', (e) => { e.stopPropagation(); lookGo(1); });
  lookModal.addEventListener('click', (e) => {
    if (e.target.closest('.look-nav')) return;
    if (lookSwiped) { lookSwiped = false; return; }
    lookClose();
  });

  lookModal.addEventListener('touchstart', (e) => {
    if (!lookOpen || lookBusy || e.touches.length !== 1) { lookDrag = null; return; }
    const t = e.touches[0];
    lookDrag = { x: t.clientX, y: t.clientY, dx: 0, dir: 0, axis: '' };
    lookSwiped = false;
  }, { passive: true });

  lookModal.addEventListener('touchmove', (e) => {
    if (!lookOpen || !lookDrag || e.touches.length !== 1) return;
    e.preventDefault();
    const t = e.touches[0];
    lookDrag.dx = t.clientX - lookDrag.x;
    const dy = t.clientY - lookDrag.y;
    if (!lookDrag.axis) {
      if (Math.abs(lookDrag.dx) < 8 && Math.abs(dy) < 8) return;
      lookDrag.axis = Math.abs(lookDrag.dx) > Math.abs(dy) ? 'x' : 'y';
    }
    if (lookDrag.axis !== 'x' || lookBusy) return;
    const dir = lookDrag.dx < 0 ? 1 : -1;
    if (!lookDrag.dir) {
      lookDrag.dir = dir;
      const ni = (lookIdx + dir + LOOKS.length) % LOOKS.length;
      const inn = lookSlides[1 - lookFront];
      const im = inn.querySelector('img');
      im.src = LOOKS[ni];
      im.alt = lookLabel(ni);
      inn.style.transition = 'none';
      inn.style.opacity = '1';
    }
    const w = lookW();
    const d = Math.max(-w, Math.min(w, lookDrag.dx));
    lookSlides[lookFront].style.transition = 'none';
    lookSlides[1 - lookFront].style.transition = 'none';
    lookSlides[lookFront].style.transform = `translate3d(${d}px,0,0)`;
    lookSlides[1 - lookFront].style.transform = `translate3d(${d + dir * w}px,0,0)`;
  }, { passive: false });

  function lookEndDrag(cancel) {
    if (!lookOpen || !lookDrag) return;
    const d = lookDrag;
    lookDrag = null;
    if (d.axis !== 'x' || !d.dir) return;
    if (cancel) { lookSnapBack(d.dir); return; }
    const far = Math.abs(d.dx) > Math.min(lookW() * 0.16, 80);
    if (far) { lookSwiped = true; lookSettle(d.dir); }
    else lookSnapBack(d.dir);
  }
  lookModal.addEventListener('touchend', () => lookEndDrag(false), { passive: true });
  lookModal.addEventListener('touchcancel', () => lookEndDrag(true), { passive: true });
  /* the page behind must not scroll under the lightbox */
  lookModal.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });

  shopIn.addEventListener('click', (e) => {
    const lk = e.target.closest('[data-look]');
    if (lk) {
      lookOpenAt(Number(lk.dataset.look) || 0);
      return;
    }
    const updateShopLine = () => {
      const fTotal = PRODUCTS[shopId].price * shopQty;
      const sTotal = shopAddon ? 15000 * shopAddonQty : 0;
      const fl = $('#shopFlowerLine');
      if (fl) fl.textContent = won(fTotal);
      const si = $('#shopSummaryItems');
      if (si) si.textContent = shopAddon
        ? `종이꽃 ${shopQty}개 + 룸 스프레이 ${shopAddonQty}개`
        : `종이꽃 ${shopQty}개`;
      $('#shopLine').textContent = won(fTotal + sTotal);
    };
    const addonBtn = e.target.closest('[data-addon]');
    if (addonBtn) {
      shopAddon = addonBtn.dataset.addon === '1';
      $$('.addon-opt', shopIn).forEach((b) => b.classList.toggle('is-on', b === addonBtn));
      const wrap = $('#shopAddonQtyWrap');
      if (wrap) wrap.hidden = !shopAddon;
      updateShopLine();
      return;
    }
    const astep = e.target.closest('[data-aq]');
    if (astep) {
      shopAddonQty = Math.min(9, Math.max(1, shopAddonQty + Number(astep.dataset.aq)));
      $('#shopAddonQty').textContent = shopAddonQty;
      $('#shopAddonLine').textContent = won(15000 * shopAddonQty);
      updateShopLine();
      return;
    }
    const step = e.target.closest('[data-sq]');
    if (step) {
      shopQty = Math.min(9, Math.max(1, shopQty + Number(step.dataset.sq)));
      $('#shopQty').textContent = shopQty;
      updateShopLine();
      return;
    }
    if (e.target.closest('#shopAdd')) {
      add(shopId, { qty: shopQty, open: true });
      if (shopAddon) add(shopId + '-spray', { qty: shopAddonQty, open: true });
      return;
    }
    if (e.target.closest('#shopBuy')) {
      add(shopId, { qty: shopQty, open: false });
      if (shopAddon) add(shopId + '-spray', { qty: shopAddonQty, open: false });
      openCheckout();
      return;
    }
    if (e.target.closest('[data-back]')) { backToBoxes(); }
  });

  const forceTopOnReload = () => window.scrollTo({ top: 0, behavior: 'auto' });
  window.addEventListener('load', () => requestAnimationFrame(forceTopOnReload));
  window.addEventListener('popstate', route);
  window.addEventListener('hashchange', route);

  measureBars();
  buildMarquee();
  setProduct(current);
  showPrompt(false);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { measureBars(); layoutMarquee(false); });
  }
  let resizeT = 0;
  const remeasure = () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { measureBars(); layoutMarquee(false); }, 120);
  };
  window.addEventListener('resize', remeasure);
  window.addEventListener('orientationchange', remeasure);
  /* safari collapses its bottom bar as you scroll, which changes innerHeight but
     sometimes only reaches us through the visual viewport */
  if (window.visualViewport) window.visualViewport.addEventListener('resize', remeasure);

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
        <div class="ci-thumb"><img src="${p.thumb || ('assets/img/art-' + id + '.png')}" alt="" /></div>
        <div>
          <div class="nm">(marine flower) ${p.name}</div>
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
      return `<div class="co-line"><span class="nm">(marine flower) ${p.name}<small>${p.kr} · ${q}개</small></span><span class="v">${won(p.price * q)}</span></div>`;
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
    const sc = document.getElementById('showcase');
    if (sc) sc.scrollIntoView({ behavior: 'smooth' });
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
    if (lookOpen) {
      if (e.key === 'Escape') { lookClose(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); lookGo(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); lookGo(1); return; }
      return;
    }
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

  /* ------------------------------------------- pause the turntables offscreen */
  if ('IntersectionObserver' in window) {
    const sio = new IntersectionObserver((es) => {
      es.forEach((en) => {
        const id = en.target.dataset.p;
        const m = mfOf(id);
        if (!m) return;
        if (en.isIntersecting && id === current) {
          m.resume?.();
        } else {
          m.pause?.();
          if (!document.body.classList.contains('shop')) restCard(id);
        }
      });
    }, { threshold: 0.04 });
    cards.forEach((c) => sio.observe(c));
  }

  /* ---------------------------------------------------------------- brand page */
  const brandPage = $('#brandPage');
  const navBrand = $('#navBrand');
  const navShop = $('#navShop');
  function syncNav(mode) {
    if (navBrand) navBrand.classList.toggle('is-on', mode === 'brand');
    if (navShop) navShop.classList.toggle('is-on', mode === 'shop');
  }
  const bpLogoStage = document.getElementById('bpLogoStage');
  /* ── the stop where the logo has taken its colour ──────────────────────────
     Scrolling down the logo stage paints the wordmark in its colour; once that
     colour is full the page should come to rest, and only move on with the next
     scroll. The page itself is never moved to that point: no scrollTo and no scroll
     snap (a root snap was measured to drag the page back up to half a screen after
     it had gone past, and to fight every small turn of the wheel). A scroll that
     would carry the page past the stop is simply stopped where it is — the touch's
     drag and the wheel's turn are cancelled, the one thing that cannot read as a
     backwards move — and the stop then keeps its hands off until the gesture is
     over, so the next scroll leaves freely. */
  let brandHeld = false;        /* the touch that reached the stop is held there */
  let brandFromAbove = false;   /* that touch began above the stop, not on it */
  let brandTouchY = 0;
  let brandWheelHeld = false;   /* the wheel burst that reached it is held there */
  let brandWheelPush = 0;       /* how far that burst has turned while held */
  let brandBurstY = -1;         /* where the page was when that burst began */
  let brandBurstAt = 0;

  function brandStopY() {
    if (!bpLogoStage) return -1;
    return Math.round(bpLogoStage.offsetTop + bpLogoStage.offsetHeight * 0.48);
  }
  function brandDown() {
    /* the stop belongs to the brand page only, and never while a wing is open */
    return document.body.classList.contains('is-brand') && !document.body.classList.contains('is-wing');
  }
  function updateBrandStage() {
    if (!bpLogoStage || !document.body.classList.contains('is-brand') || document.body.classList.contains('is-wing')) return;
    const r = bpLogoStage.getBoundingClientRect();
    /* the colour is complete a little before the stop, so the page comes to rest on
       a finished wordmark rather than on the last instant of its fade */
    const span = Math.max(1, bpLogoStage.offsetHeight * 0.44);
    const p = Math.min(1, Math.max(0, -r.top / span));
    // Gentle ease-in transition so hologram color seeps in slowly
    const t = p <= 0.16 ? 0 : p >= 0.96 ? 1 : (p - 0.16) / 0.80;
    const smooth = Math.pow(t * t * (3 - 2 * t), 1.35);
    bpLogoStage.style.setProperty('--clr', smooth.toFixed(3));
    updateDielineFold();
  }
  const dielineMap = $('#bpDielineMap');
  const dielineCompass = document.querySelector('.bp-dieline-compass');
  function smoothStep(e0, e1, x) {
    const u = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return u * u * (3 - 2 * u);
  }
  function updateDielineFold() {
    if (!dielineMap || !document.body.classList.contains('is-brand') || document.body.classList.contains('is-wing')) return;
    const r = dielineMap.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const cy = r.top + r.height * 0.5;
    let ot = 1, olr = 1, ob = 1;
    if (window.innerWidth <= 860) {
      const inCenter = cy <= vh * 0.78;
      ot = olr = ob = inCenter ? 1 : 0;
      [dielineMap, dielineCompass].forEach((el) => { if (el) el.classList.toggle('is-mob-open', inCenter); });
    } else {
      /* Scrolling down into view: top wing starts opening as soon as package peeks into bottom (0.92*vh), then left/right -> bottom */
      const closeY = vh * 0.92;
      const openY = vh - r.height * 1.02;
      if (r.top > openY) {
        const inP = Math.max(0, Math.min(1, (closeY - r.top) / Math.max(1, closeY - openY)));
        ot = smoothStep(0.00, 0.24, inP);
        olr = smoothStep(0.28, 0.62, inP);
        ob = smoothStep(0.60, 0.96, inP);
      }
    }
    [dielineMap, dielineCompass].forEach((el) => {
      if (!el) return;
      el.style.setProperty('--ot', ot.toFixed(3));
      el.style.setProperty('--olr', olr.toFixed(3));
      el.style.setProperty('--ob', ob.toFixed(3));
    });
    if (dielineCompass) {
      const setPE = (sel, v) => { const s = dielineCompass.querySelector(sel); if (s) s.style.pointerEvents = v > 0.15 ? 'auto' : 'none'; };
      setPE('.bp-slot.is-top', ot);
      setPE('.bp-slot.is-left', olr);
      setPE('.bp-slot.is-right', olr);
      setPE('.bp-slot.is-bottom', ob);
    }
  }
  window.addEventListener('scroll', updateBrandStage, { passive: true });

  /* ── keeping the wordmark screen where it was ───────────────────────────────
     The shimmer film is laid out inside the pinned stage from the start, so the
     stack would rest half a film higher than the wordmark-only screen it replaced.
     Half the film's own height (plus its gap) is measured here and published as
     --film-lift; CSS pushes the stack back down by that much at --clr 0 and lets it
     settle into its coloured place as the brand colour fills in. */
  const brandFilmBox = document.querySelector('.bp-film-in-stage');
  function measureFilmLift() {
    if (!bpLogoStage || !brandFilmBox) return;
    const h = brandFilmBox.offsetHeight;
    if (!h) return;                       /* the brand page is still hidden */
    const mt = parseFloat(getComputedStyle(brandFilmBox).marginTop) || 0;
    bpLogoStage.style.setProperty('--film-lift', ((h + mt) / 2).toFixed(1) + 'px');
  }
  window.addEventListener('resize', measureFilmLift, { passive: true });
  if (brandFilmBox && 'ResizeObserver' in window) {
    new ResizeObserver(measureFilmLift).observe(brandFilmBox);
  }

  /* the stop takes the gesture that reached it and holds it where it is: the drag
     is cancelled the moment it would carry the page past the colour, and every
     further drag inside the same touch is swallowed, so nothing moves back and
     nothing creeps on. A touch that begins at or below the stop is not held at all,
     so leaving always works on the next gesture. */
  function brandTouchStart(e) {
    brandHeld = false;
    brandTouchY = e.touches && e.touches.length ? e.touches[0].clientY : 0;
    /* only a gesture that came up from above the colour can be stopped by it: a
       touch that begins on the stop itself is already past it and leaves freely */
    brandFromAbove = brandDown() && window.scrollY < brandStopY() - 80;
  }
  function brandTouchEnd() { brandHeld = false; }
  function brandTouchMove(e) {
    if (!brandDown() || !e.touches || e.touches.length !== 1) return;
    const ty = e.touches[0].clientY;
    const goingDown = ty < brandTouchY - 0.5;   /* finger up = page down */
    brandTouchY = ty;
    if (brandHeld) { e.preventDefault(); return; }
    if (!brandFromAbove || !goingDown) return;
    const y = window.scrollY;
    const stop = brandStopY();
    if (stop < 0 || y < stop - 80 || y > stop + 80) return;
    /* the wordmark is complete here (--clr hits 1 a little earlier), so stop the
       page on it instead of letting the drag carry it past */
    e.preventDefault();
    brandHeld = true;
  }
  function brandWheel(e) {
    /* a turn of the wheel is one gesture while it keeps coming: the burst that
       arrives at the stop is swallowed there in full, and a burst begun after a
       pause (or begun at the stop) goes where it likes */
    const now = performance.now();
    const newBurst = brandBurstY < 0 || now - brandBurstAt > 200;
    brandBurstAt = now;
    if (newBurst) { brandBurstY = window.scrollY; brandWheelHeld = false; brandWheelPush = 0; }
    if (!brandDown()) return;
    if (brandWheelHeld) {
      /* held, but a hand that keeps turning is asking to go on: let it past, once */
      brandWheelPush += Math.abs(e.deltaY);
      if (brandWheelPush > 600) { brandWheelHeld = false; brandBurstY = window.scrollY; return; }
      e.preventDefault();
      return;
    }
    if (e.deltaY <= 0) return;
    const y = window.scrollY;
    const stop = brandStopY();
    if (stop < 0 || y < stop - 80 || y > stop + 80) return;
    if (brandBurstY >= stop - 80) return;   /* this burst began at the stop: leave */
    e.preventDefault();
    brandWheelHeld = true;
    brandWheelPush = Math.abs(e.deltaY);
  }
  /* the listeners exist only while the brand page is open: the showcase and the shop
     keep the same touch handling as before (a non-passive touchmove on the window
     would make the phone weigh every drag on the home page) */
  let brandListening = false;
  function brandListen(on) {
    if (on === brandListening) return;
    brandListening = on;
    const m = on ? 'addEventListener' : 'removeEventListener';
    window[m]('touchstart', brandTouchStart, { passive: true, capture: true });
    window[m]('touchend', brandTouchEnd, { passive: true, capture: true });
    window[m]('touchcancel', brandTouchEnd, { passive: true, capture: true });
    window[m]('touchmove', brandTouchMove, { passive: false, capture: true });
    window[m]('wheel', brandWheel, { passive: false, capture: true });
    if (!on) { brandHeld = false; brandWheelHeld = false; brandBurstY = -1; }
  }

  function openBrand({ keepHash = false } = {}) {
    if (document.body.classList.contains('shop')) backToBoxes();
    document.body.classList.add('is-brand');
    brandListen(true);
    if (brandPage) brandPage.hidden = false;
    measureFilmLift();
    syncNav('brand');
    if (!keepHash && location.hash !== '#brand') history.replaceState(null, '', '#brand');
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateBrandStage();
    filmResume();
  }
  function closeBrand({ keepHash = false } = {}) {
    brandListen(false);
    document.body.classList.remove('is-brand');
    if (brandPage) brandPage.hidden = true;
    if (brandFilm) brandFilm.pause();   // the film is off-screen now; don't keep decoding it
    syncNav('shop');
    if (!keepHash && (location.hash === '#brand' || location.hash.startsWith('#wing-'))) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }
  /* ── Marine Flower 4-wing black detail modal ── */
  const WINGS = [
    {
      id: 'left',
      pos: '01 / 04 · LEFT WING',
      kw: 'NAJEON FOR YOUNG LONG · 나전 복원 · 접근성',
      img: 'assets/img/wing-art-left.png?v=1796693833',
      title: '일상 속 나전의 현대적 복원',
      desc: '우리 일상에서 점차 멀어진 전통 나전(자개) 공예를 누구나 부담 없이 만날 수 있도록 복원했습니다. najeon for young long이라는 슬로건 아래, 복잡한 제작·유통 공정을 가벼운 플랫팩 키트로 단순화해 합리적인 가격과 쉬운 접근성을 함께 제공합니다.',
    },
    {
      id: 'bottom',
      pos: '02 / 04 · BOTTOM FLAP',
      kw: 'TRADITIONAL NAJEON · 전통 나전',
      img: 'assets/img/wing-art-bottom.png?v=1796693833',
      title: '전통 나전',
      desc: '전통 방식 그대로 나전을 깎아 낸 뒤 종이 위에 얹어, 접착제 없이 손끝으로 끼워 맞추며 나전의 빛을 직접 완성하는 조립 경험을 담았습니다.',
    },
    {
      id: 'top',
      pos: '03 / 04 · TOP FLAP',
      kw: 'SHIN SAIMDANG · CHOECHUNGDO · 신사임당 초충도',
      img: 'assets/img/wing-art-top.png?v=1796693833',
      title: '신사임당의 초충도에서 받은 영감',
      desc: '조선 중기 신사임당의 초충도(草蟲圖)가 지닌 담백한 구도와 생명력에서 영감을 받아 디자인했습니다. 여백 속에서 조용히 피어나는 풀과 꽃, 곤충의 정갈한 시선을 현대적인 선화로 재해석했습니다.',
    },
    {
      id: 'right',
      pos: '04 / 04 · RIGHT WING',
      kw: 'PURPOSE',
      img: 'assets/img/wing-art-right.png?v=1796693833',
      title: 'Gift · Interior · Proposal',
      desc: 'Gift — 시들지 않는 꽃과 자개 빛으로 오래 기억되는 선물을 전합니다.\nInterior — 물 주기나 관리 없이 책상\u2060·\u2060선반에 두는 조형 오브제로 곁에 둡니다.\nProposal — 마음을 건네는 특별한 날 진심을 오래 간직하는 프로포즈 용도로 제안합니다.',
    },
  ];
  const wingModal = document.getElementById('wingModal');
  const wingBack = document.getElementById('wingBack');
  const wingPos = document.getElementById('wingPos');
  const wingImg = document.getElementById('wingImg');
  const wingKw = document.getElementById('wingKw');
  const wingTitle = document.getElementById('wingTitle');
  const wingDesc = document.getElementById('wingDesc');
  const wingPrev = document.getElementById('wingPrev');
  const wingNext = document.getElementById('wingNext');
  let activeWingIdx = 0;
  let savedBrandScrollY = 0;

  let wingSwitchSeq = 0;
  WINGS.forEach((w) => { const im = new Image(); im.src = w.img; });

  function showWing(idx) {
    activeWingIdx = (idx + WINGS.length) % WINGS.length;
    const w = WINGS[activeWingIdx];
    const seq = ++wingSwitchSeq;
    const wmBody = wingModal?.querySelector('.wm-body');
    if (wmBody) wmBody.classList.add('is-switching');

    const apply = () => {
      if (seq !== wingSwitchSeq) return;
      wingPos.textContent = w.pos;
      wingImg.src = w.img;
      wingImg.alt = w.title;
      wingKw.textContent = w.kw;
      wingTitle.textContent = w.title;
      wingDesc.classList.toggle('is-purpose', w.id === 'right');
      wingDesc.textContent = '';
      (w.desc || '').split('\n').forEach((line) => {
        const el = document.createElement('span');
        el.className = 'wm-desc-line';
        el.textContent = line;
        wingDesc.appendChild(el);
      });
      requestAnimationFrame(() => {
        if (seq === wingSwitchSeq && wmBody) wmBody.classList.remove('is-switching');
      });
    };

    const pre = new Image();
    pre.src = w.img;
    if (pre.complete && pre.naturalWidth) {
      apply();
    } else if (typeof pre.decode === 'function') {
      pre.decode().then(apply, apply);
    } else {
      pre.onload = apply;
      pre.onerror = apply;
    }
    if (location.hash !== '#wing-' + w.id) history.replaceState(null, '', '#wing-' + w.id);
  }
  function openWing(id) {
    const idx = Math.max(0, WINGS.findIndex((w) => w.id === id));
    savedBrandScrollY = window.scrollY;
    showWing(idx);
    document.body.classList.add('is-wing');
    if (wingModal) wingModal.hidden = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function closeWing() {
    document.body.classList.remove('is-wing');
    if (wingModal) wingModal.hidden = true;
    if (document.body.classList.contains('is-brand')) history.replaceState(null, '', '#brand');
    const dielineEl = document.querySelector('.bp-dieline-stage');
    const targetY = savedBrandScrollY > 120
      ? savedBrandScrollY
      : (dielineEl ? Math.max(0, dielineEl.getBoundingClientRect().top + window.scrollY - 96) : 0);
    window.scrollTo({ top: targetY, behavior: 'auto' });
  }
  document.querySelectorAll('.bp-pin').forEach((btn) => {
    btn.addEventListener('click', () => openWing(btn.dataset.wing));
  });
  const bpSlots = [...document.querySelectorAll('.bp-slot')];
  if (bpSlots.length) {
    // Desktop: enlarge CLICK when pointer approaches within 150px
    const bpStage = document.querySelector('.bp-dieline-stage');
    bpStage?.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      bpSlots.forEach((slot) => {
        const r = slot.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        slot.classList.toggle('is-near', dist < 155);
      });
    });
    bpStage?.addEventListener('pointerleave', () => {
      bpSlots.forEach((s) => s.classList.remove('is-near'));
    });
    // Mobile: enlarge CLICK when scrolled into view
    if ('IntersectionObserver' in window) {
      const slotIo = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          en.target.classList.toggle('is-seen', en.isIntersecting);
        });
      }, { threshold: 0.35 });
      bpSlots.forEach((s) => slotIo.observe(s));
    }
  }
  wingBack?.addEventListener('click', closeWing);
  wingPrev?.addEventListener('click', () => showWing(activeWingIdx - 1));
  wingNext?.addEventListener('click', () => showWing(activeWingIdx + 1));
  const wingArtBox = document.querySelector('#wingModal .wm-art');
  let wingTouchTimer = 0;
  if (wingArtBox) {
    const showControls = () => {
      wingArtBox.classList.add('is-touched');
      clearTimeout(wingTouchTimer);
      wingTouchTimer = setTimeout(() => wingArtBox.classList.remove('is-touched'), 2600);
    };
    wingArtBox.addEventListener('touchstart', showControls, { passive: true });
    wingArtBox.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') showControls();
    });
  }

  syncNav('shop');
  if (navBrand) navBrand.addEventListener('click', (e) => { e.preventDefault(); if (document.body.classList.contains('is-wing')) closeWing(); openBrand(); });
  const goHomeTop = (e) => {
    e.preventDefault();
    if (document.body.classList.contains('is-wing')) {
      document.body.classList.remove('is-wing');
      if (wingModal) wingModal.hidden = true;
    }
    closeBrand();
    if (document.body.classList.contains('shop')) backToBoxes();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };
  if (navShop) navShop.addEventListener('click', goHomeTop);
  document.querySelectorAll('.top-chrome .brand').forEach((el) => el.addEventListener('click', goHomeTop));
  const brandBack = $('#brandBack');
  if (brandBack) brandBack.addEventListener('click', () => { closeWing(); closeBrand(); window.scrollTo({ top: 0, behavior: 'auto' }); });
  const brandToShop = $('#brandToShop');
  if (brandToShop) brandToShop.addEventListener('click', () => { closeWing(); closeBrand(); window.scrollTo({ top: 0, behavior: 'auto' }); });
  const brandLogo = document.querySelector('.brand > a');
  if (brandLogo) brandLogo.addEventListener('click', (e) => {
    if (document.body.classList.contains('is-wing') || document.body.classList.contains('is-brand') || document.body.classList.contains('shop')) {
      e.preventDefault();
      closeBrand();
      if (document.body.classList.contains('shop')) backToBoxes();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  });
  if (brandPage) {
    brandPage.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-look]');
      if (!btn) return;
      const lm = $('#lookModal'), lmi = $('#lookModalImg');
      if (lm && lmi) { lmi.src = btn.dataset.look; lm.classList.add('on'); lm.setAttribute('aria-hidden', 'false'); }
    });
  }
  /* ── NAJEON SHIMMER FILM ────────────────────────────────────────────────
     The brand film has to keep looping with no seam, on iOS Safari and inside
     KakaoTalk's in-app browser too. Those two ignore the autoplay attribute
     until the viewer touches the page, and they release the decoder while the
     clip is off-screen, so the film is nudged back into play from every place
     it can have stalled – the brand page opening, the video entering the
     viewport, the first gesture anywhere, the tab coming back, and the clip
     reaching its end (a fallback for a browser that ignores `loop`). Nothing
     restarts the clip on a timer, so the picture never jumps. */
  const brandFilm = document.querySelector('.bp-film-video');
  function filmPlay() {
    if (!brandFilm) return;
    const p = brandFilm.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }
  function filmResume() {
    if (!brandFilm || (brandPage && brandPage.hidden)) return;
    if (brandFilm.paused) filmPlay();
  }
  if (brandFilm) {
    brandFilm.muted = true;               // iOS reads the property, not the attribute
    brandFilm.defaultMuted = true;
    brandFilm.loop = true;
    brandFilm.playsInline = true;
    brandFilm.setAttribute('playsinline', '');
    brandFilm.setAttribute('webkit-playsinline', '');
    brandFilm.addEventListener('ended', () => {
      try { brandFilm.currentTime = 0; } catch (e) {}
      filmPlay();
    });
    if ('IntersectionObserver' in window) {
      const filmIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) filmResume(); });
      }, { threshold: 0.01 });
      filmIO.observe(brandFilm);
    }
    ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach((ev) => {
      window.addEventListener(ev, filmResume, { passive: true, capture: true });
    });
    window.addEventListener('scroll', filmResume, { passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) filmResume(); });
  }

  function restoreRouteFromHash() {
    const h = location.hash || '';
    if (h === '#brand') {
      openBrand({ keepHash: true });
    } else if (h.startsWith('#wing-')) {
      openBrand({ keepHash: true });
      openWing(h.slice(6));
    } else if (h.startsWith('#shop-')) {
      const id = h.slice(6);
      if (PRODUCTS[id]) {
        closeWing();
        closeBrand({ keepHash: true });
        openShop(id, { instant: true });
      }
    }
  }
  restoreRouteFromHash();
  document.documentElement.classList.remove('boot-hold');
  document.documentElement.style.background = '';
  window.addEventListener('hashchange', restoreRouteFromHash);

  renderCart();
})();
