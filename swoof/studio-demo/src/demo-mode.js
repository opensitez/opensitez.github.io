// Static demo: there is no Studio server. Requests to its API fail with a clear message.
(() => {
  const message = 'This needs the Studio server, which the online demo does not have';
  const isApi = input => {
    try {
      return new URL(typeof input === 'string' || input instanceof URL ? input : input.url, location.href).pathname.includes('/api/');
    } catch {
      return false;
    }
  };
  const fetch = window.fetch.bind(window);
  window.fetch = (input, init) => isApi(input)
    ? Promise.resolve(new Response(JSON.stringify({ error: { code: 'demo', message } }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }))
    : fetch(input, init);
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    if (isApi(url)) throw new Error(message);
    return open.call(this, method, url, ...rest);
  };
})();

// Explain the demo on open. "Open an example" goes straight to the examples list.
addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('demo-intro');
  if (!intro) return;
  intro.addEventListener('close', () => {
    if (intro.returnValue === 'examples') document.getElementById('browse-examples')?.click();
    if (intro.returnValue === 'tour') window.swoofDemoTour?.();
  });
  intro.showModal();
});
