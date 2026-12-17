/* ═══════════════════════════════════════════════════════════════
   대치동시크릿 마이페이지 — 짝꿍 : themes/mypage.css

   하는 일
     ① body 에 sl-my 를 붙여 꾸미기가 걸리게 합니다
     ② 왼쪽 메뉴 글자 **앞에** 아이콘을, 뒤에 개수를 덧붙입니다 (링크 자체와 주소는 손대지 않습니다)
     ③ 「재입고 알림」 메뉴 한 줄만 감춥니다
     ④ 주문 조회 — 다운로드 단추를 누르면 **먼저 확인 창**을 띄웁니다 (2026-09-09)
        「상품명을 잘 확인하셨나요? 디지털 상품이라 다운로드 받으시면 환불이 어려워요!」
        + 고른 자료 이름 → [자료명 다시 확인하기] / [이해했어요, 다운로드]
        이해했어요를 누르면 아임웹이 하던 그대로(같은 주소로) 다운로드가 시작됩니다.
     ⑤ 주문 조회 — 「여러 자료 한번에 받기」: 자료마다 체크칸 · 모두 선택/해제 · 고른 것을 차례로 받습니다
        (같은 확인 창에 고른 자료 이름이 목록으로 뜹니다. 브라우저가 「여러 파일 다운로드 허용」을 한 번 물을 수 있습니다)
     ⑥ 「구매평 작성」 단추 위에 말풍선 — 「구매평을 작성해주시면 적립금 최대 1,500원!」

   ④⑤는 아임웹 단추의 동작을 **가로채 잠깐 미루는 것**뿐입니다. 아임웹 단추는 onclick 에
   다운로드 주소를 들고 있고(handleOmsDigitalDownload → location.href), 우리는 그 주소를 그대로 씁니다.
   우리 코드가 어떤 이유로든 죽으면 확인 창 없이 예전처럼 바로 다운로드됩니다.
   구매확정·구매평·위시 빼기·정보 저장은 손대지 않습니다.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  /* 메뉴 글자 → 앞에 붙일 그림 */
  var ICON = {
    '주문 조회': '📦',
    '최근 본 상품': '🕘',
    '위시 리스트': '🩷',
    '쿠폰': '🎟',
    '시크릿적립금': '💰',
    '1:1 문의': '💬',
    '정보 수정': '⚙️',
    '회원탈퇴': '🚪'
  };
  /* 쓰지 않는 메뉴 */
  var HIDE = ['재입고 알림'];

  function plain(s) {
    /* 「🩷시크릿적립금🩷」 처럼 하트가 붙어 있어 떼고 견줍니다 */
    return String(s || '').replace(/[^0-9A-Za-z가-힣:. ]/g, '').replace(/\s+/g, ' ').trim();
  }

  /* 인사 칸에 적힌 적립금·쿠폰 수를 메뉴 옆에 옮겨 적습니다 (읽기만 합니다) */
  function counts() {
    var out = {};
    /* 적립금은 「16,900」처럼 자릿수가 길어 메뉴 글자를 두 줄로 밀어냅니다.
       금액은 바로 위 인사 칸에 크게 적혀 있으니 메뉴에는 붙이지 않습니다. */
    var c = document.querySelector('.head .coupon-view .text-32');
    if (c) out['쿠폰'] = (c.textContent || '').trim();
    var w = document.querySelector('#titleWishlist, #wish_cnt em');
    if (w) out['위시 리스트'] = (w.textContent || '').trim();
    return out;
  }

  function dress() {
    var lis = document.querySelectorAll('.shop-content.mypage .col-md-2 ul li');
    if (!lis.length) return false;
    var n = counts();

    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      var a = li.querySelector('a');
      if (!a) continue;
      var name = plain(li.textContent);

      if (HIDE.indexOf(name) >= 0) { li.classList.add('sl-hide'); continue; }
      if (a.dataset.slDone === '1') continue;
      a.dataset.slDone = '1';

      /* 그림은 링크 **안 맨 앞**에 넣습니다 — 링크를 새로 만들지 않습니다 */
      if (ICON[name]) {
        var ic = document.createElement('i');
        ic.className = 'sl-ic';
        ic.textContent = ICON[name];
        a.insertBefore(ic, a.firstChild);
      }
      if (n[name] && n[name] !== '0') {
        var b = document.createElement('span');
        b.className = 'sl-n';
        b.textContent = n[name];
        a.appendChild(b);
      }
    }
    return true;
  }

  /* ═══════════════ 주문 조회 — 다운로드 확인 창 · 여러 개 받기 · 구매평 말풍선 ═══════════════ */
  var REVIEW_TIP = '구매평을 작성해주시면 적립금 최대 1,500원!';

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  /* 상품 이름 앞뒤의 하트 같은 그림 글자를 뗍니다 (🩷 ❤️) */
  function cleanName(t) {
    return String(t || '').replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|\uFE0F/g, '').replace(/\s+/g, ' ').trim();
  }
  /* 아임웹 단추가 onclick 에 들고 있는 다운로드 주소 */
  function hrefOf(btn) {
    var m = /handleOmsDigitalDownload\([^,]*,\s*'([^']+)'/.exec(btn.getAttribute('onclick') || '');
    return m ? m[1].replace(/&amp;/g, '&') : '';
  }
  function rowOf(btn) { return btn.closest('tr.content') || btn.closest('tr') || btn.closest('li'); }
  function nameOf(row) {
    var el = row && (row.querySelector('.text-bold') || row.querySelector('a[href*="shop_view"]'));
    return cleanName(el ? el.textContent : '') || '주문하신 자료';
  }
  function allDlButtons() {
    return [].slice.call(document.querySelectorAll('#shop_mypage_orderlist .btn-digital-download, .shop-content.mypage .btn-digital-download'));
  }

  /* ── 확인 창 ── */
  function closeConfirm() {
    var m = document.getElementById('sl-dl');
    if (m) m.parentNode.removeChild(m);
    document.body.classList.remove('sl-dl-open');
  }
  function openConfirm(items, onOk) {
    closeConfirm();
    var many = items.length > 1;
    var m = document.createElement('div');
    m.id = 'sl-dl';
    m.innerHTML =
      '<div class="sl-dl-back" data-act="cancel"></div>' +
      '<div class="sl-dl-box" role="dialog" aria-modal="true" aria-labelledby="sl-dl-t">' +
        '<div class="sl-dl-ic">📄</div>' +
        '<h3 class="sl-dl-t" id="sl-dl-t">' + (many ? '자료 ' + items.length + '개, 잘 확인하셨나요?' : '상품명을 잘 확인하셨나요?') + '</h3>' +
        '<p class="sl-dl-s">디지털 상품이라 상품을 다운로드 받으시면 <b>환불이 어려워요!</b></p>' +
        '<div class="sl-dl-list-t">' + (many ? '지금 받을 자료' : '지금 받을 자료') + '</div>' +
        '<ul class="sl-dl-list">' + items.map(function (it) { return '<li>' + esc(it.name) + '</li>'; }).join('') + '</ul>' +
        '<div class="sl-dl-btns">' +
          '<button type="button" class="sl-dl-no" data-act="cancel">자료명 다시 확인하기</button>' +
          '<button type="button" class="sl-dl-ok" data-act="ok">이해했어요, 다운로드</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    document.body.classList.add('sl-dl-open');
    m.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'ok') { closeConfirm(); onOk(); }
      else closeConfirm();
    });
    var onKey = function (e) { if (e.key === 'Escape') { closeConfirm(); document.removeEventListener('keydown', onKey); } };
    document.addEventListener('keydown', onKey);
    var ok = m.querySelector('.sl-dl-ok');
    if (ok) ok.focus();
  }

  /* ── 실제 받기 ──
     아임웹은 같은 인터넷에서 5분 동안 다운로드를 10번 안팎 넘기면 「접근 제한」 화면(403)으로 막고,
     5분쯤 지나야 풀립니다(2026-12-17 측정). 그래서
       · 막힘은 조금 늦게 걸려서 14개쯤은 이어서 바로 받아집니다 → 미리 기다리지 않고 차례로 받습니다
       · 막히면 1분마다 다시 두드려, 풀리는 대로 못 받은 것부터 이어 받습니다 (진행 막대는 그대로)
       · 다운로드 주소는 몇 분 뒤 만료되므로 이어 받기 전에 주문 목록에서 새로 읽어 옵니다
     하나만 받을 때는 아임웹 함수 그대로(location.href), 5분에 8개를 넘긴 뒤에는 막혀도 이어지게 같은 줄에 세웁니다. */
  var DL_MANY = 8, DL_WIN = 310000, DL_GAP = 900, DL_RETRY = 60000, DL_KEY = 'sl_dl_times';
  var Q = [], Q_TOTAL = 0, Q_RUN = false, Q_UNTIL = 0, Q_READ = 0, Q_FAIL = [];

  function dlTimes() {
    var now = Date.now(), v = [];
    try { v = JSON.parse(localStorage.getItem(DL_KEY) || '[]'); } catch (e) { /* 빈 목록 */ }
    return (Array.isArray(v) ? v : []).filter(function (t) { return t > now - DL_WIN && t <= now; });
  }
  function dlMark() {
    var v = dlTimes(); v.push(Date.now());
    try { localStorage.setItem(DL_KEY, JSON.stringify(v)); } catch (e) { /* 저장 못 하면 이 화면에서만 */ }
  }
  function keyOf(href) { return href.replace(/([?&])t=[^&]*/, '$1'); }
  function freshLinks(done) {
    if (Date.now() - Q_READ < 60000 || !window.fetch) { done(); return; }
    /* 주문 목록은 화면이 열린 뒤 이 요청으로 따로 불려 옵니다 (「더보기」= 다음 page) */
    var old = /order-type=migration/.test(location.search) ? 'Y' : 'N', map = {};
    function page(n) {
      return fetch('/shop/oms/OMS_mypage_order_list.cm', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' },
        body: 'page=' + n + '&type=order&isMigration=' + old + '&summary_status=&summary_months=3'
      }).then(function (r) { return r.json(); }).then(function (j) {
        [].forEach.call(new DOMParser().parseFromString(j.html || '', 'text/html').querySelectorAll('.btn-digital-download'), function (b) {
          var u = hrefOf(b); if (u) map[keyOf(u)] = u;
        });
        var left = Q.some(function (it) { return !map[keyOf(it.href)]; });
        return left && n < Math.min(+j.pageCount || 1, 10) ? page(n + 1) : null;
      });
    }
    page(1).catch(function () { /* 못 읽으면 가지고 있던 주소로 */ }).then(function () {
      Q.forEach(function (it) { it.href = map[keyOf(it.href)] || it.href; });
      Q_READ = Date.now();
      done();
    });
  }
  /* 진행 막대 — got: 받은 개수, rest: 잠깐 막혀 쉬는 중 */
  function panel(title, sub, got, rest) {
    var p = document.getElementById('sl-dl-go');
    if (!title) { if (p) p.parentNode.removeChild(p); return; }
    if (!p) {
      p = document.createElement('div'); p.id = 'sl-dl-go'; p.setAttribute('role', 'status');
      p.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100000;width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;background:#fff;border:1px solid #f3c6d5;box-shadow:0 8px 28px rgba(60,20,40,.18);font-size:13px;line-height:1.6;color:#555;word-break:keep-all';
      p.innerHTML = '<div style="display:flex;justify-content:space-between;gap:12px;font-size:15px;font-weight:700;color:#222"><span data-t></span><span data-n style="color:#e4587e;white-space:nowrap"></span></div>' +
        '<div style="height:10px;margin:10px 0 8px;background:#fbe6ed;border-radius:5px;overflow:hidden"><div data-b style="height:100%;width:0;background:#e4587e;border-radius:5px;transition:width .5s"></div></div><div data-s></div>';
      document.body.appendChild(p);
    }
    var all = Math.max(Q_TOTAL, 1), set = function (k, v) { var e = p.querySelector(k); if (e.textContent !== v) e.textContent = v; };
    set('[data-t]', title); set('[data-s]', sub); set('[data-n]', got + ' / ' + all);
    var bar = p.querySelector('[data-b]');
    bar.style.width = Math.round(got / all * 100) + '%';
    if (rest && !bar._a && bar.animate) bar._a = bar.animate([{ opacity: 1 }, { opacity: .45 }, { opacity: 1 }], { duration: 1600, iterations: Infinity });
    if (!rest && bar._a) { bar._a.cancel(); bar._a = null; }
  }
  function frameGet(it) {
    var f = document.createElement('iframe');
    f.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    /* 오류 화면의 alert · history.back 이 이 창까지 뒤로 넘겨 나머지가 끊기므로 스크립트는 막습니다 */
    f.setAttribute('sandbox', 'allow-downloads allow-same-origin');
    /* 파일이 내려오면 화면이 안 바뀌고, 막히면 안내 화면이 열립니다 → 그때만 다시 줄 세우기 */
    f.onload = function () {
      var t = '';
      try { t = f.contentDocument.documentElement.textContent || ''; } catch (e) { return; }
      if (it.again) return;
      if (/횟수가 초과/.test(t)) { it.again = true; Q_FAIL.push(it.name); return; }
      var old = /링크가 만료/.test(t);
      if (!old && t.indexOf('접근 제한') < 0) return;
      it.again = true;
      Q.unshift({ name: it.name, href: it.href, n: (it.n || 0) + 1 });
      Q_TOTAL = Math.max(Q_TOTAL, Q.length);
      Q_UNTIL = Date.now() + (old ? 0 : DL_RETRY); Q_READ = 0;
      if (!Q_RUN) { Q_RUN = true; step(); }
    };
    f.src = it.href;
    document.body.appendChild(f);
    setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 90000);
  }
  function step() {
    var got = Q_TOTAL - Q.length;
    if (!Q.length) {
      Q_RUN = false;
      panel('다운로드를 모두 시작했어요', '브라우저의 다운로드 목록에서 확인해 주세요.', got);
      /* 마지막 것의 결과가 늦게 올 수 있어 조금 뒤에 못 받은 자료를 알립니다 */
      setTimeout(function () {
        if (Q_RUN || !Q_FAIL.length) return;
        panel(Q_FAIL.length + '개는 받지 못했어요', Q_FAIL.join(', ') + ' — 카카오톡 채널 @대치동시크릿 으로 알려 주세요.', Math.max(got - Q_FAIL.length, 0));
      }, 2500);
      setTimeout(function () { if (!Q_RUN) { panel(''); Q_TOTAL = 0; Q_FAIL = []; } }, Q_FAIL.length ? 20000 : 8000);
      return;
    }
    if (Q[0].n > 10) {
      Q = []; Q_FAIL = []; Q_TOTAL = 0; Q_RUN = false; panel('');
      alert('지금은 나머지 자료를 받을 수 없어요. 잠시 뒤 다시 시도하시거나 카카오톡 채널 @대치동시크릿 으로 알려 주세요.');
      return;
    }
    if (Q_UNTIL > Date.now()) {
      panel('자료를 이어서 받고 있어요', '자료가 많아 조금 천천히 받고 있어요. 이 창을 닫지 말아 주세요.', got, true);
      setTimeout(step, 1000);
      return;
    }
    freshLinks(function () {
      var it = Q.shift();
      dlMark(); frameGet(it);
      panel('자료를 받고 있어요', '이 창을 닫지 말아 주세요.', Q_TOTAL - Q.length);
      setTimeout(step, DL_GAP);
    });
  }
  function downloadMany(items) {
    items.forEach(function (it) { Q.push({ name: it.name, href: it.href }); });
    Q_TOTAL += items.length;
    if (!Q_RUN) { Q_RUN = true; step(); }
  }
  function downloadOne(href, name) {
    if (Q_RUN || dlTimes().length >= DL_MANY) { downloadMany([{ name: name, href: href }]); return; }
    dlMark();
    try {
      if (window.SITE_SHOP_DETAIL && typeof SITE_SHOP_DETAIL.handleOmsDigitalDownload === 'function') {
        SITE_SHOP_DETAIL.handleOmsDigitalDownload(null, href);
        return;
      }
    } catch (e) { /* 아래로 */ }
    location.href = href;
  }
  window.addEventListener('beforeunload', function (e) {
    if (Q_RUN && Q.length) { e.preventDefault(); e.returnValue = ''; }
  });

  /* ── 다운로드 단추 가로채기 (한 번만 답니다) ──
     문서 맨 바깥에서 capture 로 먼저 받아, 아임웹 onclick 이 돌기 전에 멈추고 창을 띄웁니다.
     이해했어요 → 아임웹 함수에 같은 주소를 넘깁니다. */
  var HOOKED = false;
  function hookDownload() {
    if (HOOKED) return;
    HOOKED = true;
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-digital-download');
      if (!btn) return;
      var href = hrefOf(btn);
      if (!href) return;                        /* 주소를 못 읽으면 아임웹 것에 맡깁니다 */
      e.preventDefault();
      e.stopImmediatePropagation();
      var nm = nameOf(rowOf(btn));
      openConfirm([{ name: nm, href: href }], function () { downloadOne(href, nm); });
    }, true);
  }

  /* ── 여러 자료 한번에 받기 ── */
  function pickedItems() {
    var out = [];
    allDlButtons().forEach(function (btn) {
      var row = rowOf(btn);
      var cb = row && row.querySelector('.sl-pick input');
      if (cb && cb.checked) out.push({ name: nameOf(row), href: hrefOf(btn) });
    });
    return out.filter(function (it) { return it.href; });
  }
  function setAll(on) {
    document.querySelectorAll('.sl-pick input').forEach(function (cb) { cb.checked = on; });
    refreshBar();
  }
  function refreshBar() {
    var bar = document.getElementById('sl-multi');
    if (!bar) return;
    var n = pickedItems().length;
    var b = bar.querySelector('[data-act="go"]');
    b.textContent = n ? '선택한 ' + n + '개 다운로드' : '받을 자료를 골라 주세요';
    b.disabled = !n;
  }
  function multiOn() { return document.body.classList.contains('sl-multi'); }
  function toggleMulti(on) {
    document.body.classList.toggle('sl-multi', on);
    var bar = document.getElementById('sl-multi');
    if (bar) bar.classList.toggle('on', on);
    if (!on) setAll(false);
    refreshBar();
  }
  function dressOrders() {
    var list = document.getElementById('shop_mypage_orderlist');
    var btns = allDlButtons();
    if (!list || !btns.length) return;

    /* 위쪽 막대 */
    if (!document.getElementById('sl-multi')) {
      var bar = document.createElement('div');
      bar.id = 'sl-multi';
      bar.innerHTML =
        '<button type="button" class="sl-mb sl-mb-open" data-act="open">📥 여러 자료 한번에 받기</button>' +
        '<div class="sl-mb-tools">' +
          '<span class="sl-mb-hint">받을 자료에 체크하세요</span>' +
          '<button type="button" class="sl-mb" data-act="all">모두 선택</button>' +
          '<button type="button" class="sl-mb" data-act="none">모두 해제</button>' +
          '<button type="button" class="sl-mb sl-mb-go" data-act="go" disabled>받을 자료를 골라 주세요</button>' +
          '<button type="button" class="sl-mb sl-mb-x" data-act="close" aria-label="닫기">✕</button>' +
        '</div>';
      list.parentNode.insertBefore(bar, list);
      bar.addEventListener('click', function (e) {
        var a = e.target.closest('[data-act]');
        if (!a) return;
        var act = a.dataset.act;
        if (act === 'open') toggleMulti(true);
        else if (act === 'close') toggleMulti(false);
        else if (act === 'all') setAll(true);
        else if (act === 'none') setAll(false);
        else if (act === 'go') {
          var items = pickedItems();
          if (!items.length) return;
          openConfirm(items, function () { downloadMany(items); toggleMulti(false); });
        }
      });
    }

    btns.forEach(function (btn) {
      var row = rowOf(btn);
      if (!row || row.querySelector('.sl-pick')) return;
      /* 체크칸 — 이름 바로 앞에. 라벨을 누르면 체크됩니다 */
      var nameEl = row.querySelector('.text-bold');
      var lab = document.createElement('label');
      lab.className = 'sl-pick';
      lab.innerHTML = '<input type="checkbox"><span>받기</span>';
      lab.addEventListener('click', function (e) { e.stopPropagation(); });
      lab.querySelector('input').addEventListener('change', refreshBar);
      var cell = row.querySelector('td') || row;
      if (nameEl && nameEl.parentNode) nameEl.parentNode.insertBefore(lab, nameEl);
      else cell.insertBefore(lab, cell.firstChild);
      /* 아임웹은 휴대폰 주문 목록에서 다운로드 단추를 감춥니다(hidden-xs) → 같은 일을 하는 단추를 이름 칸에 답니다 */
      var mob = document.createElement('button');
      mob.type = 'button'; mob.className = 'sl-mob-dl'; mob.textContent = '다운로드';
      mob.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        btn.click();                              /* 위 확인 창 → 받기 순서를 그대로 탑니다 */
      });
      cell.appendChild(mob);
    });

    /* 구매평 말풍선 */
    document.querySelectorAll('#shop_mypage_orderlist .btn-write-review').forEach(function (b) {
      var wrap = b.parentNode;
      if (!wrap || b.dataset.slTip === '1') return;
      b.dataset.slTip = '1';
      var tip = document.createElement('div');
      tip.className = 'sl-rv-tip';
      tip.textContent = REVIEW_TIP;
      /* 단추 줄은 column-reverse 라 **맨 뒤에** 붙이면 맨 위(구매평 작성 바로 위)에 보입니다 */
      wrap.appendChild(tip);
    });
  }

  function run() {
    if (!document.querySelector('.shop-content.mypage')) return;
    document.body.classList.add('sl-my');
    dress();
    try { hookDownload(); dressOrders(); } catch (e) { /* 꾸미기가 실패해도 아임웹 단추는 그대로 동작합니다 */ }
  }

  run();
  window.addEventListener('load', run);
  setTimeout(run, 400);
  setTimeout(run, 1400);
  setTimeout(run, 3000);
  /* 정보 수정 창은 나중에 열립니다 — 그때도 꾸미기가 걸려 있으면 됩니다 */
  document.addEventListener('click', function () { setTimeout(run, 500); });
})();
