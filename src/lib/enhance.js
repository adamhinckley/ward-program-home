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

  playVideosOnClick();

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
  scrollPhoneShotsToStart();
  playVideosWhenVisible();
}

// A narrated video (NarratedVideo.svelte) shows our own play button over its picture. Pressing it
// starts the video, with sound, and hands over to the browser's controls. Without JavaScript the
// browser's controls are there from the start.
function playVideosOnClick() {
  document.querySelectorAll('button[data-play-video]').forEach((button) => {
    const video = button.parentElement?.querySelector('video');
    if (!(button instanceof HTMLButtonElement) || !video) {
      return;
    }
    // Someone on a slow connection pressed play before this script loaded: leave it alone.
    if (!video.paused || video.currentTime > 0) {
      return;
    }
    video.controls = false;
    button.hidden = false;
    button.addEventListener('click', () => {
      trackCtaClick?.('play_video', button.dataset.playVideo ?? '');
      button.remove();
      video.controls = true;
      video.focus();
      // If the browser won't start it, its own play button is there.
      video.play().catch(() => {});
    });
  });
}

// Screen recordings marked data-autoplay (preload="none", no autoplay attribute) load and play
// only while on screen, and pause when scrolled away. One hidden at this width (display: none)
// never intersects, so a phone never downloads the desktop video. Anyone who asks for less
// motion sees the poster, with controls to play it unless the video sits inside a link. So does
// a browser that blocks autoplay (Low Power Mode, a site setting): without controls the
// recording would be stuck on its poster.
function playVideosWhenVisible() {
  const videos = /** @type {NodeListOf<HTMLVideoElement>} */ (document.querySelectorAll('video[data-autoplay]'));
  if (videos.length === 0) {
    return;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    videos.forEach(showControls);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = /** @type {HTMLVideoElement} */ (entry.target);
        if (entry.isIntersecting) {
          video.muted = true;
          // NotAllowedError is a blocked autoplay. AbortError is only a pause() (scrolled away)
          // landing before the play started, and the next visit plays it.
          video.play().catch((error) => {
            if (error instanceof DOMException && error.name === 'NotAllowedError') {
              showControls(video);
            }
          });
        } else {
          video.pause();
        }
      }
    },
    { rootMargin: '200px 0px' },
  );
  videos.forEach((video) => observer.observe(video));
}

/** Lets the reader play a video themselves. One inside a link is the link's picture, so it gets none. */
function showControls(/** @type {HTMLVideoElement} */ video) {
  if (!video.closest('a')) {
    video.controls = true;
  }
}

// A phone-frame screenshot (PhoneShot.svelte) whose point isn't at the top opens partway down:
// data-start is how far down the program, 0 to 1. The image has its width and height set, so
// its height is known before it loads.
function scrollPhoneShotsToStart() {
  document.querySelectorAll('[data-start]').forEach((screen) => {
    const image = screen.querySelector('img');
    const start = Number(screen.getAttribute('data-start'));
    if (image && start > 0) screen.scrollTop = image.offsetHeight * start;
  });
}

/** Scroll, in px, in one direction before the header reacts (ignores small jitter). */
const SCROLL_THRESHOLD = 8;
const SLIDE = 'translate 200ms ease-out';

/**
 * The header leaves as soon as the page scrolls down and comes back when it scrolls up.
 *
 * It has three states:
 * - in the page (`relative`): the browser scrolls it away with the page, so there is no wait
 *   and no lag. This is how every page loads.
 * - pinned (`sticky`, in view): after a scroll up, past the header's own spot, it slides in.
 * - unpinned (`sticky`, pulled up out of view): a scroll down while pinned slides it out. Near
 *   the top, where sliding out would leave a gap, it settles back into the page instead.
 */
function hideHeaderWhileScrollingDown() {
  const header = document.querySelector('[data-site-header]');
  const main = document.getElementById('main');
  if (!(header instanceof HTMLElement) || !main) {
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /** @type {'page' | 'pinned' | 'unpinned'} */
  let state = 'page';
  // Where the header's spot in the page starts and ends. They only change on resize (the
  // phone layout's second nav row, a wrapping banner) or once fonts load.
  let headerTop = 0;
  let headerBottom = 0;
  const measure = () => {
    headerBottom = main.offsetTop;
    headerTop = headerBottom - header.offsetHeight;
  };

  // Safari's rubber-band overscroll reports positions past either end of the page. Clamping
  // keeps the bounce back from the bottom from reading as a scroll up.
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  /** @param {number} max */
  const scrollTop = (max) => Math.min(max, Math.max(0, window.scrollY));

  let lastY = 0;
  let lastMax = 0;
  // Where the current scroll direction began, and which way it is going.
  let turnY = 0;
  let direction = 0;
  const resync = () => {
    lastMax = maxScroll();
    lastY = turnY = scrollTop(lastMax);
    direction = 0;
  };

  const slide = () => (reduceMotion.matches ? '' : SLIDE);

  /** @param {boolean} animate */
  const putInPage = (animate) => {
    const glide = animate && Boolean(slide());
    const from = glide ? header.getBoundingClientRect().top : 0;
    header.style.transition = '';
    header.style.translate = '';
    header.style.position = 'relative';
    state = 'page';
    if (!glide) {
      return;
    }
    const to = header.getBoundingClientRect().top;
    if (from > to) {
      // Start where it was on screen and glide up into its spot. (If it was above its spot,
      // mid slide-in, snapping into place is already right.)
      header.style.translate = `0 ${from - to}px`;
      void header.offsetHeight;
      header.style.transition = slide();
      header.style.translate = '';
    }
  };

  const pin = () => {
    if (state === 'page') {
      // Out of view in the page: become sticky just above the screen, then slide down.
      header.style.transition = '';
      header.style.position = '';
      header.style.translate = '0 -100%';
      void header.offsetHeight;
    }
    header.style.transition = slide();
    header.style.translate = '';
    state = 'pinned';
  };

  const unpin = () => {
    header.style.transition = slide();
    header.style.position = '';
    header.style.translate = '0 -100%';
    state = 'unpinned';
  };

  // Keyboard focus in the nav keeps it in view. Mouse clicks don't count, so a click (or a
  // Cmd+click that opens a new tab) neither moves the link nor keeps the header pinned.
  const keyboardFocusInside = () => header.querySelector(':focus-visible') !== null;

  const scrolledDown = (y) => {
    if (state !== 'pinned' || keyboardFocusInside()) {
      return;
    }
    if (y > headerBottom) {
      unpin();
    } else {
      putInPage(true);
    }
  };

  const scrolledUp = (y) => {
    // At or above headerBottom, onScroll has already put it in its spot.
    if (y > headerBottom && state !== 'pinned') {
      pin();
    }
  };

  const onScroll = () => {
    const max = maxScroll();
    const y = scrollTop(max);

    // Wherever the header's spot in the page is on screen, the header has to be in it, or
    // there's a blank gap. These run before anything else can return early.
    // Only putInPage(true) leaves a transition on a header in the page: it is gliding up into
    // its spot (or has finished, when ending it changes nothing). It sits below that spot.
    const gliding = state === 'page' && header.style.transition !== '';
    if (y <= headerTop) {
      if (state !== 'page' || gliding) {
        putInPage(false);
      }
      resync();
      return;
    }
    // A header still sliding in (pinned) can fall behind a fast scroll up: once its spot in
    // the page passes it, it rides in that spot instead.
    if (
      y <= headerBottom &&
      (state === 'unpinned' ||
        (gliding && y < lastY) ||
        (state === 'pinned' && header.getBoundingClientRect().top < headerTop - y))
    ) {
      putInPage(false);
    }

    // scrollY can be fractional while scrollHeight is rounded, hence the 1px slack.
    const shrunk = max < lastMax && max - y <= 1 && y < lastY;
    lastMax = max;
    if (shrunk) {
      // The page got shorter under the reader (a FAQ answer closed, the address bar hid):
      // the browser moved the page, the reader didn't scroll up.
      lastY = turnY = y;
      direction = 0;
      return;
    }
    const moved = Math.sign(y - lastY);
    if (moved && moved !== direction) {
      direction = moved;
      turnY = lastY;
    }
    lastY = y;
    if (Math.abs(y - turnY) < SCROLL_THRESHOLD) {
      return;
    }
    if (direction > 0) {
      scrolledDown(y);
    } else {
      scrolledUp(y);
    }
  };

  const onResize = () => {
    measure();
    resync();
    if (state === 'unpinned' && lastY <= headerBottom) {
      putInPage(false);
    }
  };

  measure();
  resync();
  header.style.position = 'relative';
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('load', measure, { once: true });

  header.addEventListener('focusin', () => {
    if (!keyboardFocusInside()) {
      return;
    }
    if (state === 'unpinned' || (state === 'page' && scrollTop(maxScroll()) > headerBottom)) {
      pin();
    }
  });
}
