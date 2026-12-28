/* 善行夥伴：申請與會員卡。
   ENDPOINT 填入 Google Apps Script「網頁應用程式」網址後才會開放；留空時頁面顯示「尚未開放」。 */
(function(){
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbwwHkS56LWd0hS3GAgu2IDzcQZdpr0KCYYKG0waOt7En9xOUU2JWqFtmxSJkmLsYuPmUQ/exec';
  const $ = id => document.getElementById(id);

  /* 申請 */
  const f = $('memberForm');
  if (f) {
    const b = f.querySelector('[type=submit]'), s = f.querySelector('[role=status]'), label = b.textContent;
    if (!ENDPOINT) { b.disabled = true; s.textContent = '會員申請準備中，尚未開放。'; }
    f.addEventListener('submit', async e => {
      e.preventDefault(); if (!ENDPOINT || b.disabled || !f.reportValidity()) return;
      const d = new FormData(f), v = k => d.get(k) || '';
      const body = {name:v('name'), email:v('email'), agreeRules:!!v('agreeRules'), agreePrivacy:!!v('agreePrivacy'), adult:!!v('adult'), news:!!v('news'), version:v('version'), _honey:v('_honey')};
      b.disabled = true; b.textContent = '送出中…'; s.className = 'sunsee-ajax-status'; s.textContent = '';
      try {
        const r = await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(body)});
        const j = await r.json(); if (!j.ok) throw 0;
        $('memberApply').hidden = true; $('memberDone').hidden = false; $('memberDone').focus(); window.scrollTo({top:0});
      } catch(_) { s.classList.add('is-error'); s.textContent = '目前無法確認送出成功，你填寫的內容仍保留。請稍後再試，或寄信至 sunseeus@gmail.com。'; }
      finally { b.disabled = false; b.textContent = label; }
    });
  }

  /* 會員卡與驗證：代碼放在網址 # 後面，不會送到網站伺服器 */
  const view = $('memberView'); if (!view) return;
  const show = id => ['mvLoading','mvCard','mvVerify','mvUnsub','mvFind','mvNone'].forEach(x => { $(x).hidden = x !== id; });
  /* 會員資料：只有本人的會員卡連結才能填寫 */
  function profile(code, j){
    const p = $('profForm'), b = p.querySelector('[type=submit]'), s = $('pStatus');
    const done = () => { $('pTitle').textContent = '修改我的會員資料'; b.textContent = '儲存修改'; };
    $('mProf').hidden = !j.active; $('pSaved').hidden = true; p.reset(); s.textContent = ''; b.disabled = false;
    $('pTitle').textContent = '完成我的會員資料'; b.textContent = '送出會員資料';
    p.city.value = j.city || ''; p.skill.value = j.skill || '';
    const w = String(j.wish || '').split('、'); p.querySelectorAll('[name=wish]').forEach(x => { x.checked = w.includes(x.value); });
    if (j.filled) done(); $('pBox').open = !j.filled;
    p.onsubmit = async e => {
      e.preventDefault(); if (b.disabled || !p.reportValidity()) return;
      const d = new FormData(p), label = b.textContent;
      b.disabled = true; b.textContent = '送出中…'; s.className = 'sunsee-ajax-status'; s.textContent = '';
      try {
        const r = await (await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({profile:code, city:d.get('city'), skill:d.get('skill') || '', wish:d.getAll('wish').join('、')})})).json();
        if (!r.ok) throw 0;
        done(); $('pBox').open = false; $('pSaved').hidden = false; $('pSaved').focus();
      } catch(_) { b.textContent = label; s.classList.add('is-error'); s.textContent = '目前無法送出，你填寫的內容仍保留。請稍後再試，或寄信至 sunseeus@gmail.com。'; }
      finally { b.disabled = false; }
    };
  }
  /* 記住會員卡：只存在這台裝置的瀏覽器 */
  const KEY = 'sunsee_card';
  const saved = () => { try { const c = localStorage.getItem(KEY) || ''; return /^[0-9a-f]{32}$/.test(c) ? c : ''; } catch(_) { return ''; } };
  const keep = c => { try { c ? localStorage.setItem(KEY, c) : localStorage.removeItem(KEY); } catch(_) {} };
  $('forgetBtn').onclick = () => { keep(''); history.replaceState(null, '', '/member/'); location.reload(); };
  $('findForm').onsubmit = async e => {
    e.preventDefault(); const p = e.target, b = p.querySelector('[type=submit]'), s = $('fStatus');
    if (b.disabled || !p.reportValidity()) return;
    b.disabled = true; b.textContent = '寄送中…'; s.className = 'sunsee-ajax-status'; s.textContent = '';
    try {
      const j = await (await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({resend:p.email.value})})).json();
      if (!j.ok) throw 0;
      s.textContent = '如果這個 Email 是已通過的會員，幾分鐘內會收到「SUNSEE 善行微光」寄出的會員卡。沒看到的話，請找一下垃圾信件匣。';
    } catch(_) { s.classList.add('is-error'); s.textContent = '目前無法寄送，請稍後再試，或寄信至 sunseeus@gmail.com。'; }
    finally { b.disabled = false; b.textContent = '寄會員卡給我'; }
  };
  async function load(){
    let m = location.hash.match(/^#(c|v|u)=([0-9a-f]{32})$/);
    if (!m && !location.hash) { const c = saved(); if (!c) { show('mvFind'); return; } m = ['', 'c', c]; }
    if (!m || !ENDPOINT) { show('mvNone'); return; }
    if (m[1] === 'u') {
      show('mvUnsub'); const b = $('uBtn');
      b.onclick = async () => {
        b.disabled = true;
        try {
          const j = await (await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({unsub:m[2]})})).json();
          if (!j.ok) throw 0;
          $('uTitle').textContent = '已取消訂閱'; $('uText').textContent = '你的會員卡仍然有效。'; b.hidden = true;
        } catch(_) { b.disabled = false; $('uText').textContent = '目前無法取消，請稍後再試，或寄信至 sunseeus@gmail.com。'; }
      };
      return;
    }
    show('mvLoading');
    try {
      const j = await (await fetch(`${ENDPOINT}?${m[1] === 'c' ? 'card' : 'v'}=${m[2]}`)).json();
      if (!j.ok) { if (m[1] === 'c' && saved() === m[2]) { keep(''); show(location.hash ? 'mvNone' : 'mvFind'); } else show('mvNone'); return; }
      if (m[1] === 'v') {
        $('vState').textContent = j.active ? '有效的善行夥伴' : '這張會員卡目前無效';
        $('mvVerify').classList.toggle('off', !j.active); $('vNo').textContent = j.number; show('mvVerify'); return;
      }
      $('cName').textContent = j.name; $('cNo').textContent = j.number; $('cSince').textContent = j.since + ' 加入';
      $('cFounder').hidden = !j.founder; $('mvCard').classList.toggle('off', !j.active); $('cOff').hidden = j.active; $('cQr').hidden = !j.active;
      if (j.active) { const q = qrcode(0,'M'); q.addData(location.origin + '/member/#v=' + j.verify); q.make(); $('cQr').innerHTML = q.createSvgTag({cellSize:4, margin:16, scalable:true}); }
      keep(m[2]); $('mForget').hidden = !saved(); profile(m[2], j); show('mvCard');
    } catch(_) { $('mvNoneText').textContent = '目前無法讀取會員卡，請稍後重新整理。'; show('mvNone'); }
  }
  window.addEventListener('hashchange', load); load();
})();
