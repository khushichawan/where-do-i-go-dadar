'use strict';

const qs = (selector, root = document) => root.querySelector(selector);
const qa = (selector, root = document) => [...root.querySelectorAll(selector)];
const byId = new Map(questions.map(question => [question.id, question]));
const views = qa('[data-view]');
const guideInput = qs('#guide-query');
const routeForm = qs('#route-form');
const routeKey = 'dadar-guide-route-v1';
let activeChapter = 'all';
let installationPrompt;

const icons = {
  train: '<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 10h14M9 21l2-3m4 3-2-3M9 14h.01m6 0h.01"/>',
  exit: '<path d="M10 4H5v16h5m-1-8h11m-4-4 4 4-4 4"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
  phone: '<path d="M7 3 4 4c-2 8 8 18 16 16l1-3-4-3-2 2c-3-1-6-4-7-7l2-2-3-4z"/>'
};
for (const node of qa('[data-icon]')) {
  node.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[node.dataset.icon] + '</svg>';
}

function renderFilterButtons() {
  const filters = [['all', 'All chapters'], ...chapters.map(([key, label]) => [key, label])];
  qs('#filters').innerHTML = filters.map(([key, label]) =>
    '<button type="button" data-chapter="' + key + '" aria-pressed="' + (key === activeChapter) + '">' + label + '</button>'
  ).join('');
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function renderQuestions() {
  const tokens = normalize(guideInput.value).split(/\s+/).filter(Boolean);
  let count = 0;
  qs('#questions').innerHTML = chapters.map(([key, label, title], index) => {
    if (activeChapter !== 'all' && activeChapter !== key) return '';
    const matches = questions.filter(question => {
      const haystack = normalize([question.title, question.lead, question.keywords].join(' '));
      return question.chapter === index && tokens.every(token =>
        ['dr', 'ddr'].includes(token) ? haystack.split(' ').includes(token) : haystack.includes(token)
      );
    });
    count += matches.length;
    if (!matches.length) return '';
    return '<section class="chapter"><h2>' + title + '</h2><div class="question-list">' +
      matches.map(question => '<a class="question-link" href="#q/' + question.id + '"><span aria-hidden="true">Q</span>' + question.title + '</a>').join('') +
      '</div></section>';
  }).join('');
  qs('#results').textContent = count ? count + (count === 1 ? ' question' : ' questions') : 'No matching questions. Try a platform, a landmark or a shorter phrase.';
}

const sectionTitles = {map:'Station map',route:'My route',help:'Quick help'};
function renderAnswer(question) {
  const related = question.related.map(id => {
    const item = byId.get(id);
    return '<a href="#' + (item ? 'q/' + id : id) + '">' + (item ? item.title : sectionTitles[id]) + '</a>';
  }).join('');
  const [, , title] = chapters[question.chapter];
  qs('#answer-view').innerHTML = '<a class="back" href="#guide">Question finder</a>' +
    '<p class="eyebrow">' + title + ' · Guidebook p. ' + question.page + '</p>' +
    '<h1>' + question.title + '</h1>' +
    '<div class="answer-body"><p class="answer-lead">' + question.lead + '</p>' + question.body +
    '<div class="notice"><b aria-hidden="true">!</b><p>' + question.note + '</p></div></div>' +
    '<nav class="related" aria-label="Related answers">' + related + '</nav>';
}

function navigate(focus = false) {
  const hash = location.hash.slice(1);
  const id = hash.startsWith('q/') ? hash.slice(2) : '';
  const answer = byId.get(id);
  const current = answer ? 'answer' : views.some(view => view.dataset.view === hash && hash !== 'answer') ? hash : 'home';
  if (answer) renderAnswer(answer);
  for (const view of views) view.hidden = view.dataset.view !== current;
  for (const tab of qa('[data-tab]')) {
    if (tab.dataset.tab === (current === 'answer' ? 'guide' : current)) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  const heading = qs('[data-view="' + current + '"] h1');
  const title = heading ? heading.textContent.trim().replace(/ +/g, ' ') : '';
  document.title = current === 'home' ? 'Where Do I Go? | Dadar Station Guide' : title + ' | Dadar Station Guide';
  if (focus) {
    window.scrollTo(0, 0);
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  }
}

renderFilterButtons();
renderQuestions();
navigate();
window.addEventListener('hashchange', () => navigate(true));

qs('.skip').addEventListener('click', event => {
  event.preventDefault();
  qs('#content').focus();
});

qs('#finder').addEventListener('submit', event => event.preventDefault());
guideInput.addEventListener('input', renderQuestions);
qs('#clear-search').addEventListener('click', () => {
  guideInput.value = '';
  renderQuestions();
  guideInput.focus();
});
qs('#filters').addEventListener('click', event => {
  const button = event.target.closest('button[data-chapter]');
  if (!button) return;
  activeChapter = button.dataset.chapter;
  for (const filter of qa('#filters button')) filter.setAttribute('aria-pressed', filter === button);
  renderQuestions();
});

qs('#contacts').innerHTML = contacts.map(([number, tel, label, info, source], index) =>
  '<article class="contact' + (index === 0 ? ' priority' : '') + '"><a class="number" href="tel:' + tel +
  '" aria-label="Call ' + label + ' at ' + number + '">' + number + '</a><h2>' + label + '</h2><p>' + info +
  '</p><a class="source" href="' + source + '">Official source</a></article>'
).join('');

function loadRoute() {
  try {
    const saved = JSON.parse(localStorage.getItem(routeKey) || '{}');
    for (const field of routeForm.elements) {
      if (field.name && typeof saved?.[field.name] === 'string') field.value = saved[field.name];
    }
    if (Object.values(saved || {}).some(Boolean)) qs('#route-status').textContent = 'Saved route loaded from this browser.';
  } catch {
    qs('#route-status').textContent = 'Your saved route is unavailable in this browser.';
  }
}
loadRoute();
routeForm.addEventListener('submit', event => {
  event.preventDefault();
  try {
    localStorage.setItem(routeKey, JSON.stringify(Object.fromEntries(new FormData(routeForm))));
    qs('#route-status').textContent = 'Route and notes saved on this device.';
  } catch {
    qs('#route-status').textContent = 'This browser could not save your route. Your entries are still shown here.';
  }
});
qs('#reset-route').addEventListener('click', () => {
  routeForm.reset();
  qs('#route-status').textContent = 'Fields cleared. Choose Save route to replace your saved entries.';
  routeForm.elements.destination.focus();
});

const installButton = qs('#install-app');
const installStatus = qs('#install-status');
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installationPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!installationPrompt) return;
  const prompt = installationPrompt;
  installationPrompt = undefined;
  installButton.hidden = true;
  await prompt.prompt();
  const {outcome} = await prompt.userChoice;
  if (outcome === 'accepted') installStatus.textContent = 'The guide was added to your device.';
});
window.addEventListener('appinstalled', () => {
  installStatus.textContent = 'The guide was added to your device.';
  installButton.hidden = true;
});
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    if (!window.matchMedia('(display-mode: standalone)').matches && !installStatus.textContent) {
      installStatus.textContent = 'The guide is ready to open offline on this device.';
    }
  }).catch(() => {
    installStatus.textContent = 'Offline download is unavailable in this browser.';
  });
} else {
  installStatus.textContent = 'Open the hosted guide to install it and use it offline.';
}

