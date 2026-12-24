/* 行動指南資料：新增或修改選項只需改這個檔案
   level 對應公約頁的四級行動規範；links 為 [按鈕文字, 網址] */
window.SUNSEE_GUIDE = {
  levels: {
    1: {name:'自由行動', rule:'無須平台同意或審核'},
    2: {name:'登記刊登', rule:'依公開標準進行基本查核'},
    3: {name:'正式合作確認', rule:'須事前確認'}
  },
  items: [
    {q:'我想認識其他夥伴', level:1, notes:['夥伴之間的私人交流不需要向平台報備。','「微光同行」夥伴名錄仍在籌備，尚未開放。目前可以先從公開活動與發光職人認識彼此。'], links:[['認識發光職人','/#teachers']]},
    {q:'我想自行舉辦公益活動', level:1, notes:['不使用 SUNSEE 官方名義與 LOGO，就可以自行發起合法的公益活動。','涉及公開募款時，須先確認法定資格及必要許可。','希望在官網刊登時，改依「登記刊登」辦理。'], links:[]},
    {q:'我想分享自己的專業', level:1, notes:['分享個人專業及經驗不需要審核。','希望在官網展示個人頁與服務，可以申請成為發光職人。'], links:[['了解發光職人','/people/']]},
    {q:'我想與其他夥伴合作', level:1, notes:['雙方自願即可，不必透過 SUNSEE。','有商業目的時請清楚告知對方，並自行約定費用與責任。'], links:[]},
    {q:'我想在官網刊登活動', level:2, notes:['請準備活動名稱、發起者、目的、時間、地點、參與方式、費用、商業性質、聯絡方式，以及必要的取消或退費資訊。','未通過時，平台會說明具體原因及修正方向。'], links:[['填寫合作申請表單','/#sunsee-contact-form']]},
    {q:'我想招募志工', level:2, notes:['在官網公開招募時適用。請寫清楚工作內容、時間、地點、費用與安全安排。','涉及未成年人或其他需要特別保護的對象時，改依「正式合作確認」辦理。'], links:[['填寫合作申請表單','/#sunsee-contact-form']]},
    {q:'我想使用 SUNSEE 名義舉辦活動', level:3, notes:['使用官方名義或 LOGO 前，須先完成確認。','確認前請勿對外宣稱由 SUNSEE 主辦或合辦。'], links:[['填寫合作申請表單','/#sunsee-contact-form']]},
    {q:'我想募集物資', level:3, notes:['以 SUNSEE 名義募集物資時，須事前確認。','涉及公益勸募等受法規限制事項，須先確認法定資格及必要許可，不能只憑平台同意就進行。'], links:[['填寫合作申請表單','/#sunsee-contact-form']]},
    {q:'我想提出平台改善建議', level:1, notes:['歡迎提出建議與不同意見。合理批評不構成違規，也不影響你的參與權利。'], links:[['填寫意見反映表單','/feedback/?type=管理建議']]},
    {q:'我想退出善行計畫', level:1, notes:['你可以自主提出退出或停止合作。','退出前已成立的交易、合作及法律義務，仍依相關約定處理。'], links:[['提出退出申請','/feedback/?type=退出申請']]}
  ]
};
(function(){
  const box = document.getElementById('guideApp'); if (!box) return;
  const G = window.SUNSEE_GUIDE, sel = box.querySelector('select'), out = box.querySelector('.guide-out');
  G.items.forEach((it,i) => sel.add(new Option(it.q, i)));
  sel.addEventListener('change', () => {
    out.textContent = ''; const it = G.items[sel.value]; if (!it) return;
    const el = (t,c,x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
    const L = G.levels[it.level];
    out.append(el('div','lv','LEVEL 0' + it.level), el('h3','',L.name), el('p','rule',L.rule));
    const ul = el('ul'); it.notes.forEach(n => ul.append(el('li','',n))); out.append(ul);
    const row = el('div','guide-links');
    it.links.forEach(([t,h]) => { const a = el('a','btn primary',t); a.href = h; row.append(a); });
    const a = el('a','btn','查看這一級規範'); a.href = '#level-' + it.level; row.append(a); out.append(row);
  });
})();
