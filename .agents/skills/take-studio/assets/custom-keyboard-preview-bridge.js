// Served only by the development server; inactive outside an authorised editor iframe.
window.addEventListener('message', event => {
  if (window.parent === window || event.source !== window.parent) return;
  let origin;
  try { origin = new URL(event.origin); } catch { return; }
  if (origin.hostname !== '127.0.0.1' || origin.protocol !== 'http:') return;
  const phone = document.querySelector('.prototype-phone');
  if (!phone) return;
  if (event.data?.type === 'take-studio:presentation') {
    let style = document.getElementById('take-studio-presentation');
    if (!style) { style = document.createElement('style'); style.id='take-studio-presentation'; document.head.append(style); }
    style.textContent='html,body,#root,.prototype-stage{background:transparent!important}.prototype-phone{position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important}.prototype-theme-toggle,#prototype-feedback,[data-agentation-root],[data-agentation-portal],agentation-toolbar{display:none!important}';
    window.parent.postMessage({type:'take-studio:preview-size',width:phone.offsetWidth,height:phone.offsetHeight},event.origin);
  }
  if (event.data?.type === 'take-studio:appearance-request') {
    window.parent.postMessage({type:'take-studio:appearance',requestId:event.data.requestId,appearance:{
      colourScheme:localStorage.getItem('custom-keyboard-theme') || 'light',nativePhone:true,
      deviceLabel:'Prototype phone (402 × 874)',appSearch:'',verified:true,adapter:'custom-keyboard'
    }},event.origin);
  }
});
