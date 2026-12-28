/* JEE Mains Revision Plan — Minimal Ticks + Local & Optional Gist Sync */

const STORAGE_KEY = 'jee-mains-planner-v2';
const LEGACY_STORAGE_KEY = 'jee-mains-planner-v1';
const SCHEME_KEY = 'jee-color-scheme';
const SYNC_KEY = 'jee-mains-sync-cfg';
const GIST_FILENAME = 'jee-revision-plan-sync.json';
const DEFAULT_PHYS_START = '2026-12-28';

const SCREENSHOTS = [
  { id: 'maths-plan', src: 'assets/maths-plan.webp', title: 'Maths.png', caption: 'Blocks 1–5, 12 Questions / 2 hrs format, and Dec 26 – Jan 17 schedule.', subject: 'Maths', contain: false },
  { id: 'chem-revision', src: 'assets/chemistry-revision.webp', title: 'Chemistry Revision.png', caption: '3-step revision loop: 1. Booty (Summary), 2. NCERT, 3. DPP + PKD.', subject: 'Chemistry', contain: true },
  { id: 'chem-mocks', src: 'assets/chemistry-mocks.webp', title: 'Chemistry Mock Test Schedule.png', caption: '15 Dec Topic-wise (4–5) · 1 Jan Every 2 days (6–7) · 13 Jan Daily (10).', subject: 'Chemistry', contain: true },
  { id: 'phys-6', src: 'assets/physics-slide-06-roadmap.webp', title: 'Slide 6/12 · Roadmap', caption: '20-Day Chapter Division: 4-Phase Roadmap.', subject: 'Physics', contain: false },
  { id: 'phys-7', src: 'assets/physics-slide-07-phase1a.webp', title: 'Slide 7/12 · Phase 1A (Days 1–4)', caption: 'Electrodynamics & Measurement Foundations (Part 1).', subject: 'Physics', contain: false },
  { id: 'phys-8', src: 'assets/physics-slide-08-phase1b.webp', title: 'Slide 8/12 · Phase 1B (Days 5–7)', caption: 'Magnetism, EMI, AC & Consolidation Mock 1.', subject: 'Physics', contain: false },
  { id: 'phys-9c', src: 'assets/physics-slide-09-phase2-c.webp', title: 'Slide 9/12 · Phase 2 (Angle 1)', caption: 'Optics, Modern & Thermal Physics — left headers clear.', subject: 'Physics', contain: false },
  { id: 'phys-9b', src: 'assets/physics-slide-09-phase2-b.webp', title: 'Slide 9/12 · Phase 2 (Angle 2)', caption: 'Optics, Modern & Thermal Physics — center text clear.', subject: 'Physics', contain: false },
  { id: 'phys-9a', src: 'assets/physics-slide-09-phase2-a.webp', title: 'Slide 9/12 · Phase 2 (Angle 3)', caption: 'Optics, Modern & Thermal Physics — right cards clear.', subject: 'Physics', contain: false },
  { id: 'phys-10', src: 'assets/physics-slide-10-phase3.webp', title: 'Slide 10/12 · Phase 3 (Days 14–17)', caption: 'Core Mechanics, Rotational Motion, Fluids & Waves.', subject: 'Physics', contain: false }
];

const MATHS_BLOCKS = [
  {
    id: 'b1',
    title: 'Block 1',
    meta: 'Dec 26, Dec 28, Dec 29',
    items: [
      { id: 'm-parabola', name: 'Parabola' },
      { id: 'm-ellipse', name: 'Ellipse' },
      { id: 'm-hyp', name: 'Hyperbola' },
      { id: 'm-probstat', name: 'Probability & Statistics' },
      { id: 'm-relations', name: 'Relations' },
      { id: 'm-domain', name: 'Domain & Functions' },
      { id: 'm-functrel', name: 'Functional Relations' }
    ]
  },
  {
    id: 'b2',
    title: 'Block 2',
    meta: 'Dec 30, Jan 2, Jan 4',
    items: [
      { id: 'm-vec3d', name: 'Vectors & 3D Geometry' },
      { id: 'm-matdet', name: 'Matrices & Determinants' },
      { id: 'm-seqser', name: 'Sequence & Series' },
      { id: 'm-de', name: 'Differential Equations' },
      { id: 'm-bthm', name: 'Binomial Theorem' },
      { id: 'm-complex', name: 'Complex Numbers' }
    ]
  },
  {
    id: 'b3',
    title: 'Block 3',
    meta: 'Jan 5, Jan 6, Jan 7',
    items: [
      { id: 'm-quad', name: 'Quadratic Equations' },
      { id: 'm-pnc', name: 'Permutations & Combinations' },
      { id: 'm-basic', name: 'Basic Mathematics' },
      { id: 'm-auc', name: 'Area Under Curve' },
      { id: 'm-indef', name: 'Indefinite Integration' },
      { id: 'm-def', name: 'Definite Integration' }
    ]
  },
  {
    id: 'b4',
    title: 'Block 4',
    meta: 'Jan 8, Jan 9, Jan 11',
    items: [
      { id: 'm-stline', name: 'Straight Line' },
      { id: 'm-circle', name: 'Circle' },
      { id: 'm-itf', name: 'Inverse Trigonometric Functions' }
    ]
  },
  {
    id: 'b5',
    title: 'Block 5',
    meta: 'Jan 12, Jan 13, Jan 14',
    items: [
      { id: 'm-lcd', name: 'Limits, Continuity & Differentiability' },
      { id: 'm-aod', name: 'Application of Derivatives' },
      { id: 'm-trigo', name: 'Trigonometry' },
      { id: 'm-mod', name: 'Method of Differentiation' }
    ]
  }
];

const MATHS_TIMELINE = [
  { id: 'mt-break', iso: '2026-12-19', dateLabel: 'Dec 19–26', title: 'Break → Block 1 & Block 2 Prep', sub: 'Board note', isBreak: true },
  { id: 'mt-1226', iso: '2026-12-26', dateLabel: 'Dec 26', title: 'Block 1 · Day 1', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-1228', iso: '2026-12-28', dateLabel: 'Dec 28', title: 'Block 1 · Day 2', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-1229', iso: '2026-12-29', dateLabel: 'Dec 29', title: 'Block 1 · Day 3', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-1230', iso: '2026-12-30', dateLabel: 'Dec 30', title: 'Block 2 · Day 1', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0102', iso: '2027-01-02', dateLabel: 'Jan 2', title: 'Block 2 · Day 2', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0104', iso: '2027-01-04', dateLabel: 'Jan 4', title: 'Block 2 · Day 3', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0105', iso: '2027-01-05', dateLabel: 'Jan 5', title: 'Block 3 · Day 1', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0106', iso: '2027-01-06', dateLabel: 'Jan 6', title: 'Block 3 · Day 2', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0107', iso: '2027-01-07', dateLabel: 'Jan 7', title: 'Block 3 · Day 3', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0108', iso: '2027-01-08', dateLabel: 'Jan 8', title: 'Block 4 · Day 1', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0109', iso: '2027-01-09', dateLabel: 'Jan 9', title: 'Block 4 · Day 2', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0111', iso: '2027-01-11', dateLabel: 'Jan 11', title: 'Block 4 · Day 3', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0112', iso: '2027-01-12', dateLabel: 'Jan 12', title: 'Block 5 · Day 1', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0113', iso: '2027-01-13', dateLabel: 'Jan 13', title: 'Block 5 · Day 2', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0114', iso: '2027-01-14', dateLabel: 'Jan 14', title: 'Block 5 · Day 3', sub: '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion' },
  { id: 'mt-0115', iso: '2027-01-15', dateLabel: 'Jan 15', title: 'Full Mix Mock · Day 1', sub: 'Mixed full syllabus mock' },
  { id: 'mt-0116', iso: '2027-01-16', dateLabel: 'Jan 16', title: 'Full Mix Mock · Day 2', sub: 'Mixed full syllabus mock' },
  { id: 'mt-0117', iso: '2027-01-17', dateLabel: 'Jan 17', title: 'Full Mix Mock · Day 3', sub: 'Mixed full syllabus mock' }
];

const DEFAULT_CHEM_CHAPTERS = [
  { id: 'oc-iupac', name: 'IUPAC Nomenclature' },
  { id: 'oc-goc', name: 'General Organic Chemistry' },
  { id: 'oc-iso', name: 'Isomerism' },
  { id: 'oc-hc', name: 'Hydrocarbons' },
  { id: 'oc-halo', name: 'Haloalkanes & Haloarenes' },
  { id: 'oc-alc', name: 'Alcohols, Phenols & Ethers' },
  { id: 'oc-ald', name: 'Aldehydes, Ketones & Carboxylic Acids' },
  { id: 'oc-amine', name: 'Amines' },
  { id: 'oc-bio', name: 'Biomolecules' },
  { id: 'oc-poc', name: 'Practical Organic Chemistry' }
];

const CHEM_MOCK_PHASES = [
  {
    id: 'cp1',
    title: 'Phase 1 · 15 Dec',
    meta: 'Topic-wise · 4–5 mocks',
    mocks: [
      { id: 'cm-p1-1', label: 'Mock 1', date: '15 Dec+' },
      { id: 'cm-p1-2', label: 'Mock 2', date: 'Topic-wise' },
      { id: 'cm-p1-3', label: 'Mock 3', date: 'Topic-wise' },
      { id: 'cm-p1-4', label: 'Mock 4', date: 'Topic-wise' },
      { id: 'cm-p1-5', label: 'Mock 5', date: 'Optional' }
    ]
  },
  {
    id: 'cp2',
    title: 'Phase 2 · 1 Jan',
    meta: '2 days 1 mock · 6–7 mocks',
    mocks: [
      { id: 'cm-p2-1', label: 'Mock 1', date: '1 Jan' },
      { id: 'cm-p2-2', label: 'Mock 2', date: '3 Jan' },
      { id: 'cm-p2-3', label: 'Mock 3', date: '5 Jan' },
      { id: 'cm-p2-4', label: 'Mock 4', date: '7 Jan' },
      { id: 'cm-p2-5', label: 'Mock 5', date: '9 Jan' },
      { id: 'cm-p2-6', label: 'Mock 6', date: '11 Jan' },
      { id: 'cm-p2-7', label: 'Mock 7', date: 'Optional' }
    ]
  },
  {
    id: 'cp3',
    title: 'Phase 3 · 13 Jan',
    meta: 'Daily mock · 10 mocks',
    mocks: Array.from({ length: 10 }, (_, idx) => ({
      id: `cm-p3-${idx + 1}`,
      label: `Mock ${idx + 1}`,
      date: `${13 + idx} Jan`
    }))
  }
];

const PHYSICS_PHASES = [
  {
    id: 'phase1',
    title: 'Phase 1 · Foundations & Electrodynamics',
    meta: 'Days 1–7 · Slides 7–8',
    summary: 'Units, Kinematics, Electrostatics, Capacitors, Current Electricity, Magnetism, Electromagnetic Induction, Alternating Current & Electromagnetic Waves + Mock 1.',
    days: [
      { day: 1, title: 'Units, Dimensions, Errors & Kinematics', bullets: ['Dimensional analysis, percentage error propagation, Vernier Callipers & Screw Gauge.', '1D motion equations, v-t / x-t graphs, projectile range/height & relative velocity.'] },
      { day: 2, title: 'Electrostatics', bullets: ["Coulomb's law, electric field due to ring/rod/sheet & Gauss's law applications.", 'Electric potential, equipotential surfaces, dipole torque & potential energy.'] },
      { day: 3, title: 'Capacitors & Current Electricity (Part 1)', bullets: ['Parallel plate capacitance, dielectric insertion (battery connected vs disconnected) & RC circuits.', "Drift velocity, Ohm's law, color coding, series-parallel combinations & Kirchhoff's laws."] },
      { day: 4, title: 'Current Electricity (Part 2) & Moving Charges', bullets: ['Wheatstone bridge, Meter Bridge, Potentiometer & Galvanometer to Ammeter/Voltmeter.', "Biot-Savart law (wire/loop), Ampere's circuital law, Lorentz force & Cyclotron radius."] },
      { day: 5, title: 'Magnetism & Matter + Electromagnetic Induction', bullets: ["Bar magnet dipole, Earth's magnetism, Dia/Para/Ferromagnetic properties.", "Faraday's & Lenz's laws, motional EMF, self & mutual inductance."] },
      { day: 6, title: 'Alternating Current & Electromagnetic Waves', bullets: ['Mean & RMS values, pure R/L/C circuits, LCR series resonance.', 'Quality factor, power factor, transformers & electromagnetic wave spectrum.'] },
      { day: 7, isMock: true, title: 'Consolidation & Sectional Mock 1', bullets: ['Morning: Full formula revision of Days 1–6.', 'Afternoon: 60-minute timed Electrodynamics Mock + deep Error-Log analysis.'] }
    ]
  },
  {
    id: 'phase2',
    title: 'Phase 2 · Optics, Modern & Thermal',
    meta: 'Days 8–13 · Slide 9 (3 angles)',
    summary: 'Ray Optics, Wave Optics, Dual Nature, Atoms, Nuclei, Semiconductors, Kinetic Theory of Gases & Thermodynamics + Mock 2.',
    days: [
      { day: 8, title: 'Ray Optics & Instruments', bullets: ["Plane/spherical mirrors, refraction, total internal reflection, prism deviation, lens maker's formula, microscopes & telescopes."] },
      { day: 9, title: 'Wave Optics', bullets: ["Huygens' principle, Young's Double Slit Experiment (fringe width/shift), single-slit diffraction & Brewster's law."] },
      { day: 10, title: 'Dual Nature & Atoms', bullets: ["Photoelectric effect graphs, Einstein's equation, de Broglie wavelength, Bohr's model & hydrogen spectra."] },
      { day: 11, title: 'Nuclei & Semiconductors', bullets: ['Mass defect, binding energy curve, radioactive decay, p-n junction diodes, Zener regulator & Logic Gates.'] },
      { day: 12, title: 'Thermal Properties & Kinetic Theory of Gases', bullets: ["Thermal expansion, calorimetry, heat conduction, Newton's cooling law, RMS velocity & degrees of freedom."] },
      { day: 13, isMock: true, title: 'Thermodynamics + Mock 2', bullets: ['First law, isothermal/adiabatic processes, Carnot engine + 60-minute Sectional Mock (Optics + Modern + Thermal).'] }
    ]
  },
  {
    id: 'phase3',
    title: 'Phase 3 · Mechanics, Fluids & Waves',
    meta: 'Days 14–17 · Slide 10',
    summary: 'Laws of Motion, Work-Energy, Rotational Motion, Gravitation, Solids, Fluids, Simple Harmonic Motion & Waves.',
    days: [
      { day: 14, title: 'Laws of Motion, Friction & Work-Energy-Power', bullets: ['Free-body diagrams, pulley-block constraints, inclined planes, banking of roads, work-energy theorem & vertical circular motion.'] },
      { day: 15, title: 'Center of Mass, Collisions & Rotational Motion', bullets: ['Conservation of momentum, elastic/inelastic collisions, moment of inertia theorems, torque, angular momentum & rolling.'] },
      { day: 16, title: 'Gravitation, Solids & Fluid Mechanics', bullets: ["Variation of 'g', orbital velocity & satellite energy, stress-strain curves, Archimedes' principle, Bernoulli's equation & viscosity."] },
      { day: 17, title: 'Simple Harmonic Motion & Mechanical Waves', bullets: ['Spring-pendulum time periods, SHM energy, travelling wave equation, standing waves on strings, organ pipes & Doppler/beats.'] }
    ]
  },
  {
    id: 'phase4',
    title: 'Phase 4 · Full Mocks & Final Polish',
    meta: 'Days 18–20 · From Slide 6 roadmap',
    summary: '2 Full-Syllabus Mock Tests in exam slot, deep Error-Log patching & complete formula revision.',
    days: [
      { day: 18, isMock: true, title: 'Full-Syllabus Mock Test 1', bullets: ['Attempt in exam slot + deep Error-Log patching.'] },
      { day: 19, isMock: true, title: 'Full-Syllabus Mock Test 2', bullets: ['Attempt in exam slot + deep Error-Log patching.'] },
      { day: 20, title: 'Complete Formula Revision', bullets: ['Full formula sheet sweep across all chapters & Error-Log scan.'] }
    ]
  }
];

/* ---------- Tiny Local + Optional Private Gist Sync Storage ---------- */
function defaultState() {
  return {
    checks: {},          // { [id]: { v: true|false, t: epochMs } }
    customChemChapters: [],
    physicsStartDate: DEFAULT_PHYS_START,
    activeTab: 'tab-overview',
    updatedAt: 0
  };
}

function normalizeState(raw) {
  if (!raw || typeof raw !== 'object') return defaultState();
  const checks = {};
  if (raw.checks && typeof raw.checks === 'object') {
    for (const [k, val] of Object.entries(raw.checks)) {
      if (val && typeof val === 'object' && 'v' in val) {
        checks[k] = { v: Boolean(val.v), t: Number(val.t) || 0 };
      } else if (val === true) {
        checks[k] = { v: true, t: Number(raw.updatedAt) || 1 };
      }
    }
  }
  return {
    checks,
    customChemChapters: Array.isArray(raw.customChemChapters) ? raw.customChemChapters : [],
    physicsStartDate: typeof raw.physicsStartDate === 'string' && raw.physicsStartDate ? raw.physicsStartDate : DEFAULT_PHYS_START,
    activeTab: typeof raw.activeTab === 'string' ? raw.activeTab : 'tab-overview',
    updatedAt: Number(raw.updatedAt) || 0
  };
}

function mergeStates(a, b) {
  const checks = { ...a.checks };
  for (const [k, bv] of Object.entries(b.checks || {})) {
    const av = checks[k];
    if (!av || (bv.t || 0) >= (av.t || 0)) {
      checks[k] = { v: Boolean(bv.v), t: Number(bv.t) || 0 };
    }
  }
  const seen = new Set();
  const customChemChapters = [];
  for (const item of [...(a.customChemChapters || []), ...(b.customChemChapters || [])]) {
    if (item && item.id && !seen.has(item.id)) {
      seen.add(item.id);
      customChemChapters.push(item);
    }
  }
  const pickB = (b.updatedAt || 0) > (a.updatedAt || 0);
  return {
    checks,
    customChemChapters,
    physicsStartDate: pickB ? (b.physicsStartDate || a.physicsStartDate) : (a.physicsStartDate || b.physicsStartDate),
    activeTab: a.activeTab || b.activeTab || 'tab-overview',
    updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0)
  };
}

function loadState() {
  try {
    const v2 = localStorage.getItem(STORAGE_KEY);
    if (v2) return normalizeState(JSON.parse(v2));
    const v1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (v1) return normalizeState(JSON.parse(v1));
  } catch (_) {}
  return defaultState();
}

function loadSyncCfg() {
  try {
    const raw = localStorage.getItem(SYNC_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { token: '', gistId: '' };
}

let state = loadState();
let syncCfg = loadSyncCfg();
let pushTimer = null;
let syncInFlight = false;
let pendingPush = false;
let autoSyncTimer = null;

function saveLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function saveSyncCfg() {
  try {
    if (syncCfg.token) localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
    else localStorage.removeItem(SYNC_KEY);
  } catch (_) {}
}

function startAutoSyncLoop() {
  clearInterval(autoSyncTimer);
  if (!syncCfg.token) return;
  autoSyncTimer = setInterval(() => {
    if (document.visibilityState === 'visible' && navigator.onLine && syncCfg.token) {
      syncNow({ pushAfterMerge: false, silent: true });
    }
  }, 3000);
}

function setSyncUI(status, detail) {
  const dot = document.getElementById('syncDot');
  const txt = document.getElementById('syncStatusText');
  const sub = document.getElementById('syncStatusSub');
  const foot = document.getElementById('syncFootnote');
  const actions = document.getElementById('syncConnectedActions');
  const tokenInput = document.getElementById('gistTokenInput');
  const connectBtn = document.getElementById('connectSyncBtn');

  dot.className = 'sync-dot';
  if (status === 'synced') dot.classList.add('is-synced');
  else if (status === 'syncing') dot.classList.add('is-syncing');
  else if (status === 'error') dot.classList.add('is-error');

  txt.textContent = detail.title;
  sub.textContent = detail.sub;
  if (foot) {
    foot.innerHTML = syncCfg.token
      ? `Auto-sync on · ${esc(detail.title)}`
      : 'Ticks save automatically on this device. Open <strong>•••</strong> to sync across mobile and desktop.';
  }
  const connected = Boolean(syncCfg.token);
  actions.hidden = !connected;
  tokenInput.hidden = connected;
  connectBtn.hidden = connected;
}

async function gistFetch(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const finalUrl = method === 'GET'
    ? `${url}${url.includes('?') ? '&' : '?'}_ts=${Date.now()}`
    : url;
  const headers = {
    Authorization: `Bearer ${syncCfg.token}`,
    Accept: 'application/vnd.github+json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {})
  };
  const res = await fetch(finalUrl, {
    ...options,
    method,
    cache: 'no-store',
    headers
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function findOrCreateGist() {
  if (syncCfg.gistId) {
    try {
      const g = await gistFetch(`https://api.github.com/gists/${syncCfg.gistId}`);
      if (g && g.files && g.files[GIST_FILENAME]) return g;
    } catch (_) {
      syncCfg.gistId = '';
    }
  }
  const list = await gistFetch('https://api.github.com/gists?per_page=100');
  const found = list.find((g) => g.files && g.files[GIST_FILENAME]);
  if (found) {
    syncCfg.gistId = found.id;
    saveSyncCfg();
    return gistFetch(`https://api.github.com/gists/${found.id}`);
  }
  const created = await gistFetch('https://api.github.com/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: 'JEE Mains Revision Plan Sync',
      public: false,
      files: { [GIST_FILENAME]: { content: JSON.stringify(state) } }
    })
  });
  syncCfg.gistId = created.id;
  saveSyncCfg();
  return created;
}

function renderAllPreservingUI() {
  const openDiscs = Array.from(document.querySelectorAll('details.disclosure')).map((d) => d.open);
  const openDays = Array.from(document.querySelectorAll('.day-details:not([hidden])')).map((d) => d.id);
  renderAll();
  document.querySelectorAll('details.disclosure').forEach((d, idx) => {
    if (idx < openDiscs.length) d.open = openDiscs[idx];
  });
  openDays.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.removeAttribute('hidden');
    const btn = document.querySelector(`[data-toggle-day="${id}"]`);
    if (btn) {
      btn.setAttribute('aria-expanded', 'true');
      const chev = btn.querySelector('.disc-chevron');
      if (chev) chev.style.transform = 'rotate(90deg)';
    }
  });
}

async function syncNow({ pushAfterMerge = true, silent = false } = {}) {
  if (!syncCfg.token) return;
  if (syncInFlight) {
    if (pushAfterMerge) pendingPush = true;
    return;
  }
  syncInFlight = true;
  if (!silent) setSyncUI('syncing', { title: 'Syncing…', sub: 'Auto-syncing with private GitHub Gist' });
  try {
    const g = await findOrCreateGist();
    const fileObj = g.files?.[GIST_FILENAME];
    let rawContent = fileObj?.content;
    if (fileObj?.truncated && fileObj?.raw_url) {
      const r = await fetch(`${fileObj.raw_url}?_ts=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) rawContent = await r.text();
    }
    const beforeStr = JSON.stringify({ c: state.checks, x: state.customChemChapters, p: state.physicsStartDate });
    let remoteDiffers = false;
    if (rawContent) {
      const remote = normalizeState(JSON.parse(rawContent));
      const merged = mergeStates(state, remote);
      const afterStr = JSON.stringify({ c: merged.checks, x: merged.customChemChapters, p: merged.physicsStartDate });
      const remoteStr = JSON.stringify({ c: remote.checks, x: remote.customChemChapters, p: remote.physicsStartDate });
      remoteDiffers = afterStr !== remoteStr;
      state = merged;
      if (afterStr !== beforeStr) {
        saveLocal();
        renderAllPreservingUI();
      }
    }
    if (pushAfterMerge || remoteDiffers) {
      const bodyStr = JSON.stringify({
        files: { [GIST_FILENAME]: { content: JSON.stringify(state) } }
      });
      await gistFetch(`https://api.github.com/gists/${syncCfg.gistId}`, {
        method: 'PATCH',
        keepalive: bodyStr.length < 60000,
        body: bodyStr
      });
    }
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setSyncUI('synced', { title: 'Live sync on', sub: `Last synced ${time}` });
  } catch (err) {
    setSyncUI('error', { title: 'Sync issue', sub: `Check token/gist scope (${err.message}). Local ticks are safe.` });
  } finally {
    syncInFlight = false;
    if (pendingPush) {
      pendingPush = false;
      syncNow({ pushAfterMerge: true });
    }
  }
}

function schedulePush() {
  if (!syncCfg.token) return;
  clearTimeout(pushTimer);
  setSyncUI('syncing', { title: 'Syncing…', sub: 'Uploading tick…' });
  pushTimer = setTimeout(() => { syncNow({ pushAfterMerge: true }); }, 150);
}

function isChecked(id) {
  return Boolean(state.checks[id]?.v);
}

function setCheck(id, val) {
  const now = Date.now();
  state.checks[id] = { v: Boolean(val), t: now };
  state.updatedAt = now;
  saveLocal();
  updateCompletionTicks();
  schedulePush();
}

function allChemChapters() {
  return [...DEFAULT_CHEM_CHAPTERS, ...state.customChemChapters];
}

/* ---------- Date helpers ---------- */
function getTodayISO() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
function addDaysISO(iso, offset) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offset);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}
function fmtShort(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function fmtFull(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function esc(s) {
  return String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

/* ---------- Renderers ---------- */
function renderTodayFocus() {
  const today = getTodayISO();
  document.getElementById('todayDateLabel').textContent = fmtFull(today);

  const mathsSlot = MATHS_TIMELINE.find((s) => s.iso === today);
  const physDays = PHYSICS_PHASES.flatMap((p) => p.days);
  const physToday = physDays.find((d) => addDaysISO(state.physicsStartDate, d.day - 1) === today);

  let chemText = 'Topic-wise mocks (4–5) + 3-step loop';
  if (today >= '2027-01-13') chemText = 'Daily mock phase (10 mocks)';
  else if (today >= '2027-01-01') chemText = 'Alternate-day mocks (6–7 mocks)';

  document.getElementById('todayFocusList').innerHTML = `
    <div class="today-row">
      <span class="today-subj">Maths</span>
      <div class="today-body">
        <strong>${mathsSlot ? esc(mathsSlot.title) : 'Continue next block'}</strong>
        <span>${mathsSlot ? esc(mathsSlot.sub) : '12 Questions · 1.5 hrs attempt + 0.5 hrs discussion'}</span>
      </div>
    </div>
    <div class="today-row">
      <span class="today-subj">Chemistry</span>
      <div class="today-body">
        <strong>${esc(chemText)}</strong>
        <span>Booty → NCERT → DPP + PKD</span>
      </div>
    </div>
    <div class="today-row">
      <span class="today-subj">Physics</span>
      <div class="today-body">
        <strong>${physToday ? `Day ${String(physToday.day).padStart(2, '0')} · ${esc(physToday.title)}` : 'Adjust start date in Physics'}</strong>
        <span>${physToday ? esc(physToday.bullets[0]) : 'Pick your Day 01 date to map all 20 days.'}</span>
      </div>
    </div>
  `;
}

function renderMathsBlocks() {
  const container = document.getElementById('mathsBlocksContainer');
  container.innerHTML = MATHS_BLOCKS.map((block, idx) => {
    const allDone = block.items.every((i) => isChecked(i.id));
    const rows = block.items.map((item) => {
      const checked = isChecked(item.id);
      return `
        <label class="list-row ${checked ? 'is-done' : ''}">
          <input type="checkbox" class="check check-maths" data-check-id="${item.id}" ${checked ? 'checked' : ''}>
          <span class="list-row-text">
            <span class="item-name">${esc(item.name)}</span>
          </span>
        </label>
      `;
    }).join('');
    return `
      <details class="disclosure" ${idx === 0 ? 'open' : ''} data-block-id="${block.id}">
        <summary>
          <div>
            <div class="disc-title">${esc(block.title)}</div>
            <div class="disc-meta">${esc(block.meta)}</div>
          </div>
          <div class="disc-right">
            <span class="disc-done-tick" ${allDone ? '' : 'hidden'} aria-label="Completed">✓</span>
            <span class="disc-chevron" aria-hidden="true">›</span>
          </div>
        </summary>
        <div class="disc-body">${rows}</div>
      </details>
    `;
  }).join('');
}

function renderMathsTimeline() {
  const today = getTodayISO();
  document.getElementById('mathsTimelineContainer').innerHTML = MATHS_TIMELINE.map((slot) => {
    const done = isChecked(slot.id);
    const isToday = slot.iso === today;
    return `
      <label class="tl-row ${isToday ? 'is-today' : ''} ${done ? 'is-done' : ''}">
        <span class="tl-date">${esc(slot.dateLabel)}${isToday ? '<span class="today-dot" title="Today"></span>' : ''}</span>
        <span class="list-row-text">
          <span class="item-name">${esc(slot.title)}</span>
          <span class="item-note">${esc(slot.sub)}</span>
        </span>
        <input type="checkbox" class="check check-maths" data-check-id="${slot.id}" ${done ? 'checked' : ''} aria-label="${esc(slot.dateLabel)} ${esc(slot.title)}">
      </label>
    `;
  }).join('');
}

function renderChemChapters() {
  const tbody = document.getElementById('chemChaptersBody');
  tbody.innerHTML = allChemChapters().map((ch) => {
    const s1 = isChecked(`${ch.id}-s1`);
    const s2 = isChecked(`${ch.id}-s2`);
    const s3 = isChecked(`${ch.id}-s3`);
    const isCustom = state.customChemChapters.some((c) => c.id === ch.id);
    return `
      <tr class="${s1 && s2 && s3 ? 'chap-done' : ''}">
        <td>
          <div class="chap-flex">
            <span class="chap-label">${esc(ch.name)}</span>
            ${isCustom ? `<button type="button" class="remove-btn" data-del-chem="${esc(ch.id)}" aria-label="Remove ${esc(ch.name)}">✕</button>` : ''}
          </div>
        </td>
        <td class="center"><input type="checkbox" class="check check-chem" data-check-id="${esc(ch.id)}-s1" ${s1 ? 'checked' : ''} aria-label="${esc(ch.name)} Booty"></td>
        <td class="center"><input type="checkbox" class="check check-chem" data-check-id="${esc(ch.id)}-s2" ${s2 ? 'checked' : ''} aria-label="${esc(ch.name)} NCERT"></td>
        <td class="center"><input type="checkbox" class="check check-chem" data-check-id="${esc(ch.id)}-s3" ${s3 ? 'checked' : ''} aria-label="${esc(ch.name)} DPP + PKD"></td>
      </tr>
    `;
  }).join('');
}

function renderChemMocks() {
  document.getElementById('chemMocksContainer').innerHTML = CHEM_MOCK_PHASES.map((phase, idx) => {
    const allDone = phase.mocks.every((m) => isChecked(m.id));
    const pills = phase.mocks.map((m) => {
      const checked = isChecked(m.id);
      return `
        <label class="mock-item ${checked ? 'is-done' : ''}">
          <input type="checkbox" class="check check-chem" data-check-id="${m.id}" ${checked ? 'checked' : ''}>
          <span><strong>${esc(m.label)}</strong><small>${esc(m.date)}</small></span>
        </label>
      `;
    }).join('');
    return `
      <details class="disclosure" ${idx === 0 ? 'open' : ''}>
        <summary>
          <div>
            <div class="disc-title">${esc(phase.title)}</div>
            <div class="disc-meta">${esc(phase.meta)}</div>
          </div>
          <div class="disc-right">
            <span class="disc-done-tick" ${allDone ? '' : 'hidden'} aria-label="Completed">✓</span>
            <span class="disc-chevron" aria-hidden="true">›</span>
          </div>
        </summary>
        <div class="disc-body">
          <div class="mock-grid">${pills}</div>
        </div>
      </details>
    `;
  }).join('');
}

function renderPhysics() {
  const start = state.physicsStartDate || DEFAULT_PHYS_START;
  const end = addDaysISO(start, 19);
  document.getElementById('physicsStartDate').value = start;
  document.getElementById('physicsRangeLabel').textContent = `20-Day Plan · ${fmtShort(start)} – ${fmtShort(end)}`;

  const today = getTodayISO();
  document.getElementById('physicsPhasesContainer').innerHTML = PHYSICS_PHASES.map((phase, pIdx) => {
    const allDone = phase.days.every((d) => isChecked(`p-day-${d.day}`));
    const daysHtml = phase.days.map((d) => {
      const iso = addDaysISO(start, d.day - 1);
      const isToday = iso === today;
      const checked = isChecked(`p-day-${d.day}`);
      return `
        <div class="day-disclosure ${checked ? 'is-done' : ''}">
          <div class="day-row-head ${isToday ? 'is-today' : ''}">
            <input type="checkbox" class="check check-phys" data-check-id="p-day-${d.day}" ${checked ? 'checked' : ''} aria-label="Mark Day ${d.day} done">
            <button type="button" class="day-summary" data-toggle-day="dd-${d.day}" aria-expanded="false">
              <span class="day-title-line">
                <span class="day-code">D${String(d.day).padStart(2, '0')} · ${esc(fmtShort(iso))}</span>${isToday ? '<span class="today-dot" title="Today"></span> ' : ''}${esc(d.title)}${d.isMock ? '<span class="day-mock-tag">Mock</span>' : ''}
              </span>
              <span class="disc-chevron" aria-hidden="true">›</span>
            </button>
          </div>
          <div class="day-details" id="dd-${d.day}" hidden>
            ${d.bullets.map((b) => `<p>${esc(b)}</p>`).join('')}
          </div>
        </div>
      `;
    }).join('');
    return `
      <details class="disclosure" ${pIdx === 0 ? 'open' : ''}>
        <summary>
          <div>
            <div class="disc-title">${esc(phase.title)}</div>
            <div class="disc-meta">${esc(phase.meta)}</div>
          </div>
          <div class="disc-right">
            <span class="disc-done-tick" ${allDone ? '' : 'hidden'} aria-label="Completed">✓</span>
            <span class="disc-chevron" aria-hidden="true">›</span>
          </div>
        </summary>
        <div class="disc-body">${daysHtml}</div>
      </details>
    `;
  }).join('');

  document.getElementById('physicsRoadmapList').innerHTML = PHYSICS_PHASES.map((p) => `
    <div class="today-row">
      <span class="today-subj">${esc(p.meta.split('·')[0].trim())}</span>
      <div class="today-body">
        <strong>${esc(p.title.split('·')[1]?.trim() || p.title)}</strong>
        <span>${esc(p.summary)}</span>
      </div>
    </div>
  `).join('');

  document.getElementById('physicsGallery').innerHTML = SCREENSHOTS
    .filter((s) => s.subject === 'Physics')
    .map((s) => `
      <figure class="clean-figure" data-lightbox-id="${s.id}" tabindex="0" role="button" aria-label="Zoom ${esc(s.title)}">
        <img src="${s.src}" alt="${esc(s.caption)}" loading="lazy">
        <figcaption>${esc(s.title)}</figcaption>
      </figure>
    `).join('');
}

/* ---------- Completion Ticks (no progress bars / numbers) ---------- */
function updateCompletionTicks() {
  const mathsIds = [
    ...MATHS_BLOCKS.flatMap((b) => b.items.map((i) => i.id)),
    ...MATHS_TIMELINE.filter((t) => !t.isBreak).map((t) => t.id)
  ];
  const chemIds = [
    ...allChemChapters().flatMap((c) => [`${c.id}-s1`, `${c.id}-s2`, `${c.id}-s3`]),
    ...CHEM_MOCK_PHASES.flatMap((p) => p.mocks.map((m) => m.id))
  ];
  const physIds = PHYSICS_PHASES.flatMap((p) => p.days.map((d) => `p-day-${d.day}`));

  const mDone = mathsIds.length > 0 && mathsIds.every(isChecked);
  const cDone = chemIds.length > 0 && chemIds.every(isChecked);
  const pDone = physIds.length > 0 && physIds.every(isChecked);

  document.getElementById('ov-maths-tick').hidden = !mDone;
  document.getElementById('ov-chem-tick').hidden = !cDone;
  document.getElementById('ov-phys-tick').hidden = !pDone;
  document.getElementById('ov-all-done').hidden = !(mDone && cDone && pDone);

  document.getElementById('mathsDoneBadge').hidden = !mDone;
  document.getElementById('chemDoneBadge').hidden = !cDone;
  document.getElementById('physDoneBadge').hidden = !pDone;
}

/* ---------- Tabs ---------- */
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function selectTab(tabId, { focus = false } = {}) {
  const target = tabButtons.find((t) => t.id === tabId) || tabButtons[0];
  const panelId = target.id.replace('tab-', 'panel-');
  for (const t of tabButtons) {
    const sel = t === target;
    t.ariaSelected = String(sel);
    t.toggleAttribute('focusgroupstart', sel);
    t.tabIndex = sel ? 0 : -1;
  }
  for (const p of tabPanels) {
    if (p.id === panelId) { p.removeAttribute('hidden'); p.tabIndex = 0; }
    else { p.hidden = 'until-found'; p.removeAttribute('tabindex'); }
  }
  state.activeTab = target.id;
  saveLocal();
  if (focus) target.focus();
}

tabButtons.forEach((tab, idx) => {
  tab.addEventListener('click', () => selectTab(tab.id));
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(tabButtons[(idx + 1) % tabButtons.length].id, { focus: true }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length].id, { focus: true }); }
    else if (e.key === 'Home') { e.preventDefault(); selectTab(tabButtons[0].id, { focus: true }); }
    else if (e.key === 'End') { e.preventDefault(); selectTab(tabButtons[tabButtons.length - 1].id, { focus: true }); }
  });
});

document.addEventListener('beforematch', (e) => {
  const panel = e.target.closest?.('[role="tabpanel"]');
  if (panel) selectTab(panel.id.replace('panel-', 'tab-'));
});

/* ---------- Subview switching ---------- */
function switchSubview(groupSelector, attr, viewName, idPrefix) {
  document.querySelectorAll(`${groupSelector} .sub-pill`).forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset[attr] === viewName);
  });
  document.querySelectorAll(`[id^="${idPrefix}"]`).forEach((el) => {
    el.hidden = el.id !== `${idPrefix}${viewName}`;
  });
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById('lightboxDialog');
const lbImg = document.getElementById('lightboxImg');
const lbTitle = document.getElementById('lightboxTitle');
const lbCaption = document.getElementById('lightboxCaption');
const lbStage = document.getElementById('lightboxStage');
const lbZoom = document.getElementById('lbZoomToggle');
let shotIdx = 0;

function showShot(i) {
  shotIdx = (i + SCREENSHOTS.length) % SCREENSHOTS.length;
  const s = SCREENSHOTS[shotIdx];
  lbImg.src = s.src;
  lbImg.alt = s.title;
  lbTitle.textContent = s.title;
  lbCaption.textContent = s.caption;
  lbStage.classList.remove('is-zoomed');
  lbZoom.textContent = 'Zoom';
}
function openLightbox(id) {
  const i = SCREENSHOTS.findIndex((s) => s.id === id);
  if (i === -1) return;
  showShot(i);
  lightbox.showModal();
}
function toggleZoom() {
  const z = lbStage.classList.toggle('is-zoomed');
  lbZoom.textContent = z ? 'Fit' : 'Zoom';
}
lbZoom.addEventListener('click', toggleZoom);
lbImg.addEventListener('click', toggleZoom);
document.getElementById('lbPrev').addEventListener('click', () => showShot(shotIdx - 1));
document.getElementById('lbNext').addEventListener('click', () => showShot(shotIdx + 1));
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showShot(shotIdx - 1);
  if (e.key === 'ArrowRight') showShot(shotIdx + 1);
});

/* Safari fallback for <dialog closedby="any"> */
function addBackdropFallback(dlg) {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dlg.addEventListener('click', (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) dlg.close();
    });
  }
}

/* ---------- Theme ---------- */
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
function renderedScheme() {
  return (metaScheme.content === 'light' || metaScheme.content === 'dark') ? metaScheme.content : (darkMQ.matches ? 'dark' : 'light');
}
document.getElementById('themeToggle').addEventListener('click', () => {
  const target = renderedScheme() === 'dark' ? 'light' : 'dark';
  const sys = darkMQ.matches ? 'dark' : 'light';
  try {
    if (target === sys) { localStorage.removeItem(SCHEME_KEY); metaScheme.content = 'light dark'; }
    else { localStorage.setItem(SCHEME_KEY, target); metaScheme.content = target; }
  } catch (_) { metaScheme.content = target === sys ? 'light dark' : target; }
});

/* Cross-tab instant sync for theme & ticks */
window.addEventListener('storage', (e) => {
  if (e.key === SCHEME_KEY) {
    metaScheme.content = (e.newValue === 'light' || e.newValue === 'dark') ? e.newValue : 'light dark';
  }
  if (e.key === STORAGE_KEY && e.newValue) {
    try {
      state = normalizeState(JSON.parse(e.newValue));
      renderAllPreservingUI();
    } catch (_) {}
  }
});

/* Pull cloud updates when returning to the tab / phone app / coming back online */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && syncCfg.token) {
    syncNow({ pushAfterMerge: false, silent: true });
  }
});
window.addEventListener('focus', () => {
  if (syncCfg.token) syncNow({ pushAfterMerge: false, silent: true });
});
window.addEventListener('online', () => {
  if (syncCfg.token) syncNow({ pushAfterMerge: true, silent: false });
});

/* ---------- Timer ---------- */
const timerDlg = document.getElementById('timerDialog');
const timerDisplay = document.getElementById('timerDisplay');
const timerLabel = document.getElementById('timerModeLabel');
const timerBtn = document.getElementById('timerStartPauseBtn');
let tTotal = 90 * 60, tRemain = 90 * 60, tInt = null;

function fmtTimer(s) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}
function stopTimer() { if (tInt) { clearInterval(tInt); tInt = null; } timerBtn.textContent = 'Start'; }
document.getElementById('openTimerBtn').addEventListener('click', () => { timerDisplay.textContent = fmtTimer(tRemain); timerDlg.showModal(); });
timerBtn.addEventListener('click', () => {
  if (tInt) return stopTimer();
  timerBtn.textContent = 'Pause';
  tInt = setInterval(() => {
    if (tRemain <= 0) { stopTimer(); timerLabel.textContent = 'Done'; return; }
    tRemain -= 1;
    timerDisplay.textContent = fmtTimer(tRemain);
  }, 1000);
});
document.getElementById('timerResetBtn').addEventListener('click', () => { stopTimer(); tRemain = tTotal; timerDisplay.textContent = fmtTimer(tRemain); });
timerDlg.querySelectorAll('[data-timer-min]').forEach((btn) => {
  btn.addEventListener('click', () => {
    stopTimer();
    timerDlg.querySelectorAll('[data-timer-min]').forEach((b) => b.classList.toggle('is-active', b === btn));
    tTotal = Number(btn.dataset.timerMin) * 60;
    tRemain = tTotal;
    timerLabel.textContent = btn.dataset.timerLabel;
    timerDisplay.textContent = fmtTimer(tRemain);
  });
});

/* ---------- Sync / Backup / Reset ---------- */
const moreDlg = document.getElementById('moreDialog');
const resetDlg = document.getElementById('resetDialog');
document.getElementById('openMoreBtn').addEventListener('click', () => moreDlg.showModal());
document.getElementById('openResetBtn').addEventListener('click', () => { moreDlg.close(); resetDlg.showModal(); });

function connectToken(val) {
  const token = val.trim();
  if (!token) return;
  syncCfg = { token, gistId: '' };
  saveSyncCfg();
  document.getElementById('gistTokenInput').value = '';
  startAutoSyncLoop();
  syncNow({ pushAfterMerge: true });
}

document.getElementById('connectSyncBtn').addEventListener('click', () => {
  connectToken(document.getElementById('gistTokenInput').value);
});

document.getElementById('gistTokenInput').addEventListener('paste', () => {
  setTimeout(() => {
    const val = document.getElementById('gistTokenInput').value.trim();
    if (/^(ghp_|github_pat_)/.test(val)) connectToken(val);
  }, 60);
});

document.getElementById('syncNowBtn').addEventListener('click', () => syncNow({ pushAfterMerge: true }));

document.getElementById('disconnectSyncBtn').addEventListener('click', () => {
  clearTimeout(pushTimer);
  clearInterval(autoSyncTimer);
  syncCfg = { token: '', gistId: '' };
  saveSyncCfg();
  setSyncUI('local', { title: 'Saved locally on this device', sub: 'Cloud sync disconnected' });
});

document.getElementById('confirmResetBtn').addEventListener('click', () => {
  const now = Date.now();
  const cleared = {};
  for (const k of Object.keys(state.checks)) cleared[k] = { v: false, t: now };
  state = {
    ...defaultState(),
    checks: cleared,
    updatedAt: now
  };
  saveLocal();
  resetDlg.close();
  renderAll();
  schedulePush();
});

document.getElementById('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `jee-mains-plan-${getTodayISO()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  moreDlg.close();
});

const importInput = document.getElementById('importFileInput');
document.getElementById('importBtn').addEventListener('click', () => importInput.click());
importInput.addEventListener('change', async () => {
  const file = importInput.files?.[0];
  if (!file) return;
  try {
    const parsed = normalizeState(JSON.parse(await file.text()));
    state = mergeStates(state, parsed);
    state.updatedAt = Date.now();
    saveLocal();
    renderAll();
    schedulePush();
    setSyncUI(syncCfg.token ? 'syncing' : 'local', { title: 'Backup imported', sub: 'Ticks merged safely' });
  } catch (_) {
    setSyncUI('error', { title: 'Invalid backup file', sub: 'Choose a JSON file exported from this app' });
  }
  importInput.value = '';
});

/* ---------- Delegated Events ---------- */
document.addEventListener('change', (e) => {
  const cb = e.target.closest('input[type="checkbox"][data-check-id]');
  if (!cb) return;
  setCheck(cb.dataset.checkId, cb.checked);

  const row = cb.closest('.list-row, .tl-row, .mock-item, .day-disclosure');
  if (row) row.classList.toggle('is-done', cb.checked);

  const disc = cb.closest('details.disclosure');
  if (disc) {
    const tick = disc.querySelector('.disc-done-tick');
    const boxes = disc.querySelectorAll('.disc-body input[type="checkbox"]');
    if (tick) tick.hidden = !Array.from(boxes).every((b) => b.checked);
  }

  const tr = cb.closest('#chemChaptersBody tr');
  if (tr) {
    const done = Array.from(tr.querySelectorAll('input[type="checkbox"]')).every((b) => b.checked);
    tr.classList.toggle('chap-done', done);
  }
});

document.addEventListener('click', (e) => {
  const shot = e.target.closest('[data-lightbox-id]');
  if (shot) { openLightbox(shot.dataset.lightboxId); return; }

  const jump = e.target.closest('[data-jump-tab]');
  if (jump) { selectTab(jump.dataset.jumpTab); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

  const mv = e.target.closest('[data-maths-view]');
  if (mv) { switchSubview('#mathsViewTabs', 'mathsView', mv.dataset.mathsView, 'maths-view-'); return; }

  const cv = e.target.closest('[data-chem-view]');
  if (cv) {
    switchSubview('#chemViewTabs', 'chemView', cv.dataset.chemView, 'chem-view-');
    document.getElementById('chemQuickShotBtn').dataset.lightboxId = cv.dataset.chemView === 'mocks' ? 'chem-mocks' : 'chem-revision';
    return;
  }

  const pv = e.target.closest('[data-phys-view]');
  if (pv) { switchSubview('#physViewTabs', 'physView', pv.dataset.physView, 'phys-view-'); return; }

  const dayToggle = e.target.closest('[data-toggle-day]');
  if (dayToggle) {
    const panel = document.getElementById(dayToggle.dataset.toggleDay);
    if (!panel) return;
    const open = panel.hasAttribute('hidden');
    if (open) panel.removeAttribute('hidden');
    else panel.setAttribute('hidden', '');
    dayToggle.setAttribute('aria-expanded', String(open));
    const chev = dayToggle.querySelector('.disc-chevron');
    if (chev) chev.style.transform = open ? 'rotate(90deg)' : '';
    return;
  }

  const del = e.target.closest('[data-del-chem]');
  if (del) {
    const id = del.dataset.delChem;
    const now = Date.now();
    state.customChemChapters = state.customChemChapters.filter((c) => c.id !== id);
    state.checks[`${id}-s1`] = { v: false, t: now };
    state.checks[`${id}-s2`] = { v: false, t: now };
    state.checks[`${id}-s3`] = { v: false, t: now };
    state.updatedAt = now;
    saveLocal();
    renderChemChapters();
    updateCompletionTicks();
    schedulePush();
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-lightbox-id]')) {
    e.preventDefault();
    openLightbox(e.target.dataset.lightboxId);
  }
});

document.getElementById('addChemChapterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('newChemChapterInput');
  const name = input.value.trim();
  if (!name) return;
  state.customChemChapters.push({ id: `oc-c-${Date.now()}`, name });
  state.updatedAt = Date.now();
  input.value = '';
  saveLocal();
  renderChemChapters();
  updateCompletionTicks();
  schedulePush();
});

document.getElementById('physicsStartDate').addEventListener('change', (e) => {
  if (!e.target.value) return;
  state.physicsStartDate = e.target.value;
  state.updatedAt = Date.now();
  saveLocal();
  renderPhysics();
  renderTodayFocus();
  schedulePush();
});

/* ---------- Init ---------- */
function renderAll() {
  renderTodayFocus();
  renderMathsBlocks();
  renderMathsTimeline();
  renderChemChapters();
  renderChemMocks();
  renderPhysics();
  updateCompletionTicks();
}

[lightbox, timerDlg, moreDlg, resetDlg].forEach(addBackdropFallback);
renderAll();
selectTab(state.activeTab);

if (syncCfg.token) {
  setSyncUI('syncing', { title: 'Syncing…', sub: 'Auto-sync enabled' });
  startAutoSyncLoop();
  syncNow({ pushAfterMerge: false });
} else {
  setSyncUI('local', { title: 'Saved locally on this device', sub: 'Instant auto-save & cross-tab sync enabled' });
}
