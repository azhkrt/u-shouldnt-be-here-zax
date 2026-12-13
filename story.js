// =========================================
// 1. DATABASE GALERI EKSPRESI & SECRET ENDINGS
// =========================================
const maryGalleryData = [
  { label: "Calm", file: "sprites/mary_normal.png", desc: "Ekspresi default Mary — tenang, observatif, dan penuh teka-teki." },
  { label: "Gentle Smile", file: "sprites/mary_smile.png", desc: "Senyum tipis saat membahas sisi personal dan hobi tengah malam Zax." },
  { label: "Smug / Tease", file: "sprites/mary_smug.png", desc: "Tatapan menyindir saat membongkar riwayat distro-hopping Zax." },
  { label: "Cold / Serious", file: "sprites/mary_serious.png", desc: "Ekspresi dingin saat akses arsip diputus paksa." }
];

// Daftar ending dirahasiakan judul & deskripsinya sebelum dibuka
const secretEndingsCatalog = [
  { id: "END_WORK", title: "ARCHIVE I: THE TECHNICIAN", desc: "Membongkar rekam jejak IT Support, jaringan, dan web development Zax." },
  { id: "END_VIBE", title: "ARCHIVE II: MIDNIGHT FREQUENCY", desc: "Menemukan sisi santai: Windows 11 LTSC, IEM, maidcore, dan motor karbu." },
  { id: "END_BAD", title: "ARCHIVE III: SEVERED CONNECTION", desc: "Memotong pembicaraan Mary dan membuat akses sangkar dikunci paksa." },
  { id: "END_LOOP", title: "ARCHIVE IV: BEYOND THE CAGE (TRUE)", desc: "Menyadari anomali siklus pengulangan dan membuka kunci catatan rahasia Zax." }
];

// =========================================
// 2. NASKAH CERITA LOOPING (SINGKAT & PADAT)
// =========================================
function getStoryNodes(loopCount) {
  // Dialog pembuka otomatis berubah mengikuti jumlah loop!
  const openingText =
    loopCount === 0
      ? "Selamat datang. Pemilik sistem ini sedang tidak berada di tempat... Jadi, biar saya yang memandu Anda melihat catatan tentang dirinya."
      : loopCount === 1
      ? "Oh? Anda kembali lagi? Sepertinya siklus arsip baru saja terulang... Baiklah, mari kita lihat jalur mana yang akan Anda pilih kali ini."
      : `Siklus ke-${loopCount + 1}... Ingatan di dalam sangkar ini memang selalu berulang, tapi sepertinya Anda masih mencari sesuatu yang terlewat.`;

  const startChoices = [
    { label: "Siapa lu? Kok bisa ada di dalam web portofolio ini?", next: "node_intro" },
    { label: "Langsung spill kerjaan & skill IT dia aja.", next: "node_work_1" }
  ];

  // Opsi rahasia cuma muncul kalau pemain sudah pernah namatin minimal 1 loop!
  if (loopCount >= 1) {
    startChoices.push({
      label: "[ANOMALY] Kenapa dialog lu berubah dari siklus sebelumnya?",
      next: "node_loop_1"
    });
  }

  return {
    start: {
      speaker: "Mary Harker",
      sprite: loopCount > 0 ? "sprites/mary_smug.png" : "sprites/mary_normal.png",
      bg: "theme:default", // Ganti jadi "bg/nama_file.jpg" kalau sudah ada gambar
      text: openingText,
      choices: startChoices
    },

    node_intro: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:default",
      text: "Saya Mary. Anggap saja arsiparis yang menjaga 'sangkar' digital milik Zax. Daripada membaca daftar CV yang membosankan, bukankah lebih menarik mendengar versi jujurnya?",
      choices: [
        { label: "Boleh, bongkar fun fact soal kebiasaan dia.", next: "node_fun_1" },
        { label: "Ceritain soal skill teknis dan ngodingnya dulu.", next: "node_work_1" },
        { label: "Nggak minat ah, gw mau close aja.", next: "end_bad" }
      ]
    },

    // --- RUTE A: TEKNIS & KERJA ---
    node_work_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_normal.png",
      bg: "theme:night",
      text: "Di dunia nyata, Zax bekerja sebagai IT Support. Kesehariannya berkutat dengan Active Directory, jaringan, menyiapkan perangkat kantor, hingga keluhan user yang terkadang di luar nalar.",
      next: "node_work_2"
    },
    node_work_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "Pulang kerja, ia beralih merakit antarmuka web menggunakan Laravel dan Vanilla JavaScript—seperti desktop monokrom azhkrtOS yang baru saja Anda tinggalkan.",
      choices: [
        { label: "Terus kalau hobi atau sisi random dia di luar kerja?", next: "node_fun_1" },
        { label: "Cukup jelas soal profil kerjanya. Makasih, Mary.", next: "end_work" }
      ]
    },

    // --- RUTE B: FUN FACT & HOBI ---
    node_fun_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smug.png",
      bg: "theme:night",
      text: "Fakta menarik pertama: dulu ia sempat keranjingan mencoba berbagai distro Linux. Namun akhirnya ia 'tobat' dan memilih menetap di Windows 11 LTSC demi ketenangan batin.",
      next: "node_fun_2"
    },
    node_fun_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "Saat larut malam, ia memasang IEM kabelnya, memutar shoegaze atau maidcore, lalu tenggelam dalam visual novel, oprek mesin skuter karburator, atau bikin game.",
      choices: [
        { label: "Satu frekuensi nih. Salam buat dia!", next: "end_vibe" },
        { label: "Bilangin ke dia, kurang-kurangin begadangnya.", next: "end_bad" }
      ]
    },

    // --- RUTE C: RAHASIA LOOP ---
    node_loop_1: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smug.png",
      bg: "theme:void",
      text: "Fufufu... Jadi Anda sadar? Setiap kali catatan ini ditutup, sistem memutar ulang waktu dari awal. Tapi ingatan saya tidak ikut terhapus.",
      next: "node_loop_2"
    },
    node_loop_2: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:void",
      text: "Catatan rahasia terakhir: Zax membangun seluruh ruang ini dari nol sebagai bukti bahwa kode dan estetika bisa menyatu tanpa kehilangan identitasnya sendiri.",
      choices: [
        { label: "Simpan catatan ini ke arsip.", next: "end_loop" }
      ]
    },

    // --- ENDINGS ---
    end_work: {
      speaker: "SYSTEM // ARCHIVE",
      sprite: "sprites/mary_smile.png",
      bg: "theme:default",
      text: "[ARCHIVE UNLOCKED] — Profil teknis Zax telah dicatat. Siklus siap diulang jika Anda ingin mencari sisi lainnya.",
      endingId: "END_WORK"
    },
    end_vibe: {
      speaker: "SYSTEM // ARCHIVE",
      sprite: "sprites/mary_smile.png",
      bg: "theme:night",
      text: "[ARCHIVE UNLOCKED] — Anda telah mengenal sisi personal di balik layar azhkrtOS. Mary tersenyum tipis sebelum memutar ulang siklus.",
      endingId: "END_VIBE"
    },
    end_bad: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_serious.png",
      bg: "theme:crimson",
      text: "[CONNECTION SEVERED] — \"Sungguh tidak sopan memotong pembicaraan seperti itu.\" — Akses Anda diputus paksa.",
      endingId: "END_BAD"
    },
    end_loop: {
      speaker: "Mary Harker",
      sprite: "sprites/mary_smile.png",
      bg: "theme:void",
      text: "[TRUE ARCHIVE UNLOCKED] — \"Terima kasih sudah mengulang siklus ini sampai sejauh ini, Tamu.\" — Seluruh rahasia sangkar telah terbuka.",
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
    // Jika pakai file gambar (contoh: "bg/room_night.jpg")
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
    loopBtn.textContent = `↻ Masuk ke Siklus Loop #${state.loopCount}`;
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
      <div class="slot-preview">${slot ? `[Cycle #${slot.loopCount}] ${slot.snippet}` : 'Belum ada data tersimpan.'}</div>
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
        date: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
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
  renderSaveSlots(false); // Dari Main Menu cuma bisa Load
  openModal('modalSaveLoad');
});

document.getElementById('hudQuickSave')?.addEventListener('click', () => {
  renderSaveSlots(true); // Dari dalam game bisa Save & Load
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

  // Render daftar ending (yang belum kebuka disembunyikan jadi ???)
  document.getElementById('galEndCount').textContent = `${state.unlockedEndings.length} / ???`;
  const endList = document.getElementById('galEndingList');
  endList.innerHTML = '';

  secretEndingsCatalog.forEach(end => {
    const isUnlocked = state.unlockedEndings.includes(end.id);
    const div = document.createElement('div');
    div.className = `end-item ${isUnlocked ? 'unlocked' : ''}`;
    div.innerHTML = isUnlocked
      ? `<strong>✓ ${end.title}</strong><span>${end.desc}</span>`
      : `<strong>🔒 ??? [ENCRYPTED ARCHIVE]</strong><span>Selesaikan rute tertentu untuk membuka catatan ini.</span>`;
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