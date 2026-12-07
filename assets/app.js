/* ==========================================================================
   Solar System Explorer — behaviour
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIGURATION
   Paste the link to your own Solar System model below (a Google Slides
   "Publish to web" link, an embed URL, or any hosted HTML model).
   Leave it empty to display the built-in interactive orrery instead.

   Example:
   const SOLAR_MODEL_URL = 'https://docs.google.com/presentation/d/e/XXXX/pub?start=false&loop=false&delayms=3000';
   -------------------------------------------------------------------------- */
const SOLAR_MODEL_URL = '';

/* -------------------------------------------------------------------------- */

document.documentElement.classList.add('js');

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const PLANET_MAP = new Map(PLANETS.map((planet) => [planet.id, planet]));
const ALL_IDS = ['sun', ...PLANET_ORDER];

/* ---------- Celestial body markup ---------- */
function bodyLayers(id) {
  const ringed = id === 'saturn' || id === 'uranus';
  return `${ringed ? '<span class="ring ring--back" aria-hidden="true"></span>' : ''}
    <span class="planet__body"></span>
    ${ringed ? '<span class="ring ring--front" aria-hidden="true"></span>' : ''}`;
}

function planetButton(id, extraClass = '') {
  const planet = PLANET_MAP.get(id);
  return `<button class="planet planet--${id} ${extraClass}" type="button" data-planet="${id}"
    aria-label="${planet.name} — open profile" title="Open ${planet.name}">${bodyLayers(id)}</button>`;
}

function planetFigure(id, extraClass = '') {
  return `<span class="planet planet--${id} ${extraClass}" aria-hidden="true">${bodyLayers(id)}</span>`;
}

/* --------------------------------------------------------------------------
   2. STARFIELD — lightweight canvas, pauses when hidden
   -------------------------------------------------------------------------- */
function initStarfield() {
  const canvas = $('#starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let start = 0;

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(70, Math.min(210, Math.round((width * height) / 11000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() < 0.86 ? Math.random() * 0.9 + 0.35 : Math.random() * 1.5 + 1,
      base: Math.random() * 0.55 + 0.35,
      speed: Math.random() * 0.0008 + 0.0003,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.12
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      const twinkle = 0.62 + 0.38 * Math.sin(time * star.speed + star.phase);
      const alpha = Math.max(0.06, star.base * twinkle);
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = star.warm
        ? `rgba(255, 226, 184, ${alpha.toFixed(3)})`
        : `rgba(214, 228, 255, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  function loop(time) {
    if (!start) start = time;
    draw(time - start);
    frame = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (reduced || frame) return;
    frame = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
  }

  build();
  draw(0);
  startLoop();

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      draw(0);
    }, 180);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE MODEL — embed the custom model or build the built-in orrery
   -------------------------------------------------------------------------- */
// Orbit insets are percentages from the edge. Mercury's orbit has to clear the
// Sun's disc even when the model is small on a phone, so the inner orbits are
// spaced outwards instead of hugging the Sun.
const ORBITS = [
  { id: 'mercury', inset: 38, dur: 10, angle: 12 },
  { id: 'venus', inset: 34.5, dur: 15, angle: 96 },
  { id: 'earth', inset: 31, dur: 21, angle: 188 },
  { id: 'mars', inset: 27.5, dur: 28, angle: 266 },
  { id: 'jupiter', inset: 24, dur: 40, angle: 38 },
  { id: 'saturn', inset: 20.5, dur: 54, angle: 148 },
  { id: 'uranus', inset: 17, dur: 70, angle: 238 },
  { id: 'neptune', inset: 13.5, dur: 88, angle: 318 }
];

function buildOrrery() {
  const orrery = $('#orrery');
  if (!orrery) return;

  const orbits = ORBITS.map((orbit) => {
    const delay = -(orbit.dur * orbit.angle) / 360;
    return `<div class="orbit" style="inset:${orbit.inset}%;--dur:${orbit.dur}s;--delay:${delay.toFixed(2)}s;--start:${orbit.angle}deg">
      <div class="arm">
        <div class="node">
          <div class="node__inner">
            ${planetButton(orbit.id)}
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  orrery.innerHTML = `<div class="orrery__sun">${planetButton('sun')}</div>${orbits}`;

  // Bind every world directly. The orbit rings and arms are click-through, so a
  // tap on a body always lands on that body's button instead of a moving arm.
  $$('[data-planet]', orrery).forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      openDetail(button.dataset.planet, button);
    });
  });

  const setScale = () => {
    const width = orrery.clientWidth;
    if (!width) return;
    const scale = Math.max(0.62, Math.min(1.05, width / 660));
    orrery.style.setProperty('--scale', scale.toFixed(3));
  };

  setScale();
  if ('ResizeObserver' in window) {
    new ResizeObserver(setScale).observe(orrery);
  } else {
    window.addEventListener('resize', setScale);
  }

}

function setupModel() {
  const host = $('#orreryHost');
  const embedHost = $('#embedHost');
  const frame = $('#modelFrame');
  const fallback = $('#embedFallback');
  const fallbackLink = $('#fallbackLink');
  const openLink = $('#openModelLink');
  const scaleNote = $('#scaleNote');

  if (!SOLAR_MODEL_URL) {
    host.hidden = false;
    embedHost.hidden = true;
    fallback.hidden = true;
    if (openLink) openLink.hidden = true;
    if (scaleNote) scaleNote.hidden = false;
    buildOrrery();
    return;
  }

  host.hidden = true;
  embedHost.hidden = false;
  fallback.hidden = true;
  if (scaleNote) scaleNote.hidden = true;
  if (openLink) {
    openLink.hidden = false;
    openLink.href = SOLAR_MODEL_URL;
  }
  if (fallbackLink) fallbackLink.href = SOLAR_MODEL_URL;

  let loaded = false;
  const timeout = window.setTimeout(() => {
    if (loaded) return;
    embedHost.hidden = true;
    fallback.hidden = false;
  }, 9000);

  frame.addEventListener('load', () => {
    if (frame.src === 'about:blank') return;
    loaded = true;
    window.clearTimeout(timeout);
    embedHost.hidden = false;
    fallback.hidden = true;
  });

  frame.addEventListener('error', () => {
    window.clearTimeout(timeout);
    embedHost.hidden = true;
    fallback.hidden = false;
  });

  frame.src = SOLAR_MODEL_URL;
}

/* --------------------------------------------------------------------------
   4. PLANET GRID + FOOTER LINKS
   -------------------------------------------------------------------------- */
function renderPlanetGrid() {
  const grid = $('#planetGrid');
  if (!grid) return;

  grid.innerHTML = ALL_IDS.map((id) => {
    const planet = PLANET_MAP.get(id);
    const [first, second] = planet.cardStats;
    return `<button class="planet-card" type="button" data-planet="${id}" style="--accent:${planet.accent}">
      <span class="planet-card__visual">${planetFigure(id)}</span>
      <span class="planet-card__body">
        <span class="planet-card__kind">${planet.type}</span>
        <span class="planet-card__name">${planet.name}</span>
        <span class="planet-card__tag">${planet.cardTag}</span>
        <span class="planet-card__stats">
          <span><em>${first.label}</em><strong>${first.value}</strong></span>
          <span><em>${second.label}</em><strong>${second.value}</strong></span>
        </span>
        <span class="planet-card__cta">Open profile
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </span>
    </button>`;
  }).join('');
}

function renderWorldBar() {
  const bar = $('#modelWorlds');
  if (!bar) return;
  bar.innerHTML = ALL_IDS.map((id) => {
    const planet = PLANET_MAP.get(id);
    return `<button class="world-chip" type="button" data-planet="${id}" style="--accent:${planet.accent}">
      <span class="world-chip__dot" aria-hidden="true"></span>
      <span>${planet.name}</span>
    </button>`;
  }).join('');
}

function renderFooterWorlds() {
  const list = $('#footerWorlds');
  if (!list) return;
  list.innerHTML = ALL_IDS.map((id) => {
    const planet = PLANET_MAP.get(id);
    return `<li><a href="#planets" data-planet="${id}">${planet.name}</a></li>`;
  }).join('');
}

/* --------------------------------------------------------------------------
   5. DETAIL EXPERIENCE
   -------------------------------------------------------------------------- */
const detail = $('#detail');
const detailScroll = $('#detailScroll');
const detailSelect = $('#detailSelect');
let detailOpen = false;
let lastTrigger = null;
let currentId = 'earth';

function neighbour(id, direction) {
  if (id === 'sun') return direction > 0 ? 'mercury' : 'neptune';
  const index = PLANET_ORDER.indexOf(id);
  if (index === -1) return 'sun';
  const nextIndex = (index + direction + PLANET_ORDER.length) % PLANET_ORDER.length;
  return PLANET_ORDER[nextIndex];
}

function fillSelect() {
  if (!detailSelect || detailSelect.options.length) return;
  detailSelect.innerHTML = ALL_IDS.map((id) => {
    const planet = PLANET_MAP.get(id);
    return `<option value="${id}">${planet.name}</option>`;
  }).join('');
}

function renderDetail(id) {
  const planet = PLANET_MAP.get(id);
  if (!planet) return;
  currentId = id;

  detail.style.setProperty('--accent', planet.accent);

  $('#detailType').textContent = planet.type;
  $('#detailTitle').textContent = planet.title;
  $('#detailTagline').textContent = planet.tagline;
  $('#detailIntro').innerHTML = planet.intro.map((paragraph) => `<p>${paragraph}</p>`).join('');
  $('#detailChips').innerHTML = planet.chips.map((chip) => `<li>${chip}</li>`).join('');

  $('#detailVisual').innerHTML = planetFigure(id);
  $('#detailStats').innerHTML = planet.stats.map((stat) => `
    <div class="stat-card">
      <dt>${stat.label}</dt>
      <dd>${stat.value}${stat.note ? `<small>${stat.note}</small>` : ''}</dd>
    </div>`).join('');

  $('#detailAtmosphere').textContent = planet.atmosphere;
  $('#detailComposition').textContent = planet.composition;
  $('#detailUnique').innerHTML = planet.unique.map((item) => `<li>${item}</li>`).join('');
  $('#detailFacts').innerHTML = planet.facts.map((fact) => `<li>${fact}</li>`).join('');

  const prevId = neighbour(id, -1);
  const nextId = neighbour(id, 1);
  const prevLabel = $('#prevPlanetLabel');
  const nextLabel = $('#nextPlanetLabel');
  if (prevLabel) prevLabel.textContent = PLANET_MAP.get(prevId).name;
  if (nextLabel) nextLabel.textContent = PLANET_MAP.get(nextId).name;
  $('#prevPlanet').setAttribute('aria-label', `Previous world: ${PLANET_MAP.get(prevId).name}`);
  $('#nextPlanet').setAttribute('aria-label', `Next world: ${PLANET_MAP.get(nextId).name}`);

  fillSelect();
  if (detailSelect) detailSelect.value = id;

  if (detailScroll) detailScroll.scrollTop = 0;
}

function nearestBody(clientX, clientY) {
  const orrery = $('#orrery');
  if (!orrery || !orrery.offsetParent) return null;

  let best = null;
  let bestGap = Infinity;
  $$('[data-planet]', orrery).forEach((element) => {
    const box = element.getBoundingClientRect();
    const gap = Math.hypot(
      clientX - (box.left + box.width / 2),
      clientY - (box.top + box.height / 2)
    ) - box.width / 2;
    if (gap < bestGap) {
      bestGap = gap;
      best = element;
    }
  });

  const reach = Math.max(22, orrery.clientWidth * 0.055);
  return best && bestGap <= reach ? best : null;
}

function openDetail(id, trigger) {
  if (!PLANET_MAP.has(id)) return;
  lastTrigger = trigger || document.activeElement;
  renderDetail(id);
  if (!detailOpen) {
    detail.hidden = false;
    detailOpen = true;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      detail.classList.add('is-open');
      const close = $('#detailClose');
      if (close) close.focus({ preventScroll: true });
    });
  }
}

function closeDetail(returnToSystem = false) {
  if (!detailOpen) return;
  detail.classList.remove('is-open');
  const finish = () => {
    detail.hidden = true;
    detailOpen = false;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
    if (returnToSystem) {
      const target = $('#solar-system');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) finish();
  else window.setTimeout(finish, 330);
}

function wireDetail() {
  if (!detail) return;

  document.addEventListener('click', (event) => {
    if (detail.contains(event.target)) return;

    const trigger = event.target.closest('[data-planet]');
    if (trigger) {
      event.preventDefault();
      openDetail(trigger.dataset.planet, trigger);
      return;
    }

    // Clicking just beside a body still opens the closest world, which keeps the
    // tiny inner planets usable without one planet's hit area covering another.
    if (detailOpen) return;
    const body = nearestBody(event.clientX, event.clientY);
    if (body) openDetail(body.dataset.planet, body);
  });

  $$('[data-close]').forEach((element) => {
    element.addEventListener('click', () => closeDetail());
  });

  const back = $('#detailBack');
  if (back) back.addEventListener('click', () => closeDetail(true));

  const close = $('#detailClose');
  if (close) close.addEventListener('click', () => closeDetail());

  const system = $('#backToSystem');
  if (system) system.addEventListener('click', () => closeDetail(true));

  $('#prevPlanet').addEventListener('click', () => renderDetail(neighbour(currentId, -1)));
  $('#nextPlanet').addEventListener('click', () => renderDetail(neighbour(currentId, 1)));

  if (detailSelect) {
    detailSelect.addEventListener('change', (event) => renderDetail(event.target.value));
  }

  document.addEventListener('keydown', (event) => {
    if (!detailOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeDetail();
      return;
    }

    if (event.key === 'ArrowRight' && event.target.tagName !== 'SELECT') {
      renderDetail(neighbour(currentId, 1));
      return;
    }

    if (event.key === 'ArrowLeft' && event.target.tagName !== 'SELECT') {
      renderDetail(neighbour(currentId, -1));
      return;
    }

    if (event.key === 'Tab') {
      const focusables = $$('button, [href], select, input, textarea, [tabindex]:not([tabindex="-1"])', detail)
        .filter((element) => !element.hidden && element.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   6. QUIZ
   -------------------------------------------------------------------------- */
const quiz = { index: 0, score: 0, answered: false };

function quizShell() {
  return {
    stage: $('#quizStage'),
    label: $('#quizProgressLabel'),
    live: $('#quizScoreLive'),
    bar: $('#quizBar'),
    fill: $('#quizBarFill')
  };
}

function paintProgress() {
  const { label, live, bar, fill } = quizShell();
  if (fill) fill.style.width = `${(quiz.index / QUIZ.length) * 100}%`;
  if (bar) bar.setAttribute('aria-valuenow', String(quiz.index));
  if (label) label.textContent = `Question ${quiz.index + 1} of ${QUIZ.length}`;
  if (live) live.textContent = `Score: ${quiz.score}`;
}

function renderQuestion() {
  const { stage } = quizShell();
  if (!stage) return;
  const q = QUIZ[quiz.index];

  stage.innerHTML = `
    <h3 class="quiz__question" id="quizQuestion">${q.question}</h3>
    <div class="quiz__options" role="group" aria-labelledby="quizQuestion">
      ${q.options.map((option, index) => `
        <button class="quiz-option" type="button" data-option="${index}">
          <span class="quiz-option__key">${'ABCD'[index]}</span>
          <span class="quiz-option__text">${option}</span>
          <svg class="quiz-option__mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path class="mark-check" d="M4 12.6l5.2 5.2L20 6.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="mark-x" d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
        </button>`).join('')}
    </div>
    <div class="quiz__feedback" id="quizFeedback" role="status" aria-live="polite" hidden></div>
    <div class="quiz__actions">
      <button class="btn btn--primary" id="quizNext" type="button" disabled>Next question</button>
    </div>`;

  quiz.answered = false;
  paintProgress();

  $$('.quiz-option', stage).forEach((button) => {
    button.addEventListener('click', () => answerQuestion(Number(button.dataset.option)));
  });
}

function answerQuestion(choice) {
  if (quiz.answered) return;
  quiz.answered = true;

  const { stage } = quizShell();
  const q = QUIZ[quiz.index];
  const correct = choice === q.answer;
  if (correct) quiz.score += 1;

  $$('.quiz-option', stage).forEach((button, index) => {
    button.disabled = true;
    if (index === q.answer) button.classList.add('is-correct');
    else if (index === choice) button.classList.add('is-wrong');
    else button.classList.add('is-muted');
  });

  const feedback = $('#quizFeedback', stage);
  if (feedback) {
    feedback.hidden = false;
    feedback.dataset.state = correct ? 'correct' : 'wrong';
    feedback.innerHTML = `
      <span class="quiz__feedback-icon" aria-hidden="true">${correct ? '✓' : '!'}</span>
      <div>
        <strong>${correct ? 'Correct!' : 'Not quite.'}</strong>
        <p>${q.explain}</p>
      </div>`;
  }

  const { fill, bar, live } = quizShell();
  if (fill) fill.style.width = `${((quiz.index + 1) / QUIZ.length) * 100}%`;
  if (bar) bar.setAttribute('aria-valuenow', String(quiz.index + 1));
  if (live) live.textContent = `Score: ${quiz.score}`;

  const next = $('#quizNext', stage);
  if (next) {
    next.disabled = false;
    next.textContent = quiz.index === QUIZ.length - 1 ? 'See my score' : 'Next question';
    next.addEventListener('click', advanceQuiz);
    next.focus({ preventScroll: true });
  }
}

function advanceQuiz() {
  if (quiz.index < QUIZ.length - 1) {
    quiz.index += 1;
    renderQuestion();
    const { stage } = quizShell();
    const first = $('.quiz-option', stage);
    if (first) first.focus({ preventScroll: true });
  } else {
    renderResult();
  }
}

function resultMessage(score) {
  if (score === QUIZ.length) {
    return {
      title: 'Cosmic Champion',
      text: 'A perfect score. You know this Solar System like an astronomer — ten out of ten.'
    };
  }
  if (score >= 8) {
    return {
      title: 'Star Navigator',
      text: 'Outstanding work. You have a strong grasp of the planets and their extremes.'
    };
  }
  if (score >= 6) {
    return {
      title: 'Sharp Observer',
      text: 'A solid result. Revisit a couple of planet profiles and you will have the whole system mapped.'
    };
  }
  if (score >= 4) {
    return {
      title: 'Rocket Apprentice',
      text: 'You are on your way. Explore the planet profiles and try again — every astronomer starts somewhere.'
    };
  }
  return {
    title: 'First Launch',
    text: 'Everyone begins with a first look at the sky. Visit the planet cards, then take the quiz again.'
  };
}

function renderResult() {
  const { stage, label, live, fill, bar } = quizShell();
  if (!stage) return;
  const { title, text } = resultMessage(quiz.score);
  const percentage = (quiz.score / QUIZ.length) * 100;

  stage.innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result__ring" style="--pct:${percentage}%">
        <div class="quiz-result__score">${quiz.score}/${QUIZ.length}<small>Correct</small></div>
      </div>
      <h3>${title}</h3>
      <p>${text}</p>
      <div class="quiz-result__actions">
        <button class="btn btn--primary" id="quizRestart" type="button">Restart Quiz</button>
        <a class="btn btn--ghost" href="#planets">Review the planets</a>
      </div>
    </div>`;

  if (fill) fill.style.width = '100%';
  if (bar) bar.setAttribute('aria-valuenow', String(QUIZ.length));
  if (label) label.textContent = 'Quiz complete';
  if (live) live.textContent = `Final score: ${quiz.score}/${QUIZ.length}`;

  const restart = $('#quizRestart', stage);
  if (restart) {
    restart.addEventListener('click', () => {
      quiz.index = 0;
      quiz.score = 0;
      quiz.answered = false;
      renderQuestion();
    });
    restart.focus({ preventScroll: true });
  }
}

/* --------------------------------------------------------------------------
   7. NAVIGATION, FULLSCREEN, REVEALS
   -------------------------------------------------------------------------- */
function initNavigation() {
  const toggle = $('#navToggle');
  const panel = $('#navPanel');
  const header = $('#siteHeader');

  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
      panel.classList.toggle('is-open', !open);
    });

    $$('.nav__link', panel).forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
        panel.classList.remove('is-open');
      });
    });

    document.addEventListener('click', (event) => {
      if (!panel.classList.contains('is-open')) return;
      if (panel.contains(event.target) || toggle.contains(event.target)) return;
      toggle.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
    });
  }

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = $$('.nav__link');
  const targets = links
    .map((link) => ({ link, section: $(link.getAttribute('href')) }))
    .filter((entry) => entry.section);

  if ('IntersectionObserver' in window && targets.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const match = targets.find((target) => target.section === entry.target);
        if (!match) return;
        links.forEach((link) => link.classList.remove('is-active'));
        match.link.classList.add('is-active');
      });
    }, { rootMargin: '-46% 0px -50% 0px', threshold: 0 });
    targets.forEach((target) => spy.observe(target.section));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !panel) return;
    toggle.setAttribute('aria-expanded', 'false');
    panel.classList.remove('is-open');
  });
}

function initFullscreen() {
  const screen = $('#screen');
  const button = $('#fullscreenBtn');
  if (!screen || !button) return;

  const supported = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  if (!supported) {
    button.hidden = true;
    return;
  }

  const label = $('span', button);

  button.addEventListener('click', () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      return;
    }
    const request = screen.requestFullscreen || screen.webkitRequestFullscreen;
    if (request) {
      const result = request.call(screen);
      if (result && typeof result.catch === 'function') result.catch(() => {});
    }
  });

  const sync = () => {
    const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (label) label.textContent = active ? 'Exit fullscreen' : 'Fullscreen';
    button.setAttribute('aria-pressed', String(active));
    window.dispatchEvent(new Event('resize'));
  };

  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('webkitfullscreenchange', sync);
}

function initReveals() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

  elements.forEach((element) => observer.observe(element));
}

/* --------------------------------------------------------------------------
   8. BOOT
   -------------------------------------------------------------------------- */
function boot() {
  initStarfield();
  initNavigation();
  setupModel();
  renderPlanetGrid();
  renderWorldBar();
  renderFooterWorlds();
  wireDetail();
  renderQuestion();
  initFullscreen();
  initReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
