const dict = {
  "Features": "Fitur",
  "Methodology": "Metodologi",
  "Dashboard": "Dasbor",
  "Get Started": "Mulai Sekarang",
  "Empowering Careers Across Every Field": "Memberdayakan Karir di Setiap Bidang",
  "Work on real projects. Build your career.": "Kerjakan proyek nyata. Bangun karirmu.",
  "Whether you study marketing, economics, design, engineering, or anything in between — access real startup projects, build a verified portfolio, and earn professional validation to jumpstart your career.": "Baik kamu belajar pemasaran, ekonomi, desain, teknik, atau lainnya — akses proyek startup nyata, bangun portofolio terverifikasi, dan dapatkan validasi profesional untuk memulai karirmu.",
  "Explore Projects": "Jelajahi Proyek",
  "Learn More": "Pelajari Lebih Lanjut",
  "Marketing": "Pemasaran",
  "Economics": "Ekonomi",
  "Engineering": "Teknik",
  "Design": "Desain",
  "Business Strategy": "Strategi Bisnis",
  "Data Analytics": "Analisis Data",
  "Preview real-world tasks across every field": "Pratinjau tugas dunia nyata di berbagai bidang",
  "From marketing campaigns to financial analysis — see exactly what you'll work on before you even sign up.": "Dari kampanye pemasaran hingga analisis keuangan — lihat persis apa yang akan kamu kerjakan sebelum mendaftar.",
  "View Details": "Lihat Detail",
  "View All Projects": "Lihat Semua Proyek",
  "Our Philosophy": "Filosofi Kami",
  "Gain real experience across every discipline.": "Dapatkan pengalaman nyata di setiap disiplin ilmu.",
  "Legacy Model": "Model Lama",
  "Pay expensive bootcamps for hypothetical case studies.": "Membayar bootcamp mahal untuk studi kasus hipotetis.",
  "Avyra Model": "Model Avyra",
  "Collaborate with real startups to solve genuine business challenges.": "Berkolaborasi dengan startup nyata untuk memecahkan tantangan bisnis asli.",
  "The Differential": "Pembeda",
  "Genuine Impact. Proven Results.": "Dampak Nyata. Hasil Terbukti.",
  "Community": "Komunitas",
  "Don't just take our word for it": "Jangan percaya begitu saja, dengarkan mereka",
  "\"As a marketing student, I never expected to work on a real product launch. Avyra connected me with a startup that needed a go-to-market strategy, and that project alone got me three interview callbacks.\"": "\"Sebagai mahasiswa jurusan pemasaran, saya tidak pernah membayangkan bisa ikut dalam peluncuran produk nyata. Avyra mempertemukan saya dengan startup yang butuh strategi go-to-market, dan proyek itu sendiri memberi saya tiga panggilan wawancara kerja.\"",
  "\"I completed a financial modelling project for a real seed-stage startup through Avyra. Having that on my resume made me stand out from every other econ graduate in my cohort.\"": "\"Saya menyelesaikan proyek pemodelan keuangan untuk startup tahap awal melalui Avyra. Memiliki pengalaman tersebut di CV membuat saya jauh lebih unggul dibandingkan lulusan ekonomi lainnya.\"",
  "Marketing Associate @ BrandVelocity": "Spesialis Pemasaran @ BrandVelocity",
  "Junior Analyst @ Meridian Capital": "Analis Junior @ Meridian Capital",
  "Verified Work": "Karya Terverifikasi",
  "Verified Portfolio Assets": "Aset Portofolio Terverifikasi",
  "No more self-proclaimed skills. Every project — whether it's a marketing plan, financial model, or UX redesign — results in a verified asset proving your capability.": "Tidak ada lagi klaim sepihak. Setiap proyek — baik itu rencana pemasaran, model keuangan, atau desain ulang UX — menghasilkan aset terverifikasi yang membuktikan kemampuanmu.",
  "Expert Validation": "Validasi Ahli",
  "Expert-Backed Credibility": "Kredibilitas Didukung Pakar",
  "Our premium validation tier connects your deliverables to industry professionals who review and endorse your work. Gain the confidence to succeed.": "Tingkat validasi premium kami menghubungkan hasil kerjamu dengan profesional industri yang meninjau dan mendukung pekerjaanmu. Dapatkan kepercayaan diri untuk sukses.",
  "Zero Cost": "Tanpa Biaya",
  "Accessible Opportunity Pipeline": "Jalur Peluang yang Dapat Diakses",
  "The standard path limits opportunity by wealth. Avyra opens the project marketplace to students of every background and discipline. You pay zero platform fees to find and build projects.": "Jalur standar membatasi peluang berdasarkan kekayaan. Avyra membuka pasar proyek bagi mahasiswa dari berbagai latar belakang dan disiplin ilmu. Kamu tidak membayar biaya platform apa pun untuk menemukan dan membangun proyek.",
  "The professional project marketplace for emerging talent.": "Pasar proyek profesional untuk talenta baru yang sedang berkembang.",
  "Project Marketplace": "Pasar Proyek",
  "Find your next real-world project across any field.": "Temukan proyek dunia nyata berikutnya di bidang apa pun.",
  "← Back to Home": "← Kembali ke Beranda",
  "All Projects": "Semua Proyek",
  "Apply": "Lamar",
  "Navigation": "Navigasi",
  "Main Dashboard": "Dasbor Utama",
  "Project Catalog": "Katalog Proyek",
  "Certifications": "Sertifikasi",
  "Messages": "Pesan",
  "Account Settings": "Pengaturan Akun",
  "Help Center": "Pusat Bantuan",
  "Logout": "Keluar",
  "Student Progress": "Kemajuan Mahasiswa",
  "Track your ongoing projects and find new recommendations.": "Lacak proyek yang sedang berjalan dan temukan rekomendasi baru.",
  "Ongoing Project": "Proyek Berjalan",
  "In Progress": "Sedang Berjalan",
  "Completion Progress": "Progres Penyelesaian",
  "⏱ Deadline:": "⏱ Tenggat Waktu:",
  "Recent Inbox": "Kotak Masuk Terkini",
  "View All": "Lihat Semua",
  "Recommended Tasks": "Tugas yang Direkomendasikan"
};

document.addEventListener("DOMContentLoaded", () => {
  // Pre-process DOM to save original text for matching elements
  const walkDOM = (node) => {
    if (node.nodeType === 3) {
      const text = node.nodeValue.trim();
      if (text && dict[text]) {
        if (!node.parentElement.hasAttribute('data-orig-text')) {
          node.parentElement.setAttribute('data-orig-text', text);
        }
      }
    } else if (node.nodeType === 1 && node.nodeName !== "SCRIPT" && node.nodeName !== "STYLE") {
      node.childNodes.forEach(walkDOM);
    }
  };
  walkDOM(document.body);

  const currentLang = localStorage.getItem("avyra_lang") || "en";
  setLanguage(currentLang);

  // Set up event listeners for all toggle buttons on the page
  document.querySelectorAll(".lang-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const newLang = localStorage.getItem("avyra_lang") === "en" ? "id" : "en";
      setLanguage(newLang);
    });
  });
});

function setLanguage(lang) {
  localStorage.setItem("avyra_lang", lang);
  
  document.querySelectorAll(".lang-toggle-btn").forEach(btn => {
    btn.innerHTML = lang === "en" ? "🇬🇧 English" : "🇮🇩 Bahasa";
  });

  document.querySelectorAll("[data-orig-text]").forEach(el => {
    const orig = el.getAttribute("data-orig-text");
    el.childNodes.forEach(child => {
      if (child.nodeType === 3) {
        const text = child.nodeValue.trim();
        if (text === orig || text === dict[orig]) {
          const newText = (lang === "id") ? dict[orig] : orig;
          child.nodeValue = child.nodeValue.replace(text, newText);
        }
      }
    });
  });
}
