/** @type {((name: string, location: string) => void) | null} */
let trackCtaClick = null;

/**
 * Behavior for the prerendered pages: analytics, CTA click tracking and the footer year.
 * Links opt in to tracking with data-cta="<name>" and data-cta-location="<where>".
 */
export function enhance() {
  // Content blockers refuse analytics scripts. Loading them on their own, and ignoring a
  // refusal, keeps a blocked script from stopping the rest of the page.
  import('./measure.js')
    .then((measure) => {
      measure.startAnalytics();
      trackCtaClick = measure.trackCtaClick;
    })
    .catch(() => {});

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('a[data-cta]') : null;
    if (!(target instanceof HTMLAnchorElement)) {
      return;
    }
    trackCtaClick?.(target.dataset.cta ?? '', target.dataset.ctaLocation ?? '');
  });

  // The page was rendered at build time, so the year can be stale until the next deploy.
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });

  hideHeaderWhileScrollingDown();
}

/** Scroll distance, in px, that counts as a change of direction (ignores small jitter). */
const SCROLL_THRESHOLD = 8;

/**
 * The sticky header slides out of view while the page scrolls down and comes back as soon as
 * it scrolls up. It stays put until the page has scrolled past it, and while focus is inside it.
 */
function hideHeaderWhileScrollingDown() {
  const header = document.querySelector('[data-site-header]');
  const main = document.getElementById('main');
  if (!(header instanceof HTMLElement) || !main) {
    return;
  }

  let lastY = window.scrollY;
  let frame = 0;

  const update = () => {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    const delta = y - lastY;
    if (Math.abs(delta) < SCROLL_THRESHOLD) {
      return;
    }
    lastY = y;
    // main starts right below the header, so before that point the header is still in place.
    const pastHeader = y > main.offsetTop;
    const hide = delta > 0 && pastHeader && !header.contains(document.activeElement);
    header.toggleAttribute('data-hidden', hide);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  // Keyboard users tabbing into the nav should always see it.
  header.addEventListener('focusin', () => header.removeAttribute('data-hidden'));
}
