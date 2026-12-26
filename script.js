const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
const progress = document.querySelector('.scroll-progress');
const header = document.querySelector('.site-header');
const cursorGlow = document.querySelector('.cursor-glow');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const cards = document.querySelectorAll('.planet-card, .celestial-card');

const cutscene = document.getElementById('planetCutscene');
const cutsceneWorld = document.getElementById('cutsceneWorld');
const cutscenePlanetName = document.getElementById('cutscenePlanetName');
let cutscenePlaying = false;

const cutsceneWorlds = window.cutsceneWorlds;

function playPlanetCutscene(card) {
  if (cutscenePlaying) return;
  cutscenePlaying = true;

  const planetName = card.dataset.planet;
  const sourceCard = card.classList
    ? card
    : Array.from(document.querySelectorAll('[data-planet]')).find((candidate) => candidate.dataset.planet === planetName);
  const sourceWorld = sourceCard && sourceCard.querySelector('.mini-planet, .celestial-sphere, .exo-picture span');
  cutscenePlanetName.textContent = planetName;
  cutsceneWorld.replaceChildren();
  cutsceneWorld.className = 'cutscene-world';

  if (sourceCard) {
    sourceCard.classList.forEach((className) => {
      if (!['celestial-card', 'exoplanet-card', 'reveal', 'visible'].includes(className)) {
        cutsceneWorld.classList.add(className);
      }
    });
  }

  if (sourceWorld) {
    const sourceVisual = sourceWorld.matches('.exo-picture span')
      ? sourceWorld.parentElement.cloneNode(true)
      : sourceWorld.cloneNode(true);
    cutsceneWorld.append(sourceVisual);
  }

  if (cutsceneWorlds.ringedWorlds.has(planetName)) {
    const worldRings = document.createElement('span');
    worldRings.className = `cutscene-object-rings cutscene-rings-${planetName.toLowerCase()}`;
    worldRings.setAttribute('aria-hidden', 'true');
    cutsceneWorld.append(worldRings);
  }

  cutsceneWorlds.appendMoons(cutsceneWorld, planetName);

  cutscene.classList.remove('active');
  void cutscene.offsetWidth;
  cutscene.classList.add('active');
  window.SpaceAudio.playTravel('outbound');
  cutscene.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cutscene-open');

  window.setTimeout(() => {
    window.location.href = `planet.html?planet=${encodeURIComponent(planetName)}`;
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 3900);
}

function openPlanet(card) {
  playPlanetCutscene(card);
}

cards.forEach((card) => {
  let cardPointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  card.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (cardPointerFrame) return;

    cardPointerFrame = window.requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${pointerX - rect.left}px`);
      card.style.setProperty('--my', `${pointerY - rect.top}px`);
      cardPointerFrame = 0;
    });
  }, { passive: true });

  card.addEventListener('click', () => openPlanet(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPlanet(card);
    }
  });
});

const additionalExoplanets = [
  { name: 'LHS 1140 b', type: 'Super-Earth', visual: 'exo-blue', description: 'A nearby, dense world that may hold a substantial atmosphere or a global ocean.', star: 'LHS 1140', detail: '49 light-years · 2017' },
  { name: 'Kepler-186f', type: 'Rocky candidate', visual: 'exo-green', description: 'The first Earth-size planet found in the habitable zone of another star.', star: 'Kepler-186', detail: '582 light-years · 2014' },
  { name: 'Kepler-22b', type: 'Super-Earth', visual: 'exo-earth', description: 'A world orbiting within the habitable zone of a Sun-like star.', star: 'Kepler-22', detail: '638 light-years · 2011' },
  { name: 'Kepler-10b', type: 'Lava world', visual: 'exo-hot', description: 'A dense, rocky planet that races around its star in less than one Earth day.', star: 'Kepler-10', detail: '560 light-years · 2011' },
  { name: 'HD 209458 b', type: 'Hot Jupiter', visual: 'exo-gold', description: 'A landmark gas giant whose atmosphere was the first seen transiting its star.', star: 'HD 209458', detail: '159 light-years · 1999' },
  { name: 'HD 189733 b', type: 'Hot Jupiter', visual: 'exo-blue', description: 'A vivid blue gas giant with a scorching atmosphere and extreme winds.', star: 'HD 189733', detail: '64.5 light-years · 2005' },
  { name: 'WASP-39 b', type: 'Hot Saturn', visual: 'exo-purple', description: 'A puffy gas giant whose atmosphere has been studied in remarkable detail.', star: 'WASP-39', detail: '700 light-years · 2011' },
  { name: 'WASP-17 b', type: 'Hot Jupiter', visual: 'exo-red', description: 'An unusually low-density giant with an orbit that runs opposite its star’s spin.', star: 'WASP-17', detail: 'About 1,300 light-years · 2009' },
  { name: 'HAT-P-7b', type: 'Hot Jupiter', visual: 'exo-hot', description: 'A highly irradiated giant with evidence of powerful winds and changing clouds.', star: 'HAT-P-7', detail: 'About 1,000 light-years · 2008' },
  { name: 'Kepler-7b', type: 'Hot Jupiter', visual: 'exo-gold', description: 'A low-density gas giant with bright clouds that reflect starlight.', star: 'Kepler-7', detail: 'About 3,000 light-years · 2009' },
  { name: 'CoRoT-7b', type: 'Super-Earth', visual: 'exo-hot', description: 'A compact rocky world so close to its star that its surface may be molten.', star: 'CoRoT-7', detail: 'About 490 light-years · 2009' },
  { name: 'TOI-1452 b', type: 'Super-Earth', visual: 'exo-earth', description: 'A temperate super-Earth candidate that may contain a large fraction of water.', star: 'TOI-1452', detail: 'About 100 light-years · 2022' },
  { name: 'GJ 667 Cc', type: 'Super-Earth', visual: 'exo-green', description: 'A nearby super-Earth candidate in a multi-star system.', star: 'Gliese 667 C', detail: 'About 24 light-years · 2011' },
  { name: 'Wolf 1069 b', type: 'Rocky candidate', visual: 'exo-red', description: 'A temperate, roughly Earth-mass planet orbiting a nearby red dwarf.', star: 'Wolf 1069', detail: 'About 31 light-years · 2023' },
  { name: 'Ross 128 b', type: 'Rocky candidate', visual: 'exo-purple', description: 'A temperate-mass planet around a relatively quiet red dwarf star.', star: 'Ross 128', detail: 'About 11 light-years · 2017' },
  { name: 'Gliese 12 b', type: 'Rocky candidate', visual: 'exo-blue', description: 'A nearby temperate world that offers a promising target for atmosphere studies.', star: 'Gliese 12', detail: 'About 40 light-years · 2024' },
  { name: 'LP 791-18 d', type: 'Rocky candidate', visual: 'exo-earth', description: 'A small planet in a compact system that may experience intense volcanic activity.', star: 'LP 791-18', detail: 'About 86 light-years · 2023' },
  { name: 'TOI-700 e', type: 'Rocky candidate', visual: 'exo-green', description: 'An Earth-size world in the habitable zone of the nearby TOI-700 system.', star: 'TOI-700', detail: 'About 100 light-years · 2023' },
  { name: 'GJ 1002 b', type: 'Rocky candidate', visual: 'exo-blue', description: 'A nearby Earth-mass planet receiving a gentle amount of energy from its star.', star: 'GJ 1002', detail: 'About 16 light-years · 2022' },
  { name: 'GJ 1002 c', type: 'Rocky candidate', visual: 'exo-purple', description: 'A second temperate-mass planet in the same nearby red-dwarf system.', star: 'GJ 1002', detail: 'About 16 light-years · 2022' }
];

const exoplanetGrid = document.querySelector('.exoplanet-grid');

function createExoplanetCard(planet) {
  const card = document.createElement('article');
  card.className = `exoplanet-card ${planet.visual}`;
  card.dataset.planet = planet.name;

  const picture = document.createElement('div');
  picture.className = 'exo-picture';
  picture.append(document.createElement('span'));

  const badge = document.createElement('span');
  badge.className = 'exoplanet-type';
  badge.textContent = planet.type;

  const title = document.createElement('h3');
  title.textContent = planet.name;

  const description = document.createElement('p');
  description.textContent = planet.description;

  const facts = document.createElement('dl');
  [[ 'Star', planet.star ], [ 'Distance · discovery', planet.detail ]].forEach(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const data = document.createElement('dd');
    term.textContent = label;
    data.textContent = value;
    row.append(term, data);
    facts.append(row);
  });

  card.append(picture, badge, title, description, facts);
  return card;
}

additionalExoplanets.forEach((planet) => exoplanetGrid.append(createExoplanetCard(planet)));

const exoplanetCards = document.querySelectorAll('.exoplanet-card');

exoplanetCards.forEach((card) => {
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.style.cursor = 'pointer';

  card.addEventListener('click', () => {
    playPlanetCutscene(card);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      playPlanetCutscene(card);
    }
  });
});

document.querySelectorAll('.text-link[href*="planet.html"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const planetName = new URL(link.href).searchParams.get('planet');
    if (!planetName) return;

    playPlanetCutscene({
      dataset: { planet: planetName },
      querySelector: () => null
    });
  });
});

let scrollUpdateFrame = 0;
let scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

function updateScrollState() {
  const progressRatio = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, progressRatio))})`;
  header.classList.toggle('scrolled', window.scrollY > 80);
  scrollUpdateFrame = 0;
}

window.addEventListener('scroll', () => {
  if (!scrollUpdateFrame) scrollUpdateFrame = window.requestAnimationFrame(updateScrollState);
}, { passive: true });
function refreshScrollMetrics() {
  scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  updateScrollState();
}
window.addEventListener('resize', refreshScrollMetrics, { passive: true });
window.addEventListener('load', refreshScrollMetrics, { once: true });
updateScrollState();

let cursorFrame = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('pointermove', (event) => {
  if (!cursorGlow) return;

  cursorX = event.clientX;
  cursorY = event.clientY;
  if (cursorFrame) return;

  cursorFrame = window.requestAnimationFrame(() => {
    cursorGlow.style.setProperty('--cursor-x', `${cursorX}px`);
    cursorGlow.style.setProperty('--cursor-y', `${cursorY}px`);
    cursorFrame = 0;
  });
}, { passive: true });

const revealTargets = document.querySelectorAll(
  '.section-heading, .beyond-heading, .gallery-heading, .planet-card, .celestial-card, .exoplanet-card, .giant-world, .timeline-stop, .gallery-card'
);
revealTargets.forEach((element) => element.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((element, index) => {
  element.style.transitionDelay = `${index % 5 * 70}ms`;
  revealObserver.observe(element);
});

const ambientMotionTargets = document.querySelectorAll('.orbital-stage');
const ambientMotionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('motion-in-view', entry.isIntersecting);
  });
}, { rootMargin: '100px' });

ambientMotionTargets.forEach((element) => ambientMotionObserver.observe(element));

const sectionTransitionTargets = document.querySelectorAll(
  '.planet-section, .moon-worlds, .beyond-section, .mission-log-section, .gallery-section, .mission-section'
);
sectionTransitionTargets.forEach((element) => element.classList.add('section-transition'));

const sectionTransitionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('section-visible');
    sectionTransitionObserver.unobserve(entry.target);
  });
}, { threshold: 0.01, rootMargin: '0px 0px -8% 0px' });

sectionTransitionTargets.forEach((element) => sectionTransitionObserver.observe(element));

document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('page-hidden', document.hidden);
});
document.body.classList.toggle('page-hidden', document.hidden);

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

const navigationObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => navigationObserver.observe(section));

