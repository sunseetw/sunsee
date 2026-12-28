/* 這台裝置打開過會員卡時，頁首的「加入會員」改成「我的會員卡」 */
(function(){
  try { if (!/^[0-9a-f]{32}$/.test(localStorage.getItem('sunsee_card') || '')) return; } catch(_) { return; }
  document.querySelectorAll('.join-pill,.nav-links a.cta').forEach(a => { a.textContent = '我的會員卡'; a.href = '/member/'; });
  document.querySelectorAll('.mobile-nav a[href="/member/"] strong,.footer-links a[href="/member/"]').forEach(a => { a.textContent = '我的會員卡'; });
  document.querySelectorAll('.nav-links .mc-link').forEach(a => { a.hidden = true; });
  document.querySelectorAll('.mobile-nav a[href="/member/join/"]').forEach(a => { a.hidden = true; a.style.display = 'none'; });
})();
