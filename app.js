const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const roleData = {
  mfa: {
    status: 'Ausbildung',
    title: 'Auszubildende/r zur/zum medizinischen Fachangestellten (m/w/d)',
    salary: 'Vergütung: Platzhalter · nach Ausbildungsjahr',
    summary: 'Ein fundierter Einstieg in eine moderne Facharztpraxis mit abwechslungsreicher Diagnostik, klarer Einarbeitung und langfristiger Perspektive.',
    tasks: [
      'Patientinnen und Patienten freundlich begleiten',
      'Untersuchungen und Diagnostik vorbereiten',
      'Medizinische Abläufe Schritt für Schritt kennenlernen',
      'Organisation, Dokumentation und Teamarbeit verstehen'
    ],
    benefits: [
      'Sehr gute, leistungsgerechte Bezahlung',
      'Flexible Arbeitszeitgestaltung im Team',
      'Entlastung durch Verwaltung und Telefonistin',
      'Regelmäßige Fortbildungen und langfristige Perspektive'
    ]
  },
  study: {
    status: 'Teilzeit · 15 Stunden',
    title: 'Study Nurse / Studienassistenz (m/w/d)',
    salary: 'Vergütung: Platzhalter · abhängig von Erfahrung',
    summary: 'Eine strukturierte Teilzeitaufgabe an der Schnittstelle von Patientenbetreuung, Studiendokumentation und medizinischer Forschung.',
    tasks: [
      'Klinische Studien organisatorisch begleiten',
      'Termine, Dokumentation und Studienabläufe koordinieren',
      'Mit ärztlichem Team und Studienpartnern abstimmen',
      'Patientinnen und Patienten verlässlich begleiten'
    ],
    benefits: [
      'Flexible, individuelle Arbeitszeiten in Teilzeit',
      'Keine Nacht- oder Wochenenddienste',
      'Arbeit am Puls medizinischer Forschung',
      'Attraktive Vergütung und Fortbildungsmöglichkeiten'
    ]
  },
  doctor: {
    status: 'Ärztliche Tätigkeit',
    title: 'Vertretungsarzt für Kardiologie (m/w/d)',
    salary: 'Vergütung: Platzhalter · nach Umfang und Modell',
    summary: 'Flexible Mitarbeit in einem fachlich anspruchsvollen kardiologischen Umfeld mit Perspektive auf eine Teil- oder Vollzeittätigkeit ab Q3 2026.',
    tasks: [
      'Kardiologische Sprechstunden und Diagnostik übernehmen',
      'Patientinnen und Patienten fachlich sicher betreuen',
      'Mit dem bestehenden Ärzteteam eng zusammenarbeiten',
      'Arbeitsumfang flexibel und verlässlich abstimmen'
    ],
    benefits: [
      'Kollegiales Umfeld in inhabergeführter Praxis',
      'Flexible und individuelle Gestaltung des Arbeitsumfangs',
      'Attraktive Vergütung',
      'Teilzeit- oder Vollzeitperspektive ab Q3 2026'
    ]
  }
};

const processData = [
  {
    title: 'Betriebsanalyse',
    text: 'Wir erfassen Leistungsprofil, Organisationsstruktur, Standorte, Team, Patientenwege, Führungsverständnis und vorhandene Kommunikationsmittel.',
    list: ['Interviews mit Verantwortlichen', 'Sichtung vorhandener Unterlagen', 'Stärken, Engpässe und Differenzierungsmerkmale']
  },
  {
    title: 'Bedarfsanalyse',
    text: 'Der konkrete Personal- und Marketingbedarf wird nach Dringlichkeit, Zielgruppe, Umfang, Qualifikationsniveau und erwarteter Wirkung strukturiert.',
    list: ['Rollen und Muss-Kriterien', 'Kapazität und Besetzungszeitraum', 'Bewerbungs- und Entscheidungsprozess']
  },
  {
    title: 'Umfeldanalyse',
    text: 'Wir betrachten regionale Konkurrenz, Erreichbarkeit, Arbeitsmarkt, relevante Suchanfragen, Zielgruppenmedien und bestehende Sichtbarkeit.',
    list: ['Regionale Arbeitgeberlandschaft', 'Such- und Nachfrageverhalten', 'Standortargumente und mögliche Hürden']
  },
  {
    title: 'Positionierung',
    text: 'Aus den Befunden entsteht ein belegbares Arbeitgeber- und Praxisversprechen, das Exzellenz, Organisation und reale Erfahrungen verbindet.',
    list: ['Kernbotschaften je Zielgruppe', 'Belege statt allgemeiner Floskeln', 'Sprach- und Bildleitlinien']
  },
  {
    title: 'Kanalarchitektur',
    text: 'Kanäle werden nach Ziel, Suchintention, Reichweite, regionaler Abdeckung und Messbarkeit ausgewählt und voneinander abgegrenzt.',
    list: ['Meta, Google und organische Kanäle', 'Recruiting und Marketing getrennt', 'Budget erst nach belastbarer Analyse']
  },
  {
    title: 'Produktion & Setup',
    text: 'Landingpage, Fotografie, Video, Anzeigen, Google Business Profile und Messkonzept werden aus einem abgestimmten Produktionsplan aufgebaut.',
    list: ['Foto- und Videoshooting mit Kerstin', 'Landingpage und Anzeigenvarianten', 'Qualitätssicherung vor dem Start']
  },
  {
    title: 'Optimierung',
    text: 'Kampagnendaten und qualitative Rückmeldungen werden gemeinsam bewertet. Inhalte, Zielgruppen und Kontaktstrecken werden kontrolliert weiterentwickelt.',
    list: ['Laufende Aussteuerung', 'Reporting für Entscheider', 'Qualität der Kontakte als Leitgröße']
  }
];

const channelData = {
  meta: {
    badge: 'META',
    label: 'Aufmerksamkeit aufbauen',
    title: 'Meta Ads',
    description: 'Erreichen potenzielle Bewerberinnen und Bewerber auch dann, wenn sie gerade nicht aktiv auf einer Stellenbörse suchen.',
    list: ['Zielgruppen- und Motivvarianten testen', 'Foto und Video aus dem realen Arbeitsumfeld nutzen', 'Rollenbezogene Landingpages ansteuern'],
    mockTitle: 'Gute Medizin verdient gute Organisation.',
    mockCopy: 'Entdecken Sie Ihre nächste Aufgabe in einer modernen kardiologischen Praxis in Nürnberg.',
    imageLabel: 'Team & Arbeitsalltag',
    color: 'linear-gradient(145deg, #173f48, #245d62)'
  },
  search: {
    badge: 'SEARCH',
    label: 'Vorhandene Nachfrage abholen',
    title: 'Google Search Ads',
    description: 'Greifen konkrete Suchintentionen auf, etwa bei aktiver Jobsuche oder bei gezielter Suche nach kardiologischen Leistungen in Nürnberg.',
    list: ['Suchbegriffe nach Ziel und Intention trennen', 'Anzeigen auf passende Detailseiten führen', 'Anfragen und Suchqualität laufend prüfen'],
    mockTitle: 'Kardiologie Jobs in Nürnberg',
    mockCopy: 'Strukturierte Praxis · flexible Modelle · moderne Diagnostik. Offene Positionen jetzt ansehen.',
    imageLabel: 'Relevante Suchanfrage',
    color: 'linear-gradient(145deg, #334d58, #5a6f79)'
  },
  business: {
    badge: 'MAPS',
    label: 'Lokale Präsenz pflegen',
    title: 'Google Business Profile',
    description: 'Stärkt die lokale Auffindbarkeit beider Standorte und bündelt relevante Informationen, Bilder, Interaktionen und Vertrauenssignale.',
    list: ['Standortdaten und Kategorien prüfen', 'Aktuelle Fotos, Beiträge und Leistungen pflegen', 'Anrufe, Routen und Profilaktionen beobachten'],
    mockTitle: 'Facharztzentrum Kardiologie Nürnberg',
    mockCopy: 'Zwei zentrale Standorte · aktuelle Informationen · direkte Kontaktmöglichkeiten.',
    imageLabel: 'Profil & Standort',
    color: 'linear-gradient(145deg, #315e5a, #6d8e80)'
  },
  content: {
    badge: 'CONTENT',
    label: 'Vertrauen kontinuierlich aufbauen',
    title: 'Social Media Content',
    description: 'Macht Expertise, Team, Prozesse und Haltung regelmäßig sichtbar. Kerstin produziert Bild- und Videomaterial, die Auslieferung und Qualitätskontrolle erfolgt abgestimmt.',
    list: ['Redaktionelle Themenplanung', 'Qualität vor Frequenz', 'Inhalte für Recruiting und Praxisprofil getrennt planen'],
    mockTitle: 'Ein Blick hinter die Diagnostik',
    mockCopy: 'Was gute Vorbereitung, moderne Technik und eingespielte Abläufe gemeinsam leisten.',
    imageLabel: 'Einblick & Expertise',
    color: 'linear-gradient(145deg, #6a4147, #a3676e)'
  }
};

function setMode(mode, shouldScroll = true) {
  const career = $('[data-view="career"]');
  const strategy = $('[data-view="strategy"]');
  const target = mode === 'strategy' ? strategy : career;
  const other = mode === 'strategy' ? career : strategy;
  other.hidden = true;
  other.classList.remove('is-active');
  target.hidden = false;
  target.classList.add('is-active');

  $$('.mode-btn').forEach(btn => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  $$('.main-nav a').forEach(link => link.style.display = mode === 'career' ? '' : 'none');
  observeReveals();
  if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', mode === 'strategy' ? '#strategie' : '#karriere');
}

$$('.mode-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
$$('[data-switch-to]').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.switchTo)));

function renderRole(key) {
  const data = roleData[key];
  $('#role-status').textContent = data.status;
  $('#role-title').textContent = data.title;
  $('#role-salary').textContent = data.salary;
  $('#role-summary').textContent = data.summary;
  $('#role-tasks').innerHTML = data.tasks.map(item => `<li>${item}</li>`).join('');
  $('#role-benefits').innerHTML = data.benefits.map(item => `<li>${item}</li>`).join('');
}

$$('.role-tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.role-tab').forEach(item => {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
  });
  renderRole(tab.dataset.role);
}));
renderRole('mfa');

function renderProcess(index) {
  const data = processData[index];
  $('#process-number').textContent = String(index + 1).padStart(2, '0');
  $('#process-title').textContent = data.title;
  $('#process-text').textContent = data.text;
  $('#process-list').innerHTML = data.list.map(item => `<li>${item}</li>`).join('');
}

$$('.process-step').forEach(step => step.addEventListener('click', () => {
  $$('.process-step').forEach(item => item.classList.toggle('is-active', item === step));
  renderProcess(Number(step.dataset.process));
}));
renderProcess(0);

function renderChannel(key) {
  const data = channelData[key];
  $('#channel-label').textContent = data.label;
  $('#channel-title').textContent = data.title;
  $('#channel-description').textContent = data.description;
  $('#channel-list').innerHTML = data.list.map(item => `<li>${item}</li>`).join('');
  $('.channel-badge').textContent = data.badge;
  $('.mock-ad-image span').textContent = data.imageLabel;
  $('.mock-ad > strong').textContent = data.mockTitle;
  $('.mock-ad > p').textContent = data.mockCopy;
  $('#channel-visual').style.background = data.color;
}

$$('.channel-tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.channel-tab').forEach(item => item.classList.toggle('is-active', item === tab));
  renderChannel(tab.dataset.channel);
}));
renderChannel('meta');

const applicationDialog = $('#application-dialog');
$$('[data-open-application]').forEach(button => button.addEventListener('click', () => {
  applicationDialog.showModal();
  document.body.classList.add('is-locked');
}));
applicationDialog.addEventListener('close', () => document.body.classList.remove('is-locked'));
applicationDialog.addEventListener('click', event => {
  if (event.target === applicationDialog) applicationDialog.close();
});

$('#demo-application-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  applicationDialog.close();
  event.currentTarget.reset();
  const toast = $('#toast');
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 3800);
});

const privacyDialog = $('#privacy-dialog');
$('[data-open-privacy]').addEventListener('click', () => privacyDialog.showModal());
$$('[data-close-privacy]').forEach(button => button.addEventListener('click', () => privacyDialog.close()));
privacyDialog.addEventListener('click', event => {
  if (event.target === privacyDialog) privacyDialog.close();
});

const menuToggle = $('.menu-toggle');
const mobileNav = $('#mobile-nav');
menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('#mobile-nav a, #mobile-nav button').forEach(item => item.addEventListener('click', () => {
  mobileNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

let observer;
function observeReveals() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  $$('.view:not([hidden]) .reveal').forEach(el => observer.observe(el));
}
observeReveals();

if (location.hash === '#strategie') setMode('strategy', false);
