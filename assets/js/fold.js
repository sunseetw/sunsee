/* 手機版收合。各頁先設定 window.SUNSEE_FOLD = [[選擇器, 標題], …]
   沒有 JavaScript 時，所有內容照常顯示。 */
(function(){
  const list = (window.SUNSEE_FOLD || []).map(([q,t]) => [document.querySelector(q), t]).filter(x => x[0]);
  const set = (s, open) => {
    s.classList.toggle('fold-closed', !open);
    s._foldBtn.setAttribute('aria-expanded', String(open));
    if (open) window.dispatchEvent(new Event('resize'));
  };
  list.forEach(([s,t]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'fold-btn'; b.textContent = t;
    s._foldBtn = b; s.before(b); set(s, false);
    b.addEventListener('click', () => set(s, s.classList.contains('fold-closed')));
  });
  /* 標題列要跟著區塊的排列順序；畫面寬度改變（轉橫放、縮放視窗）時重新對齊 */
  const align = () => list.forEach(([s]) => { s._foldBtn.style.order = getComputedStyle(s).order; });
  align();
  window.addEventListener('resize', align);
  window.addEventListener('load', align);
  const reveal = hash => {
    let id; try { id = decodeURIComponent((hash || '').slice(1)); } catch(_) { return null; }
    const el = id && document.getElementById(id); if (!el) return null;
    const hit = list.find(([s]) => s === el || s.contains(el));
    if (hit) set(hit[0], true);
    return hit ? el : null;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a && a.pathname === location.pathname && a.host === location.host) reveal(a.hash);
  }, true);
  const go = () => { const el = reveal(location.hash); if (el) requestAnimationFrame(() => el.scrollIntoView()); };
  window.addEventListener('hashchange', go);
  window.addEventListener('load', go);
})();
