// mailto 링크를 누르면 "어떻게 보낼지" 고르는 작은 창을 띄운다.
// 기본 메일 앱이 없는 PC에서 mailto가 아무 반응 없던 문제 해결용.
(function () {
  var css = '.mp-back{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(8,10,20,.55);backdrop-filter:blur(3px);animation:mpf .18s ease}' +
    '.mp-box{width:min(420px,100%);border-radius:20px;background:#fff;color:#141726;padding:24px 22px 18px;box-shadow:0 30px 60px -20px rgba(0,0,0,.55);font-family:inherit;animation:mpu .3s cubic-bezier(.34,1.56,.64,1)}' +
    '.mp-box h3{margin:0 0 4px;font-size:18px;letter-spacing:-.03em}.mp-box p{margin:0 0 16px;font-size:13px;color:#646b80;line-height:1.6}' +
    '.mp-opt{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 8px;padding:13px 14px;border:1px solid #e4e6f0;border-radius:14px;background:#f8f8fc;color:#141726;font:inherit;font-size:14.5px;font-weight:800;text-align:left;cursor:pointer;text-decoration:none;transition:transform .2s,border-color .2s,background .2s}' +
    '.mp-opt:hover{transform:translateY(-1px);border-color:#8b7bff;background:#f3f0ff}.mp-opt i{font-style:normal;font-size:20px;width:26px;text-align:center}.mp-opt small{display:block;font-size:12px;font-weight:600;color:#7a8095;margin-top:2px}' +
    '.mp-opt.main{background:linear-gradient(135deg,#8b7bff,#6d5dfc);color:#fff;border-color:transparent}.mp-opt.main small{color:#ece9ff}' +
    '.mp-foot{display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:12px;color:#7a8095}.mp-foot code{font-size:12px;color:#4b3fd8}' +
    '.mp-close{border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:#646b80;cursor:pointer;padding:6px 4px}' +
    '.mp-done{color:#16a34a!important}' +
    '@keyframes mpf{from{opacity:0}}@keyframes mpu{from{opacity:0;transform:translateY(14px) scale(.97)}}' +
    '@media (prefers-reduced-motion:reduce){.mp-back,.mp-box{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function parse(href) {
    var q = href.indexOf('?');
    var to = decodeURIComponent(href.slice(7, q < 0 ? undefined : q));
    var p = new URLSearchParams(q < 0 ? '' : href.slice(q + 1));
    return { to: to, su: p.get('subject') || '', body: p.get('body') || '' };
  }

  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } finally { ta.remove(); }
    return Promise.resolve();
  }

  function open(href, title) {
    var m = parse(href);
    var gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(m.to) +
      '&su=' + encodeURIComponent(m.su) + '&body=' + encodeURIComponent(m.body);
    var back = document.createElement('div'); back.className = 'mp-back';
    back.innerHTML = '<div class="mp-box" role="dialog" aria-modal="true" aria-labelledby="mp-t">' +
      '<h3 id="mp-t"></h3><p>편하신 방법을 골라 주세요. 제목과 양식이 미리 채워져 있습니다.</p>' +
      '<a class="mp-opt main" target="_blank" rel="noopener"><i>✉</i><span>Gmail로 쓰기<small>웹에서 바로 메일 쓰기 창이 열립니다</small></span></a>' +
      '<a class="mp-opt mp-app"><i>💻</i><span>기본 메일 앱으로 열기<small>Outlook · 메일 앱 등이 설정된 경우</small></span></a>' +
      '<button type="button" class="mp-opt mp-copy"><i>📋</i><span>주소와 양식 복사<small>네이버 · 다음 등 다른 메일에 붙여 넣기</small></span></button>' +
      '<div class="mp-foot"><span>받는 사람 <code></code></span><button type="button" class="mp-close">닫기</button></div></div>';
    back.querySelector('#mp-t').textContent = title || m.su || '메일 보내기';
    back.querySelector('.main').href = gmail;
    back.querySelector('.mp-app').href = href;
    back.querySelector('code').textContent = m.to;
    var prev = document.activeElement;
    function close() { back.remove(); document.removeEventListener('keydown', onKey); if (prev && prev.focus) prev.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    back.querySelector('.mp-close').addEventListener('click', close);
    back.querySelector('.main').addEventListener('click', function () { setTimeout(close, 150); });
    back.querySelector('.mp-copy').addEventListener('click', function () {
      var b = this;
      copyText('받는 사람: ' + m.to + '\n제목: ' + m.su + '\n\n' + m.body).then(function () {
        b.querySelector('span').firstChild.textContent = '복사했습니다 ✓';
        b.classList.add('mp-done');
      });
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(back);
    back.querySelector('.main').focus();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.closest('.mp-box')) return;
    e.preventDefault();
    open(a.getAttribute('href'), a.getAttribute('data-mail-title'));
  });
})();
