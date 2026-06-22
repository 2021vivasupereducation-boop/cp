const pets = [
  { name: "Naga Zamrud", icon: "🐉", level: 12, xp: "320 / 500 XP", attack: 85, defense: 78, hp: 120, wisdom: 90, rarity: "Legendary" },
  { name: "Garuda Emas", icon: "🦅", level: 10, xp: "480 / 480 XP", attack: 82, defense: 70, hp: 104, wisdom: 84, rarity: "Epic" },
  { name: "Harimau Permata", icon: "🐅", level: 8, xp: "180 / 300 XP", attack: 76, defense: 80, hp: 112, wisdom: 69, rarity: "Rare" },
  { name: "Qilin Angin", icon: "🦌", level: 7, xp: "150 / 250 XP", attack: 68, defense: 71, hp: 98, wisdom: 86, rarity: "Rare" },
  { name: "Penyu Kristal", icon: "🐢", level: 6, xp: "120 / 200 XP", attack: 45, defense: 92, hp: 140, wisdom: 74, rarity: "Rare" },
  { name: "Rusa Cahaya", icon: "🦌", level: 5, xp: "90 / 150 XP", attack: 58, defense: 62, hp: 84, wisdom: 88, rarity: "Epic" },
  { name: "Phoenix Nyala", icon: "🔥", level: 4, xp: "60 / 100 XP", attack: 91, defense: 55, hp: 88, wisdom: 77, rarity: "Legendary" },
  { name: "Kirin Awan", icon: "🐲", level: 3, xp: "40 / 60 XP", attack: 61, defense: 65, hp: 80, wisdom: 72, rarity: "Rare" },
  { name: "Singa Langit", icon: "🦁", level: 2, xp: "20 / 40 XP", attack: 70, defense: 58, hp: 76, wisdom: 64, rarity: "Common" },
  { name: "Kura Intan", icon: "💎", level: 1, xp: "10 / 30 XP", attack: 38, defense: 84, hp: 110, wisdom: 55, rarity: "Common" },
];

const leaderboards = {
  class: [
    ["Nur Alya", "2,450", "🥇"],
    ["Aiman Hakimi", "2,120", "🥈"],
    ["Danish Irfan", "1,980", "🥉"],
    ["Sara Qistina", "1,450", "4"],
    ["Hakim Danish", "1,250", "5"],
  ],
  school: [
    ["1 Bestari", "12,900", "🥇"],
    ["1 Amanah", "11,620", "🥈"],
    ["1 Cekal", "10,480", "🥉"],
    ["1 Dinamik", "9,770", "4"],
    ["1 Efektif", "8,940", "5"],
  ],
};

const questions = [
  {
    question: "Apakah maksud Zaman Prasejarah?",
    answers: [
      { text: "Zaman selepas Kesultanan Melayu Melaka", correct: false },
      { text: "Zaman sebelum manusia mengenal tulisan", correct: true },
      { text: "Zaman penjajahan British", correct: false },
      { text: "Zaman pembentukan Malaysia", correct: false },
    ],
  },
  {
    question: "Antara berikut, yang manakah peralatan masyarakat Paleolitik?",
    answers: [
      { text: "Kompas magnetik", correct: false },
      { text: "Mesin cetak", correct: false },
      { text: "Batu repihan kasar", correct: true },
      { text: "Kapal wap", correct: false },
    ],
  },
  {
    question: "Mengapakah manusia prasejarah tinggal berhampiran sungai?",
    answers: [
      { text: "Untuk membina istana batu", correct: false },
      { text: "Untuk menggunakan telefon", correct: false },
      { text: "Supaya dekat dengan pasar raya", correct: false },
      { text: "Mudah mendapat air dan makanan", correct: true },
    ],
  },
  {
    question: "Apakah aktiviti utama masyarakat Zaman Neolitik?",
    answers: [
      { text: "Bercucuk tanam dan menternak", correct: true },
      { text: "Melombong petroleum", correct: false },
      { text: "Membina landasan kereta api", correct: false },
      { text: "Menjalankan perdagangan saham", correct: false },
    ],
  },
  {
    question: "Bukti sejarah prasejarah biasanya ditemui melalui...",
    answers: [
      { text: "Siaran radio", correct: false },
      { text: "Tiket kapal terbang", correct: false },
      { text: "Akaun media sosial", correct: false },
      { text: "Artifak, fosil dan lukisan gua", correct: true },
    ],
  },
  {
    question: "Apakah contoh petempatan awal manusia prasejarah?",
    answers: [
      { text: "Gua dan kawasan berhampiran sungai", correct: true },
      { text: "Lapangan terbang antarabangsa", correct: false },
      { text: "Bangunan pejabat moden", correct: false },
      { text: "Stesen kereta api elektrik", correct: false },
    ],
  },
  {
    question: "Zaman Logam dikaitkan dengan penggunaan bahan seperti...",
    answers: [
      { text: "Plastik dan getah sintetik", correct: false },
      { text: "Gangsa dan besi", correct: true },
      { text: "Kertas dan dakwat", correct: false },
      { text: "Kaca dan simen moden", correct: false },
    ],
  },
  {
    question: "Apakah fungsi lukisan gua kepada ahli sejarah?",
    answers: [
      { text: "Menjadi bukti cara hidup masyarakat prasejarah", correct: true },
      { text: "Membuktikan kewujudan telefon pintar", correct: false },
      { text: "Menunjukkan peta jalan raya moden", correct: false },
      { text: "Merekod keputusan peperiksaan sekolah", correct: false },
    ],
  },
  {
    question: "Masyarakat prasejarah awal biasanya mendapatkan makanan melalui...",
    answers: [
      { text: "Membeli makanan dalam talian", correct: false },
      { text: "Memburu binatang dan mengumpul hasil hutan", correct: true },
      { text: "Mengimport makanan dari luar negara", correct: false },
      { text: "Menggunakan mesin automatik", correct: false },
    ],
  },
  {
    question: "Mengapakah penemuan fosil penting dalam kajian sejarah?",
    answers: [
      { text: "Fosil memberi bukti tentang hidupan dan manusia lampau", correct: true },
      { text: "Fosil ialah mata wang rasmi kerajaan", correct: false },
      { text: "Fosil digunakan sebagai alat komunikasi moden", correct: false },
      { text: "Fosil hanya digunakan untuk menghias rumah", correct: false },
    ],
  },
];

const starterPetIndexes = [0, 1, 2, 3, 4, 5, 6, 7];

const chaptersByForm = {
  F1: ["Bab 1: Mengenali Sejarah", "Bab 2: Zaman Prasejarah", "Bab 3: Zaman Air Batu", "Bab 4: Tamadun Dunia"],
  F2: ["Bab 1: Kerajaan Alam Melayu", "Bab 2: Sistem Pemerintahan", "Bab 3: Sosiobudaya Alam Melayu", "Bab 4: Agama dan Kepercayaan"],
  F3: ["Bab 1: Kedatangan Kuasa Barat", "Bab 2: Pentadbiran Negeri-negeri Selat", "Bab 3: Pentadbiran Negeri Melayu", "Bab 4: Tindak Balas Masyarakat"],
  F4: ["Bab 1: Warisan Negara Bangsa", "Bab 2: Kebangkitan Nasionalisme", "Bab 3: Konflik Dunia", "Bab 4: Era Peralihan Kuasa"],
  F5: ["Bab 1: Kedaulatan Negara", "Bab 2: Perlembagaan Persekutuan", "Bab 3: Raja Berperlembagaan", "Bab 4: Sistem Persekutuan"],
};

function makeQuestionSet(rows) {
  return rows.map(([question, correct, ...wrong]) => ({
    question,
    answers: [
      { text: correct, correct: true },
      ...wrong.map((text) => ({ text, correct: false })),
    ],
  }));
}

const questionBank = {
  F1: questions,
  F2: makeQuestionSet([
    ["Apakah maksud Alam Melayu?", "Kawasan yang mempunyai persamaan bahasa, budaya dan sejarah Melayu", "Kawasan benua Eropah", "Wilayah padang pasir Afrika", "Negara moden tanpa warisan"],
    ["Kerajaan Funan terkenal sebagai kerajaan awal yang maju kerana...", "Kedudukannya strategik untuk perdagangan", "Menggunakan kereta api elektrik", "Menguasai teknologi satelit", "Mempunyai bangunan pencakar langit"],
    ["Apakah peranan raja dalam kerajaan Alam Melayu?", "Menjadi ketua pemerintah dan lambang kedaulatan", "Mengurus akaun media sosial", "Menjadi pemandu kapal terbang", "Menjalankan pilihan raya moden"],
    ["Apakah contoh kegiatan ekonomi masyarakat Alam Melayu?", "Pertanian, perdagangan dan hasil hutan", "Perbankan digital sahaja", "Pembuatan telefon pintar", "Perlombongan angkasa"],
    ["Apakah bukti hubungan luar kerajaan Alam Melayu?", "Penemuan catatan asing dan artifak perdagangan", "Kad pengenalan moden", "Sijil peperiksaan", "Papan iklan elektronik"],
    ["Apakah fungsi pelabuhan entrepot?", "Mengumpul dan mengedarkan barang dagangan", "Menjadi tempat permainan video", "Menyimpan salji", "Membina jalan raya bertingkat"],
    ["Agama Hindu dan Buddha tersebar di Alam Melayu melalui...", "Perdagangan dan hubungan budaya", "Siaran televisyen moden", "Telefon bimbit", "Kapal selam nuklear"],
    ["Apakah maksud sistem beraja?", "Pemerintahan yang diketuai oleh raja", "Pentadbiran yang diketuai robot", "Sistem tanpa pemimpin", "Pemerintahan syarikat swasta"],
    ["Mengapakah sungai penting kepada kerajaan awal?", "Menjadi laluan pengangkutan dan sumber kehidupan", "Tempat memandu kereta api", "Sumber elektrik solar sahaja", "Tempat membeli tiket wayang"],
    ["Apakah kesan perdagangan kepada kerajaan Alam Melayu?", "Meningkatkan kemakmuran dan hubungan luar", "Menghapuskan semua budaya", "Menghentikan pertanian", "Menjadikan masyarakat tidak berhubung"],
  ]),
  F3: makeQuestionSet([
    ["Mengapakah kuasa Barat berminat datang ke negara kita?", "Mendapatkan bahan mentah dan pasaran", "Mencari salji sepanjang tahun", "Membina taman tema sahaja", "Mengelakkan perdagangan"],
    ["Apakah contoh kuasa Barat yang datang ke Tanah Melayu?", "British", "Inca", "Maya", "Aztec"],
    ["Apakah maksud imperialisme?", "Dasar meluaskan kuasa terhadap negara lain", "Aktiviti mengumpul setem", "Sistem menanam padi", "Pertandingan sukan sekolah"],
    ["Negeri-negeri Selat terdiri daripada...", "Pulau Pinang, Melaka dan Singapura", "Perlis, Kedah dan Kelantan", "Sabah, Sarawak dan Labuan sahaja", "Johor, Pahang dan Terengganu"],
    ["Apakah kesan pentadbiran Barat terhadap masyarakat tempatan?", "Perubahan sistem pentadbiran dan ekonomi", "Tiada perubahan langsung", "Semua sungai hilang", "Masyarakat berhenti berniaga"],
    ["Mengapakah masyarakat tempatan menentang penjajah?", "Mempertahankan hak, adat dan kedaulatan", "Tidak suka belajar sejarah", "Mahukan lebih banyak cukai", "Menolak makanan tempatan"],
    ["Apakah maksud Residen British?", "Pegawai British yang menasihati pemerintah negeri", "Ketua pasukan bola sepak", "Guru kelas moden", "Pengawal taman permainan"],
    ["Apakah bahan mentah penting di Tanah Melayu?", "Bijih timah dan getah", "Salji dan arang batu Antartika", "Emas digital", "Kapas dari bulan"],
    ["Apakah contoh tindak balas masyarakat tempatan?", "Penentangan tokoh tempatan terhadap campur tangan Barat", "Mengadakan konsert moden", "Membina lebuh raya", "Membuka pusat membeli-belah"],
    ["Apakah nilai yang boleh dipelajari daripada perjuangan tokoh tempatan?", "Keberanian dan cinta akan negara", "Mudah berputus asa", "Tidak menghormati masyarakat", "Mengabaikan tanggungjawab"],
  ]),
  F4: makeQuestionSet([
    ["Apakah maksud negara bangsa?", "Negara yang mempunyai rakyat, wilayah, kerajaan dan kedaulatan", "Kumpulan permainan dalam talian", "Syarikat antarabangsa", "Pasukan sukan sahaja"],
    ["Apakah ciri warisan Kesultanan Melayu Melaka?", "Sistem pemerintahan beraja dan undang-undang", "Sistem satelit angkasa", "Pilihan raya digital", "Kerajaan tanpa wilayah"],
    ["Nasionalisme bermaksud...", "Perasaan cinta akan bangsa dan negara", "Minat membeli barang luar", "Aktiviti melancong sahaja", "Permainan komputer"],
    ["Apakah faktor kebangkitan nasionalisme?", "Kesedaran pendidikan dan pengaruh luar", "Tidak wujud pendidikan", "Masyarakat tidak membaca", "Tiada komunikasi langsung"],
    ["Perang Dunia Pertama berlaku pada tahun...", "1914 hingga 1918", "1945 hingga 1957", "2001 hingga 2005", "1800 hingga 1801"],
    ["Apakah kesan pendudukan Jepun di negara kita?", "Membangkitkan kesedaran politik masyarakat", "Menghapuskan semua semangat kebangsaan", "Menjadikan semua negeri kosong", "Menghentikan sejarah"],
    ["Malayan Union diperkenalkan oleh...", "British", "Portugis", "Belanda", "Siam"],
    ["Mengapakah orang Melayu menentang Malayan Union?", "Mengancam kedudukan raja dan hak orang Melayu", "Terlalu banyak cuti sekolah", "Tidak ada kaitan dengan politik", "Kerana cuaca panas"],
    ["UMNO ditubuhkan untuk...", "Menyatukan orang Melayu menentang Malayan Union", "Membina pusat membeli-belah", "Mengurus pertandingan nyanyian", "Menjual hasil hutan"],
    ["Apakah nilai penting dalam perjuangan kemerdekaan?", "Perpaduan dan kebijaksanaan", "Mementingkan diri", "Tidak bekerjasama", "Mengabaikan keamanan"],
  ]),
  F5: makeQuestionSet([
    ["Apakah maksud kedaulatan?", "Kuasa tertinggi sesebuah negara", "Harga barang di pasar", "Nama mata wang", "Jenis makanan tradisional"],
    ["Apakah ciri negara berdaulat?", "Mempunyai kerajaan, rakyat, wilayah dan pengiktirafan", "Tidak mempunyai rakyat", "Tiada sempadan", "Tidak ada undang-undang"],
    ["Perlembagaan Persekutuan ialah...", "Undang-undang tertinggi negara", "Buku cerita rakyat", "Jadual waktu sekolah", "Senarai makanan kantin"],
    ["Apakah peranan Yang di-Pertuan Agong?", "Ketua Utama Negara", "Ketua kelab permainan", "Pengurus pasar raya", "Pemain bola sepak"],
    ["Apakah maksud Raja Berperlembagaan?", "Raja memerintah mengikut perlembagaan", "Raja memerintah tanpa undang-undang", "Tiada institusi raja", "Sistem syarikat swasta"],
    ["Apakah maksud Demokrasi Berparlimen?", "Rakyat memilih wakil melalui pilihan raya", "Rakyat tidak boleh mengundi", "Kerajaan tanpa parlimen", "Sistem tanpa wakil rakyat"],
    ["Apakah fungsi Parlimen?", "Menggubal undang-undang negara", "Menentukan menu kantin", "Menganjurkan sukan sahaja", "Menjual tiket bas"],
    ["Sistem Persekutuan membahagikan kuasa antara...", "Kerajaan Persekutuan dan Kerajaan Negeri", "Guru dan murid sahaja", "Peniaga dan pelanggan", "Pemain dan jurulatih"],
    ["Apakah kepentingan Rukun Negara?", "Membentuk perpaduan dan jati diri rakyat", "Menggantikan perlembagaan", "Menentukan harga minyak", "Membina bangunan tinggi"],
    ["Apakah tanggungjawab rakyat terhadap negara?", "Mematuhi undang-undang dan menjaga perpaduan", "Mengabaikan keamanan", "Meruntuhkan institusi negara", "Tidak menghormati perlembagaan"],
  ]),
};

const els = {
  loginScreen: document.querySelector("#loginScreen"),
  loginForm: document.querySelector("#loginForm"),
  playerName: document.querySelector("#playerName"),
  playerPhone: document.querySelector("#playerPhone"),
  playerForm: document.querySelector("#playerForm"),
  loginError: document.querySelector("#loginError"),
  gameShell: document.querySelector("#gameShell"),
  profileName: document.querySelector("#profileName"),
  profileForm: document.querySelector("#profileForm"),
  profileAvatar: document.querySelector("#profileAvatar"),
  coins: document.querySelector("#coins"),
  formSelect: document.querySelector("#formSelect"),
  chapter: document.querySelector("#chapter"),
  chapterScope: document.querySelector("#chapterScope"),
  modeGrid: document.querySelector("#modeGrid"),
  startBtn: document.querySelector("#startBtn"),
  petGrid: document.querySelector("#petGrid"),
  guardianName: document.querySelector("#guardianName"),
  attackStat: document.querySelector("#attackStat"),
  defenseStat: document.querySelector("#defenseStat"),
  hpStat: document.querySelector("#hpStat"),
  wisdomStat: document.querySelector("#wisdomStat"),
  guardianLevel: document.querySelector("#guardianLevel"),
  xpText: document.querySelector("#xpText"),
  guardianXp: document.querySelector("#guardianXp"),
  feedBtn: document.querySelector("#feedBtn"),
  trainBtn: document.querySelector("#trainBtn"),
  leaderboardList: document.querySelector("#leaderboardList"),
  classTab: document.querySelector("#classTab"),
  schoolTab: document.querySelector("#schoolTab"),
  quizModal: document.querySelector("#quizModal"),
  closeQuiz: document.querySelector("#closeQuiz"),
  quizMode: document.querySelector("#quizMode"),
  quizProgress: document.querySelector("#quizProgress"),
  questionText: document.querySelector("#questionText"),
  answerGrid: document.querySelector("#answerGrid"),
  nextBtn: document.querySelector("#nextBtn"),
  feedback: document.querySelector("#feedback"),
  timer: document.querySelector("#timer"),
  dailyText: document.querySelector("#dailyText"),
};

const state = {
  player: null,
  coins: 1250,
  selectedForm: "F1",
  selectedMode: "Classic Quiz",
  selectedPet: 0,
  board: "class",
  activeQuestions: [],
  quizIndex: 0,
  score: 0,
  answered: false,
  seconds: 45930,
};

function formatCoins(value) {
  return value.toLocaleString("en-US");
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function randomStarterPet() {
  return starterPetIndexes[Math.floor(Math.random() * starterPetIndexes.length)];
}

function formLabel(form) {
  return `Form ${form.replace("F", "")}`;
}

function updateChapterOptions(form) {
  els.chapterScope.textContent = `(KSSM SEJARAH ${formLabel(form).toUpperCase()})`;
  els.chapter.innerHTML = chaptersByForm[form].map((chapter, index) => `<option ${index === 1 ? "selected" : ""}>${chapter}</option>`).join("");
}

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem("chengpin-highscores")) || [];
  } catch {
    localStorage.removeItem("chengpin-highscores");
    return [];
  }
}

function saveHighScore(score) {
  const scores = getHighScores();
  const existingIndex = scores.findIndex((item) => item.phone === score.phone && item.form === score.form);
  if (existingIndex >= 0) {
    const existing = scores[existingIndex];
    if (score.score > existing.score || (score.score === existing.score && score.coinsEarned > existing.coinsEarned)) {
      scores[existingIndex] = score;
    }
  } else {
    scores.push(score);
  }

  scores.sort((a, b) => b.score - a.score || b.coinsEarned - a.coinsEarned || a.name.localeCompare(b.name));
  localStorage.setItem("chengpin-highscores", JSON.stringify(scores.slice(0, 30)));
}

function showGame(player) {
  state.player = player;
  state.selectedForm = player.form || "F1";
  state.selectedPet = Number.isInteger(player.petIndex) ? player.petIndex : randomStarterPet();
  els.profileName.textContent = player.name;
  els.profileForm.textContent = `${formLabel(state.selectedForm)} Bestari`;
  els.profileAvatar.textContent = getInitials(player.name);
  els.formSelect.value = state.selectedForm;
  updateChapterOptions(state.selectedForm);
  els.loginScreen.classList.add("hidden");
  els.gameShell.classList.remove("locked");
  renderPetGrid();
  renderGuardian();
  renderLeaderboard();
}

function loadSavedPlayer() {
  try {
    const saved = JSON.parse(localStorage.getItem("chengpin-player"));
    if (saved?.name && saved?.phone) {
      if (!saved.form) saved.form = "F1";
      if (!Number.isInteger(saved.petIndex)) saved.petIndex = randomStarterPet();
      localStorage.setItem("chengpin-player", JSON.stringify(saved));
      showGame(saved);
    }
  } catch {
    localStorage.removeItem("chengpin-player");
  }
}

function handleLogin(event) {
  event.preventDefault();
  const name = els.playerName.value.trim();
  const phone = els.playerPhone.value.trim();
  const form = els.playerForm.value;

  if (name.length < 2) {
    els.loginError.textContent = "请输入名字。";
    return;
  }

  if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
    els.loginError.textContent = "请输入正确的电话号码。";
    return;
  }

  const player = { name, phone, form, petIndex: randomStarterPet() };
  localStorage.setItem("chengpin-player", JSON.stringify(player));
  els.loginError.textContent = "";
  showGame(player);
}

function renderPetGrid() {
  els.petGrid.innerHTML = pets
    .map(
      (pet, index) => `
        <button class="pet-card ${index === state.selectedPet ? "active" : ""}" data-pet="${index}" type="button">
          <div class="pet-art">${pet.icon}</div>
          <h3>${pet.name}</h3>
          <p>Level ${pet.level} • ${pet.xp}</p>
        </button>
      `,
    )
    .join("");
}

function renderGuardian() {
  const pet = pets[state.selectedPet];
  els.guardianName.textContent = pet.name;
  els.attackStat.textContent = pet.attack;
  els.defenseStat.textContent = pet.defense;
  els.hpStat.textContent = pet.hp;
  els.wisdomStat.textContent = pet.wisdom;
  els.guardianLevel.textContent = pet.level;
  els.xpText.textContent = pet.xp;
  els.guardianXp.style.width = `${Math.min(92, 28 + pet.level * 3)}%`;
}

function renderLeaderboard() {
  const savedScores = getHighScores();
  const seedScores = [
    { name: "Nur Alya", form: "F1", score: 9, coinsEarned: 540, pet: "Garuda Emas" },
    { name: "Aiman Hakimi", form: "F1", score: 8, coinsEarned: 480, pet: "Naga Zamrud" },
    { name: "Danish Irfan", form: "F2", score: 7, coinsEarned: 420, pet: "Harimau Permata" },
    { name: "Sara Qistina", form: "F3", score: 6, coinsEarned: 360, pet: "Qilin Angin" },
    { name: "Hakim Danish", form: "F4", score: 5, coinsEarned: 300, pet: "Penyu Kristal" },
  ];
  const rows = (savedScores.length ? savedScores : seedScores)
    .filter((row) => state.board === "class" || row.form === state.selectedForm)
    .sort((a, b) => b.score - a.score || b.coinsEarned - a.coinsEarned)
    .slice(0, 5);

  els.leaderboardList.innerHTML = rows
    .map((row, index) => {
      const isMe = row.name === state.player?.name;
      const rankClass = index < 3 ? "rank top" : "rank";
      const rankText = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : String(index + 1);
      return `
        <li class="leader-row ${isMe ? "me" : ""}">
          <span class="${rankClass}">${rankText}</span>
          <span class="face">🏆</span>
          <b>${row.name} · ${row.form}</b>
          <strong>${row.score}/10</strong>
        </li>
      `;
    })
    .join("") || `<li class="leader-row"><span class="rank">-</span><span class="face">🏆</span><b>Belum ada skor</b><strong>0/10</strong></li>`;
}

function updateCoins(delta) {
  state.coins += delta;
  els.coins.textContent = formatCoins(state.coins);
}

function selectMode(button) {
  document.querySelectorAll(".mode-card").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  state.selectedMode = button.dataset.mode;
}

function shuffled(items) {
  return [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function openQuiz() {
  const formQuestions = questionBank[state.selectedForm] || questionBank.F1;
  state.activeQuestions = formQuestions.map((question) => ({
    ...question,
    answers: shuffled(question.answers),
  }));
  state.quizIndex = 0;
  state.score = 0;
  state.answered = false;
  els.quizMode.textContent = state.selectedMode;
  els.quizModal.classList.remove("hidden");
  renderQuestion();
}

function closeQuiz() {
  els.quizModal.classList.add("hidden");
}

function renderQuestion() {
  const current = state.activeQuestions[state.quizIndex];
  state.answered = false;
  els.quizProgress.textContent = `${state.quizIndex + 1} / ${state.activeQuestions.length}`;
  els.questionText.textContent = current.question;
  els.feedback.textContent = "";
  els.nextBtn.disabled = true;
  els.nextBtn.textContent = state.quizIndex === state.activeQuestions.length - 1 ? "Finish" : "Next";
  els.answerGrid.innerHTML = current.answers
    .map((answer, index) => `<button data-answer="${index}" type="button">${String.fromCharCode(65 + index)}. ${answer.text}</button>`)
    .join("");
}

function chooseAnswer(button) {
  if (state.answered) return;
  const current = state.activeQuestions[state.quizIndex];
  const selected = Number(button.dataset.answer);
  const selectedAnswer = current.answers[selected];
  state.answered = true;
  els.nextBtn.disabled = false;
  els.answerGrid.querySelectorAll("button").forEach((answerButton) => {
    const answerIndex = Number(answerButton.dataset.answer);
    if (current.answers[answerIndex].correct) answerButton.classList.add("correct");
    if (answerButton === button && !selectedAnswer.correct) answerButton.classList.add("wrong");
  });

  if (selectedAnswer.correct) {
    state.score += 1;
    updateCoins(60);
    pets[state.selectedPet].wisdom += 1;
    els.feedback.textContent = "Betul! +60 coins dan Wisdom pet meningkat.";
    renderGuardian();
  } else {
    els.feedback.textContent = "Belum tepat. Jawapan hijau ialah pilihan yang betul.";
  }
}

function nextQuestion() {
  if (state.quizIndex < state.activeQuestions.length - 1) {
    state.quizIndex += 1;
    renderQuestion();
    return;
  }

  els.feedback.textContent = `Misi selesai! Skor ${state.score}/${state.activeQuestions.length}.`;
  if (state.player) {
    saveHighScore({
      name: state.player.name,
      phone: state.player.phone,
      form: state.selectedForm,
      score: state.score,
      coinsEarned: state.score * 60,
      pet: pets[state.selectedPet].name,
      date: new Date().toISOString(),
    });
    renderLeaderboard();
  }
  els.nextBtn.disabled = true;
  els.dailyText.textContent = "4 / 5 selesai";
}

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

function tickTimer() {
  state.seconds = Math.max(0, state.seconds - 1);
  els.timer.textContent = formatTime(state.seconds);
}

els.modeGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".mode-card");
  if (button) selectMode(button);
});

els.formSelect.addEventListener("change", () => {
  state.selectedForm = els.formSelect.value;
  updateChapterOptions(state.selectedForm);
  els.profileForm.textContent = `${formLabel(state.selectedForm)} Bestari`;
  if (state.player) {
    state.player.form = state.selectedForm;
    localStorage.setItem("chengpin-player", JSON.stringify(state.player));
  }
  renderLeaderboard();
});

els.petGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".pet-card");
  if (!button) return;
  state.selectedPet = Number(button.dataset.pet);
  renderPetGrid();
  renderGuardian();
});

document.querySelectorAll(".shop-item").forEach((button) => {
  button.addEventListener("click", () => {
    const cost = Number(button.dataset.cost);
    if (state.coins < cost) return;
    updateCoins(-cost);
    pets[state.selectedPet].hp += button.dataset.item === "Daging Premium" ? 20 : 0;
    pets[state.selectedPet].attack += button.dataset.item === "Ramuan Latihan" ? 10 : 0;
    pets[state.selectedPet].level += button.dataset.item === "Buah Tenaga" ? 1 : 0;
    renderGuardian();
  });
});

els.feedBtn.addEventListener("click", () => {
  pets[state.selectedPet].hp += 5;
  updateCoins(-10);
  renderGuardian();
});

els.trainBtn.addEventListener("click", () => {
  pets[state.selectedPet].attack += 3;
  pets[state.selectedPet].defense += 2;
  updateCoins(-15);
  renderGuardian();
});

els.classTab.addEventListener("click", () => {
  state.board = "class";
  els.classTab.classList.add("active");
  els.schoolTab.classList.remove("active");
  renderLeaderboard();
});

els.schoolTab.addEventListener("click", () => {
  state.board = "school";
  els.schoolTab.classList.add("active");
  els.classTab.classList.remove("active");
  renderLeaderboard();
});

els.startBtn.addEventListener("click", openQuiz);
els.closeQuiz.addEventListener("click", closeQuiz);
els.answerGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) chooseAnswer(button);
});
els.nextBtn.addEventListener("click", nextQuestion);
els.loginForm.addEventListener("submit", handleLogin);

renderPetGrid();
renderGuardian();
renderLeaderboard();
loadSavedPlayer();
setInterval(tickTimer, 1000);
