/* 首頁的發光大樹、拜拜與擲筊 */
(function(){
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),one=a=>a[Math.floor(Math.random()*a.length)];
const G={
love:{n:'月下老人',q:'今天想跟月老說什麼？',w:['想遇見對的人','想讓感情更順','想要好人緣'],
say:['緣分在路上，先把自己照顧好','想見的人，就約一杯咖啡','今天多跟一個人打招呼','紅線牽著，別急，慢慢走','對身邊的人說聲謝謝','聊得來，就是好兆頭'],
end:['看看遇光計畫','/meetlight/'],tip:'想認識新朋友，可以從交友區開始。'},
rich:{n:'財神爺',q:'今天想跟財神爺說什麼？',w:['想要生意興隆','想要工作順利','想把錢守得住'],
say:['先幫一個人，好事會繞回來','小錢守得住，大錢進得來','找夥伴聊聊那個想做的點子','把一件事做完，財氣就來','今天記一筆帳，心就安了','貴人就在常見面的人裡'],
end:['請財神幫我選一間店',''],tip:'去支持一間店，讓好運流動。'}};
const P3='/tree/img/3d/';
const shrine=(g,shut)=>`<image href="${P3}sit-${g}-${shut?1:0}.webp" width="200" height="184"/>`;
const incense=n=>[99,105.500,112].slice(0,n).map(x=>`<path d="M${x} 154V135" stroke="#8a3a1c" stroke-width="1.700" stroke-linecap="round"/><circle cx="${x}" cy="134.500" r="1.700" fill="#ffc04a"/>`).join('')+(n?'<g class="smoke" fill="none" stroke="#fffbe8" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M99 130C96 126 102 123 99 118M112 130C109 126 115 123 112 118"/></g>':'');
const cups=f=>[[40,f[0],-12],[118,f[1],14]].map(([x,u,r])=>`<g transform="translate(${x} 143) rotate(${r} 25 19)"><g class="cup"><image href="${P3}cup${u?1:0}.webp" width="50" height="39"/></g></g>`).join('');

const KEYS=[['love','月老'],['rich','財神'],['shop','商店'],['maker','職人'],['event','活動']];
const NAME={love:'月下老人',rich:'財神爺',shop:'商店街',maker:'職人小屋',event:'活動區'},SP={love:[20.49,40.52,31.82,45.21],rich:[79.41,38.98,68.13,43.47],shop:[14.01,52.97,20.2,58.44],maker:[50.0,46.93,50.0,49.13],event:[85.91,51.95,79.76,57.5]};
$('#spots').innerHTML=['love','rich','maker','shop','event'].map((k,j)=>`<button class="spot" id="lamp-${k}" type="button" data-spot="${k}" style="--px:${SP[k][0]};--py:${SP[k][1]};--qx:${SP[k][2]};--qy:${SP[k][3]};--t:-${j*.8}s"><i></i><b>${NAME[k]}</b></button>`).join('');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const c=$('#glim'),g=c.getContext('2d'),R=Math.random;let w,h,on=0,last=0;const d=document.createElement('canvas');d.width=d.height=48;const q=d.getContext('2d'),gr=q.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#fffbe2');gr.addColorStop(.18,'rgba(255,218,125,.95)');gr.addColorStop(.45,'rgba(255,180,70,.32)');gr.addColorStop(1,'rgba(255,170,60,0)');q.fillStyle=gr;q.fillRect(0,0,48,48);
const L=Array.from({length:54},()=>({x:R(),y:R(),s:.5+R()**2*1.5,v:.006+R()*.016,a:R()*7,f:.5+R()*1.3,k:.01+R()*.03}));
const size=()=>{const r=c.getBoundingClientRect(),p=Math.min(devicePixelRatio||1,2);w=c.width=r.width*p;h=c.height=r.height*p};size();addEventListener('resize',size);
const draw=t=>{if(!on)return;requestAnimationFrame(draw);if(t-last<33)return;const e=Math.min(.1,(t-last)/1e3);last=t;g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';for(const p of L){p.y-=p.v*e;if(p.y<.12){p.y=1.02;p.x=R()}const b=Math.max(0,Math.sin(t/1e3*p.f+p.a)),z=Math.min(w,h)*.026*p.s*(.7+b*.6);g.globalAlpha=(.12+.88*b*b)*Math.min(1,(p.y-.12)*5);g.drawImage(d,(p.x+Math.sin(t/2600+p.a)*p.k)*w-z,p.y*h-z,z*2,z*2)}};
new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o){last=performance.now();requestAnimationFrame(draw)}}).observe(c)}
$('.ttl h1').insertAdjacentHTML('beforeend',[[2,4,.4],[27,66,1.0],[49,0,1.5],[73,60,2.0],[95,2,2.4],[86,84,2.7]].map(([x,y,d])=>`<svg viewBox="0 0 20 20" style="left:${x}%;top:${y}%;animation-delay:${d}s" aria-hidden="true"><path d="M10 0Q10.800 9.200 20 10Q10.800 10.800 10 20Q9.200 10.800 0 10Q9.200 9.200 10 0Z"/></svg>`).join(''));

// ---- 五盞燈：只存在自己的手機，每天重新點 ----
const day=()=>{const d=new Date;return[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
let lit={d:day()};try{const o=JSON.parse(localStorage.getItem('sunsee-lamps'));if(o&&o.d===day())lit=o}catch{}
const TAG='你的一點光，讓這棵樹更亮';
const lamps=()=>{KEYS.forEach(([k])=>$('#lamp-'+k).classList.toggle('lit',!!lit[k]));$('#treeTag').textContent=KEYS.every(([k])=>lit[k])?'五盞光都亮了，今天的你也是一點微光':TAG};
const light=k=>{if(lit.d!==day())lit={d:day()};lit[k]=1;try{localStorage.setItem('sunsee-lamps',JSON.stringify(lit))}catch{}lamps()};lamps();

const show=h=>{$('#box').innerHTML=h;if(!$('#dlg').open)$('#dlg').showModal();$('#dlg').scrollTop=0};
const ext=(u,t,c='')=>`<a class="btn ${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
let god,wish,bows,busy;
const altar=(inner,cls='')=>`<div class="altar ${god} ${cls}"><svg viewBox="0 0 200 184" aria-hidden="true">${inner}</svg></div>`;
const enter=g=>{god=g;busy=0;show(altar(shrine(g)+incense(0))+`<div class="in"><h2>${G[g].n}</h2><p>${G[g].q}</p><div class="chips">${G[g].w.map((w,k)=>`<button type="button" data-wish="${k}">${w}</button>`).join('')}</div></div>`)};
const bow=()=>show(altar(`<g class="${bows?'nod':''}">${shrine(god,bows)}</g>`+incense(bows))+`<div class="in"><h2>${G[god].n}</h2><p class="say" role="status">${bows<3?(bows?`拜了 ${bows} 下，再誠心一點。`:`心裡說：「${wish}。」然後拜三下。`):'三炷香都點好了，擲筊問問看。'}</p>${bows<3?`<button class="btn" type="button" data-act="bow">拜一拜（${bows}／3）</button>`:'<button class="btn" type="button" data-act="toss">擲筊</button>'}</div>`);
const toss=()=>{if(busy)return;busy=1;const f=[Math.random()<.5,Math.random()<.5],ok=f[0]!==f[1];show(altar(shrine(god,1)+incense(3)+cups(f),'toss')+`<div class="in ${god}"><h2>${G[god].n}</h2><p class="say" role="status">擲筊中…</p></div>`);const el=$('#box .in');
setTimeout(()=>{busy=0;if(!el.isConnected)return;if(!ok){el.innerHTML=`<h2>${f[0]?'笑筊':'陰筊'}</h2><p class="say" role="status">${f[0]?'神明笑了，心裡再想清楚一點，重新問一次。':'這次還沒答應，換個說法再問一次。'}</p><button class="btn" type="button" data-act="toss">再擲一次</button>`;return}
light(god);const g=G[god],o=god==='love'?'rich':'love';el.innerHTML=`<h2>聖筊</h2><div class="slip" role="status"><strong class="sf">${one(g.say)}</strong><span>你說「${wish}」，${g.n}聽到了</span></div><p>${g.tip}</p><div class="links">${god==='love'?`<button class="btn" type="button" data-m="open">去月老交友區</button>${ext(g.end[1],g.end[0],'alt')}`:`<button class="btn" type="button" data-act="lucky">${g.end[0]}</button>`}${lit[o]?'':`<button class="btn alt" type="button" data-god="${o}">再去拜${G[o].n}</button>`}</div>`},1150)};
/* 財神選店：直接用首頁的店家資料，同品牌只算一間 */
const lucky=()=>{const m=new Map();(window.SUNSEE_SHOPS||[]).forEach(s=>{const k=s.brand||s.name;if(!m.has(k))m.set(k,s)});const s=one([...m.values()]);light('shop');const p=s.detailPage||'';
show(`${s.img?`<img class="photo" src="${esc(s.img)}" alt="${esc(s.name)}" onerror="this.remove()">`:''}<div class="in top1"><h2>${esc(s.brand||s.name)}</h2><div class="tag"><span>財神選的</span><span>${esc(s.city)}</span><span>${esc(s.type)}</span></div><p>${esc(s.desc)}</p><p class="note">${esc(s.status)}。款項直接付給店家，SUNSEE 不代收。</p><div class="links">${p?`<a class="btn" href="${esc(p)}">看店家介紹</a>`:''}${s.ig||s.fb?ext(s.ig||s.fb,s.ig?'店家 Instagram':'店家 Facebook',p?'alt':''):''}<button class="btn alt" type="button" data-act="shops">看全部微光店家</button></div></div>`)};
const go=q=>{$('#dlg').close();$(q).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
document.addEventListener('click',e=>{const t=e.target,b=t.closest('.tr button');if(t===$('#dlg'))return $('#dlg').close();if(!b)return;const d=b.dataset;
if(d.spot){const k=d.spot;if(k==='love'||k==='rich')enter(k);else{light(k);go({shop:'#shops',maker:'#teachers',event:'#with-event'}[k])}}else if(b.classList.contains('x'))$('#dlg').close();else if(d.god)enter(d.god);else if(d.wish){wish=G[god].w[d.wish];bows=0;bow()}else if(d.act==='bow'){bows++;bow()}else if(d.act==='toss')toss();else if(d.act==='lucky')lucky();else if(d.act==='shops')go('#shops')});
window.SUNSEE_TREE={show,light,esc,$};
})();
