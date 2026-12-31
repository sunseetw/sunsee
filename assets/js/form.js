/* 官網表單共用：送到 SUNSEE 自己的後台，存檔後寄到 sunseeus@gmail.com。成功才會 resolve，其餘一律丟出錯誤 */
window.SUNSEE_SEND = async (form, fields) => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 40000), d = {};
  for (const k in fields) d[k] = Array.isArray(fields[k]) ? fields[k].join('、') : fields[k];
  try {
    const r = await fetch('https://script.google.com/macros/s/AKfycbwwHkS56LWd0hS3GAgu2IDzcQZdpr0KCYYKG0waOt7En9xOUU2JWqFtmxSJkmLsYuPmUQ/exec', {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({form, fields:d}), signal:c.signal});
    const j = await r.json();
    if (!j || j.ok !== true) throw new Error('not_confirmed');
  } finally { clearTimeout(t); }
};
