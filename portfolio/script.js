// ===== EDIT DATA ANDA DI SINI =====
// Kosongkan jika belum ada. Gunakan URL lengkap (https://...)
const CONTACT = { email: "", github: "", instagram: "", linkedin: "" };

// level: isi 0-100 hanya jika sudah Anda konfirmasi; null = tidak ditampilkan
const SKILLS = [
  ["HTML & CSS", "filetype-html", null],
  ["JavaScript", "filetype-js", null],
  ["Bootstrap 5", "bootstrap", null],
  ["Web Development", "code-slash", null],
  ["UI/UX Design", "palette", null],
  ["System Analysis", "diagram-3", null],
  ["Database Management", "database", null],
  ["Problem Solving", "puzzle", null]
];

// Sesuaikan status dan fitur dengan kondisi proyek yang sebenarnya
const PROJECTS = [
  { title: "Kasir Event", img: "kasir", status: "Development",
    desc: "Aplikasi kasir berbasis web untuk membantu transaksi penjualan, pengelolaan produk, dan laporan penjualan pada stand acara.",
    features: ["Transaksi penjualan", "Pengelolaan produk", "Laporan penjualan"],
    tech: "HTML, CSS, JavaScript, dan platform pengembangan terkait" },
  { title: "ANIVERSE", img: "aniverse", status: "Project Concept",
    desc: "Konsep platform anime untuk menemukan tontonan dan berinteraksi dengan komunitas.",
    features: ["Pencarian anime", "Daftar tontonan", "Kalender anime", "Komunitas"] },
  { title: "AGORA", img: "agora", status: "Project Concept",
    desc: "Konsep ekosistem digital modular untuk menghubungkan berbagai kebutuhan bisnis.",
    features: ["Modul POS", "Modul CRM", "Modul Finance", "Modul HR"] },
  { title: "NEXORA", img: "nexora", status: "Project Concept",
    desc: "Konsep marketplace jasa digital yang mempertemukan freelancer dengan pengguna layanan.",
    features: ["Katalog jasa", "Profil freelancer", "Pemesanan layanan"] },
  { title: "Hotel Management System", img: "hotel", status: "Project Concept",
    desc: "Konsep sistem informasi manajemen hotel untuk mendukung operasional hotel.",
    features: ["Pengelolaan reservasi", "Check-in dan check-out", "Operasional hotel"] }
];
// ==================================

const $ = s => document.querySelector(s);
const all = s => document.querySelectorAll(s);

$("#skillList").innerHTML = SKILLS.map(([name, icon, level]) => `
  <div class="col-12 col-sm-6 col-lg-3 reveal"><div class="tile p-4">
    <i class="bi bi-${icon}" aria-hidden="true"></i><h3 class="h6 mt-3 mb-0">${name}</h3>
    ${level == null ? "" : `<div class="progress mt-3" style="height:6px"><div class="progress-bar" style="width:${level}%;background:#a855f7"></div></div><small>${level}%</small>`}
  </div></div>`).join("");

$("#projectList").innerHTML = PROJECTS.map((p, i) => `
  <div class="col-md-6 col-lg-4 reveal"><article class="tile d-flex flex-column">
    <img src="assets/${p.img}.jpg" alt="Gambar referensi untuk ${p.title}">
    <div class="p-4 d-flex flex-column flex-grow-1 align-items-start">
      <span class="status">${p.status}</span><h3 class="h5 mt-2">${p.title}</h3>
      <p class="muted">${p.desc}</p>
      <p class="small">Teknologi: ${p.tech || "belum ditentukan"}</p>
      <button class="btn btn-ghost mt-auto" data-i="${i}">View Details</button>
    </div></article></div>`).join("");

$("#projectList").addEventListener("click", e => {
  const b = e.target.closest("[data-i]");
  if (!b) return;
  const p = PROJECTS[b.dataset.i];
  $("#mTitle").textContent = p.title;
  $("#mStatus").textContent = p.status;
  $("#mDesc").textContent = p.desc;
  $("#mFeatures").innerHTML = p.features.map(f => `<li>${f}</li>`).join("");
  $("#mTech").textContent = "Teknologi: " + (p.tech || "belum ditentukan");
  bootstrap.Modal.getOrCreateInstance($("#projectModal")).show();
});

// Ikon sosial: redup dan memberi keterangan jika link belum diisi
const links = [["github","GitHub"],["instagram","Instagram"],["linkedin","LinkedIn"],["email","Email"]];
all(".socials").forEach(box => links.forEach(([key, label]) => {
  const a = document.createElement("a");
  const value = CONTACT[key];
  a.innerHTML = `<i class="bi bi-${key === "email" ? "envelope" : key}"></i>`;
  a.setAttribute("aria-label", label);
  if (value) {
    a.href = key === "email" ? "mailto:" + value : value;
    if (key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
  } else {
    a.href = "#contact"; a.className = "off"; a.title = label + " belum ditambahkan";
    a.onclick = e => { e.preventDefault(); alert(a.title); };
  }
  box.appendChild(a);
}));
if (CONTACT.email) $("#emailText").textContent = CONTACT.email;

// Validasi form
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target, status = $("#formStatus");
  all("#contactForm .form-control").forEach(f => f.value = f.value.trim());
  form.classList.add("was-validated");
  if (!form.checkValidity()) { status.textContent = "Periksa kolom yang ditandai."; return; }
  if (!CONTACT.email) {
    status.textContent = "Data valid, tetapi pesan belum terkirim karena layanan email belum terhubung.";
    return;
  }
  const body = `${$("#message").value}\n\nDari: ${$("#name").value} (${$("#email").value})`;
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent($("#subject").value)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Membuka aplikasi email. Tekan kirim di sana untuk mengirim pesan.";
});

// Animasi scroll
document.documentElement.classList.add("js");
const io = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
}), { threshold: .1 });
all(".reveal").forEach(el => io.observe(el));

// Navigasi aktif + tombol ke atas
function onScroll() {
  let current = "home";
  all("main section").forEach(s => { if (s.getBoundingClientRect().top <= 150) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  all(".nav-link").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("#toTop").classList.toggle("show", scrollY > 500);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Tutup menu mobile setelah memilih
all(".nav-link").forEach(a => a.addEventListener("click", () => {
  if ($("#menu").classList.contains("show")) bootstrap.Collapse.getOrCreateInstance($("#menu")).hide();
}));
$("#year").textContent = new Date().getFullYear();
