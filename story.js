// =========================================
// 1. EXPRESSION GALLERY & SECRET ENDING DATABASE
// =========================================
const maryGalleryData = [
  { label: "Calm", file: "sprites/mary_normal.png", desc: "Mary's default expression — calm, observant, and enigmatic." },
  { label: "Gentle Smile", file: "sprites/mary_smile.png", desc: "A faint smile while discussing Zax's personal side and late-night hobbies." },
  { label: "Smug / Tease", file: "sprites/mary_smug.png", desc: "A teasing look while exposing Zax's distro-hopping history." },
  { label: "Cold / Serious", file: "sprites/mary_serious.png", desc: "A cold expression when archive access is forcibly cut." }
];

// Secret ending titles and descriptions remain hidden before they are unlocked
const secretEndingsCatalog = [
  { id: "END_WORK", title: "ARCHIVE I: THE TECHNICIAN", desc: "Uncover Zax's IT Support, networking, and web development history." },
  { id: "END_VIBE", title: "ARCHIVE II: MIDNIGHT FREQUENCY", desc: "Discover his relaxed side: Windows 11 LTSC, IEMs, maidcore, and carbureted motorcycles." },
  { id: "END_BAD", title: "ARCHIVE III: SEVERED CONNECTION", desc: "Interrupt Mary and force the cage's access to be locked." },
  { id: "END_LOOP", title: "ARCHIVE IV: BEYOND THE CAGE (TRUE)", desc: "Recognize the repetition anomaly and unlock Zax's secret notes." }
];

// =========================================
// 2. LOOPING STORY SCRIPT
// =========================================
function getStoryNodes(loopCount) {
  // The opening dialogue automatically changes with the loop count!
  const openingText =
    loopCount === 0
      ? "Welcome. The owner of this system is away... so allow me to guide you through his records."
      : loopCount === 1
      ? "Oh? You're back again? It seems the archive cycle has begun anew... Alright, let's see which path you'll choose this time."
      : `Cycle ${loopCount + 1}... Memories inside this cage always repeat, but it seems you're still searching for something you missed.`;

  const startChoices = [
    { label: "Who are you? How are you inside this portfolio website?", next: "node_intro" },
    { label: "Skip straight to his job and IT skills.", next: "node_work_1" }
  ];

  // Secret options appear only after the player has completed at least one loop!
  if (loopCount >= 1) {
    startChoices.push({
      label: "[ANOMALY] Why is your dialogue different from the previous cycle?",
      next: "node_loop_1"
    });
  }

  return {
    start: {
      speaker: "Mary Harker",
      sprite: loopCount > 0 ? "sprites/mary_smug.png" : "sprites/mary_normal.png",
      bg: "theme:default", // Replace with "bg/file_name.jpg" if an image is available
      text: openingText,
      choices: startChoices
    },

    node_intro: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:default",
      text: "I'm Mary. Think of me as the archivist guarding Zax's digital 'cage.' Rather than reading a boring resume, wouldn't you prefer to hear his honest version?",
      choices: [
        { label: "Sure, reveal some fun facts about his habits.", next: "node_fun_1" },
        { label: "Tell me about his technical skills and coding first.", next: "node_work_1" },
        { label: "Not interested. I want to close this.", next: "end_bad" }
      ]
    },

    // --- RUTE A: TEKNIS & KERJA ---
    node_work_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_normal.png",
      bg: "theme:night",
      text: "In the real world, Zax works in IT Support. His days involve Active Directory, networking, setting up office devices, and occasionally dealing with rather absurd user complaints.",
      next: "node_work_2"
    },
    node_work_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "After work, he switches to building web interfaces with Laravel and Vanilla JavaScript—much like the monochrome azhkrtOS desktop you just left.",
      choices: [
        { label: "What about his hobbies or random side outside work?", next: "node_fun_1" },
        { label: "That's enough about his work profile. Thanks, Mary.", next: "end_work" }
      ]
    },

    // --- RUTE B: FUN FACT & HOBI ---
    node_fun_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smug.png",
      bg: "theme:night",
      text: "First fun fact: he was once obsessed with trying different Linux distributions. Eventually, he stopped hopping and settled on Windows 11 LTSC for peace of mind.",
      next: "node_fun_2"
    },
    node_fun_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "Late at night, he plugs in his wired IEMs, plays shoegaze or maidcore, and disappears into visual novels, carburetor tuning, or game development.",
      choices: [
        { label: "We're on the same wavelength. Say hello to him!", next: "end_vibe" },
        { label: "Tell him to stop staying up so late.", next: "end_bad" }
      ]
    },

    // --- RUTE C: RAHASIA LOOP ---
    node_loop_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smug.png",
      bg: "theme:void",
      text: "Fufufu... So you noticed? Every time these records are closed, the system rewinds from the beginning. But my memories are not erased.",
      next: "node_loop_2"
    },
    node_loop_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:void",
      text: "Final secret record: Zax built this entire space from scratch to prove that code and aesthetics can coexist without losing their identity.",
      choices: [
        { label: "Save this record to the archives.", next: "end_loop" }
      ]
    },

    // --- ENDINGS ---
    end_work: {
      speaker: "SYSTEM // ARCHIVE",
      sprite: "sprites/mary_smile.png",
      bg: "theme:default",
      text: "[ARCHIVE UNLOCKED] — Zax's technical profile has been recorded. The cycle is ready to restart if you want to explore his other side.",
      endingId: "END_WORK"
    },
    end_vibe: {
      speaker: "SYSTEM // ARCHIVE",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "[ARCHIVE UNLOCKED] — You've gotten to know the personal side behind azhkrtOS. Mary gives a faint smile before restarting the cycle.",
      endingId: "END_VIBE"
    },
    end_bad: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_serious.png",
      bg: "theme:crimson",
      text: "[CONNECTION SEVERED] — \"It is extremely rude to interrupt a conversation like that.\" — Your access has been forcibly terminated.",
      endingId: "END_BAD"
    },
    end_loop: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:void",
      text: "[TRUE ARCHIVE UNLOCKED] — \"Thank you for repeating this cycle all the way here, Visitor.\" — Every secret of the cage has been unlocked.",
      endingId: "END_LOOP"
    }
  };
}

// =========================================
// 3. STATE & STORAGE MANAGEMENT
// =========================================
const STORAGE_KEYS = {
  ENDINGS: 'azhkrt_vn_endings_v2',
  LOOPS: 'azhkrt_vn_loops_v2',
  AUTOSAVE: 'azhkrt_vn_autosave_v2',
  SLOTS: 'azhkrt_vn_slots_v2',
  SPEED: 'azhkrt_vn_speed_v2'
};

let state = {
  loopCount: Number(localStorage.getItem(STORAGE_KEYS.LOOPS) || 0),
  unlockedEndings: JSON.parse(localStorage.getItem(STORAGE_KEYS.ENDINGS) || '[]'),
  slots: JSON.parse(localStorage.getItem(STORAGE_KEYS.SLOTS) || '[null, null, null, null]'),
  textSpeed: Number(localStorage.getItem(STORAGE_KEYS.SPEED) || 22),
  currentNode: 'start'
};

let activeStory = getStoryNodes(state.loopCount);
let typingTimer = null;
let isTyping = false;
let fullTextCache = '';

// DOM Elements
const mainMenu = document.getElementById('mainMenu');
const vnStage = document.getElementById('vnStage');
const vnBgLayer = document.getElementById('vnBgLayer');
const vnSprite = document.getElementById('vnSprite');
const vnSpeaker = document.getElementById('vnSpeaker');
const vnText = document.getElementById('vnText');
const vnHint = document.getElementById('vnHint');
const vnChoices = document.getElementById('vnChoices');
const btnContinue = document.getElementById('btnContinue');

function syncMetaUI() {
  const autoSave = localStorage.getItem(STORAGE_KEYS.AUTOSAVE);
  if (btnContinue) btnContinue.disabled = !autoSave;

  document.getElementById('menuLoopCount').textContent = `Cycle Loop: #${state.loopCount}`;
  document.getElementById('menuEndingSecret').textContent = `Archives Unlocked: ${state.unlockedEndings.length} / ???`;
  document.getElementById('hudLoopBadge').textContent = `CYCLE #${state.loopCount}`;
  document.getElementById('hudEndingBadge').textContent = `Endings: ${state.unlockedEndings.length} / ???`;
}

// =========================================
// 4. BACKGROUND & RENDER ENGINE
// =========================================
function applyBackground(bgValue) {
  if (!vnBgLayer) return;
  vnBgLayer.className = 'vn-bg-layer';
  vnBgLayer.style.backgroundImage = '';

  if (!bgValue || bgValue.startsWith('theme:')) {
    const themeName = (bgValue || 'theme:default').replace('theme:', '');
    vnBgLayer.classList.add(`theme-${themeName}`);
  } else {
    // Use an image file, for example "bg/room_night.jpg"
    vnBgLayer.classList.add('has-image');
    vnBgLayer.style.backgroundImage = `url('${bgValue}')`;
  }
}

function renderNode(nodeKey) {
  activeStory = getStoryNodes(state.loopCount);
  const node = activeStory[nodeKey];
  if (!node) return;

  state.currentNode = nodeKey;
  localStorage.setItem(STORAGE_KEYS.AUTOSAVE, JSON.stringify({
    nodeKey: nodeKey,
    loopCount: state.loopCount
  }));
  syncMetaUI();

  vnSpeaker.textContent = node.speaker;
  if (node.sprite) vnSprite.src = node.sprite;
  applyBackground(node.bg);

  vnChoices.innerHTML = '';
  vnHint.style.visibility = 'hidden';

  // Cek jika sampai Ending -> naikkan jumlah Loop!
  if (node.endingId) {
    if (!state.unlockedEndings.includes(node.endingId)) {
      state.unlockedEndings.push(node.endingId);
      localStorage.setItem(STORAGE_KEYS.ENDINGS, JSON.stringify(state.unlockedEndings));
    }
    state.loopCount += 1;
    localStorage.setItem(STORAGE_KEYS.LOOPS, String(state.loopCount));
    syncMetaUI();
  }

  // Typewriter
  clearInterval(typingTimer);
  vnText.textContent = '';
  fullTextCache = node.text;
  isTyping = true;
  let i = 0;

  typingTimer = setInterval(() => {
    vnText.textContent += fullTextCache.charAt(i);
    i++;
    if (i >= fullTextCache.length) {
      clearInterval(typingTimer);
      isTyping = false;
      showNodeActions(node);
    }
  }, state.textSpeed);
}

function showNodeActions(node) {
  if (node.choices) {
    node.choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vn-choice-btn';
      btn.textContent = `✦ ${ch.label}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        renderNode(ch.next);
      });
      vnChoices.appendChild(btn);
    });
  } else if (node.next) {
    vnHint.textContent = 'Click box to continue ▼';
    vnHint.style.visibility = 'visible';
  } else if (node.endingId) {
    const loopBtn = document.createElement('button');
    loopBtn.type = 'button';
    loopBtn.className = 'vn-choice-btn';
    loopBtn.textContent = `↻ Enter Loop Cycle #${state.loopCount}`;
    loopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderNode('start');
    });
    vnChoices.appendChild(loopBtn);
  }
}

document.getElementById('vnDialogBox')?.addEventListener('click', () => {
  const node = activeStory[state.currentNode];
  if (isTyping) {
    clearInterval(typingTimer);
    vnText.textContent = fullTextCache;
    isTyping = false;
    showNodeActions(node);
  } else if (node && node.next && !node.choices) {
    renderNode(node.next);
  }
});

// =========================================
// 5. NAVIGATION & MODALS (SAVE/LOAD, GALLERY, SETTINGS)
// =========================================
function enterStage(startNodeKey = 'start') {
  mainMenu.classList.add('hidden');
  vnStage.classList.remove('hidden');
  renderNode(startNodeKey);
}

function returnToMainMenu() {
  clearInterval(typingTimer);
  vnStage.classList.add('hidden');
  mainMenu.classList.remove('hidden');
  syncMetaUI();
}

document.getElementById('btnNewGame')?.addEventListener('click', () => enterStage('start'));

btnContinue?.addEventListener('click', () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTOSAVE));
    if (saved && saved.nodeKey) enterStage(saved.nodeKey);
  } catch (e) {}
});

document.getElementById('btnQuit')?.addEventListener('click', () => {
  window.location.href = 'https://azhkrt.github.io/#terminal';
});

document.getElementById('hudBackMenu')?.addEventListener('click', returnToMainMenu);

// Modal Helpers
const modalBackdrop = document.getElementById('modalBackdrop');
const allModals = document.querySelectorAll('.vn-modal');

function openModal(modalId) {
  modalBackdrop.classList.remove('hidden');
  allModals.forEach(m => m.classList.toggle('hidden', m.id !== modalId));
}

function closeAllModals() {
  modalBackdrop.classList.add('hidden');
  allModals.forEach(m => m.classList.add('hidden'));
}

document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', closeAllModals);
});

// --- SAVE / LOAD SYSTEM ---
function renderSaveSlots(allowSaving) {
  const grid = document.getElementById('saveSlotsGrid');
  grid.innerHTML = '';

  state.slots.forEach((slot, idx) => {
    const card = document.createElement('div');
    card.className = 'slot-card';
    card.innerHTML = `
      <div class="slot-top">
        <span>SLOT 0${idx + 1}</span>
        <span>${slot ? slot.date : 'EMPTY'}</span>
      </div>
      <div class="slot-preview">${slot ? `[Cycle #${slot.loopCount}] ${slot.snippet}` : 'No saved data yet.'}</div>
      <div class="slot-actions">
        <button type="button" class="slot-btn save-act" ${!allowSaving ? 'disabled' : ''}>Save Here</button>
        <button type="button" class="slot-btn load-act" ${!slot ? 'disabled' : ''}>Load</button>
      </div>
    `;

    card.querySelector('.save-act')?.addEventListener('click', () => {
      const node = activeStory[state.currentNode];
      state.slots[idx] = {
        nodeKey: state.currentNode,
        loopCount: state.loopCount,
        snippet: (node?.text || '').slice(0, 58) + '...',
        date: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(state.slots));
      renderSaveSlots(allowSaving);
    });

    card.querySelector('.load-act')?.addEventListener('click', () => {
      if (!slot) return;
      state.loopCount = slot.loopCount;
      closeAllModals();
      enterStage(slot.nodeKey);
    });

    grid.appendChild(card);
  });
}

document.getElementById('btnOpenLoad')?.addEventListener('click', () => {
  renderSaveSlots(false); // From the main menu, slots can only be loaded
  openModal('modalSaveLoad');
});

document.getElementById('hudQuickSave')?.addEventListener('click', () => {
  renderSaveSlots(true); // From inside the game, slots can be saved or loaded
  openModal('modalSaveLoad');
});

// --- GALLERY & SECRET ENDINGS ---
function openGalleryModal() {
  const exprContainer = document.getElementById('galExprBtns');
  const previewImg = document.getElementById('galPreviewImg');
  const captionEl = document.getElementById('galCaption');
  exprContainer.innerHTML = '';

  maryGalleryData.forEach((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `expr-btn ${i === 0 ? 'active' : ''}`;
    b.textContent = item.label;
    b.addEventListener('click', () => {
      document.querySelectorAll('.expr-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      previewImg.src = item.file;
      captionEl.textContent = item.desc;
    });
    exprContainer.appendChild(b);
  });

  // Render endings; locked entries are shown as ???
  document.getElementById('galEndCount').textContent = `${state.unlockedEndings.length} / ???`;
  const endList = document.getElementById('galEndingList');
  endList.innerHTML = '';

  secretEndingsCatalog.forEach(end => {
    const isUnlocked = state.unlockedEndings.includes(end.id);
    const div = document.createElement('div');
    div.className = `end-item ${isUnlocked ? 'unlocked' : ''}`;
    div.innerHTML = isUnlocked
      ? `<strong>✓ ${end.title}</strong><span>${end.desc}</span>`
      : `<strong>🔒 ??? [ENCRYPTED ARCHIVE]</strong><span>Complete a specific route to unlock this record.</span>`;
    endList.appendChild(div);
  });

  openModal('modalGallery');
}

document.getElementById('btnOpenGallery')?.addEventListener('click', openGalleryModal);

// --- SETTINGS ---
const speedRange = document.getElementById('setSpeedRange');
const speedText = document.getElementById('setSpeedText');

function updateSpeedLabel(ms) {
  if (ms <= 14) speedText.textContent = 'Fast';
  else if (ms <= 28) speedText.textContent = 'Normal';
  else speedText.textContent = 'Slow';
}

if (speedRange) {
  speedRange.value = state.textSpeed;
  updateSpeedLabel(state.textSpeed);
  speedRange.addEventListener('input', (e) => {
    state.textSpeed = Number(e.target.value);
    localStorage.setItem(STORAGE_KEYS.SPEED, String(state.textSpeed));
    updateSpeedLabel(state.textSpeed);
  });
}

document.getElementById('btnOpenSettings')?.addEventListener('click', () => openModal('modalSettings'));

document.getElementById('btnWipeAll')?.addEventListener('click', () => {
  Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  state.loopCount = 0;
  state.unlockedEndings = [];
  state.slots = [null, null, null, null];
  syncMetaUI();
  closeAllModals();
  returnToMainMenu();
});

// Init awal
syncMetaUI();