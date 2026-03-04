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
   CHARACTERS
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
   EXERCISES (Modules 1-3 filled)
   media.id = YouTube VIDEO ID
============================ */
const exercises = {
  1: {
    1: {
      levelTitle: "Viegla slodze (vingrinājumi sēdus pie sola)",
      time: "~10 min",
      items: [
        { title:"Kakla mobilitāte (lēnas kustības)", description:"Sēžot taisni, lēni veic kakla kustības uz priekšu/atpakaļ un pa labi/pa kreisi. Pleci atslābināti.", reps:"6–8x", series:"1", break:"—", difficulty:"Viegla", media:{type:"youtube", id:"NTKDD-eqC1s"} },
        { title:"Plecu pacēlāji (seated shoulder shrugs)", description:"Lēnām pacel plecus uz augšu (pret ausīm), turi 2–3 sekundes un lēnām nolaid.", reps:"10x", series:"2", break:"20 sek", difficulty:"Viegla", media:{type:"youtube", id:"xJHTZzy0aC0"} },
        { title:"Plaukstu iesildīšana (wrist warm-up)", description:"Lēnas apļveida kustības plaukstām + pirkstu izstiepšana/savilkšana.", reps:"60 sek", series:"1", break:"—", difficulty:"Viegla", media:{type:"youtube", id:"Ma6DqtRUZPk"} },
        { title:"Pēdu cilāšana sēdus (seated heel raises)", description:"Pacel papēžus augšā, nolaid. Tad pacel pirkstgalus (papēži uz grīdas).", reps:"12x + 12x", series:"2", break:"20 sek", difficulty:"Viegla", media:{type:"youtube", id:"sKexQabmDGM"} },
        { title:"Rokas uz augšu ar elpu", description:"Ieelpojot pacel rokas uz augšu, izelpojot nolaid.", reps:"8x", series:"1", break:"—", difficulty:"Viegla", media:{type:"youtube", id:"ZfMA0YA1IVA"} }
      ]
    },
    2: {
      levelTitle: "Stiprāka slodze (stāvot blakus solam)",
      time: "~12 min",
      items: [
        { title:"Atsēšanās pie krēsla (sit-to-stand)", description:"Lēni pieceļas un apsēžas. Ceļi virs pēdām, mugura taisna.", reps:"8–12x", series:"2", break:"40 sek", difficulty:"Stiprāka", media:{type:"youtube", id:"eutszbtbJM8"} },
        { title:"Atspiešanās pret solu (incline push-up)", description:"Rokas uz sola malas, ķermenis taisns. Lēni nolaid un izspied.", reps:"8–10x", series:"2", break:"45 sek", difficulty:"Stiprāka", media:{type:"youtube", id:"j0q5wD9Lcg0"} },
        { title:"Pacelšanās uz pirkstgaliem (calf raises)", description:"Lēni pacelies uz pirkstgaliem un lēni nolaid.", reps:"12–15x", series:"2", break:"30 sek", difficulty:"Stiprāka", media:{type:"youtube", id:"zqxkSLQzMi4"} },
        { title:"Skrien sēžot (seated march)", description:"Sēžot uz sola malas, maini kājas kā skrienot.", reps:"30 sek", series:"2", break:"30 sek", difficulty:"Stiprāka", media:{type:"youtube", id:"1m72e65YZtM"} },
        { title:"Pietupieni pie sola (squats)", description:"Kājas plecu platumā. Sēdies atpakaļ kā uz krēsla.", reps:"10x", series:"2", break:"45 sek", difficulty:"Stiprāka", media:{type:"youtube", id:"Igc4Lynvng4"} }
      ]
    },
    3: {
      levelTitle: "Nomierinošie vingrinājumi (sēžot pie sola)",
      time: "~8 min",
      items: [
        { title:"Elpošana (4–6 ritms)", description:"Ieelpa 4, izelpa 6. Veic 3–5 ciklus.", reps:"3–5 cikli", series:"1", break:"—", difficulty:"Nomierinoša", media:{type:"youtube", id:"FDikCuovqxk"} },
        { title:"Pirkstu stiepšana", description:"Izplet pirkstus, tad savelc dūrē. Lēni.", reps:"5x", series:"1", break:"—", difficulty:"Nomierinoša", media:{type:"youtube", id:"_YXygIIPdQI"} },
        { title:"Krūšu atvēršana (rokas aiz galvas)", description:"Rokas aiz galvas, elkoņi sānis. Ieelpa — atver krūtis.", reps:"6x", series:"1", break:"—", difficulty:"Nomierinoša", media:{type:"youtube", id:"07XgKcjMm28"} },
        { title:"Pūce pagriež galvu (kakla rotācijas)", description:"Lēni pa labi → uz centru → pa kreisi.", reps:"3x katrā pusē", series:"1", break:"—", difficulty:"Nomierinoša", media:{type:"youtube", id:"NTKDD-eqC1s"} },
        { title:"Acu atpūta (palming)", description:"Sasildi plaukstas un viegli aizsedz acis (nespied).", reps:"20–30 sek", series:"1", break:"—", difficulty:"Nomierinoša", media:{type:"youtube", id:"y7Sl7syOwcw"} }
      ]
    }
  },

  // ===== Module 2 (Strength) =====
  2: {
    1: {
      levelTitle: "Pamata spēks",
      time: "~20 min",
      items: [
        { title:"Sēdus pietupieni pie krēsla", description:"Stāvot krēsla priekšā, lēnām apsēdies un piecelies.", reps:"10x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"eutszbtbJM8"} },
        { title:"Atspiešanās pret sienu", description:"Rokas pret sienu, ķermenis taisns. Saliec rokas un atgriezies.", reps:"10–12x", series:"2", break:"40 sek", difficulty:"Viegla", media:{type:"youtube", id:"YB0egDzsu18"} },
        { title:"Planks uz ceļiem", description:"Balsties uz apakšdelmiem un ceļiem, ķermenis taisns.", reps:"20–30 sek", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"vA0rVxgl2a4"} },
        { title:"Tiltiņš guļus (glute bridge)", description:"Guļot uz muguras, saliec ceļus un pacel gurnus uz augšu.", reps:"10x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"m2Zx-57cSok"} },
        { title:"Roku pacelšana uz augšu", description:"Stāvot, pacel rokas virs galvas un lēnām nolaid.", reps:"12x", series:"2", break:"30 sek", difficulty:"Viegla", media:{type:"youtube", id:"2yjwXTZQDDI"} }
      ]
    },
    2: {
      levelTitle: "Augšdaļa + kodols",
      time: "~25 min",
      items: [
        { title:"Klasiskais planks", description:"Balsties uz apakšdelmiem un pirkstgaliem.", reps:"30 sek", series:"2", break:"45 sek", difficulty:"Grūtāka", media:{type:"youtube", id:"ASdvN_XEl_c"} },
        { title:"Atspiešanās no sola vai galda", description:"Rokas uz sola malas, ķermenis taisns. Nolaid un izspied.", reps:"10x", series:"2", break:"45 sek", difficulty:"Vidēja", media:{type:"youtube", id:"j0q5wD9Lcg0"} },
        { title:"Vēdera preses vingrinājums (crunch)", description:"Guļot uz muguras, pacel plecus no grīdas.", reps:"12x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"Xyd_fa5zoEU"} },
        { title:"Roku un pretējās kājas pacelšana (bird dog)", description:"Stāvot četrrāpus, pacel pretējo roku un kāju.", reps:"10x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"wiFNA3sqjCA"} },
        { title:"Sānu planks", description:"Balsties uz viena elkoņa. Turi pozu.", reps:"15–20 sek katrai", series:"2", break:"40 sek", difficulty:"Grūtāka", media:{type:"youtube", id:"K2VljzCC16g"} }
      ]
    },
    3: {
      levelTitle: "Apakšdaļa",
      time: "~30 min",
      items: [
        { title:"Pietupieni", description:"Kājas plecu platumā, pietupies un piecelies.", reps:"12x", series:"2", break:"50 sek", difficulty:"Vidēja", media:{type:"youtube", id:"aclHkVaku9U"} },
        { title:"Izklupieni uz priekšu", description:"Sper soli uz priekšu un nolaidies ceļos, tad atpakaļ.", reps:"10 katrai", series:"2", break:"50 sek", difficulty:"Vidēja", media:{type:"youtube", id:"QOVaHwm-Q6U"} },
        { title:"Pacelšanās uz pirkstgaliem", description:"Pacel papēžus un lēni nolaid.", reps:"15x", series:"2", break:"40 sek", difficulty:"Viegla", media:{type:"youtube", id:"zqxkSLQzMi4"} },
        { title:"Sienas krēsls (wall sit)", description:"Mugura pret sienu, ceļi 90°. Turi.", reps:"30 sek", series:"2", break:"45 sek", difficulty:"Grūtāka", media:{type:"youtube", id:"y-wV4Venusw"} },
        { title:"Vienas kājas balanss ar pietupienu", description:"Stāvot uz vienas kājas, viegli pietupies un atgriezies.", reps:"8 katrai", series:"2", break:"45 sek", difficulty:"Grūtāka", media:{type:"youtube", id:"wq7bKjQk0U8"} }
      ]
    }
  },

  // ===== Module 3 (Coordination) =====
  3: {
    1: {
      levelTitle: "Pamata līdzsvars",
      time: "~15 min",
      items: [
        { title:"Stāvēšana uz vienas kājas", description:"Rokas uz sāniem. Turi līdzsvaru.", reps:"20 sek katrai", series:"2", break:"30 sek", difficulty:"Viegla", media:{type:"youtube", id:"s7bN9d0fS2E"} },
        { title:"Papēdis pie pirkstgala (tandem walk)", description:"Ej taisnā līnijā, liekot papēdi pie pirkstgala.", reps:"10 soļi", series:"2", break:"30 sek", difficulty:"Viegla", media:{type:"youtube", id:"t4B8p6X8bJk"} },
        { title:"Roku apļošana", description:"Veic apļus ar rokām uz priekšu un atpakaļ.", reps:"10x", series:"2", break:"20 sek", difficulty:"Viegla", media:{type:"youtube", id:"-VQfEw8QyqM"} },
        { title:"Kāju pacelšana sēdus", description:"Sēžot pacel vienu kāju un turi 5 sekundes.", reps:"10x", series:"2", break:"30 sek", difficulty:"Viegla", media:{type:"youtube", id:"kWJm9vYwGv4"} },
        { title:"Balanss ar aizvērtām acīm", description:"Stāvot uz vienas kājas, aizver acis (drošībā).", reps:"10 sek", series:"2", break:"30 sek", difficulty:"Vidēja", media:{type:"youtube", id:"g7v7h1G9B0w"} }
      ]
    },
    2: {
      levelTitle: "Dinamiskais līdzsvars",
      time: "~20 min",
      items: [
        { title:"Sānu soļi", description:"Veic ātrus soļus pa labi un pa kreisi.", reps:"30 sek", series:"2", break:"30 sek", difficulty:"Vidēja", media:{type:"youtube", id:"y1gqZpJbU5Q"} },
        { title:"Lēciens uz vienas kājas", description:"Mazs lēciens uz vienas kājas.", reps:"10 katrai", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"Z0t8bQk7Jw0"} },
        { title:"Pietupiens ar roku pieskārienu", description:"Pietupies un pieskaries grīdai, tad atpakaļ.", reps:"10x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"Igc4Lynvng4"} },
        { title:"Skrējiens uz vietas", description:"Ātri kustini kājas uz vietas.", reps:"30 sek", series:"2", break:"30 sek", difficulty:"Vidēja", media:{type:"youtube", id:"dL1J7o8Qf0g"} },
        { title:"Lēciens uz priekšu un atpakaļ", description:"Mazs lēciens pāri līnijai uz priekšu/atpakaļ.", reps:"12x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"2pLT-olgUJs"} }
      ]
    },
    3: {
      levelTitle: "Kustību kontrole",
      time: "~25 min",
      items: [
        { title:"Četrrāpus balanss (bird dog)", description:"Pacel pretējo roku un kāju, turi, nolaid.", reps:"10x", series:"2", break:"40 sek", difficulty:"Vidēja", media:{type:"youtube", id:"wiFNA3sqjCA"} },
        { title:"Lēni pietupieni ar rokām uz priekšu", description:"Kontrolēta kustība, mugura taisna.", reps:"10x", series:"2", break:"50 sek", difficulty:"Vidēja", media:{type:"youtube", id:"aclHkVaku9U"} },
        { title:"Lēns gājiens uz pirkstgaliem", description:"Ej uz pirkstgaliem kontrolēti.", reps:"10 soļi", series:"2", break:"30 sek", difficulty:"Viegla", media:{type:"youtube", id:"l7dU6f8o9oE"} },
        { title:"Sānu balanss", description:"Stāvot uz vienas kājas, izstiep otru sānis.", reps:"15 sek", series:"2", break:"30 sek", difficulty:"Vidēja", media:{type:"youtube", id:"s7bN9d0fS2E"} },
        { title:"Rokas un kājas koordinācija", description:"Vienlaikus kustini pretējo roku un kāju ritmiski.", reps:"30 sek", series:"2", break:"30 sek", difficulty:"Vidēja", media:{type:"youtube", id:"dL1J7o8Qf0g"} }
      ]
    }
  },

  4: {}
};

/* ============================
   INIT
============================ */
document.addEventListener('DOMContentLoaded', () => {
  setupMenuNavigation();
  setupAllClicks();

  updateUserInfo();
  renderCharacterSelection();
  updateCharacterDisplay();

  generateScoreTable();
  refreshProgressUI_AllModules();
  updatePageTitle();
});

/* ============================
   NAV HELPERS
============================ */
function showPage(pageId) {
  appState.currentPage = pageId;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(pageId);
  if (el) el.classList.add('active');
  updatePageTitle();
}

function setActiveMenu(pageId) {
  document.querySelectorAll('.menu-item').forEach(mi => mi.classList.remove('active'));
  const active = document.querySelector(`.menu-item[data-page="${pageId}"]`);
  if (active) active.classList.add('active');
}

function setupMenuNavigation() {
  const menu = document.getElementById('sidebarMenu');
  if (!menu) return;

  menu.addEventListener('click', (e) => {
    const link = e.target.closest('.menu-item');
    if (!link) return;
    e.preventDefault();

    const pageId = link.getAttribute('data-page');
    if (!pageId) return;

    showPage(pageId);
    setActiveMenu(pageId);
  });
}

/* ============================
   GLOBAL CLICK WIRING
============================ */
function setupAllClicks() {
  // Buttons with data-goto
  document.body.addEventListener('click', (e) => {
    const btnGoto = e.target.closest('[data-goto]');
    if (btnGoto) {
      const dest = btnGoto.getAttribute('data-goto');
      if (dest) {
        showPage(dest);
        // set menu active only for real menu pages
        if (document.querySelector(`.menu-item[data-page="${dest}"]`)) setActiveMenu(dest);
      }
    }
  });

  // Cards that open a page
  document.body.addEventListener('click', (e) => {
    const cardPage = e.target.closest('.card[data-page], .module-card[data-page]');
    if (cardPage) {
      const dest = cardPage.getAttribute('data-page');
      if (dest) {
        showPage(dest);
        if (document.querySelector(`.menu-item[data-page="${dest}"]`)) setActiveMenu(dest);
      }
    }
  });

  // Open module
  document.body.addEventListener('click', (e) => {
    const openMod = e.target.closest('[data-open-module]');
    if (!openMod) return;

    const moduleId = parseInt(openMod.getAttribute('data-open-module'), 10);
    if (!moduleId) return;
    openModule(moduleId);
  });

  // Clothing select
  document.body.addEventListener('click', (e) => {
    const item = e.target.closest('.clothing-item');
    if (!item) return;

    const category = item.closest('.clothing-category');
    if (!category) return;

    category.querySelectorAll('.clothing-item').forEach(i => i.classList.remove('selected'));
    item.classList.add('selected');
  });

  // Save outfit
  const saveOutfitBtn = document.getElementById('saveOutfitBtn');
  if (saveOutfitBtn) {
    saveOutfitBtn.addEventListener('click', () => alert('Apģerbs ir saglabāts!'));
  }

  // Save character
  const saveCharacterBtn = document.getElementById('saveCharacterBtn');
  if (saveCharacterBtn) {
    saveCharacterBtn.addEventListener('click', () => alert(`Personāžs "${characters[appState.selectedCharacter].name}" ir saglabāts!`));
  }

  // Articles
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('.article-card[data-article]');
    if (!a) return;
    const id = a.getAttribute('data-article');
    alert(`Tiek atvērts raksts: ${id}`);
  });

  // Classes
  document.body.addEventListener('click', (e) => {
    const c = e.target.closest('.class-card[data-class]');
    if (!c) return;
    const className = c.getAttribute('data-class');
    alert(`${className} rezultātu tabula tiks parādīta šeit`);
    showPage('score-table');
    setActiveMenu('score-table');
  });

  // Profile buttons
  const saveProfileBtn = document.getElementById('saveProfileBtn');
  const cancelProfileBtn = document.getElementById('cancelProfileBtn');
  if (saveProfileBtn) saveProfileBtn.addEventListener('click', () => alert('Profila izmaiņas ir saglabātas!'));
  if (cancelProfileBtn) cancelProfileBtn.addEventListener('click', () => {
    if (confirm('Vai tiešām vēlaties atcelt izmaiņas?')) {
      showPage('home');
      setActiveMenu('home');
    }
  });

  // Exercise nav buttons
  const prevBtn = document.getElementById('prev-exercise-btn');
  const nextBtn = document.getElementById('next-exercise-btn');
  const startBtn = document.getElementById('start-exercise-btn');

  if (prevBtn) prevBtn.addEventListener('click', prevExercise);
  if (nextBtn) nextBtn.addEventListener('click', nextExercise);
  if (startBtn) startBtn.addEventListener('click', startExercise);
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
  const titles = {
    1: "Fiziskā sagatavotība",
    2: "Spēka attīstība",
    3: "Koordinācija",
    4: "Kompleksās prasmes"
  };
  const desc = {
    1: "Fizioterapeitiskie vingrinājumi: viegla slodze → aktīvāka slodze → nomierinoša atjaunošanās",
    2: "Spēka un izturības vingrinājumi muskuļu attīstībai",
    3: "Līdzsvars un kustību kontrole sarežģītās situācijās",
    4: "Integrēti vingrinājumu kompleksi pilnīgai sagatavotībai"
  };

  const titleEl = document.getElementById('module-detail-title');
  const descEl  = document.getElementById('module-detail-description');

  if (titleEl) titleEl.innerHTML = `<i class="fas fa-dumbbell"></i> Modulis ${appState.currentModule}: ${titles[appState.currentModule] || ""}`;
  if (descEl)  descEl.textContent = desc[appState.currentModule] || "";
}

function generateLevelsGrid() {
  const grid = document.getElementById('levelsGrid');
  if (!grid) return;

  const moduleData = exercises[appState.currentModule];
  const levelIds = moduleData ? Object.keys(moduleData).map(n => parseInt(n,10)).sort((a,b)=>a-b) : [];

  if (!levelIds.length) {
    grid.innerHTML = `
      <div class="level-card">
        <div class="level-number">Nav datu</div>
        <div class="level-name">Šis modulis vēl nav aizpildīts.</div>
        <div class="level-info"><span><i class="fas fa-info-circle"></i> Info</span><span><i class="far fa-clock"></i> —</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:0%; background:#95a5a6;"></div></div>
      </div>
    `;
    return;
  }

  grid.innerHTML = levelIds.map(lvl => {
    const data = exercises[appState.currentModule][lvl];
    const total = data.items.length;
    const done  = countCompletedInLevel(appState.currentModule, lvl);
    const pct   = Math.round((done / total) * 100);

    const barColor =
      (appState.currentModule === 1) ? ((lvl===1) ? "#3498db" : (lvl===2) ? "#1c8ed6" : "#2ecc71") :
      (appState.currentModule === 2) ? "#2ecc71" :
      "#e74c3c";

    return `
      <div class="level-card" data-open-level="${lvl}">
        <div class="level-number">${lvl}. Līmenis</div>
        <div class="level-name">${data.levelTitle}</div>
        <div class="level-info">
          <span><i class="fas fa-layer-group"></i> ${titlesShort(appState.currentModule)}</span>
          <span><i class="far fa-clock"></i> ${data.time}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${pct}%; background:${barColor};"></div>
        </div>
        <div style="margin-top:10px; opacity:.9; font-size:12px;">Izpildīts: <b>${done}/${total}</b></div>
      </div>
    `;
  }).join('');

  // click levels
  grid.querySelectorAll('[data-open-level]').forEach(card => {
    card.addEventListener('click', () => {
      const lvl = parseInt(card.getAttribute('data-open-level'), 10);
      openLevel(lvl);
    });
  });
}

function titlesShort(m) {
  if (m===1) return "Fiziskā sagatavotība";
  if (m===2) return "Spēka attīstība";
  if (m===3) return "Koordinācija";
  return "Modulis";
}

/* ============================
   LEVEL DETAIL UI
============================ */
function updateLevelDetail() {
  const levelData = exercises[appState.currentModule]?.[appState.currentLevel];
  if (!levelData) return;

  const item = getCurrentExercise();

  const titleEl = document.getElementById('level-detail-title');
  if (titleEl) titleEl.innerHTML = `<i class="fas fa-dumbbell"></i> Līmenis ${appState.currentLevel}: ${levelData.levelTitle}`;

  const exTitle = document.getElementById('exercise-title');
  if (exTitle) exTitle.textContent = `${appState.currentExercise}. ${item.title}`;

  const sub = document.getElementById('exercise-subtitle');
  if (sub) sub.textContent = `Modulis ${appState.currentModule}: ${titlesShort(appState.currentModule)} • Laiks: ${levelData.time}`;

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
   MEDIA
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

  if (thumb) {
    thumb.src = `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`;
    thumb.onerror = () => setMediaFallback(true);
  }
  if (yt) {
    yt.src = `https://www.youtube-nocookie.com/embed/${media.id}?rel=0&modestbranding=1&playsinline=1`;
  }
}

/* ============================
   EXERCISE DATA UPDATE
============================ */
function updateExerciseData() {
  const item = getCurrentExercise();
  const levelData = exercises[appState.currentModule]?.[appState.currentLevel];
  const total = levelData?.items?.length || 0;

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

  const progress = total ? ((appState.currentExercise - 1) / total) * 100 : 0;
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
    refreshProgressUI_AllModules();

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

  }, 1200);
}

/* ============================
   PROGRESS (Module 1-3 total=15)
============================ */
function countCompletedInLevel(m, l) {
  const total = exercises[m]?.[l]?.items?.length || 0;
  let done = 0;
  for (let e = 1; e <= total; e++) {
    if (appState.completed.has(keyFor(m, l, e))) done++;
  }
  return done;
}

function countCompletedInModule(m) {
  const moduleData = exercises[m];
  if (!moduleData) return 0;
  let done = 0;
  Object.keys(moduleData).forEach(l => {
    done += countCompletedInLevel(m, parseInt(l,10));
  });
  return done;
}

function setCheck(id, checked) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('checked', !!checked);
}

function refreshProgressUI_AllModules() {
  // module 1
  refreshModuleProgress(1, 'module1ProgressText', 'module1ProgressFill', 'module1ProgressFill2', 'module1Badge', 'module1StatusModules');
  // module 2
  refreshModuleProgress(2, 'module2ProgressText', 'module2ProgressFill', 'module2ProgressFill2', 'module2Badge', 'module2StatusModules');
  // module 3
  refreshModuleProgress(3, 'module3ProgressText', 'module3ProgressFill', 'module3ProgressFill2', 'module3Badge', 'module3StatusModules');

  // level checks home list
  setCheck('m1l1Check', countCompletedInLevel(1,1) === 5);
  setCheck('m1l2Check', countCompletedInLevel(1,2) === 5);
  setCheck('m1l3Check', countCompletedInLevel(1,3) === 5);

  setCheck('m2l1Check', countCompletedInLevel(2,1) === 5);
  setCheck('m2l2Check', countCompletedInLevel(2,2) === 5);
  setCheck('m2l3Check', countCompletedInLevel(2,3) === 5);

  setCheck('m3l1Check', countCompletedInLevel(3,1) === 5);
  setCheck('m3l2Check', countCompletedInLevel(3,2) === 5);
  setCheck('m3l3Check', countCompletedInLevel(3,3) === 5);

  // if on module-detail - refresh bars
  if (appState.currentPage === 'module-detail') generateLevelsGrid();
}

function refreshModuleProgress(m, textId, fillId1, fillId2, badgeId, statusId) {
  const done = countCompletedInModule(m);
  const total = 15;
  const pct = Math.round((done / total) * 100);

  const t = document.getElementById(textId);
  const f1 = document.getElementById(fillId1);
  const f2 = document.getElementById(fillId2);
  const b = document.getElementById(badgeId);
  const s = document.getElementById(statusId);

  if (t) t.textContent = `${done}/${total} izpildīts`;
  if (f1) f1.style.width = `${pct}%`;
  if (f2) f2.style.width = `${pct}%`;
  if (b) b.textContent = `${done}/${total}`;
  if (s) s.textContent = `${done}/${total}`;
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
      <div class="character-card ${selected}" data-character="${id}">
        <div class="character-imgwrap">
          <img alt="${c.name}" loading="eager" decoding="async" src="${c.img}"/>
        </div>
        <div class="character-name">${c.name}</div>
        <div class="character-description">${c.description}</div>
        <button class="btn ${btnClass} character-select-btn" type="button">${btnText}</button>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('.character-card[data-character]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-character');
      if (id) selectCharacter(id);
    });
  });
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
