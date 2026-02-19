/* ============================
   STATE
============================ */
let appState = {
  currentPage: 'home',
  currentModule: 1,
  currentLevel: 1,
  currentExercise: 1,
  selectedCharacter: 'hedgehog',
  completed: new Set(JSON.parse(localStorage.getItem('ar_completed') || '[]')),
  userData: {
    name: "Jānis Viesis",
    username: "Viesis",
    role: "Skolēns",
    class: "10.b"
  }
};

/* ============================
   CHARACTERS (images, not icons)
============================ */
const characters = {
  hedgehog: {
    name: "Ezītis Sportists",
    img: "https://openclipart.org/image/800px/171096",
    description: "Aktīvs un draudzīgs, ideāls pamata vingrinājumiem",
    color: "#e2b98a"
  },
  bear: {
    name: "Lācis Spēkavīrs",
    img: "https://openclipart.org/image/800px/17702",
    description: "Spēcīgs un izturīgs, piemērots spēka vingrinājumiem",
    color: "#8B4513"
  },
  fox: {
    name: "Lapsa Koordinatore",
    img: "https://openclipart.org/image/800px/167223",
    description: "Viegla un veikla, lieliski demonstrē koordinācijas vingrinājumus",
    color: "#FF8C00"
  },
  owl: {
    name: "Pūce Gudrā",
    img: "https://openclipart.org/image/800px/17566",
    description: "Gudra un uzmanīga, ideāla sarežģītiem kompleksiem",
    color: "#7f8c8d"
  },
  rabbit: {
    name: "Trusis Ātrums",
    img: "https://openclipart.org/image/800px/23052",
    description: "Ātrs un enerģisks, lielisks kardio vingrinājumiem",
    color: "#F5B7B1"
  },
  turtle: {
    name: "Bruņurupucis Lēnīgais",
    img: "https://openclipart.org/image/800px/263082",
    description: "Lēns un apdomīgs, ideāls stiepšanai un relaksācijai",
    color: "#229954"
  }
};

/* ============================
   EXERCISES (Module 1 = 3 levels × 5 exercises)
   Media = YouTube video IDs
============================ */
const exercises = {
  1: {
    1: {
      levelTitle: "Viegla slodze (vingrinājumi sēdus pie sola)",
      time: "~10 min",
      items: [
        {
          title: "Kakla mobilitāte (lēnas kustības)",
          description: "Sēžot taisni, lēni veic kakla kustības uz priekšu/atpakaļ un pa labi/pa kreisi. Pleci atslābināti.",
          reps: "6–8x",
          series: "1",
          break: "—",
          difficulty: "Viegla",
          media: { type: "youtube", id: "NTKDD-eqC1s" }
        },
        {
          title: "Plecu pacēlāji (seated shoulder shrugs)",
          description: "Lēnām pacel plecus uz augšu (pret ausīm), turi 2–3 sekundes un lēnām nolaid. Elpo mierīgi.",
          reps: "10x",
          series: "2",
          break: "20 sek",
          difficulty: "Viegla",
          media: { type: "youtube", id: "xJHTZzy0aC0" }
        },
        {
          title: "Plaukstu iesildīšana (wrist warm-up)",
          description: "Lēnas apļveida kustības plaukstām + pirkstu izstiepšana/savilkšana. Bez sāpēm.",
          reps: "60 sek",
          series: "1",
          break: "—",
          difficulty: "Viegla",
          media: { type: "youtube", id: "Ma6DqtRUZPk" }
        },
        {
          title: "Pēdu cilāšana sēdus (seated heel raises)",
          description: "Sēžot, pacel papēžus augšā (uz pirkstgaliem), nolaid. Pēc tam pacel pirkstgalus (papēži uz grīdas).",
          reps: "12x + 12x",
          series: "2",
          break: "20 sek",
          difficulty: "Viegla",
          media: { type: "youtube", id: "sKexQabmDGM" }
        },
        {
          title: "Rokas uz augšu ar elpu",
          description: "Ieelpojot lēni pacel rokas uz augšu, izelpojot nolaid. Pleci brīvi, mugura taisna.",
          reps: "8x",
          series: "1",
          break: "—",
          difficulty: "Viegla",
          media: { type: "youtube", id: "ZfMA0YA1IVA" }
        }
      ]
    },
    2: {
      levelTitle: "Stiprāka slodze (stāvot blakus solam)",
      time: "~12 min",
      items: [
        {
          title: "Atsēšanās pie krēsla (sit-to-stand)",
          description: "Lēni pieceļas un apsēžas. Ceļi virs pēdām, mugura taisna. Ja vajag — pieturies.",
          reps: "8–12x",
          series: "2",
          break: "40 sek",
          difficulty: "Stiprāka",
          media: { type: "youtube", id: "eutszbtbJM8" }
        },
        {
          title: "Atspiešanās pret solu (incline push-up)",
          description: "Rokas uz sola malas, ķermenis taisns. Lēni nolaid krūtis pret solu un izspied atpakaļ.",
          reps: "8–10x",
          series: "2",
          break: "45 sek",
          difficulty: "Stiprāka",
          media: { type: "youtube", id: "j0q5wD9Lcg0" }
        },
        {
          title: "Pacelšanās uz pirkstgaliem (calf raises)",
          description: "Stāvot taisni, lēni pacelies uz pirkstgaliem un lēni nolaid. Ja vajag — pieturies pie sola.",
          reps: "12–15x",
          series: "2",
          break: "30 sek",
          difficulty: "Stiprāka",
          media: { type: "youtube", id: "zqxkSLQzMi4" }
        },
        {
          title: "Skrien sēžot (seated march)",
          description: "Sēžot uz sola malas, maini kājas kā skrienot. Mugura taisna, rokas palīdz ritmam.",
          reps: "30 sek",
          series: "2",
          break: "30 sek",
          difficulty: "Stiprāka",
          media: { type: "youtube", id: "1m72e65YZtM" }
        },
        {
          title: "Pietupieni pie sola (squats)",
          description: "Kājas plecu platumā. Sēdies atpakaļ kā uz krēsla. Ceļi neiet uz iekšu, mugura taisna.",
          reps: "10x",
          series: "2",
          break: "45 sek",
          difficulty: "Stiprāka",
          media: { type: "youtube", id: "Igc4Lynvng4" }
        }
      ]
    },
    3: {
      levelTitle: "Nomierinošie vingrinājumi (sēžot pie sola)",
      time: "~8 min",
      items: [
        {
          title: "Elpošana (4–6 ritms)",
          description: "Ieelpa 4, izelpa 6. Veic 3–5 ciklus. Pleci atslābināti.",
          reps: "3–5 cikli",
          series: "1",
          break: "—",
          difficulty: "Nomierinoša",
          media: { type: "youtube", id: "FDikCuovqxk" }
        },
        {
          title: "Pirkstu stiepšana",
          description: "Izplet pirkstus cik plaši vari, tad savelc dūrē. Lēni, bez sāpēm.",
          reps: "5x",
          series: "1",
          break: "—",
          difficulty: "Nomierinoša",
          media: { type: "youtube", id: "_YXygIIPdQI" }
        },
        {
          title: "Krūšu atvēršana (rokas aiz galvas)",
          description: "Rokas aiz galvas, elkoņi sānis. Ieelpa — atver krūtis. Izelpa — atslābsti.",
          reps: "6x",
          series: "1",
          break: "—",
          difficulty: "Nomierinoša",
          media: { type: "youtube", id: "07XgKcjMm28" }
        },
        {
          title: "Pūce pagriež galvu (kakla rotācijas)",
          description: "Lēni pa labi → uz centru → pa kreisi. Skatiens tajā pašā virzienā.",
          reps: "3x katrā pusē",
          series: "1",
          break: "—",
          difficulty: "Nomierinoša",
          media: { type: "youtube", id: "NTKDD-eqC1s" }
        },
        {
          title: "Acu atpūta (palming)",
          description: "Sasildi plaukstas un viegli aizsedz acis (nespied). Sēdi mierīgi 20–30 sekundes.",
          reps: "20–30 sek",
          series: "1",
          break: "—",
          difficulty: "Nomierinoša",
          media: { type: "youtube", id: "y7Sl7syOwcw" }
        }
      ]
    }
  },
  2: {}, 3: {}, 4: {}
};

/* ============================
   INIT
============================ */
document.addEventListener('DOMContentLoaded', () => {
  setupMenuNavigation();
  setupHomeCards();
  setupHomeModuleCards();

  updateUserInfo();
  renderCharacterSelection();
  updateCharacterDisplay();

  updateModuleDetail();
  generateLevelsGrid();

  generateScoreTable();
  refreshModule1ProgressUI();
  updatePageTitle();
});

/* ============================
   MENU NAVIGATION
============================ */
function setupMenuNavigation() {
  document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', function() {
      const pageId = this.getAttribute('data-page');
      showPage(pageId);

      document.querySelectorAll('.menu-item').forEach(mi => mi.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function setupHomeCards() {
  document.querySelectorAll('.card[data-page]').forEach(card => {
    card.addEventListener('click', () => {
      const p = card.getAttribute('data-page');
      if (p) showPage(p);
    });
  });
}

function setupHomeModuleCards() {
  document.querySelectorAll('.module-card[data-module]').forEach(card => {
    card.addEventListener('click', () => {
      const moduleId = parseInt(card.getAttribute('data-module'), 10);
      openModule(moduleId);
    });
  });
}

function showPage(pageId) {
  appState.currentPage = pageId;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(pageId);
  if (el) el.classList.add('active');

  updatePageTitle();
}

/* ============================
   MODULE / LEVEL NAV
============================ */
function openModule(moduleId) {
  appState.currentModule = moduleId;
  appState.currentLevel = 1;
  appState.currentExercise = 1;

  updateModuleDetail();
  generateLevelsGrid();
  showPage('module-detail');
}

function openLevel(levelId) {
  appState.currentLevel = levelId;
  appState.currentExercise = 1;
  updateLevelDetail();
  showPage('level-detail');
}

/* ============================
   MODULE DETAIL UI
============================ */
function updateModuleDetail() {
  const moduleTitles = [
    "Fiziskā sagatavotība",
    "Spēka attīstība",
    "Koordinācija",
    "Kompleksās prasmes"
  ];

  const moduleDescriptions = [
    "Fizioterapeitiskie vingrinājumi: viegla slodze → aktīvāka slodze → nomierinoša atjaunošanās",
    "Spēka un izturības vingrinājumi muskuļu attīstībai",
    "Līdzsvars un kustību kontrole sarežģītās situācijās",
    "Integrēti vingrinājumu kompleksi pilnīgai sagatavotībai"
  ];

  const idx = appState.currentModule - 1;
  const titleEl = document.getElementById('module-detail-title');
  const descEl  = document.getElementById('module-detail-description');

  if (titleEl) titleEl.innerHTML = `<i class="fas fa-dumbbell"></i> Modulis ${appState.currentModule}: ${moduleTitles[idx] || ""}`;
  if (descEl)  descEl.textContent = moduleDescriptions[idx] || "";
}

function generateLevelsGrid() {
  const grid = document.getElementById('levelsGrid');
  if (!grid) return;

  if (appState.currentModule !== 1) {
    grid.innerHTML = `
      <div class="level-card" onclick="alert('Šajā demo ir pilnībā aizpildīts tikai 1. modulis.')">
        <div class="level-number">Demo</div>
        <div class="level-name">Atveriet 1. moduli</div>
        <div class="level-info"><span><i class="fas fa-info-circle"></i> Info</span><span><i class="far fa-clock"></i> —</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:0%; background:#95a5a6;"></div></div>
      </div>
    `;
    return;
  }

  const levels = exercises[1];
  grid.innerHTML = [1,2,3].map(lvl => {
    const data = levels[lvl];
    const total = data.items.length;
    const done  = countCompletedInLevel(1, lvl);
    const pct   = Math.round((done / total) * 100);

    const diffLabel = (lvl===1) ? "Viegākais" : (lvl===2) ? "Stiprāka" : "Nomierinoša";
    const barColor  = (lvl===1) ? "#3498db" : (lvl===2) ? "#1c8ed6" : "#2ecc71";

    return `
      <div class="level-card" onclick="openLevel(${lvl})">
        <div class="level-number">${lvl}. Līmenis</div>
        <div class="level-name">${data.levelTitle}</div>
        <div class="level-info">
          <span><i class="fas fa-star"></i> ${diffLabel}</span>
          <span><i class="far fa-clock"></i> ${data.time}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${pct}%; background:${barColor};"></div>
        </div>
        <div style="margin-top:10px; opacity:.9; font-size:12px;">Izpildīts: <b>${done}/${total}</b></div>
      </div>
    `;
  }).join('');
}

/* ============================
   LEVEL DETAIL UI
============================ */
function updateLevelDetail() {
  if (appState.currentModule !== 1) {
    alert('Šajā demo ir pilnībā aizpildīts tikai 1. modulis.');
    showPage('module-detail');
    return;
  }

  const levelData = exercises[1][appState.currentLevel];
  const item = getCurrentExercise();

  const titleEl = document.getElementById('level-detail-title');
  if (titleEl) {
    titleEl.innerHTML = `<i class="fas fa-dumbbell"></i> Līmenis ${appState.currentLevel}: ${levelData.levelTitle}`;
  }

  const exTitle = document.getElementById('exercise-title');
  if (exTitle) exTitle.textContent = `${appState.currentExercise}. ${item.title}`;

  const sub = document.getElementById('exercise-subtitle');
  if (sub) sub.textContent = `Modulis 1: Fiziskā sagatavotība • Laiks: ${levelData.time}`;

  updateExerciseData();
}

function getCurrentExercise() {
  const levelData = exercises[appState.currentModule]?.[appState.currentLevel];
  const list = levelData?.items || [];
  return list[appState.currentExercise - 1] || {
    title:"—", description:"—", reps:"—", series:"—", break:"—", difficulty:"—", media:null
  };
}

/* ============================
   MEDIA (always visible immediately)
============================ */
function setMediaFallback(show) {
  const fb = document.getElementById('media-fallback');
  if (!fb) return;
  fb.style.display = show ? 'flex' : 'none';
}

function renderMedia(media) {
  const thumb = document.getElementById('exercise-media-thumb');
  const yt    = document.getElementById('exercise-media-yt');
  const label = document.getElementById('media-label');

  // Always visible containers to avoid "broken" look
  if (thumb) thumb.style.display = 'block';
  if (yt) yt.style.display = 'block';

  setMediaFallback(false);

  if (!media || media.type !== 'youtube' || !media.id) {
    if (label) label.textContent = "Media";
    if (thumb) thumb.src = "";
    if (yt) yt.src = "about:blank";
    setMediaFallback(true);
    return;
  }

  if (label) label.textContent = "Video";

  // Thumbnail loads immediately
  if (thumb) {
    thumb.src = `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`;
    thumb.onerror = () => setMediaFallback(true);
  }

  // Video embed
  if (yt) {
    yt.src = `https://www.youtube-nocookie.com/embed/${media.id}?rel=0&modestbranding=1&playsinline=1`;
    yt.onerror = () => setMediaFallback(true);
  }
}

/* ============================
   EXERCISE DATA UPDATE
============================ */
function updateExerciseData() {
  const item = getCurrentExercise();
  const levelData = exercises[1][appState.currentLevel];
  const total = levelData.items.length;

  const d = document.getElementById('exercise-description');
  if (d) d.textContent = item.description;

  const r = document.getElementById('detail-reps');
  const s = document.getElementById('detail-series');
  const b = document.getElementById('detail-break');
  const diff = document.getElementById('detail-difficulty');

  if (r) r.textContent = item.reps;
  if (s) s.textContent = item.series;
  if (b) b.textContent = item.break;
  if (diff) diff.textContent = item.difficulty;

  const cur = document.getElementById('current-exercise');
  const tot = document.getElementById('total-exercises');
  if (cur) cur.textContent = appState.currentExercise;
  if (tot) tot.textContent = total;

  const progress = ((appState.currentExercise - 1) / total) * 100;
  const fill = document.getElementById('exercise-progress-fill');
  if (fill) fill.style.width = `${progress}%`;

  const prevBtn = document.getElementById('prev-exercise-btn');
  const nextBtn = document.getElementById('next-exercise-btn');
  if (prevBtn) prevBtn.disabled = appState.currentExercise === 1;
  if (nextBtn) nextBtn.disabled = appState.currentExercise === total;

  renderMedia(item.media);

  const startBtn = document.getElementById('start-exercise-btn');
  const key = keyFor(appState.currentModule, appState.currentLevel, appState.currentExercise);

  if (startBtn) {
    if (appState.completed.has(key)) {
      startBtn.innerHTML = '<i class="fas fa-check"></i> Jau izpildīts';
      startBtn.classList.add('btn-success');
    } else {
      startBtn.innerHTML = '<i class="fas fa-play"></i> Sākt vingrinājumu';
      startBtn.classList.remove('btn-success');
    }
  }
}

/* ============================
   EXERCISE NAV
============================ */
function nextExercise() {
  const total = exercises[appState.currentModule]?.[appState.currentLevel]?.items?.length || 0;
  if (appState.currentExercise < total) {
    appState.currentExercise++;
    updateLevelDetail();
  }
}

function prevExercise() {
  if (appState.currentExercise > 1) {
    appState.currentExercise--;
    updateLevelDetail();
  }
}

function keyFor(m, l, e) { return `m${m}-l${l}-e${e}`; }

function markCompleted(m, l, e) {
  const k = keyFor(m, l, e);
  appState.completed.add(k);
  localStorage.setItem('ar_completed', JSON.stringify([...appState.completed]));
}

function startExercise() {
  const startBtn = document.getElementById('start-exercise-btn');
  const k = keyFor(appState.currentModule, appState.currentLevel, appState.currentExercise);

  if (appState.completed.has(k)) {
    const nextBtn = document.getElementById('next-exercise-btn');
    if (nextBtn && !nextBtn.disabled) nextExercise();
    return;
  }

  if (startBtn) {
    startBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Notiek vingrinājums...';
    startBtn.disabled = true;
  }

  setTimeout(() => {
    markCompleted(appState.currentModule, appState.currentLevel, appState.currentExercise);
    refreshModule1ProgressUI();

    if (startBtn) {
      startBtn.innerHTML = '<i class="fas fa-check"></i> Vingrinājums pabeigts!';
      startBtn.classList.add('btn-success');
    }

    setTimeout(() => {
      if (startBtn) startBtn.disabled = false;
      updateExerciseData();

      const nextBtn = document.getElementById('next-exercise-btn');
      if (nextBtn && !nextBtn.disabled) setTimeout(nextExercise, 700);
    }, 900);

  }, 1600);
}

/* ============================
   PROGRESS (Module 1 total = 15)
============================ */
function countCompletedInLevel(m, l) {
  const total = exercises[m]?.[l]?.items?.length || 0;
  let done = 0;
  for (let e = 1; e <= total; e++) {
    if (appState.completed.has(keyFor(m, l, e))) done++;
  }
  return done;
}

function countCompletedInModule1() {
  let done = 0;
  for (let l = 1; l <= 3; l++) done += countCompletedInLevel(1, l);
  return done;
}

function setCheck(id, checked) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('checked', !!checked);
}

function refreshModule1ProgressUI() {
  const done = countCompletedInModule1();
  const total = 15;
  const pct = Math.round((done / total) * 100);

  const t1 = document.getElementById('module1ProgressText');
  const f1 = document.getElementById('module1ProgressFill');
  const f2 = document.getElementById('module1ProgressFill2');
  const b1 = document.getElementById('module1Badge');
  const s1 = document.getElementById('module1StatusModules');

  if (t1) t1.textContent = `${done}/${total} izpildīts`;
  if (f1) f1.style.width = `${pct}%`;
  if (f2) f2.style.width = `${pct}%`;
  if (b1) b1.textContent = `${done}/${total}`;
  if (s1) s1.textContent = `${done}/${total}`;

  const l1done = countCompletedInLevel(1, 1) === 5;
  const l2done = countCompletedInLevel(1, 2) === 5;
  const l3done = countCompletedInLevel(1, 3) === 5;

  setCheck('m1l1Check', l1done);
  setCheck('m1l2Check', l2done);
  setCheck('m1l3Check', l3done);

  if (appState.currentPage === 'module-detail' && appState.currentModule === 1) {
    generateLevelsGrid();
  }
}

/* ============================
   CHARACTERS UI
============================ */
function renderCharacterSelection() {
  const wrap = document.getElementById('characterSelection');
  if (!wrap) return;

  const order = ['hedgehog','bear','fox','owl','rabbit','turtle'];

  wrap.innerHTML = order.map(id => {
    const c = characters[id];
    const selected = (id === appState.selectedCharacter) ? 'selected' : '';
    const btnText = (id === appState.selectedCharacter) ? 'Izvēlēts' : 'Izvēlēties';
    const btnClass = (id === appState.selectedCharacter) ? 'btn-primary' : 'btn-secondary';

    return `
      <div class="character-card ${selected}" onclick="selectCharacter('${id}')">
        <div class="character-imgwrap">
          <img alt="${c.name}" loading="eager" decoding="async" src="${c.img}"/>
        </div>
        <div class="character-name">${c.name}</div>
        <div class="character-description">${c.description}</div>
        <button class="btn ${btnClass} character-select-btn" type="button">${btnText}</button>
      </div>
    `;
  }).join('');
}

function selectCharacter(characterId) {
  appState.selectedCharacter = characterId;
  renderCharacterSelection();
  updateCharacterDisplay();
}

function updateCharacterDisplay() {
  const c = characters[appState.selectedCharacter];
  if (!c) return;

  const nameEl = document.getElementById('current-character-name');
  const img = document.getElementById('current-avatar-img');
  const box = document.getElementById('current-avatar-image');

  if (nameEl) nameEl.textContent = c.name;
  if (img) img.src = c.img;
  if (box) box.style.backgroundColor = c.color;
}

function saveSelectedCharacter() {
  alert(`Personāžs "${characters[appState.selectedCharacter].name}" ir saglabāts!`);
}

function selectClothing(clothingId, ev) {
  const target = ev?.target?.closest('.clothing-item');
  const category = ev?.target?.closest('.clothing-category');
  if (!target || !category) return;

  category.querySelectorAll('.clothing-item').forEach(i => i.classList.remove('selected'));
  target.classList.add('selected');
}

function saveAvatarOutfit() {
  alert('Apģerbs ir saglabāts! Jūsu personāžs tagad izskatīsies šādi.');
}

/* ============================
   OTHER
============================ */
function updateUserInfo() {
  const u = document.getElementById('username');
  const r = document.getElementById('userrole');
  if (u) u.textContent = appState.userData.name;
  if (r) r.textContent = appState.userData.role;
}

function generateScoreTable() {
  const tableBody = document.getElementById('score-table-body');
  if (!tableBody) return;

  const studentNames = [
    "Anna Bērziņa","Jānis Ozoliņš","Līga Liepiņa","Māris Kalniņš","Kristīne Jansone",
    "Edgars Zariņš","Laura Krūmiņa","Andris Pētersons","Inese Ozola","Raitis Bērzs"
  ];

  let html = '';
  for (let i = 0; i < studentNames.length; i++) {
    let row = `<tr><td>${studentNames[i]}</td>`;
    let total = 0;

    for (let day = 1; day <= 10; day++) {
      let score;
      if (i < 3) score = Math.floor(Math.random() * 15) + 85;
      else if (i < 7) score = Math.floor(Math.random() * 20) + 70;
      else score = Math.floor(Math.random() * 25) + 60;

      total += score;
      row += `<td>${score}</td>`;
    }

    const average = Math.round(total / 10);
    row += `<td><strong>${average}</strong></td></tr>`;
    html += row;
  }

  tableBody.innerHTML = html;
}

function showClassScores(className) {
  alert(`${className} rezultātu tabula tiks parādīta šeit`);
  showPage('score-table');
}

function showArticle(articleId) {
  const articles = {
    'computer-posture': 'Raksts par pareizu sēdēšanu pie datora',
    'desk-posture': 'Raksts par pareizu sēdēšanu pie partas',
    'backpack': 'Raksts par pareizu mugursomas nēsāšanu',
    'eye-care': 'Raksts par acu aizsardzību'
  };
  alert(`Tiek atvērts raksts: ${articles[articleId] || 'Raksts'}`);
}

function saveProfile() { alert('Profila izmaiņas ir saglabātas!'); }
function cancelProfileChanges() {
  if (confirm('Vai tiešām vēlaties atcelt izmaiņas?')) showPage('home');
}

function updatePageTitle() {
  const pageTitles = {
    'home': 'VRV - Galvenā',
    'modules': 'Moduļi',
    'module-detail': 'Modulis',
    'level-detail': 'Vingrinājums',
    'avatar': 'Apģerbs personāžām',
    'change-character': 'Samainīt personāžu',
    'ergonomics': 'Ergonomika klasē',
    'recommendations': 'Rekomendācijas',
    'score-table': 'Balles tabula',
    'classes': 'Manas klases',
    'profile': 'Mans profils',
    'about': 'Par aplikāciju'
  };
  document.title = `AR Avatar - ${pageTitles[appState.currentPage] || 'Fiziskā sagatavotība'}`;
}
