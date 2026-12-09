/* LtL deck: điều hướng slide, bước hiện dần và các khối tương tác. Quy tắc: ../visual-guide.md
   Phím: → / Space / PageDown = tiếp · ← / PageUp = lùi · Home / End · F = toàn màn hình. Bút trình chiếu (clicker) dùng được. */
(() => {
  const stage = document.querySelector(".stage");
  const slides = [...stage.querySelectorAll(".slide")];
  const giam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const logo = stage.dataset.logo;
  let i = 0;

  // ---------- khối tương tác: data-widget="tên" ----------
  const WIDGETS = {
    "cong-thuc"(el) {
      const MUC = ["0", "Thấp", "Vừa", "Cao"];
      const tos = [...el.querySelectorAll(".yeu-to")];
      const ve = () => {
        const v = tos.map(t => +t.dataset.v);
        const pct = Math.round(v.reduce((p, x) => p * x / 3, 1) * 100);
        tos.forEach(t => {
          t.classList.toggle("bang-0", t.dataset.v === "0");
          t.querySelectorAll("button").forEach((b, k) => { b.classList.toggle("on", k === +t.dataset.v); b.setAttribute("aria-pressed", k === +t.dataset.v); });
        });
        el.querySelector(".so").textContent = pct + "%";
        el.querySelector(".do i").style.width = pct + "%";
        el.querySelector(".loi").textContent =
          v.includes(0) ? "Một yếu tố bằng 0 thì kết quả bằng 0." :
          pct === 100 ? "Đủ cả bốn yếu tố: kết quả tốt nhất." :
          v[0] === 3 && pct < 25 ? "Mô hình giỏi nhất mà giao việc mơ hồ, thiếu tài liệu thì kết quả vẫn kém." :
          "Yếu khâu nào, kết quả bị kéo xuống theo khâu đó.";
      };
      tos.forEach(t => {
        const ten = t.querySelector("b").textContent;
        t.querySelector(".muc").innerHTML = MUC.map(m => `<button type="button" aria-label="${ten}: ${m}">${m}</button>`).join("");
        t.querySelectorAll("button").forEach((b, k) => b.onclick = () => { t.dataset.v = k; ve(); });
      });
      ve();
    },

    "duong-di"(el) {
      const DUONG = { tau: ["M45 60H355", "M45 60H180"], taxi: ["M20 110V65H220V20H380", "M20 110H300V20H380"] };
      const [tau, taxi] = el.querySelectorAll("animateMotion");
      const nut = el.querySelector(".nut-chuyen");
      const chay = suCo => {
        el.classList.toggle("su-co", suCo);
        nut.setAttribute("aria-pressed", suCo);
        nut.textContent = suCo ? "Đường thông trở lại" : "Gặp sự cố trên đường";
        tau.setAttribute("path", DUONG.tau[+suCo]);
        taxi.setAttribute("path", DUONG.taxi[+suCo]);
        el.querySelector(".vet").setAttribute("d", DUONG.taxi[+suCo]);
        tau.setAttribute("repeatCount", suCo ? "1" : "indefinite");   // tàu dừng hẳn ở chỗ chắn
        tau.setAttribute("fill", suCo ? "freeze" : "remove");
        for (const a of [tau, taxi]) {
          if (giam) { a.setAttribute("dur", "0.01s"); a.setAttribute("fill", "freeze"); a.setAttribute("repeatCount", "1"); }
          a.beginElement();
        }
      };
      nut.onclick = () => chay(!el.classList.contains("su-co"));
      chay(false);
    },

    "bac-thang"(el) {
      const bacs = [...el.querySelectorAll(".bac")], mos = [...el.querySelectorAll(".mo-ta")];
      const chon = k => {
        bacs.forEach((b, j) => { b.classList.toggle("chon", j === k); b.setAttribute("aria-pressed", j === k); });
        mos.forEach((m, j) => m.classList.toggle("hien", j === k));
      };
      bacs.forEach((b, k) => b.onclick = () => chon(k));
      chon(0);
    },

    "truoc-sau"(el) {
      const nuts = [...el.querySelectorAll(".chon-ban button")];
      const chon = k => {
        nuts.forEach((b, j) => b.setAttribute("aria-pressed", j === k));
        el.querySelectorAll("[data-ban]").forEach(x => x.classList.toggle("hien", +x.dataset.ban === k));
      };
      nuts.forEach((b, k) => b.onclick = () => chon(k));
      chon(0);
    },

    "chon-dong"(el) {
      el.querySelectorAll("tbody tr").forEach(tr => tr.onclick = () => tr.classList.toggle("chon"));
    },
  };

  // ---------- điều hướng ----------
  const buoc = s => [...s.querySelectorAll(".step")];
  const bar = Object.assign(document.createElement("div"), { className: "tien-do" });
  stage.append(bar);
  const dk = document.createElement("nav");
  dk.className = "dieu-khien";
  dk.innerHTML = `<button type="button" aria-label="Slide trước">‹</button><span></span><button type="button" aria-label="Slide sau">›</button><button type="button" aria-label="Toàn màn hình">⛶</button>`;
  document.body.append(dk);
  const [nutLui, demSo, nutTien, nutFull] = dk.children;

  function den(n, hienHet = false) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    slides[i].classList.remove("on");
    i = n;
    const s = slides[i];
    buoc(s).forEach(b => b.classList.toggle("hien", hienHet));
    s.classList.add("on");
    bar.style.width = ((i + 1) / slides.length * 100) + "%";
    demSo.textContent = `${i + 1} / ${slides.length}`;
    history.replaceState(null, "", "#" + (i + 1));
  }
  function tien() {
    const an = buoc(slides[i]).find(b => !b.classList.contains("hien"));
    an ? an.classList.add("hien") : i < slides.length - 1 && den(i + 1);
  }
  function lui() {
    const hien = buoc(slides[i]).filter(b => b.classList.contains("hien"));
    hien.length ? hien.pop().classList.remove("hien") : i > 0 && den(i - 1, true);
  }
  const fullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  document.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const dangBam = e.target.closest?.("button, input, select, textarea, a");
    if (["ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !dangBam)) { e.preventDefault(); tien(); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); lui(); }
    else if (e.key === "Home") den(0);
    else if (e.key === "End") den(slides.length - 1, true);
    else if (e.key === "f" || e.key === "F") fullscreen();
  });
  nutLui.onclick = lui; nutTien.onclick = tien; nutFull.onclick = fullscreen;

  slides.forEach(s => {
    if (logo && !s.classList.contains("bia")) s.insertAdjacentHTML("beforeend", `<img class="logo" src="${logo}" alt="Learn to Leap">`);
    s.querySelectorAll("[data-widget]").forEach(w => WIDGETS[w.dataset.widget]?.(w));
  });
  den((parseInt(location.hash.slice(1)) || 1) - 1);
})();
