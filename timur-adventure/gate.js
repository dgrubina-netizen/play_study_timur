// Preserve the original home, bookmarks and handlers; insert one entry into the campaign.
(() => {
  const panel = document.getElementById('screen');
  if (!panel) return;
  const qs = new URLSearchParams(location.search);
  const target = qs.get('training');
  if (['timeline','legacy','radar','expedition'].includes(target)) {
    panel.querySelector('[data-activity="'+target+'"]')?.click();
  }
  if (window.self !== window.top) return;
  function refresh() {
    const cover = panel.querySelector('.hq-cover');
    if (!cover || panel.querySelector('.meridian-link')) return;
    let last = 0, count = 0;
    try {
      const state = JSON.parse(localStorage.getItem('timur-meridian-v1')) || {};
      count = (state.won || []).filter((x,i,a)=>Number.isInteger(x)&&x>=0&&x<12&&a.indexOf(x)===i).length;
      last = Number.isInteger(state.last) && state.last>=0 && state.last<=12 ? state.last : 0;
    } catch {}
    const link = document.createElement('a');
    link.className='meridian-link';link.href='timur-adventure/';
    link.innerHTML='<span>Nowa kampania · '+count+'/12 stacji</span><strong>Meridian</strong><small>Połącz stacje i zapal latarnię.</small><b>'+(count===12?'Wróć do finału':count||last?'Kontynuuj wyprawę':'Otwórz mapę')+' →</b>';
    cover.before(link);
  }
  refresh();
  new MutationObserver(refresh).observe(panel,{childList:true});
})();
