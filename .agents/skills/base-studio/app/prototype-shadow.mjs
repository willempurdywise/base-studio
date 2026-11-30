// Apply the export shadow to the existing frame, so it follows loop motion.
export async function applyPrototypeShadow(page, selector, enabled) {
  await page.locator(selector).evaluate((frame, enabled) => {
    frame.style.setProperty('box-shadow', 'none', 'important');
    frame.style.setProperty('filter', enabled ? 'drop-shadow(0 8px 20px rgba(0, 0, 0, 0.14))' : 'none', 'important');
  }, enabled);
}
