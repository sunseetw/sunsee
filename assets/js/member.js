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
      const body = {name:v('name'), email:v('email'), city:v('city'), skill:v('skill'), wish:d.getAll('wish').join('、'), agreeRules:!!v('agreeRules'), agreePrivacy:!!v('agreePrivacy'), adult:!!v('adult'), news:!!v('news'), version:v('version'), _honey:v('_honey')};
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
  const show = id => ['mvLoading','mvCard','mvVerify','mvUnsub','mvNone'].forEach(x => { $(x).hidden = x !== id; });
  async function load(){
    const m = location.hash.match(/^#(c|v|u)=([0-9a-f]{32})$/);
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
      if (!j.ok) { show('mvNone'); return; }
      if (m[1] === 'v') {
        $('vState').textContent = j.active ? '有效的善行夥伴' : '這張會員卡目前無效';
        $('mvVerify').classList.toggle('off', !j.active); $('vNo').textContent = j.number; show('mvVerify'); return;
      }
      $('cName').textContent = j.name; $('cNo').textContent = j.number; $('cSince').textContent = j.since + ' 加入';
      $('cFounder').hidden = !j.founder; $('mvCard').classList.toggle('off', !j.active); $('cOff').hidden = j.active; $('cQr').hidden = !j.active;
      if (j.active) { const q = qrcode(0,'M'); q.addData(location.origin + '/member/#v=' + j.verify); q.make(); $('cQr').innerHTML = q.createSvgTag({cellSize:4, margin:16, scalable:true}); }
      show('mvCard');
    } catch(_) { $('mvNoneText').textContent = '目前無法讀取會員卡，請稍後重新整理。'; show('mvNone'); }
  }
  window.addEventListener('hashchange', load); load();
})();
