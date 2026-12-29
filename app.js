'use strict';

const $ = (s) => document.querySelector(s);
const each = (s, fn) => document.querySelectorAll(s).forEach(fn);

const { version, sizeLabel, apkUrl, sha256, releasesPage } = KAMPIVA_RELEASE;

// Sync release metadata
each('.version', (e) => { e.textContent = version; });
each('.size', (e) => { e.textContent = sizeLabel; });
each('.apk', (e) => { e.href = apkUrl; });
if ($('#releases')) $('#releases').href = releasesPage;
if ($('#hash')) $('#hash').textContent = sha256;

// Subtle hero waves
const waves = $('.waves');
if (waves) {
  waves.innerHTML = Array.from({ length: 44 }, (_, i) =>
    `<path d="M-20 ${170 + i * 9} C280 ${260 + i * 2} 340 ${760 - i * 3} 760 ${600 + i * 4} S1220 ${290 + i * 7} 1460 ${240 + i * 3}"/>`
  ).join('');
}

// Floating glass header scroll state & mobile nav
const header = $('#topHeader');
const nav = $('#nav');
const menuBtn = $('#menu');

function setMenu(open) {
  if (!menuBtn || !nav) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 18);
}, { passive: true });

if (menuBtn) menuBtn.onclick = () => setMenu(!nav.classList.contains('open'));
if (header) header.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Copy SHA-256 button
const copyBtn = $('#copy');
if (copyBtn) {
  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      copyBtn.textContent = 'Kopyalandı ✓';
    } catch {
      const hashEl = $('#hash');
      if (hashEl) getSelection().selectAllChildren(hashEl);
      copyBtn.textContent = 'Seçildi';
    }
    setTimeout(() => { copyBtn.textContent = 'Kopyala'; }, 2400);
  };
}

// QR modal & outside-click dismissal for all dialogs
each('.scan', (btn) => {
  btn.onclick = () => $('#phone')?.showModal();
});

each('dialog', (d) => {
  d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
      d.close();
    }
  });
});

// Hero 3-screen lightbox zoom gallery
const screens = [
  { key: 'devam', title: 'Devamsızlık · Kompakt Kartlar & Simülatör', src: 'assets/v32-devam.png' },
  { key: 'bugun', title: 'Bugün · Vektörel Kimlik & Tahta Yakala', src: 'assets/v32-bugun.png' },
  { key: 'dersler', title: 'Dersler · Editoryal Liste & GNO / AGNO', src: 'assets/v32-dersler.png' }
];
const gallery = $('#gallery');
let slideIdx = 1;

function showSlide(index) {
  slideIdx = (index + screens.length) % screens.length;
  const item = screens[slideIdx];
  $('#slideName').textContent = item.title;
  $('#full').src = item.src;
  $('#full').alt = 'Kampiva ' + version + ' — ' + item.title;
  $('#position').textContent = `${slideIdx + 1} / ${screens.length}`;
}

each('[data-screen]', (btn) => {
  btn.onclick = () => {
    const idx = screens.findIndex((s) => s.key === btn.dataset.screen);
    showSlide(idx < 0 ? 1 : idx);
    gallery?.showModal();
  };
});

if ($('#prev')) $('#prev').onclick = () => showSlide(slideIdx - 1);
if ($('#next')) $('#next').onclick = () => showSlide(slideIdx + 1);
if (gallery) {
  gallery.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showSlide(slideIdx - 1);
    if (e.key === 'ArrowRight') showSlide(slideIdx + 1);
  });
}

// Bento 1: Interactive 3D Flippable Student ID
const idStage = $('#idStage');
const flipBtn = $('#flipIdBtn');

function toggleIdFlip() {
  if (!idStage) return;
  const flipped = idStage.classList.toggle('flipped');
  idStage.setAttribute('aria-pressed', String(flipped));
  if (flipBtn) {
    flipBtn.classList.toggle('active', flipped);
    flipBtn.lastChild.textContent = flipped ? ' Ön yüzü gör' : ' Kartı çevir';
  }
}

if (idStage) {
  idStage.onclick = toggleIdFlip;
  idStage.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleIdFlip();
    }
  };
}
if (flipBtn) flipBtn.onclick = toggleIdFlip;

// Bento 2: Live Interactive OLED Desk Clock Preview
const oledFrame = $('#oledFrame');
const oledDigits = $('#oledDigits');
const oledProgress = $('#oledProgress');
const oledToggle = $('#oledToggle');
const oledToggleText = $('#oledToggleText');
const oledToggleIcon = $('#oledToggleIcon');
const oledDim = $('#oledDim');

let oledTotal = 25 * 60;
let oledRemaining = 24 * 60 + 58;
let oledRunning = true;

function syncOledToggleUi() {
  if (oledToggleText) oledToggleText.textContent = oledRunning ? 'Duraklat' : 'Devam';
  if (oledToggleIcon) oledToggleIcon.innerHTML = `<use href="${oledRunning ? '#i-pause' : '#i-play'}"/>`;
}

function renderOled() {
  if (!oledDigits || !oledProgress) return;
  const mm = String(Math.floor(oledRemaining / 60)).padStart(2, '0');
  const ss = String(oledRemaining % 60).padStart(2, '0');
  oledDigits.textContent = `${mm}:${ss}`;
  const pct = ((oledTotal - oledRemaining) / oledTotal) * 100;
  oledProgress.style.width = `${Math.max(4, Math.min(100, pct))}%`;
}

renderOled();
setInterval(() => {
  if (!oledRunning) return;
  oledRemaining = oledRemaining > 1 ? oledRemaining - 1 : oledTotal;
  renderOled();
}, 1000);

if (oledToggle) {
  oledToggle.onclick = () => {
    oledRunning = !oledRunning;
    syncOledToggleUi();
  };
}

if (oledDim && oledFrame) {
  oledDim.onclick = () => {
    const dimmed = oledFrame.classList.toggle('dimmed');
    oledDim.classList.toggle('on', dimmed);
    oledDim.setAttribute('aria-pressed', String(dimmed));
  };
}

each('.mode-pill', (btn) => {
  btn.onclick = () => {
    const mins = Number(btn.dataset.oledMins) || 25;
    oledTotal = mins * 60;
    oledRemaining = oledTotal;
    oledRunning = true;
    each('.mode-pill', (p) => p.classList.toggle('active', p === btn));
    if ($('#oledContextLabel') && btn.dataset.oledLabel) {
      $('#oledContextLabel').textContent = btn.dataset.oledLabel;
    }
    if ($('#oledSub') && btn.dataset.oledSub) {
      $('#oledSub').textContent = btn.dataset.oledSub;
    }
    syncOledToggleUi();
    renderOled();
  };
});

// Bento 1b: Live Department Blueprint Pattern Switcher
const patterns = {
  eng: {
    dept: 'Bilgisayar Mühendisliği',
    svg: '<g stroke="#7cc4fa" stroke-width="1.2" fill="none"><path d="M24 34 L94 24 L158 58 L198 30 M94 24 L112 96 L186 112 M44 128 L112 96 L146 154 M158 58 L186 112 L146 154"/><circle cx="24" cy="34" r="3" fill="#7cc4fa"/><circle cx="94" cy="24" r="3" fill="#7cc4fa"/><circle cx="158" cy="58" r="3.5" fill="#7cc4fa"/><circle cx="198" cy="30" r="2.5" fill="#7cc4fa"/><circle cx="112" cy="96" r="3.5" fill="#7cc4fa"/><circle cx="186" cy="112" r="3" fill="#7cc4fa"/><circle cx="44" cy="128" r="2.5" fill="#7cc4fa"/><circle cx="146" cy="154" r="3" fill="#7cc4fa"/></g>'
  },
  arch: {
    dept: 'Mimarlık',
    svg: '<g stroke="#7cc4fa" stroke-width="1.15" fill="none"><path d="M30 140 L110 95 L190 140 L110 175 Z M30 95 L110 50 L190 95 L110 140 Z M110 50 L110 175 M30 95 L30 140 M190 95 L190 140 M70 72 L70 158 M150 72 L150 158"/></g>'
  },
  med: {
    dept: 'Tıp Fakültesi',
    svg: '<g stroke="#7cc4fa" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 96 H68 L84 60 L102 132 L120 44 L138 112 L152 96 H210"/><path d="M24 146 Q110 120 196 146" opacity="0.55"/></g>'
  },
  law: {
    dept: 'Hukuk Fakültesi',
    svg: '<g stroke="#7cc4fa" stroke-width="1.2" fill="none"><line x1="120" y1="20" x2="120" y2="162"/><line x1="56" y1="54" x2="184" y2="54"/><circle cx="120" cy="92" r="52" opacity="0.7"/><circle cx="120" cy="92" r="28" opacity="0.5"/><path d="M64 148 Q120 116 176 148"/></g>'
  }
};

each('.dept-pill', (btn) => {
  btn.onclick = () => {
    const key = btn.dataset.pattern;
    const item = patterns[key];
    if (!item) return;
    each('.dept-pill', (p) => p.classList.toggle('active', p === btn));
    if ($('#idDept')) $('#idDept').textContent = item.dept;
    if ($('#idBlueprint')) $('#idBlueprint').innerHTML = item.svg;
    if (idStage?.classList.contains('flipped')) toggleIdFlip();
  };
});

// Bento 3: Interactive Attendance Simulator Toggle
const simBox = $('#simBox');
const simToggle = $('#simToggle');
const simHours = $('#simHours');
const simLabel = $('#simLabel');
const simSummary = $('#simSummary');
const simBtnText = $('#simBtnText');
let simActive = false;

if (simToggle && simBox) {
  simToggle.onclick = () => {
    simActive = !simActive;
    simBox.classList.toggle('sim-danger', simActive);
    simToggle.classList.toggle('active', simActive);
    simToggle.setAttribute('aria-pressed', String(simActive));
    if (simActive) {
      if (simHours) simHours.textContent = '-1 saat';
      if (simLabel) simLabel.textContent = 'sınır aşıldı';
      if (simSummary) simSummary.textContent = '13 / 12 saat · Bu oturuma katılman gerekiyor';
      if (simBtnText) simBtnText.textContent = 'Simülasyonu sıfırla';
    } else {
      if (simHours) simHours.textContent = '2 saat';
      if (simLabel) simLabel.textContent = 'kaldı';
      if (simSummary) simSummary.textContent = '10 / 12 saat kullanıldı · 1 oturum kaçırırsan sınırda';
      if (simBtnText) simBtnText.textContent = '1 oturum kaçırsam?';
    }
  };
}

// Bento 4: Interactive Tahta Yakala Micro-Demo
const panoShots = [
  { course: 'Veri Yapıları ve Algoritmalar', title: 'Veri Yapıları · Pano’ya eklendi', meta: 'Tahta · 15. Hafta · 29 Ara · Çevrimdışı galeri' },
  { course: 'Ayrık Matematik', title: 'Ayrık Matematik · Pano’ya eklendi', meta: 'Tahta · 15. Hafta · 29 Ara · Graf Teorisi' },
  { course: 'Sayısal Tasarım', title: 'Sayısal Tasarım · Pano’ya eklendi', meta: 'Tahta · 15. Hafta · 29 Ara · Mantık Devreleri' }
];
let panoIdx = 0;
const panoBtn = $('#panoCaptureBtn');
const panoSaved = $('#panoSaved');
if (panoBtn && panoSaved) {
  panoBtn.onclick = () => {
    panoIdx = (panoIdx + 1) % panoShots.length;
    const shot = panoShots[panoIdx];
    if ($('#panoCourse')) $('#panoCourse').innerHTML = `<i></i>ŞU ANDA · ${shot.course}`;
    if ($('#panoTitle')) $('#panoTitle').textContent = shot.title;
    if ($('#panoMeta')) $('#panoMeta').textContent = shot.meta;
    panoSaved.classList.add('flash');
    setTimeout(() => panoSaved.classList.remove('flash'), 240);
  };
}

