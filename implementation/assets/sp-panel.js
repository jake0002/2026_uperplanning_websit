/* 262 리서치 패널 등록(/ux-research/panel/) — 양식 동작. 문구 사전·다국어 전환은 SP_PANEL_I18N(2단계)에서 덮어씀. */
(function () {
  'use strict';
  var form = document.getElementById('panel-form');
  if (!form) return;

  /* ---- 선택지(값 = 저장 코드, 글자 = 화면 표시) ---- */
  var SIDO = [
    ['서울특별시', '종로구 중구 용산구 성동구 광진구 동대문구 중랑구 성북구 강북구 도봉구 노원구 은평구 서대문구 마포구 양천구 강서구 구로구 금천구 영등포구 동작구 관악구 서초구 강남구 송파구 강동구'],
    ['부산광역시', '중구 서구 동구 영도구 부산진구 동래구 남구 북구 해운대구 사하구 금정구 강서구 연제구 수영구 사상구 기장군'],
    ['대구광역시', '중구 동구 서구 남구 북구 수성구 달서구 달성군 군위군'],
    ['인천광역시', '제물포구 영종구 미추홀구 연수구 남동구 부평구 계양구 서구 검단구 강화군 옹진군'],
    ['광주광역시', '동구 서구 남구 북구 광산구'],
    ['대전광역시', '동구 중구 서구 유성구 대덕구'],
    ['울산광역시', '중구 남구 동구 북구 울주군'],
    ['세종특별자치시', '세종시'],
    ['경기도', '수원시 성남시 의정부시 안양시 부천시 광명시 평택시 동두천시 안산시 고양시 과천시 구리시 남양주시 오산시 시흥시 군포시 의왕시 하남시 용인시 파주시 이천시 안성시 김포시 화성시 광주시 양주시 포천시 여주시 연천군 가평군 양평군'],
    ['강원특별자치도', '춘천시 원주시 강릉시 동해시 태백시 속초시 삼척시 홍천군 횡성군 영월군 평창군 정선군 철원군 화천군 양구군 인제군 고성군 양양군'],
    ['충청북도', '청주시 충주시 제천시 보은군 옥천군 영동군 증평군 진천군 괴산군 음성군 단양군'],
    ['충청남도', '천안시 공주시 보령시 아산시 서산시 논산시 계룡시 당진시 금산군 부여군 서천군 청양군 홍성군 예산군 태안군'],
    ['전북특별자치도', '전주시 군산시 익산시 정읍시 남원시 김제시 완주군 진안군 무주군 장수군 임실군 순창군 고창군 부안군'],
    ['전라남도', '목포시 여수시 순천시 나주시 광양시 담양군 곡성군 구례군 고흥군 보성군 화순군 장흥군 강진군 해남군 영암군 무안군 함평군 영광군 장성군 완도군 진도군 신안군'],
    ['경상북도', '포항시 경주시 김천시 안동시 구미시 영주시 영천시 상주시 문경시 경산시 의성군 청송군 영양군 영덕군 청도군 고령군 성주군 칠곡군 예천군 봉화군 울진군 울릉군'],
    ['경상남도', '창원시 진주시 통영시 사천시 김해시 밀양시 거제시 양산시 의령군 함안군 창녕군 고성군 남해군 하동군 산청군 함양군 거창군 합천군'],
    ['제주특별자치도', '제주시 서귀포시']
  ];
  var NAT = [['KR', '대한민국'], ['CN', '중국'], ['VN', '베트남'], ['US', '미국'], ['JP', '일본'], ['ID', '인도네시아'], ['RU', '러시아'],
    ['UZ', '우즈베키스탄'], ['MN', '몽골'], ['PH', '필리핀'], ['TH', '태국'], ['NP', '네팔'], ['KH', '캄보디아'], ['MM', '미얀마'],
    ['KZ', '카자흐스탄'], ['IN', '인도'], ['LK', '스리랑카'], ['BD', '방글라데시'], ['PK', '파키스탄'], ['MY', '말레이시아'], ['TW', '대만'],
    ['CA', '캐나다'], ['AU', '호주'], ['GB', '영국'], ['FR', '프랑스'], ['DE', '독일'], ['ETC', '기타']];
  var STAY = [['lt6m', '6개월 미만'], ['6m1y', '6개월~1년'], ['1y2y', '1~2년'], ['gt2y', '2년 이상']];
  var JOB = [['office', '회사원 (사무·관리직)'], ['tech', '회사원 (기술·연구·IT)'], ['sales', '회사원 (영업·서비스직)'], ['public', '공무원·공공기관'],
    ['pro', '전문직 (의료·법률·회계 등)'], ['teacher', '교사·강사'], ['owner', '자영업자·사업자'], ['freelance', '프리랜서'],
    ['driver', '기사·라이더'], ['student', '대학생'], ['grad', '대학원생'], ['home', '전업주부'], ['seeking', '구직 중'], ['etc', '기타']];
  window.SP_PANEL_OPTS = { SIDO: SIDO, NAT: NAT, STAY: STAY, JOB: JOB };

  function fill(sel, list) {
    var keep = sel.options[0];
    sel.innerHTML = ''; sel.appendChild(keep);
    list.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
  }
  var $ = function (n) { return form.elements[n]; };
  var sido = $('sido'), sgg = $('sigungu'), nat = $('nationality'), stay = $('stay'), job = $('job');
  fill(sido, SIDO.map(function (r) { return [r[0], r[0]]; }));
  fill(nat, NAT); fill(stay, STAY); fill(job, JOB);
  function syncSgg() {
    var r = SIDO.filter(function (x) { return x[0] === sido.value; })[0];
    fill(sgg, r ? r[1].split(' ').map(function (n) { return [n, n]; }) : []);
    sgg.disabled = !r;
  }
  function syncStay() { var f = nat.value && nat.value !== 'KR'; stay.disabled = !f; if (!f) stay.value = ''; }
  function syncEmpty() { [].forEach.call(form.querySelectorAll('select'), function (s) { s.classList.toggle('is-empty', !s.value); }); }
  sido.addEventListener('change', function () { syncSgg(); syncEmpty(); });
  nat.addEventListener('change', function () { syncStay(); syncEmpty(); });
  form.addEventListener('change', syncEmpty);
  syncSgg(); syncStay(); syncEmpty();

  /* 칩 :has() 미지원 브라우저 대비 .on 동기화 */
  function syncChips() { [].forEach.call(form.querySelectorAll('.sp-pchip input'), function (i) { i.parentNode.classList.toggle('on', i.checked); }); }
  form.addEventListener('change', syncChips); syncChips();

  /* 등록 완료 팝업: body 로 옮겨(창 zoom 영향 없음) 확인·바깥 클릭·Esc 로 닫기 */
  var done = document.getElementById('panel-done');
  if (done) {
    document.body.appendChild(done);
    var dclose = function () { if (done.close) done.close(); else done.removeAttribute('open'); };
    done.querySelector('.sp-wd-go').addEventListener('click', dclose);
    done.addEventListener('click', function (e) { if (e.target === done) dclose(); });
  }

  /* 전체 동의(기본 해제) — 누르면 필수·선택 4개를 한 번에 체크/해제, 하나라도 풀면 전체 동의도 풀림 */
  var all = $('agree_all'), AG = ['agree_required', 'agree_optional', 'agree_age', 'agree_marketing'];
  if (all) {
    all.addEventListener('change', function () { var v = all.checked; AG.forEach(function (n) { var c = $(n); if (c.checked !== v) { c.checked = v; c.dispatchEvent(new Event('change', { bubbles: true })); } }); all.checked = v; });
    form.addEventListener('change', function (e) { if (AG.indexOf(e.target.name) > -1) all.checked = AG.every(function (n) { return $(n).checked; }); });
  }

  /* 광고성 정보: 이메일로만 발송(문자 미사용) — 동의하면 이메일 입력 필수 */

  form.elements.t0.value = String(Date.now());

  /* ---- 검증 ---- */
  var MSG = window.SP_PANEL_MSG = window.SP_PANEL_MSG || {
    req: '필수 항목을 모두 입력해 주세요.', phone: '휴대폰 번호를 다시 확인해 주세요.', email: '이메일 주소를 다시 확인해 주세요.',
    age: '만 19세 이상만 등록할 수 있습니다.', media: '광고성 정보를 받으실 이메일을 입력해 주세요.',
    ok: '등록이 완료되었습니다. 조건에 맞는 조사가 생기면 개별로 연락드리겠습니다.',
    fail: '등록 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.', sending: '등록하는 중입니다…'
  };
  var msg = form.querySelector('.sp-pf-msg');
  /* +82·0082·82 로 시작하는 국제 형식 → 010… (국내 휴대폰만 받음) */
  function normPhone(v) {
    var d = String(v || '').replace(/[^0-9]/g, '');
    if (/^0082/.test(d)) d = d.slice(4); else if (/^82/.test(d) && d.length >= 11) d = d.slice(2);
    if (/^1[016789]/.test(d)) d = '0' + d;
    return d;
  }
  /* 칸 바로 아래 오류 문구(버튼 옆 메시지만으로는 화면 밖이라 안 보임) */
  function fieldErr(el, t) {
    var f = el && el.closest ? el.closest('.sp-pf-f, .sp-pf-c, fieldset') : null; if (!f) return;
    var p = f.querySelector('.sp-pf-err');
    if (!t) { if (p) p.remove(); return; }
    if (!p) { p = document.createElement('p'); p.className = 'sp-pf-err'; p.setAttribute('role', 'alert'); f.appendChild(p); }
    p.textContent = t;
  }
  form.addEventListener('input', function (e) { fieldErr(e.target, ''); });
  form.addEventListener('change', function (e) { fieldErr(e.target, ''); });
  function say(t, err) { msg.hidden = false; msg.textContent = t; msg.classList.toggle('is-err', !!err); }
  function vals(n) { return [].map.call(form.querySelectorAll('input[name="' + n + '"]:checked'), function (i) { return i.value; }); }
  function mark(el, bad) { var f = el.closest('.sp-pf-f'); if (f) f.classList.toggle('is-invalid', bad); if (el.classList) el.classList.toggle('is-invalid', bad); }

  function check() {
    var bad = null;
    ['name', 'birth_year', 'phone', 'sido', 'sigungu', 'nationality', 'job', 'major'].forEach(function (n) {
      var e = $(n), b = !String(e.value).trim(); mark(e, b); if (b && !bad) bad = [e, MSG.req];
    });
    form.querySelectorAll('fieldset[data-req]').forEach(function (fs) {
      var n = fs.querySelector('input').name, b = !vals(n).length; fs.classList.toggle('is-invalid', b);
      if (b && !bad) bad = [fs.querySelector('input'), MSG.req];
    });
    if (nat.value && nat.value !== 'KR') { var sb = !stay.value; mark(stay, sb); if (sb && !bad) bad = [stay, MSG.req]; }   /* 310: 외국인은 체류 기간 필수 */
    var ph = normPhone($('phone').value);
    if (!bad && !/^01[016789][0-9]{7,8}$/.test(ph)) { mark($('phone'), true); bad = [$('phone'), MSG.phone]; }
    var em = $('email').value.trim();
    if (!bad && em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) bad = [$('email'), MSG.email];
    var by = parseInt($('birth_year').value, 10);
    if (!bad && by && new Date().getFullYear() - by < 19) bad = [$('birth_year'), MSG.age];
    if (!bad && (!$('agree_required').checked || !$('agree_age').checked)) bad = [$('agree_required').checked ? $('agree_age') : $('agree_required'), MSG.req];
    if (!bad && $('agree_marketing').checked && !em) { mark($('email'), true); bad = [$('email'), MSG.media]; }
    return bad;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = check();
    if (bad) { say(bad[1], true); fieldErr(bad[0], bad[1]); try { bad[0].scrollIntoView({ block: 'center' }); bad[0].focus({ preventScroll: true }); } catch (x) {} return; }
    var opt = $('agree_optional').checked;
    var data = {
      name: $('name').value.trim(), birth_year: $('birth_year').value, gender: vals('gender')[0] || '',
      phone: normPhone($('phone').value), sido: sido.value, sigungu: sgg.value, nationality: nat.value,
      native_lang: vals('native_lang')[0] || '', korean_level: vals('korean_level')[0] || '', research_lang: vals('research_lang'),
      job: job.value, research_type: vals('research_type'), mode: vals('mode'),
      agree_required: 1, agree_age: 1, agree_optional: opt ? 1 : 0,
      agree_marketing: $('agree_marketing').checked ? 1 : 0,
      lang: form.elements.lang.value, website: form.elements.website.value, t0: form.elements.t0.value
    };
    /* 선택 동의(이메일·관심 분야)를 하지 않으면 선택 항목은 보내지 않음(서버도 무시) */
    /* 이메일 = 선택 동의 또는 광고 수신 동의(이메일 발송용) 중 하나라도 있으면 보냄 */
    if (opt || data.agree_marketing) data.email = $('email').value.trim();
    /* 310: 업종·전공·보유 기기·참여 가능 시간·(외국인) 체류 기간 = 필수 항목 */
    data.stay = stay.value; data.major = $('major').value.trim(); data.device = vals('device'); data.time = vals('time');
    if (opt) data.interest = vals('interest');
    var btn = form.querySelector('.sp-pf-btn'); btn.disabled = true; say(MSG.sending);
    fetch(form.getAttribute('data-endpoint'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (j) { return [r.ok, j]; }); })
      .then(function (x) {
        if (x[0] && x[1] && x[1].ok) {
          say(MSG.ok); form.reset(); if (all) all.checked = false; syncSgg(); syncStay(); syncEmpty(); syncChips(); btn.disabled = false;
          try { (window.dataLayer = window.dataLayer || []).push({ event: 'panel_signup', panel_lang: data.lang || 'ko', form_page: location.pathname }); } catch (e) {}   /* 282: 등록 완료 측정(개인정보 없음) */
          var dn = document.getElementById('panel-done');   /* 265: 등록 완료 팝업 */
          if (dn) { if (dn.showModal) dn.showModal(); else dn.setAttribute('open', ''); var ok = dn.querySelector('.sp-wd-go'); if (ok) ok.focus(); }
        } else { say((x[1] && x[1].message) || MSG.fail, true); btn.disabled = false; }
      })
      .catch(function () { say(MSG.fail, true); btn.disabled = false; });
  });

  /* ---- 패널 등록 해지(문자 미사용): 휴대폰 번호 + 이름 + 출생연도가 모두 일치하면 즉시 파기. 서버 = /api/panel_withdraw.php
     268: 세 값이 모두 맞아야 '해지 완료', 아니면 '일치하는 정보 없음'(서버 matched:false, 요청 횟수 제한 유지) ---- */
  var WM = window.SP_PANEL_WMSG = window.SP_PANEL_WMSG || {
    phone: '휴대폰 번호를 다시 확인해 주세요.', req: '등록한 휴대폰 번호·이름·출생연도를 모두 입력해 주세요.',
    done: '패널 등록이 해지되었습니다.\n등록 정보는 즉시 파기했습니다.',
    none: '일치하는 등록 정보가 없습니다.\n휴대폰 번호·이름·출생연도를 다시 확인해 주세요.',
    fail: '처리 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.', wait: '처리하는 중입니다…'
  };
  var dlg = document.getElementById('panel-wd'), opener = document.querySelector('.sp-wd-open');
  if (dlg && opener) {
    document.body.appendChild(dlg);   /* 창 확대·축소(zoom) 영향 없이 화면 가운데에 뜨도록 body 로 옮김 */
    var wf = dlg.querySelector('form'), wph = wf.elements.phone, wnm = wf.elements.name, wby = wf.elements.birth_year,
        wgo = wf.querySelector('.sp-wd-go'), wmsg = wf.querySelector('.sp-wd-msg');
    var wsay = function (t, err) { wmsg.hidden = false; wmsg.textContent = t; wmsg.classList.toggle('is-err', !!err); };
    var wfields = [wph, wnm, wby];
    var wreset = function () { wf.reset(); wgo.hidden = false; wgo.disabled = false; wmsg.hidden = true; wby.classList.add('is-empty');
      wfields.forEach(function (e) { e.disabled = false; mark(e, false); }); };
    var wopen = function () { wreset(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); wph.focus(); };
    var wclose = function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); opener.focus(); };
    opener.addEventListener('click', wopen);
    wf.querySelector('.sp-wd-close').addEventListener('click', wclose);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) wclose(); });
    wby.addEventListener('change', function () { wby.classList.toggle('is-empty', !wby.value); });
    wfields.forEach(function (x) { x.addEventListener('input', function () { mark(x, false); if (wmsg.classList.contains('is-err')) wmsg.hidden = true; }); });
    wf.addEventListener('submit', function (e) {
      e.preventDefault();
      var empty = wfields.filter(function (x) { var b = !String(x.value).trim(); mark(x, b); return b; });
      if (empty.length) { wsay(WM.req, true); empty[0].focus(); return; }
      if (!/^01[016789][0-9]{7,8}$/.test(normPhone(wph.value))) { mark(wph, true); wsay(WM.phone, true); wph.focus(); return; }
      wgo.disabled = true; wsay(WM.wait);
      fetch(wf.getAttribute('data-endpoint'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ action: 'withdraw', phone: normPhone(wph.value), name: wnm.value.trim(), birth_year: wby.value, lang: form.elements.lang.value }) })
        .then(function (r) { return r.json().then(function (j) { return [r.ok, j]; }); })
        .then(function (x) {
          if (x[0] && x[1] && x[1].ok && x[1].matched === false) { wsay(WM.none, true); wgo.disabled = false; }
          else if (x[0] && x[1] && x[1].ok) { wsay(WM.done); wgo.hidden = true; wfields.forEach(function (e) { e.disabled = true; }); }
          else { wsay((x[1] && x[1].message) || WM.fail, true); wgo.disabled = false; }
        })
        .catch(function () { wsay(WM.fail, true); wgo.disabled = false; });
    });
    if (location.hash === '#withdraw') setTimeout(wopen, 300);   /* 안내 메일의 해지 링크 = /ux-research/panel/#withdraw */
  }

  /* ---- 2단계 다국어: 같은 주소에서 언어 버튼으로 전환(ko 원문은 HTML 그대로 = 검색·AI용). 사전 = sp-panel-i18n.js
     선택 언어는 localStorage·주소 ?lang= 로 유지. GNB·브레드크럼·사이트 공통 영역은 한국어 유지(피그마 예시 기준) ---- */
  var I18N = window.SP_PANEL_I18N || {}, SIDO_EN = window.SP_PANEL_SIDO_EN || {};
  var KO = { msg: {}, wmsg: {}, html: new Map(), ph: new Map() };
  Object.keys(MSG).forEach(function (k) { KO.msg[k] = MSG[k]; });
  if (window.SP_PANEL_WMSG) Object.keys(window.SP_PANEL_WMSG).forEach(function (k) { KO.wmsg[k] = window.SP_PANEL_WMSG[k]; });
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var nodes = function (sel) { return [].slice.call(document.querySelectorAll(sel)); };
  nodes('[data-i18n]').forEach(function (el) { KO.html.set(el, el.classList.contains('sp-type') ? esc(el.getAttribute('data-text') || el.textContent) : el.innerHTML); });
  nodes('[data-i18n-ph]').forEach(function (el) { KO.ph.set(el, el.getAttribute('placeholder')); });
  function relabel(sel, map, mk) {
    [].forEach.call(sel.options, function (o, i) { if (i === 0) return; o.textContent = mk(o.value, map); });
  }
  function applyLang(lg) {
    if (lg !== 'ko' && !I18N[lg]) lg = 'ko';
    var d = I18N[lg] || null;
    nodes('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'), t = d && d.t[k];
      if (el.classList.contains('sp-type')) {   /* 타이핑 문구: 새 요소로 바꿔 진행 중인 타이핑과 분리 */
        var txt = t || (KO.html.get(el) || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        if (!KO.html.has(el)) return;
        var n = el.cloneNode(false); n.removeAttribute('data-text'); n.className = 'sp-type is-done'; n.textContent = txt;
        if (el.textContent === '' && el.classList.contains('is-waiting')) { n.setAttribute('data-text', txt); n.className = 'sp-type is-waiting'; n.textContent = ''; }
        KO.html.set(n, KO.html.get(el)); el.parentNode.style.minHeight = ''; el.replaceWith(n); return;
      }
      el.innerHTML = t ? esc(t).replace(/\n/g, ' <br>') : KO.html.get(el);   /* 공백 + br: 모바일에서 br 을 숨겨도 단어가 붙지 않게 */
    });
    nodes('[data-i18n-ph]').forEach(function (el) {
      var t = d && d.t[el.getAttribute('data-i18n-ph')]; el.setAttribute('placeholder', t || KO.ph.get(el));
    });
    var O = window.SP_PANEL_OPTS;
    relabel(nat, null, function (v) { return d && d.nat[v] || (O.NAT.filter(function (x) { return x[0] === v; })[0] || [0, v])[1]; });
    relabel(stay, null, function (v) { return d && d.stay[v] || (O.STAY.filter(function (x) { return x[0] === v; })[0] || [0, v])[1]; });
    relabel(job, null, function (v) { return d && d.job[v] || (O.JOB.filter(function (x) { return x[0] === v; })[0] || [0, v])[1]; });
    relabel(sido, null, function (v) { return d && SIDO_EN[v] ? v + ' (' + SIDO_EN[v] + ')' : v; });
    Object.keys(MSG).forEach(function (k) { MSG[k] = d && d.msg[k] || KO.msg[k]; });
    var W = window.SP_PANEL_WMSG; if (W) Object.keys(W).forEach(function (k) { W[k] = d && d.wmsg[k] || KO.wmsg[k]; });
    var pane = document.querySelector('.main-content-pane');
    [pane, document.getElementById('panel-wd'), document.getElementById('panel-done'), document.querySelector('.tree-list.toc')].forEach(function (el) { if (el) el.setAttribute('lang', lg); });
    nodes('.sp-plang-b').forEach(function (b) { var on = b.getAttribute('data-lang') === lg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    form.elements.lang.value = lg;
    var m = form.querySelector('.sp-pf-msg'); if (m) m.hidden = true;
    try { localStorage.setItem('sp_panel_lang', lg); } catch (x) {}
    try { var u = new URL(location.href); if (lg === 'ko') u.searchParams.delete('lang'); else u.searchParams.set('lang', lg); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (x) {}
  }
  nodes('.sp-plang-b').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); }); });
  var start = 'ko';
  try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('sp_panel_lang') || 'ko'; } catch (x) {}
  if (start !== 'ko') applyLang(start);
})();
