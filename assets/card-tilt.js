/* Pointer-only, bounded tilt; delegated events support dynamically rendered products. */
(() => {
  const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const selector = '.service-card,.project-card,.product,.price-card,.hero-card,.project-grid>.detail-panel,.game-news-card,.news-panel,.shop-search';
  let active = null, bounds = null, frame = 0, point = null;
  function reset() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; point = null;
    if (active) {
      active.classList.remove('is-tilting');
      active.style.removeProperty('--tilt-x');
      active.style.removeProperty('--tilt-y');
    }
    active = null; bounds = null;
  }
  document.addEventListener('pointermove', e => {
    if (!media.matches || e.pointerType !== 'mouse') return;
    const card = e.target.closest(selector);
    if (!card || card.closest('form') || e.target.closest('input,textarea,select,button')) {reset();return;}
    // 좌우로 넘기는 게임 칸 안의 큰 카드는 기울이면 모서리가 칸 밖으로 나가 잘린다: 기울이지 않음
    if (card.closest('.dp-viewport') && card.offsetWidth > 600) {reset();return;}
    if (card !== active) {
      reset();active = card;bounds = card.getBoundingClientRect();
      card.classList.add('tilt-card','is-tilting');
    }
    point = [e.clientX,e.clientY];
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!active || !active.isConnected || !bounds || !point) {reset();return;}
      const clamp = v => Math.max(-1,Math.min(1,v));
      const x = clamp((point[0]-bounds.left)/Math.max(1,bounds.width)*2-1);
      const y = clamp((point[1]-bounds.top)/Math.max(1,bounds.height)*2-1);
      active.style.setProperty('--tilt-x',(y*3).toFixed(2)+'deg');
      active.style.setProperty('--tilt-y',(-x*3).toFixed(2)+'deg');
    });
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(active&&active.contains(e.target)&&(!e.relatedTarget||!active.contains(e.relatedTarget)))reset();},{passive:true});
  window.addEventListener('blur',reset);
  window.addEventListener('scroll',reset,{passive:true});
  window.addEventListener('resize',reset,{passive:true});
  media.addEventListener('change',reset);
  function openLinkedNews(){if(!location.hash.startsWith('#news-'))return;const el=document.getElementById(location.hash.slice(1));if(el instanceof HTMLDetailsElement){el.open=true;}}
  window.addEventListener('hashchange',openLinkedNews);openLinkedNews();
})();