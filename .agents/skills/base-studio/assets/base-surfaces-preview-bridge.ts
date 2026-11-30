// Development bridge: read the existing appearance without changing the prototype with Base Studio.
// No cookies, account data or storage are exposed.
export function connectBaseStudioPreview() {
  const handler = (event: MessageEvent) => {
    if (event.source !== window.parent || event.data?.type !== 'base-studio:appearance-request') return;
    let origin: URL;
    try { origin = new URL(event.origin); } catch { return; }
    if (origin.hostname !== '127.0.0.1' || origin.protocol !== 'http:') return;
    const phone = document.querySelector('.df-phone');
    const app = phone?.querySelector<HTMLIFrameElement>('iframe');
    const query = new URLSearchParams(app ? new URL(app.src).search : location.search);
    const captureQuery = new URLSearchParams({ mode: 'app' });
    for (const key of ['dataset', 'account']) {
      const value = query.get(key);
      if (value) captureQuery.set(key, value);
    }
    window.parent.postMessage({
      type: 'base-studio:appearance', requestId: event.data.requestId,
      appearance: {
        colourScheme: document.documentElement.className.includes('dark') ? 'dark' : 'light',
        nativePhone: !!phone,
        deviceLabel: document.querySelector('.df-picker__chevron')?.closest('button')?.textContent?.trim() || '',
        appSearch: `?${captureQuery}`,
      },
    }, event.origin);
  };
  window.addEventListener('message', handler);
  return () => window.removeEventListener('message', handler);
}
