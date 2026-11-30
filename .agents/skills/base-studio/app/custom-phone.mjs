export async function prepareCustomPhone(page, data, width, height) {
  const phone=page.locator('.prototype-phone');
  await phone.waitFor({state:'visible'});
  const dimensions=await phone.evaluate(el=>({width:el.offsetWidth,height:el.offsetHeight}));
  await page.evaluate(({dimensions,width,height,colour,image,cursor})=>{
    const style=document.createElement('style');
    const scale=Math.min(width*.84/dimensions.width,height*.84/dimensions.height);
    style.textContent=`html,body,#root{overflow:hidden!important;background:transparent!important}.prototype-stage{padding:0!important;background:${colour} ${image?`url('${image}') center / cover no-repeat`:''}!important}.prototype-phone{position:fixed!important;top:50%!important;left:50%!important;width:${dimensions.width}px!important;height:${dimensions.height}px!important;transform:translate(-50%,-50%) scale(${scale})!important}.prototype-theme-toggle,#prototype-feedback,agentation-toolbar,[data-agentation-portal],[data-agentation-root]{display:none!important}#cursor{opacity:${cursor?1:0};display:none;position:fixed;width:18px;height:18px;border:2px solid white;border-radius:50%;background:#171919;pointer-events:none;transform:translate(-50%,-50%);z-index:2147483647}`;
    document.head.append(style);
    const marker=document.createElement('div');marker.id='cursor';document.body.append(marker);
  },{dimensions,width,height,colour:data.colour,image:data.image,cursor:data.cursor!==false});
}
