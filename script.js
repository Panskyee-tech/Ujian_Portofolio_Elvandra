// =========================================================
// DATA PORTOFOLIO ELVANDRA SEBASTIANO
// =========================================================
const portfolioData = {
  about: {
    name: "Elvandra Sebastiano",
    role: "Siswa Kelas 11 SMK — Computer & Network Engineering",
    bio: "Saya adalah siswa Kelas 11 di SMK yang mendalami bidang Computer & Network Engineering serta Pengembangan Perangkat Lunak. Saya senang memecahkan masalah teknis mulai dari merancang antarmuka web modern, mengelola database SQL, hingga mengonfigurasi topologi jaringan.",
    photo: "Aboutme.jpeg"
  },
  skills: [
    { name: "HTML5 & CSS3", icon: "🌐", category: "Web Development" },
    { name: "JavaScript (ES6)", icon: "⚡", category: "Web Development" },
    { name: "SQL Database", icon: "🗄️", category: "Database" },
    { name: "Cisco Packet Tracer", icon: "🖧", category: "Networking" },
    { name: "Subnetting & Routing", icon: "🧭", category: "Networking" },
    { name: "Git & GitHub", icon: "🐙", category: "Version Control" },
    { name: "Mikrotik", icon: "📡", category: "Network Administration" }
  ],
  projects: [
    {
      id: "kas-kelas",
      category: "Web Kas Kelas",
      title: "Kas XI TJKT 1 — Tagihan Otomatis WhatsApp",
      description: "Web kas kelas untuk memudahkan bendahara menagih uang kas tanpa perlu berkeliling—cukup sekali klik, pesan tagihan langsung terkirim ke tujuan melalui WhatsApp.",
      image: "github.jpg",
      url: "https://panskyee-tech.github.io/Kas-XI-TJKT-1/",
      badge: "Kas Kelas & WhatsApp"
    },
    {
      id: "cisco",
      category: "Jaringan",
      title: "Konfigurasi Jaringan",
      description: "Perancangan topologi jaringan komputer, pengaturan router dan switch, serta implementasi routing statis dan dinamis.",
      image: "packet-tracer-screenshot.avif",
      badge: "Topologi & Routing"
    },
    {
      id: "kasir",
      category: "Database",
      title: "Pengembangan Web Kasir Digital",
      description: "Pembuatan aplikasi kasir berbasis web yang dilengkapi manajemen data transaksi dan pengelolaan item terstruktur.",
      image: "OIP.jpg",
      badge: "Web & SQL App"
    },
    {
      id: "mikrotik",
      category: "Mikrotik",
      title: "Konfigurasi Jaringan",
      description: "Pembuatan Hotspot, Bandwidth, dan pengaturan router agar terhubung satu sama lain menggunakan Winbox.",
      image: "winbox-min.png",
      badge: "Winbox & Hotspot"
    }
  ],
  contacts: [
    {
      platform: "WhatsApp",
      value: "+628816085812",
      link: "https://wa.me/628816085812",
      icon: "💬"
    },
    {
      platform: "Instagram",
      value: "@vaancong_",
      link: "https://instagram.com/vaancong_",
      icon: "📸"
    },
    {
      platform: "Gmail",
      value: "vanzz.yessir20@gmail.com",
      link: "mailto:vanzz.yessir20@gmail.com",
      icon: "📧"
    },
    {
      platform: "TikTok",
      value: "@paaaantek1945",
      link: "https://www.tiktok.com/@paaaantek1945",
      icon: "🎵"
    }
  ]
};

// =========================================================
// EFEK SUARA HALUS (WEB AUDIO API TANPA FILE EKSTERNAL)
// =========================================================
let soundEnabled = true;
let audioCtx = null;

function playPageSound(type = "flip") {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (type === "enter") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.22);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.26);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  } catch (e) {
    // Abaikan jika browser memblokir audio
  }
}

// =========================================================
// ELEMEN DOM & INISIALISASI
// =========================================================
const welcomeScreen = document.getElementById("welcomeScreen");
const journalScreen = document.getElementById("journalScreen");
const book3dStage = document.getElementById("book3dStage");
const rightPageContainer = document.getElementById("rightPageContainer");
const menuButtons = document.querySelectorAll(".menu-item-btn");
const resetViewBtn = document.getElementById("resetViewBtn");
const journalSearch = document.getElementById("journalSearch");
const soundToggle = document.getElementById("soundToggle");
const backToIntroBtn = document.getElementById("backToIntroBtn");

// Modal Zoom Gambar
const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalBackdrop = document.getElementById("closeModalBackdrop");

let isEntered = false;

function trigger3dBookOpen() {
  if (!book3dStage) return;
  book3dStage.classList.remove("is-opening-3d");
  void book3dStage.offsetWidth;
  book3dStage.classList.add("is-opening-3d");
  setTimeout(() => {
    book3dStage.classList.remove("is-opening-3d");
  }, 1200);
}

// =========================================================
// TRANSISI DARI WELCOME SCREEN KE MENU UTAMA (3D BOOK OPEN)
// =========================================================
function enterJournal() {
  if (isEntered) return;
  isEntered = true;
  playPageSound("enter");

  welcomeScreen.classList.add("fade-out");
  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    journalScreen.classList.remove("hidden");
    backToIntroBtn.classList.remove("hidden");
    renderRightPage("highlights", "", false);
    trigger3dBookOpen();
  }, 240);
}

welcomeScreen.addEventListener("click", enterJournal);
welcomeScreen.addEventListener("keydown", (e) => {
  if (!isEntered && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    enterJournal();
  }
});

document.addEventListener("keydown", (e) => {
  if (!isEntered) {
    enterJournal();
  } else if (e.key === "Escape" && !imageModal.classList.contains("hidden")) {
    closeImageModal();
  }
});

// Klik di area kosong/latar menu utama memutar ulang 3D book open
journalScreen.addEventListener("click", (e) => {
  if (!isEntered) return;
  const clickedInteractive = e.target.closest("button, a, input, .highlight-card, .project-entry-img");
  if (!clickedInteractive) {
    playPageSound("flip");
    trigger3dBookOpen();
  }
});

backToIntroBtn.addEventListener("click", () => {
  playPageSound("flip");
  isEntered = false;
  journalScreen.classList.add("hidden");
  backToIntroBtn.classList.add("hidden");
  welcomeScreen.classList.remove("hidden", "fade-out");
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "🔊" : "🔇";
  if (soundEnabled) playPageSound("flip");
});

// =========================================================
// RENDER KONTEN HALAMAN KANAN BUKU JURNAL
// =========================================================
function renderRightPage(view, searchQuery = "", animateFlip = true) {
  menuButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  resetViewBtn.classList.toggle("active", view === "highlights");

  rightPageContainer.classList.remove("flipping");
  if (animateFlip) {
    void rightPageContainer.offsetHeight;
    rightPageContainer.classList.add("flipping");
  }

  if (view === "highlights") {
    rightPageContainer.innerHTML = `
      <div class="right-header">
        <h2>FINDINGS & HIGHLIGHTS</h2>
        <span>- Karya Unggulan & Keahlian -</span>
      </div>
      <div class="highlights-grid">
        <div class="highlight-card featured" data-goto="projects">
          <span class="highlight-tag">★ Featured Project — Kas XI TJKT 1 ★</span>
          <img src="${portfolioData.projects[0].image}" alt="${portfolioData.projects[0].title}" class="highlight-thumb" />
          <div class="highlight-title">${portfolioData.projects[0].title}</div>
        </div>
        <div class="highlight-card" data-goto="projects">
          <span class="highlight-tag">- Jaringan & Routing -</span>
          <img src="${portfolioData.projects[1].image}" alt="${portfolioData.projects[1].title}" class="highlight-thumb" />
          <div class="highlight-title">${portfolioData.projects[1].title}</div>
        </div>
        <div class="highlight-card" data-goto="projects">
          <span class="highlight-tag">- Web Kasir & Mikrotik -</span>
          <img src="${portfolioData.projects[2].image}" alt="${portfolioData.projects[2].title}" class="highlight-thumb" />
          <div class="highlight-title">${portfolioData.projects[2].title}</div>
        </div>
      </div>
    `;
  } else if (view === "about") {
    rightPageContainer.innerHTML = `
      <div class="right-header">
        <h2>ABOUT ME</h2>
        <span>- Profil Siswa & Minat Teknis -</span>
      </div>
      <div class="about-box">
        <div class="about-photo-frame">
          <img src="${portfolioData.about.photo}" alt="Foto ${portfolioData.about.name}" />
        </div>
        <div class="about-badges">
          <span class="badge-item">Kelas 11 SMK</span>
          <span class="badge-item">Computer & Network Engineering</span>
          <span class="badge-item">Software Development</span>
        </div>
        <p class="about-text">${portfolioData.about.bio}</p>
      </div>
    `;
  } else if (view === "skills") {
    const filteredSkills = portfolioData.skills.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const skillsHTML = filteredSkills.length
      ? filteredSkills
          .map(
            (skill) => `
            <div class="skill-chip">
              <span>${skill.icon}</span>
              <div>
                <div>${skill.name}</div>
                <small style="font-size:0.72rem; color:#5c4636;">${skill.category}</small>
              </div>
            </div>
          `
          )
          .join("")
      : `<p style="text-align:center; grid-column:span 2; color:#5c4636;">Keahlian tidak ditemukan.</p>`;

    rightPageContainer.innerHTML = `
      <div class="right-header">
        <h2>TECH STACK & SKILLS</h2>
        <span>- Kumpulan Teknologi yang Dikuasai -</span>
      </div>
      <div class="skills-list">
        ${skillsHTML}
      </div>
    `;
  } else if (view === "projects") {
    const filteredProjects = portfolioData.projects.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const projectsHTML = filteredProjects.length
      ? filteredProjects
          .map(
            (proj) => `
            <article class="project-entry">
              <img
                src="${proj.image}"
                alt="${proj.title}"
                class="project-entry-img"
                data-zoom-src="${proj.image}"
                data-zoom-caption="${proj.category} — ${proj.title}"
                title="Klik untuk memperbesar gambar"
              />
              <div class="project-entry-body">
                <span class="project-category-pill">${proj.category}</span>
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
                ${
                  proj.url
                    ? `<a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="project-demo-link">Buka Web Kas Kelas &rarr;</a>`
                    : ""
                }
              </div>
            </article>
          `
          )
          .join("")
      : `<p style="text-align:center; color:#5c4636;">Proyek tidak ditemukan.</p>`;

    rightPageContainer.innerHTML = `
      <div class="right-header">
        <h2>PROJECTS ARCHIVE</h2>
        <span>- Klik gambar proyek untuk memperbesar -</span>
      </div>
      <div class="projects-archive-list">
        ${projectsHTML}
      </div>
    `;
  } else if (view === "contact") {
    const contactsHTML = portfolioData.contacts
      .map(
        (c) => `
        <a href="${c.link}" target="_blank" rel="noopener noreferrer" class="contact-row">
          <div>
            <strong>${c.icon} ${c.platform}</strong>
            <span>${c.value}</span>
          </div>
          <span style="font-weight:800; color:#8e2824;">Buka &rarr;</span>
        </a>
      `
      )
      .join("");

    rightPageContainer.innerHTML = `
      <div class="right-header">
        <h2>CONTACT & SOCIALS</h2>
        <span>- Terhubung dengan Elvandra -</span>
      </div>
      <div class="contact-cards">
        ${contactsHTML}
      </div>
    `;
  }
}

// Event Delegation untuk elemen dinamis di halaman kanan
rightPageContainer.addEventListener("click", (e) => {
  const zoomTarget = e.target.closest("[data-zoom-src]");
  if (zoomTarget) {
    openImageModal(zoomTarget.dataset.zoomSrc, zoomTarget.dataset.zoomCaption);
    return;
  }

  const gotoTarget = e.target.closest("[data-goto]");
  if (gotoTarget) {
    playPageSound("flip");
    renderRightPage(gotoTarget.dataset.goto);
  }
});

// Event Listener Tombol Menu Jurnal
menuButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    playPageSound("flip");
    journalSearch.value = "";
    renderRightPage(btn.dataset.view);
  });
});

resetViewBtn.addEventListener("click", () => {
  playPageSound("flip");
  journalSearch.value = "";
  renderRightPage("highlights");
});

// Fitur Pencarian Real-Time
journalSearch.addEventListener("input", (e) => {
  const q = e.target.value.trim();
  if (!q) {
    renderRightPage("highlights");
    return;
  }

  const matchProject = portfolioData.projects.some(
    (p) =>
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.category.toLowerCase().includes(q.toLowerCase()) ||
      p.description.toLowerCase().includes(q.toLowerCase())
  );

  if (matchProject) {
    renderRightPage("projects", q);
  } else {
    renderRightPage("skills", q);
  }
});

// =========================================================
// FUNGSI MODAL ZOOM GAMBAR PROYEK
// =========================================================
function openImageModal(src, caption) {
  playPageSound("flip");
  modalImg.src = src;
  modalCaption.textContent = caption;
  imageModal.classList.remove("hidden");
}

function closeImageModal() {
  imageModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeImageModal);
closeModalBackdrop.addEventListener("click", closeImageModal);
