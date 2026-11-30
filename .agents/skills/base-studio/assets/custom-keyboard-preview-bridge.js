// Served only by the development server; inactive outside an authorised editor iframe.
window.addEventListener('message', event => {
  if (window.parent === window || event.source !== window.parent) return;
  let origin;
  try { origin = new URL(event.origin); } catch { return; }
  if (origin.hostname !== '127.0.0.1' || origin.protocol !== 'http:') return;
  const phone = document.querySelector('.prototype-phone');
  if (!phone) return;
  if (event.data?.type === 'base-studio:appearance-request') {
    window.parent.postMessage({type:'base-studio:appearance',requestId:event.data.requestId,appearance:{
      colourScheme:localStorage.getItem('custom-keyboard-theme') || 'light',nativePhone:true,
      deviceLabel:'Prototype phone (402 × 874)',appSearch:'',verified:true,adapter:'custom-keyboard'
    }},event.origin);
  }
});
