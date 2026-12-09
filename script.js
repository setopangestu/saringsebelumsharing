/* ==========================================================
   Saring Sebelum Sharing — Kelompok 6
   Pengaturan yang perlu kamu isi ada di bagian CONFIG.
   ========================================================== */

const CONFIG = {
  // Tempel tautan Google Form asli di sini, contoh: "https://forms.gle/xxxxxxxx"
  FORM_URL: ""
};

/* ---------- Data kuis (3 soal per modul) ---------- */
const QUIZ = {
  m1: {
    judul: "Mini kuis Modul 1",
    soal: [
      {
        t: "Kamu menerima pesan berantai tentang ajaran suatu agama. Langkah pertama yang tepat?",
        o: ["Langsung membagikannya ke grup", "Periksa sumber dan tanggalnya", "Menunggu sampai banyak yang membagikan"],
        a: 1,
        e: "Mulai dari siapa yang menyampaikan, kapan dibuat, dan apakah rujukannya jelas."
      },
      {
        t: "Ada potongan video ceramah 20 detik yang bikin marah. Sebaiknya?",
        o: ["Cari versi utuhnya dulu", "Bagikan agar orang lain ikut tahu", "Balas komentar dengan tegas"],
        a: 0,
        e: "Potongan ceramah bisa mengubah makna. Konteks utuh membantu menilai dengan adil."
      },
      {
        t: "Tabayyun berarti?",
        o: ["Membalas komentar negatif dengan cepat", "Memeriksa kebenaran informasi sebelum mempercayai atau menyebarkannya", "Mengikuti semua akun keagamaan"],
        a: 1,
        e: "Tabayyun adalah verifikasi: periksa dulu sebelum percaya atau menyebarkan."
      }
    ]
  },
  m2: {
    judul: "Mini kuis Modul 2",
    soal: [
      {
        t: "Echo chamber paling tepat digambarkan sebagai?",
        o: ["Ruang media tertutup yang memperkuat pesan sendiri", "Aplikasi untuk berdiskusi lintas iman", "Fitur platform untuk melaporkan konten"],
        a: 0,
        e: "Ruang gema memperkuat pesan di dalamnya dan melindunginya dari bantahan."
      },
      {
        t: "Cara paling nyata mengurangi efeknya?",
        o: ["Berhenti memakai media sosial", "Hanya mengikuti orang yang sependapat", "Sengaja mengikuti beragam sumber tepercaya"],
        a: 2,
        e: "Pilihan siapa yang kita ikuti ikut menentukan. Beragam sumber memperluas sudut pandang."
      },
      {
        t: "Menemukan komentar penuh kebencian, sebaiknya?",
        o: ["Laporkan dan tidak melayani", "Balas dengan kata yang lebih keras", "Tangkap layar lalu sebarkan"],
        a: 0,
        e: "Melayani memperpanjang perdebatan. Laporkan lewat fitur platform."
      }
    ]
  },
  m3: {
    judul: "Mini kuis Modul 3",
    soal: [
      {
        t: "Moderasi beragama berarti mengompromikan ajaran pokok agama?",
        o: ["Ya", "Tidak"],
        a: 1,
        e: "Moderasi tidak mengompromikan prinsip dasar atau ritual pokok agama. Orang yang taat tetap bisa moderat."
      },
      {
        t: "Berapa indikator moderasi beragama menurut Kemenag?",
        o: ["Dua", "Tiga", "Empat", "Lima"],
        a: 2,
        e: "Komitmen kebangsaan, toleransi, anti-kekerasan, dan akomodatif terhadap budaya lokal."
      },
      {
        t: "Sila 1 di ruang digital paling dekat dengan sikap?",
        o: ["Menghormati keyakinan orang lain (toleransi)", "Membagikan semua informasi yang viral", "Menghindari semua diskusi"],
        a: 0,
        e: "Hormati keyakinan orang lain dan jangan merendahkan ibadah di kolom komentar."
      }
    ]
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Tema terang/gelap ---------- */
(function tema() {
  const root = document.documentElement;
  const btn = $("#themeBtn");
  const meta = $('meta[name="theme-color"]');
  const apply = (t) => {
    root.setAttribute("data-theme", t);
    btn.setAttribute("aria-label", t === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap");
    if (meta) meta.setAttribute("content", t === "dark" ? "#0e1b2c" : "#f5f9fb");
    try { localStorage.setItem("tema", t); } catch (e) {}
  };
  apply(root.getAttribute("data-theme") || "dark");
  btn.addEventListener("click", () => apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
})();

/* ---------- Menu mobile + bayangan topbar + scrollspy ---------- */
(function nav() {
  const burger = $("#burger"), menu = $("#menu"), bar = $("#topbar"), top = $("#toTop");
  const setOpen = (o) => {
    menu.classList.toggle("open", o);
    burger.setAttribute("aria-expanded", String(o));
    burger.setAttribute("aria-label", o ? "Tutup menu" : "Buka menu");
  };
  burger.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  const onScroll = () => {
    bar.classList.toggle("scrolled", window.scrollY > 8);
    top.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  const links = $$("a", menu);
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((es) => {
    es.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.remove("active"));
        const l = map.get(en.target.id);
        if (l) l.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["beranda", "latar", "belajar", "proses", "uji", "tim", "referensi"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
})();

/* ---------- Tab generik (modul dan tahap proses) ---------- */
function tabs(tabSel, scope) {
  const list = $$(tabSel, scope);
  const show = (btn, focus) => {
    list.forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      const p = document.getElementById(b.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) btn.focus();
  };
  list.forEach((b, i) => {
    b.addEventListener("click", () => show(b));
    b.addEventListener("keydown", (e) => {
      let n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = list[(i + 1) % list.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = list[(i - 1 + list.length) % list.length];
      if (e.key === "Home") n = list[0];
      if (e.key === "End") n = list[list.length - 1];
      if (n) { e.preventDefault(); show(n, true); }
    });
  });
}
tabs(".modul-nav [role=tab]");
tabs(".stages [role=tab]");

/* ---------- Kuis ---------- */
function buildQuiz(box) {
  const data = QUIZ[box.dataset.quiz];
  if (!data) return;
  let skor = 0, dijawab = 0;

  box.innerHTML = "";
  const h = document.createElement("h4");
  h.innerHTML = `${data.judul} <span class="score" aria-live="polite">Skor: 0 / ${data.soal.length}</span>`;
  box.appendChild(h);
  const scoreEl = $(".score", h);

  data.soal.forEach((s, qi) => {
    const q = document.createElement("div");
    q.className = "q";
    q.innerHTML = `<p>${qi + 1}. ${s.t}</p><div class="opts" role="group" aria-label="Pilihan jawaban soal ${qi + 1}"></div><p class="fb" hidden></p>`;
    const opts = $(".opts", q), fb = $(".fb", q);
    s.o.forEach((txt, oi) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.textContent = txt;
      b.addEventListener("click", () => {
        $$(".opt", opts).forEach((x, xi) => {
          x.disabled = true;
          if (xi === s.a) x.classList.add("right");
        });
        const benar = oi === s.a;
        if (!benar) b.classList.add("wrong");
        else skor++;
        dijawab++;
        fb.hidden = false;
        fb.textContent = (benar ? "Tepat. " : "Belum tepat. ") + s.e;
        scoreEl.textContent = `Skor: ${skor} / ${data.soal.length}`;
        if (dijawab === data.soal.length) selesai();
      });
      opts.appendChild(b);
    });
    box.appendChild(q);
  });

  function selesai() {
    const pesan = skor === data.soal.length
      ? "Mantap, semua benar. Cek dulu, baru bagi."
      : skor >= 2 ? "Hampir sempurna. Baca lagi penjelasannya, lalu coba ulang."
      : "Yuk baca materinya sekali lagi, lalu coba ulang.";
    const end = document.createElement("div");
    end.className = "quiz-end";
    end.innerHTML = `<span>${pesan}</span>`;
    const r = document.createElement("button");
    r.type = "button";
    r.textContent = "Coba lagi";
    r.addEventListener("click", () => buildQuiz(box));
    end.appendChild(r);
    box.appendChild(end);
  }
}
$$(".quiz").forEach(buildQuiz);

/* ---------- Poster: tampilkan placeholder jika gambar belum ada ---------- */
$$(".poster").forEach((p) => {
  const img = $("img", p);
  const miss = () => p.classList.add("nofile");
  img.addEventListener("error", miss);
  if (img.complete && img.naturalWidth === 0 && img.currentSrc) miss();
});

/* ---------- Tombol umpan balik ---------- */
(function form() {
  const btn = $("#formBtn"), note = $("#formNote");
  if (CONFIG.FORM_URL) {
    btn.href = CONFIG.FORM_URL;
  } else {
    btn.setAttribute("aria-disabled", "true");
    btn.removeAttribute("target");
    btn.addEventListener("click", (e) => e.preventDefault());
    note.hidden = false;
  }
})();

/* ---------- Animasi utama hero: pesan berantai disaring ---------- */
(function demo() {
  const box = $("#demo");
  const items = $$(".checks li", box);
  let timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function reset() {
    clear();
    items.forEach((li) => li.classList.remove("on"));
    box.dataset.state = "";
    box.classList.remove("play");
    void box.offsetWidth; // paksa animasi mulai ulang
  }
  function final() {
    items.forEach((li) => li.classList.add("on"));
    box.dataset.state = "ok";
  }
  function play() {
    reset();
    if (reduceMotion) return final();
    box.classList.add("play");
    at(900, () => (box.dataset.state = "ragu"));
    items.forEach((li, i) => at(1900 + i * 900, () => li.classList.add("on")));
    at(1900 + items.length * 900 + 300, () => (box.dataset.state = "ok"));
  }
  $("#replay").addEventListener("click", play);

  // Mulai saat demo terlihat di layar
  const io = new IntersectionObserver((es) => {
    if (es[0].isIntersecting) { play(); io.disconnect(); }
  }, { threshold: .35 });
  io.observe(box);
})();

/* ---------- Muncul halus saat di-scroll (hemat) ---------- */
(function reveal() {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const targets = $$(".stat, .members li, .faq details, .refs li, .section h2");
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  targets.forEach((t, i) => {
    t.classList.add("rv");
    t.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(t);
  });
})();
