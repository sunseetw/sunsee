/* 月老交友區：會員登入後才能使用；資料由 SUNSEE 會員後台處理，這個檔案不含任何會員資料 */
(function(){
const API=window.SUNSEE_MEET_API||'https://script.google.com/macros/s/AKfycbwwHkS56LWd0hS3GAgu2IDzcQZdpr0KCYYKG0waOt7En9xOUU2JWqFtmxSJkmLsYuPmUQ/exec';
const {show,light,esc,$}=window.SUNSEE_TREE,KEY='sunsee_card',P='img/3d/';
const CITY='台北市 新北市 基隆市 桃園市 新竹市 新竹縣 苗栗縣 台中市 彰化縣 南投縣 雲林縣 嘉義市 嘉義縣 台南市 高雄市 屏東縣 宜蘭縣 花蓮縣 台東縣 澎湖縣 金門縣 連江縣'.split(' '),AGE=['18–24 歲','25–34 歲','35–44 歲','45–54 歲','55 歲以上'],LIKE=['咖啡小聚','散步爬山','美食','電影音樂','占卜塔羅','做公益','寵物','旅行'];
let me=null,items=[],focus=(location.hash.match(/^#to=([0-9a-f]{32})$/)||[])[1]||'',busy=false,memory='';
const card=()=>{let c=memory;try{c=localStorage.getItem(KEY)||memory}catch{}return /^[0-9a-f]{32}$/.test(c)?c:''};
const keep=c=>{memory=c;try{c?localStorage.setItem(KEY,c):localStorage.removeItem(KEY)}catch{}};
const post=async o=>(await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})).json();
const ERR={invalid:'有欄位還沒填好，請再看一次。',ig:'請填正確的 IG 帳號，或把 IG 關掉。',contact:'暱稱和自我介紹請不要放電話、Email、LINE 或網址。',link:'信裡不能放網址。',gone:'現在沒辦法聯繫這個人，對方可能剛改了設定。',limit:'今天寄太多次了，明天再試。',busy:'今天的寄信量已滿，明天再試。',stopped:'你的交友卡目前停用，請寫信到 sunseeus@gmail.com 了解原因。',hidden:'你的卡片現在是隱藏的，要先改成公開才能聯繫別人。',nocard:'請先做好自己的交友卡。',needig:'要先在自己的卡片打開 IG，才能和對方交換。'};
const OOPS='現在連不上，請稍後再試。';
const wrap=(t,h)=>show(`<div class="in top0" id="mz"><h2>${t}</h2>${h}</div>`);
const wait=t=>wrap('月老交友區',`<p role="status">${t}</p>`);
/* 送出動作：成功就更新資料 */
async function call(o){const j=await post({...o,card:card()});if(j.ok){me=j.me;items=j.items||[]}else if(j.error==='login'){keep('');login('請重新登入。')}return j}
async function open(){light('love');if(!card())return login();wait('打開中，請稍等…');try{const j=await call({meet:'open'});if(!j.ok)return;me?list():form()}catch{wrap('月老交友區',`<p role="alert">${OOPS}</p><button class="btn" type="button" data-m="open">再試一次</button>`)}}
function login(msg){wrap('會員登入',`<p>交友區只給 SUNSEE 會員使用，用你的會員帳號登入。</p><form class="f" id="mLogin" novalidate><label>Email<input type="email" name="email" autocomplete="username" maxlength="120" required></label><label>密碼<input type="password" name="pw" autocomplete="current-password" required></label><p class="er" role="alert">${msg||''}</p><button class="btn" type="submit">登入</button></form><p><a href="/member/">忘記密碼，或還沒設定密碼</a></p><p>還不是會員？<a href="/member/join/">免費加入會員</a></p>`)}
const radio=(n,a,v)=>`<div class="pick2">${a.map(x=>`<label><input type="radio" name="${n}" value="${x}"${x===v?' checked':''}><span>${x}</span></label>`).join('')}</div>`;
const sum=(m,i)=>m&&i?'別人可以寫信給你，也可以用 IG 聯繫你。':m?'別人只能寫信給你，看不到你的 Email。':i?'別人只能用 IG 聯繫你。':'都沒開。別人看得到你的卡片，但不能聯繫你。';
function form(){const m=me||{name:'',city:'',age:'',sex:'',who:'都可以',aim:'先當朋友',like:[],say:'',mail:false,ig:false,igid:'',igmode:'both',state:'公開'};
wrap(me?'修改我的交友卡':'做我的交友卡',`<p class="note">只有登入、也做了交友卡的會員看得到你的卡片。隨時可以隱藏或刪除。</p><form class="f" id="mCard" novalidate>
<label>暱稱<input type="text" name="name" maxlength="12" autocomplete="off" value="${esc(m.name)}"></label>
<label>住在哪裡<select name="city"><option value="">請選擇</option>${CITY.map(c=>`<option${c===m.city?' selected':''}>${c}</option>`).join('')}</select></label>
<label>年齡<select name="age"><option value="">請選擇</option>${AGE.map(c=>`<option${c===m.age?' selected':''}>${c}</option>`).join('')}</select></label>
<fieldset><legend>我是</legend>${radio('sex',['男生','女生','不公開'],m.sex)}</fieldset><fieldset><legend>想認識</legend>${radio('who',['男生','女生','都可以'],m.who)}</fieldset><fieldset><legend>想要的關係</legend>${radio('aim',['先當朋友','認真交往'],m.aim)}</fieldset>
<fieldset><legend>喜歡做什麼</legend><div class="pick2">${LIKE.map(x=>`<label><input type="checkbox" name="like" value="${x}"${m.like.includes(x)?' checked':''}><span>${x}</span></label>`).join('')}</div></fieldset>
<label>想說的一句話<textarea name="say" maxlength="60">${esc(m.say)}</textarea></label>
<fieldset><legend>別人可以怎麼聯繫你？</legend><label class="sw">可以寫信給我<small>由 SUNSEE 轉寄到你的信箱，對方看不到你的 Email</small><input type="checkbox" role="switch" name="mail"${m.mail?' checked':''}></label><label class="sw">可以用 IG 聯繫我<small>你可以決定什麼時候讓對方看到帳號</small><input type="checkbox" role="switch" name="ig"${m.ig?' checked':''}></label>
<div class="igb" id="igb"${m.ig?'':' hidden'}><label>IG 帳號<input type="text" name="igid" maxlength="31" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="@" value="${esc(m.igid)}"></label><div class="pick2"><label><input type="radio" name="igmode" value="both"${m.igmode==='both'?' checked':''}><span>雙方都同意才顯示</span></label><label><input type="radio" name="igmode" value="show"${m.igmode==='show'?' checked':''}><span>直接顯示給會員看</span></label></div></div><p class="res" id="mSum" role="status">${sum(m.mail,m.ig)}</p></fieldset>
<label class="sw">先隱藏我的卡片<small>打開後，別人暫時看不到你</small><input type="checkbox" role="switch" name="hidden"${m.state==='隱藏'?' checked':''}></label>
<label class="ck"><input type="checkbox" name="ok"${me?' checked':''}>我已滿 18 歲、目前單身，會尊重別人的意願，不騷擾、不推銷、不談借錢或投資</label>
<label class="ck"><input type="checkbox" name="agree"${me?' checked':''}><span>我同意 SUNSEE 依<a href="/privacy/" target="_blank" rel="noopener">隱私權政策</a>保存這張卡片，並顯示給交友區的會員看</span></label>
<p class="er" role="alert"></p><button class="btn" type="submit">${me?'儲存':'完成，進入交友區'}</button></form>${me?'<div class="mini"><button type="button" data-m="list">不改了，返回</button><button type="button" data-m="del">刪除我的交友卡</button></div>':''}`)}
const pc=p=>`<article class="pc" id="c${p.id}"><div class="hd"><span class="av">${esc([...p.name].pop()||'光')}</span><div><b class="sf">${esc(p.name)}</b><span>${esc(p.city)}・${esc(p.age)}${p.sex==='不公開'?'':'・'+p.sex}</span></div></div>${p.wrote?'<p class="res">對方寫過信給你，信在你的 Email。</p>':''}${p.igstate==='got'?'<p class="res">對方想和你交換 IG。</p>':''}<div class="tag"><span>${p.aim}</span>${p.like.map(x=>`<span>${x}</span>`).join('')}</div>${p.say?`<p>${esc(p.say)}</p>`:''}
${p.mail?`<button class="btn" type="button" data-m="write" data-id="${p.id}">${p.wrote?'回信':'寫信給對方'}</button>`:''}${p.ig?p.igid?`<a class="btn alt" href="https://www.instagram.com/${encodeURIComponent(p.igid)}/" target="_blank" rel="noopener">IG：@${esc(p.igid)}</a>`:p.igstate==='sent'?'<p class="note">已邀請交換 IG，等對方同意。</p>':`<button class="btn alt" type="button" data-m="ig" data-id="${p.id}">${p.igstate==='got'?'同意，交換 IG':'想交換 IG'}</button>`:''}${!p.mail&&!p.ig?'<p class="note">對方目前不開放聯繫。</p>':''}<p class="er" role="alert"></p><div class="mini"><button type="button" data-m="hide" data-id="${p.id}">不想看到這個人</button><button type="button" data-m="rep" data-id="${p.id}">檢舉</button></div></article>`;
function list(msg){if(me.state==='停用')return wrap('月老交友區',`<p>${ERR.stopped}</p>`);
wrap('月老交友區',`${msg?`<p class="res" role="status">${msg}</p>`:''}<p>你好，${esc(me.name)}。${me.state==='隱藏'?'你的卡片現在是隱藏的，別人看不到你。':sum(me.mail,me.ig)}</p><button class="btn alt" type="button" data-m="form">修改我的交友卡</button>${items.length?items.map(pc).join(''):'<p class="note">現在還沒有符合的卡片。有新朋友加入，這裡就會出現。</p>'}<div class="mini"><button type="button" data-m="out">登出</button></div>`);
if(focus){const e=document.getElementById('c'+focus);focus='';if(e){e.style.outline='3px solid #e3a63c';e.scrollIntoView({block:'center'})}else $('#mz').insertAdjacentHTML('afterbegin','<p class="res" role="status">這張卡片目前看不到，對方可能已經隱藏或刪除。</p>')}}
const who=id=>items.find(x=>x.id===id);
function write(p){wrap(`寫信給${esc(p.name)}`,`<p>信由 SUNSEE 轉寄。對方會看到你的暱稱、縣市、年齡和內容，看不到你的 Email。</p><form class="f" id="mWrite" data-id="${p.id}" novalidate><label>想說什麼<textarea name="msg" maxlength="300" style="min-height:160px"></textarea></label><p class="note">第一封信請先不要留電話、住址，也不要談錢或投資。</p><p class="er" role="alert"></p><button class="btn" type="submit">寄出</button></form><button class="btn alt" type="button" data-m="list">返回</button>`)}
function report(p){wrap(`檢舉${esc(p.name)}`,`<p>管理者會收到並處理，對方不會知道是你。送出後，你們就看不到彼此。</p><form class="f" id="mRep" data-id="${p.id}" novalidate><fieldset><legend>發生什麼事？</legend>${radio('r',['騷擾或不禮貌','借錢、投資或推銷','假冒身分','其他'],'')}</fieldset><label>想補充的話<textarea name="x" maxlength="150"></textarea></label><p class="er" role="alert"></p><button class="btn" type="submit">送出檢舉</button></form><button class="btn alt" type="button" data-m="list">返回</button>`)}
/* 按鈕送出時鎖定，失敗保留內容 */
async function run(b,t,er,f){if(busy)return;busy=true;const o=b.textContent;b.disabled=true;b.textContent=t;er.textContent='';try{await f()}catch{er.textContent=OOPS}finally{busy=false;if(b.isConnected){b.disabled=false;b.textContent=o}}}
document.addEventListener('submit',e=>{const p=e.target;if(!/^m(Login|Card|Write|Rep)$/.test(p.id))return;e.preventDefault();const b=p.querySelector('[type=submit]'),er=p.querySelector('.er'),d=new FormData(p),v=k=>String(d.get(k)||'').trim();
const bad=(k,t)=>{er.textContent=t;const n=p.elements[k];(n.length&&!n.tagName?n[0]:n).focus()};
if(p.id==='mLogin'){if(!v('email')||!v('pw'))return bad(v('email')?'pw':'email','請填 Email 和密碼。');
run(b,'登入中…',er,async()=>{const t=new TextEncoder(),k=await crypto.subtle.importKey('raw',t.encode(String(d.get('pw')).normalize('NFKC')),'PBKDF2',false,['deriveBits']),h=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:t.encode('sunsee.tw|'+v('email').toLowerCase()),iterations:310000},k,256);
const j=await post({login:v('email'),key:[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')});if(j.ok){keep(j.card);await open()}else er.textContent=j.error==='wait'?'錯誤次數太多，請 15 分鐘後再試。':j.error==='bad'?'Email 或密碼不正確。':OOPS});return}
if(p.id==='mCard'){const ig=d.has('ig'),id=v('igid').replace(/^@+/,'');
if(!v('name'))return bad('name','請填暱稱。');if(!v('city'))return bad('city','請選住在哪裡。');if(!v('age'))return bad('age','請選年齡。');if(!v('sex'))return bad('sex','請選「我是」，不想說可以選不公開。');if(ig&&!/^[A-Za-z0-9._]{1,30}$/.test(id))return bad('igid',ERR.ig);if(!d.has('ok'))return bad('ok','請先確認已滿 18 歲、目前單身，並會尊重別人。');if(!d.has('agree'))return bad('agree','請先同意保存並顯示這張卡片。');
run(b,'儲存中…',er,async()=>{const j=await call({meet:'save',data:{name:v('name'),city:v('city'),age:v('age'),sex:v('sex'),who:v('who'),aim:v('aim'),like:d.getAll('like'),say:v('say'),mail:d.has('mail'),ig,igid:id,igmode:v('igmode'),hidden:d.has('hidden'),ok:true,agree:true}});if(j.ok)list('你的交友卡已儲存。');else if(j.error!=='login')er.textContent=ERR[j.error]||OOPS});return}
if(p.id==='mWrite'){if(!v('msg'))return bad('msg','請先寫內容。');run(b,'寄出中…',er,async()=>{const j=await call({meet:'write',to:p.dataset.id,msg:v('msg')});if(j.ok)list('信已寄出。對方回信時，會寄到你的 Email。');else if(j.error!=='login')er.textContent=ERR[j.error]||OOPS});return}
if(!v('r'))return bad('r','請選一個原因。');run(b,'送出中…',er,async()=>{const j=await call({meet:'report',to:p.dataset.id,why:v('r')+(v('x')?'：'+v('x'):'')});if(j.ok)list('已收到檢舉，管理者會處理。');else if(j.error!=='login')er.textContent=ERR[j.error]||OOPS})});
document.addEventListener('input',e=>{const p=e.target.closest('#mCard');if(!p)return;$('#igb').hidden=!p.ig.checked;$('#mSum').textContent=sum(p.mail.checked,p.ig.checked)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||busy)return;const m=b.dataset.m,p=who(b.dataset.id),er=(b.closest('.pc')||document).querySelector('.er');
if(m==='open')open();else if(m==='form')form();else if(m==='list')list();else if(m==='write')write(p);else if(m==='rep')report(p);else if(m==='out'){keep('');me=null;items=[];login('已登出。')}
else if(m==='del'){if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='再按一次，確定刪除';return}run(b,'刪除中…',document.querySelector('#mCard .er'),async()=>{const j=await call({meet:'delete'});if(j.ok)wrap('已刪除','<p>你的交友卡和聯繫紀錄已經刪除，別人看不到你了。你仍然是 SUNSEE 會員。</p>');else if(j.error!=='login')document.querySelector('#mCard .er').textContent=ERR[j.error]||OOPS})}
else if(m==='hide')run(b,'處理中…',er,async()=>{const j=await call({meet:'hide',to:p.id});if(j.ok)list('好，你們不會再看到彼此。');else if(j.error!=='login')er.textContent=ERR[j.error]||OOPS});
else if(m==='ig')run(b,'處理中…',er,async()=>{const j=await call({meet:'ig',to:p.id});if(j.ok){focus=p.id;list(j.sent==='igok'?'已交換，現在看得到對方的 IG。':'已邀請對方。對方同意後，你們才會看到彼此的 IG。')}else if(j.error!=='login')er.textContent=ERR[j.error]||OOPS})});
if(focus)open();
})();
