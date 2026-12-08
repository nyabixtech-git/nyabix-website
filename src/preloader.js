/* Controls the loader that index.html shows before the site is ready.
   It stays for at least `minMs`, and until the page and fonts have loaded
   (but never longer than 6 seconds), then fades out. */
const el0 = document.getElementById('preloader');
const template = el0 ? el0.outerHTML : null;
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function runPreloader(minMs = 1800) {
  const el = document.getElementById('preloader');
  if (!el) return;
  if (reduce) minMs = 500;
  const start = performance.now();
  document.body.classList.add('is-loading');

  const loaded = new Promise((res) => {
    if (document.readyState === 'complete') res();
    else window.addEventListener('load', res, { once: true });
  });
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const cap = new Promise((res) => setTimeout(res, 6000));

  Promise.race([Promise.all([loaded, fonts]), cap]).then(() => {
    const wait = Math.max(0, minMs - (performance.now() - start));
    setTimeout(() => {
      el.classList.add('pre--done');
      setTimeout(() => {
        el.remove();
        document.body.classList.remove('is-loading');
      }, 700);
    }, wait);
  });
}

/* Preview helper: show the loader again without reloading the page */
export function replayPreloader() {
  if (!template || document.getElementById('preloader')) return;
  document.body.insertAdjacentHTML('afterbegin', template);
  runPreloader(2200);
}
