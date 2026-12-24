/* 洽詢與意願表單：企業合作、品牌服務、微光同行共用（FormSubmit → sunseeus@gmail.com） */
(function(){
  const f=document.getElementById('inquiryForm');if(!f)return;
  const b=f.querySelector('[type=submit]'),s=f.querySelector('[role=status]'),label=b.textContent;
  f.addEventListener('submit',async e=>{
    e.preventDefault();if(b.disabled||!f.reportValidity())return;
    const d={};for(const [k,v] of new FormData(f)){d[k]=d[k]?d[k]+'、'+v:v;}
    if(d._honey)return;
    b.disabled=true;b.textContent='送出中…';s.className='sunsee-ajax-status';s.textContent='';
    try{
      const r=await fetch('https://formsubmit.co/ajax/sunseeus@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)});
      const j=await r.json().catch(()=>({}));if(!r.ok||String(j.success)!=='true')throw 0;
      f.reset();s.classList.add('is-success');s.textContent='已成功送出，我們會依你留下的方式與你聯繫。';
    }catch(_){s.classList.add('is-error');s.textContent='目前無法確認送出成功，你填寫的內容仍保留在表單。請稍後再試，或寄信至 sunseeus@gmail.com。';}
    finally{b.disabled=false;b.textContent=label;}
  });
})();
