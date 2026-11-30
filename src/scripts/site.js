const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keep image failures intentional while swapping in originals when supplied.
document.querySelectorAll('[data-image]').forEach((image) => {
  const shell = image.closest('[data-image-shell]');
  const resolveImage = () => {
    const loaded = image.complete && image.naturalWidth > 0;
    if (shell) shell.classList.toggle('has-image', loaded);
    if (loaded) image.removeAttribute('aria-hidden');
    else image.setAttribute('aria-hidden', 'true');
  };
  image.addEventListener('load', resolveImage, { once: true });
  image.addEventListener('error', resolveImage, { once: true });
  if (image.complete) resolveImage();
});

// Reveal blocks as they enter view. The content remains visible without JS.
const revealItems = [...document.querySelectorAll('[data-reveal]')];
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -7% 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-revealed'));
}

const header = document.querySelector('[data-header]');
const progress = document.querySelector('[data-scroll-progress]');
const film = document.querySelector('[data-film]');
const filmStage = document.querySelector('[data-film-stage]');
const filmVideo = document.querySelector('[data-film-video]');
const filmSteps = ['signal', 'portrait', 'system', 'studio', 'finale'];
const filmCopies = [...(film?.querySelectorAll('[data-film-copy]') || [])];
let filmProgress = 0;
let activeFilmStep = -1;
let scrollQueued = false;
const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const warmFilmVideo = () => {
  if (!filmVideo || reduceMotion || filmVideo.dataset.warmed === 'true') return;
  filmVideo.dataset.warmed = 'true';
  filmVideo.preload = 'auto';
  filmVideo.load();
};
if (film && filmVideo && !reduceMotion && 'IntersectionObserver' in window) {
  const filmWarmObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      warmFilmVideo();
      observer.disconnect();
    }
  }, { rootMargin: '125% 0px' });
  filmWarmObserver.observe(film);
}

const updateFilm = () => {
  if (!film || !filmStage || reduceMotion) return;
  const scrollDistance = Math.max(1, film.offsetHeight - window.innerHeight);
  filmProgress = clamp(-film.getBoundingClientRect().top / scrollDistance);
  filmStage.style.setProperty('--film-progress', filmProgress.toFixed(4));

  const stepIndex = Math.min(filmSteps.length - 1, Math.floor(filmProgress * filmSteps.length));
  const step = filmSteps[stepIndex];
  filmStage.dataset.filmStep = step;
  if (stepIndex !== activeFilmStep) {
    activeFilmStep = stepIndex;
    filmCopies.forEach((copy) => {
      const active = copy.dataset.filmCopy === step;
      copy.classList.toggle('is-current', active);
      copy.setAttribute('aria-hidden', String(!active));
    });
    const counter = film.querySelector('[data-film-counter]');
    if (counter) counter.textContent = String(stepIndex + 1).padStart(2, '0');
  }

  if (filmVideo && Number.isFinite(filmVideo.duration) && filmVideo.duration > 0 && !filmVideo.seeking) {
    const targetTime = Math.min(filmVideo.duration - 0.01, filmVideo.duration * filmProgress);
    if (Math.abs(filmVideo.currentTime - targetTime) > 0.05) filmVideo.currentTime = targetTime;
  }
};

filmVideo?.addEventListener('loadedmetadata', () => {
  if (!reduceMotion) updateFilm();
});
filmVideo?.addEventListener('seeked', () => {
  if (!film || !filmStage || reduceMotion || !Number.isFinite(filmVideo.duration)) return;
  const targetTime = Math.min(filmVideo.duration - 0.01, filmVideo.duration * filmProgress);
  if (Math.abs(filmVideo.currentTime - targetTime) > 0.05) filmVideo.currentTime = targetTime;
});

/* Keep the video paused: scrolling alone selects its frame. */
filmVideo?.pause();

const updateScroll = () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    if (progress) progress.style.transform = `scaleX(${amount})`;
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
    if (!reduceMotion && window.innerWidth > 800) {
      document.documentElement.style.setProperty('--hero-parallax', `${Math.min(window.scrollY * 0.07, 90)}px`);
    }
    if (film?.getBoundingClientRect().top < window.innerHeight * 1.25) warmFilmVideo();
    updateFilm();
    scrollQueued = false;
  });
};
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll, { passive: true });
updateScroll();

const menuButton = document.querySelector('.mobile-menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const closeMenu = () => {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  mobileNav.inert = true;
  mobileNav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
};
menuButton?.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.inert = !open;
  mobileNav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});
mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

const tabs = [...document.querySelectorAll('[data-skill-tab]')];
const selectTab = (tab, moveFocus = false) => {
  const target = tab.dataset.skillTab;
  document.querySelector('[data-skill-layout]')?.setAttribute('data-active-skill', target);
  tabs.forEach((button) => {
    const selected = button === tab;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('[data-skill-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.skillPanel !== target;
  });
  if (moveFocus) tab.focus();
};
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    selectTab(tabs[next], true);
  });
});

document.querySelectorAll('[data-company-folders]').forEach((list) => {
  const folders = [...list.querySelectorAll('[data-company-folder]')];
  folders.forEach((folder) => {
    const trigger = folder.querySelector('.company-folder-trigger');
    const details = folder.querySelector('.company-folder-details');
    if (!trigger || !details) return;

    trigger.addEventListener('click', () => {
      const shouldOpen = folder.dataset.open !== 'true';
      folders.forEach((item) => {
        item.dataset.open = 'false';
        item.querySelector('.company-folder-trigger')?.setAttribute('aria-expanded', 'false');
        const panel = item.querySelector('.company-folder-details');
        if (panel) panel.hidden = true;
      });

      if (!shouldOpen) return;
      details.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(() => {
        if (!details.hidden && trigger.getAttribute('aria-expanded') === 'true') folder.dataset.open = 'true';
      });
    });
  });
});

document.querySelectorAll('[data-case-stack]').forEach((stack) => {
  const stage = stack.querySelector('[data-stack-stage]');
  const cards = [...stack.querySelectorAll('[data-stack-card]')];
  const dots = [...stack.querySelectorAll('.case-stack-dots i')];
  const previous = stack.querySelector('[data-stack-prev]');
  const next = stack.querySelector('[data-stack-next]');
  if (!stage || !cards.length) return;

  let current = 0;
  let drag = null;
  let wheelIntent = 0;
  let wheelSnap = 0;
  const show = (index) => {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, cardIndex) => {
      let position = (cardIndex - current + cards.length) % cards.length;
      if (position > Math.floor(cards.length / 2)) position -= cards.length;
      card.dataset.stackPosition = String(position);
      const active = cardIndex === current;
      card.toggleAttribute('inert', !active);
      card.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === current));
    stage.dataset.activePost = String(current + 1);
  };

  previous?.addEventListener('click', () => show(current - 1));
  next?.addEventListener('click', () => show(current + 1));
  stage.addEventListener('wheel', (event) => {
    const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (Math.abs(delta) < 8) return;
    event.preventDefault();
    wheelIntent += delta;
    window.clearTimeout(wheelSnap);
    wheelSnap = window.setTimeout(() => {
      if (Math.abs(wheelIntent) > 20) show(current + (wheelIntent > 0 ? 1 : -1));
      wheelIntent = 0;
    }, 115);
  }, { passive: false });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      show(current - 1);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      show(current + 1);
    }
  });
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  });
  stage.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (Math.max(Math.abs(event.clientX - drag.x), Math.abs(event.clientY - drag.y)) > 8) {
      drag.moved = true;
      stage.setPointerCapture(event.pointerId);
    }
  });
  const finishDrag = (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) {
      const delta = Math.abs(event.clientY - drag.y) > Math.abs(event.clientX - drag.x)
        ? event.clientY - drag.y
        : event.clientX - drag.x;
      if (Math.abs(delta) > 24) show(current + (delta < 0 ? 1 : -1));
    }
    drag = null;
  };
  stage.addEventListener('pointerup', finishDrag);
  stage.addEventListener('pointercancel', finishDrag);
  cards.forEach((card) => {
    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') card.dataset.lifted = 'true';
    });
    card.addEventListener('pointerleave', () => delete card.dataset.lifted);
    card.addEventListener('focusin', () => card.dataset.lifted = 'true');
    card.addEventListener('focusout', () => delete card.dataset.lifted);
  });
  show(current);
});

// Small pointer tilt on desktop; never overrides the image crop or scroll position.
if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.work-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-y * 1.2).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 1.4).toFixed(2)}deg`);
      card.style.setProperty('--spot-x', `${(event.clientX - bounds.left).toFixed(0)}px`);
      card.style.setProperty('--spot-y', `${(event.clientY - bounds.top).toFixed(0)}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

const contactForm = document.querySelector('[data-contact-form]');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!(contactForm instanceof HTMLFormElement) || !contactForm.reportValidity()) return;
  const values = new FormData(contactForm);
  const name = String(values.get('name') || '').trim();
  const email = String(values.get('email') || '').trim();
  const message = String(values.get('message') || '').trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Hi Harish,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:harisreenew18@gmail.com?subject=${subject}&body=${body}`;
  const hint = document.querySelector('[data-form-hint]');
  if (hint) hint.textContent = 'Your email draft is ready. You can review and send it from your email app.';
});

document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

// Keep navigation context in sync with the section currently on screen.
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.primary-nav a').forEach((link) => {
        const current = link.hash === `#${entry.target.id}`;
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-38% 0px -52% 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}
