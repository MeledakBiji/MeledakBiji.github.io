const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

// Theme and navigation
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("bm-theme");
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
if (themeToggle) {
  themeToggle.textContent = root.dataset.theme === "light" ? "☼" : "◐";
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("bm-theme", next);
    themeToggle.textContent = next === "light" ? "☼" : "◐";
  });
}
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  $$(".nav-links a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

// Scroll progress, back-to-top, pointer glow
const progress = $("#scrollProgress");
const backTop = $("#backTop");
function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
  if (backTop) backTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();
if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
const glow = $(".cursor-glow");
if (glow && window.matchMedia("(pointer:fine)").matches && !reduceMotion) {
  window.addEventListener("pointermove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  }, { passive: true });
}

// Reveal sections
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  $$(".reveal").forEach(element => revealObserver.observe(element));
} else {
  $$(".reveal").forEach(element => element.classList.add("visible"));
}

// Hero canvas and tilt
const heroVisual = $("#heroVisual");
const heroCanvas = $("#heroCanvas");
if (heroVisual && window.matchMedia("(pointer:fine)").matches && !reduceMotion) {
  heroVisual.addEventListener("pointermove", event => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroVisual.style.transform = "perspective(900px) rotateY(" + (x * 5) + "deg) rotateX(" + (-y * 5) + "deg)";
  });
  heroVisual.addEventListener("pointerleave", () => { heroVisual.style.transform = ""; });
}
function setupHeroCanvas() {
  if (!heroCanvas) return;
  const ctx = heroCanvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, particles = [];
  function resize() {
    const rect = heroCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    heroCanvas.width = Math.round(width * dpr);
    heroCanvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.min(55, Math.floor(width / 8)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.8 + .4, a: Math.random() * Math.PI * 2,
      speed: (Math.random() * .22 + .04) * (Math.random() < .5 ? -1 : 1)
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.a += p.speed * .015;
      p.x += Math.cos(p.a) * .18;
      p.y += Math.sin(p.a) * .18;
      if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(201,255,61,.7)"; ctx.fill();
    });
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener("resize", resize, { passive: true });
}
setupHeroCanvas();

// Project filters and modal
$$(".filter-button").forEach(button => button.addEventListener("click", () => {
  $$(".filter-button").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  const filter = button.dataset.filter;
  $$(".project-card").forEach(card => card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter));
}));
const projects = {
  website: { category: "WEB DEVELOPMENT", title: "Digital Playground", description: "Website personal sebagai ruang digital untuk mengumpulkan ide, menampilkan eksperimen, dan mendokumentasikan proses kreatif. Versi Creative Chaos mengembangkan ruang ini dengan pengalaman interaktif.", tags: ["HTML", "CSS", "JAVASCRIPT", "INTERACTION"] },
  security: { category: "CYBERSECURITY", title: "Security Playground", description: "Ruang belajar untuk memahami fondasi keamanan digital, jaringan, dan praktik keamanan yang bertanggung jawab melalui materi serta latihan di lingkungan yang diizinkan.", tags: ["NETWORKING", "SECURITY BASICS", "ETHICS"] },
  linux: { category: "LEARNING LOG", title: "Terminal Diaries", description: "Dokumentasi perjalanan belajar Linux dan jaringan: perintah terminal, manajemen file, permission, dan eksplorasi tools.", tags: ["LINUX", "TERMINAL", "WIRESHARK"] }
};
const modal = $("#projectModal");
function openProject(key) {
  const data = projects[key];
  if (!data || !modal) return;
  $("#modalCategory").textContent = data.category;
  $("#modalTitle").textContent = data.title;
  $("#modalDescription").textContent = data.description;
  const tags = $("#modalTags");
  tags.replaceChildren();
  data.tags.forEach(tag => { const span = document.createElement("span"); span.textContent = tag; tags.appendChild(span); });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $("#modalClose").focus();
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
$$(".project-card").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProject(card.dataset.project); }
  });
});
$("#modalClose")?.addEventListener("click", closeModal);
$("#modalBackdrop")?.addEventListener("click", closeModal);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Interactive skill tree
const skillGroups = [
  { id: "linux", title: "LINUX", subtitle: "SYSTEM / CLI", symbol: ">_", color: "#c9ff3d", nodes: [
    { id: "linux-cli", title: "Command Line", status: "learning", desc: "Memahami terminal sebagai antarmuka untuk menjalankan perintah dan bekerja dengan sistem.", tags: ["TERMINAL", "SHELL"] },
    { id: "linux-files", title: "Filesystem", status: "learning", desc: "Mengenali struktur direktori, path absolut dan relatif, serta operasi file dan folder.", tags: ["FILES", "DIRECTORY"] },
    { id: "linux-permissions", title: "Permissions", status: "exploring", desc: "Memahami hak akses file, mode permission, dan prinsip least privilege.", tags: ["CHMOD", "ACCESS"] },
    { id: "linux-users", title: "Users & Groups", status: "exploring", desc: "Mempelajari akun pengguna, grup, kepemilikan file, dan pengelolaan akses.", tags: ["IDENTITY", "GROUPS"] }
  ]},
  { id: "network", title: "NETWORKING", subtitle: "CONNECTIVITY / PROTOCOLS", symbol: "⌁", color: "#748bff", nodes: [
    { id: "net-tcpip", title: "TCP/IP", status: "learning", desc: "Mengenali model jaringan, alamat IP, port, dan bagaimana perangkat bertukar data.", tags: ["IP", "PORTS"] },
    { id: "net-dns", title: "DNS", status: "exploring", desc: "Memahami bagaimana nama domain diterjemahkan menjadi alamat IP.", tags: ["DOMAIN", "RESOLUTION"] },
    { id: "net-http", title: "HTTP / HTTPS", status: "exploring", desc: "Mempelajari request, response, header, status code, dan dasar komunikasi web.", tags: ["WEB", "PROTOCOL"] },
    { id: "net-wireshark", title: "Wireshark", status: "learning", desc: "Membaca metadata dan alur paket pada trafik milik sendiri atau lab yang diizinkan.", tags: ["PACKETS", "ANALYSIS"] }
  ]},
  { id: "web", title: "WEB DEV", subtitle: "DESIGN / BUILD", symbol: "{ }", color: "#ff7048", nodes: [
    { id: "web-html", title: "HTML", status: "learning", desc: "Membangun struktur halaman web dengan elemen semantik dan aksesibilitas.", tags: ["STRUCTURE", "SEMANTICS"] },
    { id: "web-css", title: "CSS", status: "learning", desc: "Mengatur layout, tipografi, responsive design, dan motion pada antarmuka.", tags: ["LAYOUT", "DESIGN"] },
    { id: "web-js", title: "JavaScript", status: "learning", desc: "Menambahkan logika, event, manipulasi DOM, dan interaksi browser.", tags: ["LOGIC", "DOM"] },
    { id: "web-projects", title: "Projects", status: "exploring", desc: "Menggabungkan HTML, CSS, dan JavaScript menjadi eksperimen yang dapat digunakan.", tags: ["BUILD", "ITERATE"] }
  ]},
  { id: "security", title: "CYBERSECURITY", subtitle: "DEFENSE / ETHICS", symbol: "◇", color: "#d59cff", nodes: [
    { id: "sec-basics", title: "Security Basics", status: "learning", desc: "Mengenali prinsip confidentiality, integrity, availability, risiko, dan praktik aman.", tags: ["CIA", "FOUNDATIONS"] },
    { id: "sec-web", title: "Web Security", status: "exploring", desc: "Memahami konsep keamanan aplikasi web dan cara mengurangi risiko pada proyek sendiri.", tags: ["APPLICATION", "DEFENSE"] },
    { id: "sec-privacy", title: "Privacy", status: "learning", desc: "Mempelajari perlindungan data pribadi, autentikasi, dan kebiasaan digital yang aman.", tags: ["DATA", "IDENTITY"] },
    { id: "sec-ethics", title: "Ethics & Scope", status: "practiced", desc: "Menentukan izin, ruang lingkup, dan batas aman sebelum melakukan pengujian keamanan.", tags: ["AUTHORIZATION", "RESPONSIBILITY"] }
  ]}
];
const statusLabels = { learning: "LEARNING", exploring: "EXPLORING", practiced: "PRACTICED" };
const progressKey = "bm-skill-status-v1";
let savedStatuses = {};
try { savedStatuses = JSON.parse(localStorage.getItem(progressKey) || "{}") || {}; } catch (error) { savedStatuses = {}; }
let selectedSkill = null;
let activeSkillFilter = "all";
let skillQuery = "";
const skillMap = $("#skillMap");
const statusSelect = $("#statusSelect");
function allSkills() { return skillGroups.flatMap(group => group.nodes.map(node => ({ ...node, groupId: group.id, groupTitle: group.title, color: group.color }))); }
function getSkill(id) { return allSkills().find(node => node.id === id); }
function getStatus(node) { return savedStatuses[node.id] || node.status; }
function saveStatuses() { localStorage.setItem(progressKey, JSON.stringify(savedStatuses)); }
function renderSkillMap() {
  if (!skillMap) return;
  skillMap.replaceChildren();
  let visibleCount = 0;
  skillGroups.forEach(group => {
    const branch = document.createElement("section");
    branch.className = "skill-branch";
    branch.style.setProperty("--branch-color", group.color);
    const head = document.createElement("div");
    head.className = "branch-head";
    const symbol = document.createElement("span");
    symbol.className = "branch-symbol"; symbol.textContent = group.symbol;
    const heading = document.createElement("div");
    const title = document.createElement("h3"); title.textContent = group.title;
    const subtitle = document.createElement("small"); subtitle.textContent = group.subtitle;
    heading.append(title, subtitle); head.append(symbol, heading);
    const nodes = document.createElement("div"); nodes.className = "branch-nodes";
    group.nodes.forEach(node => {
      const queryMatch = (node.title + " " + node.desc + " " + node.tags.join(" ")).toLowerCase().includes(skillQuery);
      const filterMatch = activeSkillFilter === "all" || activeSkillFilter === group.id;
      if (!queryMatch || !filterMatch) return;
      visibleCount++;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "skill-node" + (selectedSkill === node.id ? " selected" : "");
      button.dataset.skill = node.id;
      button.dataset.status = getStatus(node);
      button.textContent = node.title;
      button.setAttribute("aria-pressed", String(selectedSkill === node.id));
      button.addEventListener("click", () => selectSkill(node.id));
      nodes.appendChild(button);
    });
    if (nodes.children.length) { branch.append(head, nodes); skillMap.appendChild(branch); }
  });
  if (!visibleCount) {
    const empty = document.createElement("p"); empty.className = "skill-empty"; empty.textContent = "NO NODE FOUND — coba kata kunci lain."; skillMap.appendChild(empty);
  }
  $("#nodeCount").textContent = visibleCount + " / 16 NODES";
}
function selectSkill(id) {
  const node = getSkill(id);
  if (!node) return;
  selectedSkill = id;
  $("#detailId").textContent = node.groupId.toUpperCase() + " / " + node.id.toUpperCase();
  $("#detailCategory").textContent = node.groupTitle + " / " + statusLabels[getStatus(node)];
  $("#detailTitle").textContent = node.title;
  $("#detailDescription").textContent = node.desc;
  $("#detailOrb").textContent = node.groupId === "linux" ? ">_" : node.groupId === "network" ? "⌁" : node.groupId === "web" ? "{ }" : "◇";
  $("#detailOrb").style.borderColor = node.color;
  $("#detailOrb").style.color = node.color;
  const tags = $("#detailTags"); tags.replaceChildren();
  node.tags.forEach(tag => { const span = document.createElement("span"); span.textContent = tag; tags.appendChild(span); });
  statusSelect.disabled = false;
  statusSelect.value = getStatus(node);
  renderSkillMap();
}
renderSkillMap();
$("#skillSearch")?.addEventListener("input", event => {
  skillQuery = event.target.value.trim().toLowerCase();
  renderSkillMap();
});
$$(".skill-filter").forEach(button => button.addEventListener("click", () => {
  activeSkillFilter = button.dataset.skillFilter;
  $$(".skill-filter").forEach(item => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
  });
  renderSkillMap();
}));
statusSelect?.addEventListener("change", () => {
  if (!selectedSkill) return;
  savedStatuses[selectedSkill] = statusSelect.value;
  saveStatuses();
  selectSkill(selectedSkill);
  showToast("Status pembelajaran berhasil disimpan di browser ini.");
});
$("#resetProgress")?.addEventListener("click", () => {
  if (!window.confirm("Reset semua status skill ke nilai awal?")) return;
  savedStatuses = {};
  localStorage.removeItem(progressKey);
  if (selectedSkill) selectSkill(selectedSkill);
  else renderSkillMap();
  showToast("Progress lokal direset.");
});

// Chaos Engine canvas
const chaosCanvas = $("#chaosCanvas");
if (chaosCanvas) {
  const ctx = chaosCanvas.getContext("2d");
  let particles = [];
  let cw = 0, ch = 0, raf = 0;
  function resizeChaos() {
    const rect = chaosCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = rect.width; ch = rect.height;
    chaosCanvas.width = Math.round(cw * dpr);
    chaosCanvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawChaos();
  }
  function burst(x, y, amount = 34) {
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.2 + .4;
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, size: Math.random() * 2.8 + .7, hue: Math.random() });
    }
    if (particles.length > 450) particles.splice(0, particles.length - 450);
  }
  function drawChaos() {
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    particles = particles.filter(p => p.life > .02);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy *= .985; p.life *= .986;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = p.hue < .55 ? "rgba(201,255,61," + p.life + ")" : p.hue < .8 ? "rgba(116,139,255," + p.life + ")" : "rgba(255,112,72," + p.life + ")";
      ctx.fill();
    });
    if (!reduceMotion && particles.length) raf = requestAnimationFrame(drawChaos);
    else raf = 0;
  }
  function animateChaos() { if (!raf && !reduceMotion) raf = requestAnimationFrame(drawChaos); else drawChaos(); }
  function canvasPoint(event) {
    const rect = chaosCanvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  chaosCanvas.addEventListener("pointerdown", event => { const point = canvasPoint(event); burst(point.x, point.y, 26); animateChaos(); });
  chaosCanvas.addEventListener("pointermove", event => {
    if (event.buttons !== 1) return;
    const point = canvasPoint(event); burst(point.x, point.y, 3); animateChaos();
  });
  $("#chaosBurst")?.addEventListener("click", () => { burst(cw / 2, ch / 2, 90); animateChaos(); });
  $("#chaosClear")?.addEventListener("click", () => { particles = []; cancelAnimationFrame(raf); raf = 0; drawChaos(); });
  window.addEventListener("resize", resizeChaos, { passive: true });
  resizeChaos();
}

// Safe simulated terminal
const terminalOutput = $("#terminalOutput");
const terminalInput = $("#terminalInput");
function terminalWrite(text, className) {
  const line = document.createElement("p");
  if (className) line.className = className;
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
const terminalCommands = {
  help: "Perintah: help, about, skills, projects, journey, clear, date",
  about: "Biji Meledak adalah experimental digital playground. Curiosity creates chaos.",
  skills: "Cabang: Linux, Networking, Web Development, Cybersecurity. Buka bagian Skill Tree untuk menjelajah.",
  projects: "Eksperimen: Digital Playground, Security Playground, Terminal Diaries.",
  journey: "Foundations -> Exploration -> Building. Progress over perfection.",
  date: "Tanggal lokal browser: " + new Date().toLocaleDateString("id-ID"),
  clear: ""
};
$("#terminalForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  terminalWrite("$ " + command);
  if (command === "clear") terminalOutput.replaceChildren();
  else if (Object.prototype.hasOwnProperty.call(terminalCommands, command)) terminalWrite(terminalCommands[command]);
  else terminalWrite("Perintah tidak dikenal. Ketik help untuk daftar perintah.");
  terminalInput.value = "";
});

// Knowledge challenge
const challenges = [
  { question: "Apa fungsi DNS pada jaringan?", options: ["Mengenkripsi seluruh trafik", "Menerjemahkan nama domain ke alamat IP", "Menyimpan file website"], answer: 1, explanation: "Benar. DNS membantu menemukan alamat IP berdasarkan nama domain." },
  { question: "Perintah Linux untuk melihat direktori saat ini adalah...", options: ["pwd", "mkdir", "touch"], answer: 0, explanation: "Benar. pwd menampilkan working directory saat ini." },
  { question: "Apa arti HTTPS pada sebuah situs?", options: ["Situs pasti bebas risiko", "Koneksi menggunakan enkripsi TLS", "Website tidak menyimpan data"], answer: 1, explanation: "Benar. HTTPS melindungi koneksi dengan TLS, tetapi bukan jaminan bahwa semua isi situs aman." }
];
let challengeIndex = 0;
function renderChallenge() {
  const challenge = challenges[challengeIndex];
  $("#challengeQuestion").textContent = challenge.question;
  $(".challenge-count").textContent = "CHALLENGE " + String(challengeIndex + 1).padStart(2, "0") + " / " + String(challenges.length).padStart(2, "0");
  $("#challengeFeedback").textContent = "";
  $("#nextChallenge").hidden = true;
  const options = $("#challengeOptions"); options.replaceChildren();
  challenge.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = option;
    button.addEventListener("click", () => {
      $$("#challengeOptions button").forEach((item, itemIndex) => {
        item.disabled = true;
        if (itemIndex === challenge.answer) item.classList.add("correct");
        else if (item === button) item.classList.add("incorrect");
      });
      $("#challengeFeedback").textContent = index === challenge.answer ? challenge.explanation : "Belum tepat. " + challenge.explanation;
      $("#nextChallenge").hidden = false;
      $("#nextChallenge").textContent = challengeIndex === challenges.length - 1 ? "RESTART CHALLENGES ↺" : "NEXT QUESTION ↗";
    });
    options.appendChild(button);
  });
}
renderChallenge();
$("#nextChallenge")?.addEventListener("click", () => {
  challengeIndex = (challengeIndex + 1) % challenges.length;
  renderChallenge();
});

// Timeline accordion
$$(".timeline-item").forEach(button => button.addEventListener("click", () => {
  const detail = button.nextElementSibling;
  const willOpen = !detail.classList.contains("open");
  $$(".timeline-item").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-expanded", "false");
    item.nextElementSibling.classList.remove("open");
    item.querySelector("small").textContent = item.querySelector("small").textContent.replace("−", "＋");
  });
  if (willOpen) {
    button.classList.add("active");
    button.setAttribute("aria-expanded", "true");
    detail.classList.add("open");
    button.querySelector("small").textContent = button.querySelector("small").textContent.replace("＋", "−");
  }
}));

$("#year").textContent = new Date().getFullYear();
console.log("%c BIJI MELEDAK® ", "background:#c9ff3d;color:#090a08;padding:8px;font-weight:bold");
console.log("Creative Chaos / Curiosity creates chaos.");
