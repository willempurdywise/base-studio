// Export-only entrance/exit. Keep the native phone transform and background intact.
export async function prepareLoopTransition(page, selector) {
  const target = page.locator(selector).first();
  await target.evaluate(element => { element.style.opacity = '0'; });
  return async (capture, entering) => {
    if (entering) await capture.advance(100);
    else await page.locator('#cursor').evaluateAll(elements => elements.forEach(e => { e.style.display = 'none'; }));
    await target.evaluate((element, entering) => {
      const hidden = {opacity:0, translate:'0 24px'};
      const visible = {opacity:1, translate:'0 0px'};
      element.animate(entering ? [hidden, visible] : [visible, hidden], {
        duration:600, easing:entering ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.64,0,.78,0)', fill:'forwards'
      });
    }, entering);
    await capture.advance(600);
    if (!entering) await capture.advance(100);
  };
}
