/* LtL · Trang cuộn kể chuyện · dùng chung cho mọi module.
   Vẽ mascot (robot Líp + bạn hình khối), hiện dần khi cuộn, chữ hiện theo cuộn, thẻ chọn, thẻ lật,
   và hai phần riêng của M1 (bàn phím đoán chữ, công thức) – chỉ chạy khi trang có phần đó. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  /* ---------- bộ lọc dùng chung: hạt nhiễu, toả sáng, dính, sáp màu ---------- */
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="g-lip" cx=".34" cy=".26" r=".9"><stop offset="0" stop-color="#FFE1EA"/><stop offset=".32" stop-color="#F49AB0"/><stop offset=".66" stop-color="#B160B8"/><stop offset="1" stop-color="#5B35A0"/></radialGradient>
    <filter id="hat" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="matrix" values="2.4 0 0 0 -.7  2.4 0 0 0 -.7  2.4 0 0 0 -.7  0 0 0 0 .55" result="x"/><feComposite in="x" in2="SourceAlpha" operator="in" result="h"/><feBlend in="h" in2="SourceGraphic" mode="overlay"/></filter>
    <filter id="toa" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="sang" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="dinh" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="12" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter>
    <filter id="sap" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 2" result="lo"/><feComposite in="SourceGraphic" in2="lo" operator="in" result="t"/><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" result="w"/><feDisplacementMap in="t" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>
  </defs></svg>`);

  /* ---------- hình khối: bán kính theo góc (khung 200×200) ---------- */
  const HINH = {
    banh: t => 79 + 8 * Math.cos(12 * t),                                                    // bánh quy răng cưa
    vuong: t => 78 / Math.pow(Math.abs(Math.cos(t)) ** 4 + Math.abs(Math.sin(t)) ** 4, .25), // vuông bo tròn
    co: t => 66 + 20 * Math.cos(4 * t),                                                       // cỏ bốn lá
    hoa: t => 74 + 14 * Math.abs(Math.cos(3 * t)),                                            // hoa sáu cánh
    tron: t => 82,
  };
  // tên theo vai trò trong M1 → hình + màu mặc định
  const VAI = { 'mo-hinh': ['banh', '#7B93F5'], 'ngu-canh': ['vuong', '#FFE03D'], 'giao-viec': ['co', '#F2935C'], 'kiem-duyet': ['hoa', '#6FD98A'] };
  const MAU = { xanh: '#7B93F5', vang: '#FFE03D', cam: '#F2935C', la: '#6FD98A', tia: '#E9A6E6', hong: '#F07A95', chanh: '#D3E25A', tim: '#8A5CD0' };
  const mau = v => MAU[v] || v;
  const duong = (r, n = 160) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, R = r(t);
      d += (i ? 'L' : 'M') + (100 + R * Math.cos(t)).toFixed(1) + ' ' + (100 + R * Math.sin(t)).toFixed(1);
    }
    return d + 'Z';
  };

  /* mắt: tâm (cx, cy); mood: (trống) | vui | lo | ngu | ngac */
  const mat = (mood, sangMau, cx, cy) => {
    const f = sangMau ? '#fff' : '#121016', loc = sangMau ? ' filter="url(#sang)"' : '';
    const a = cx - 21, b = cx + 7;
    if (mood === 'vui') return `<path d="M${a - 2} ${cy + 6}q10-14 20 0M${b - 2} ${cy + 6}q10-14 20 0" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round"${loc}/>`;
    // mắt nhắm vẽ bằng hình chữ nhật: đường thẳng có khung bao cao 0 nên bộ lọc toả sáng sẽ xoá mất
    if (mood === 'ngu') return `<g${loc}><rect x="${a - 1}" y="${cy - 3.5}" width="16" height="7" rx="3.5" fill="${f}"/><rect x="${b - 1}" y="${cy - 3.5}" width="16" height="7" rx="3.5" fill="${f}"/></g>`;
    if (mood === 'ngac') return `<g${loc}><circle cx="${a + 7}" cy="${cy - 2}" r="9" fill="${f}"/><circle cx="${b + 7}" cy="${cy - 2}" r="9" fill="${f}"/><circle cx="${cx}" cy="${cy + 20}" r="5" fill="${f}"/></g>`;
    const lo = mood === 'lo', h = lo ? 18 : 30, y = cy - h / 2 - (lo ? 4 : 0);
    return `<g${loc}><rect class="chop" x="${a}" y="${y}" width="14" height="${h}" rx="7" fill="${f}"/><rect class="chop" x="${b}" y="${y}" width="14" height="${h}" rx="7" fill="${f}"/>${lo ? `<circle cx="${cx}" cy="${cy + 18}" r="4" fill="${f}"/>` : ''}</g>`;
  };

  /* robot mềm: đầu bo tròn, tai, ăng-ten đèn hồng, màn hình mặt, thân + tay (trừ data-dang="dau") */
  const robot = el => {
    const dau = el.dataset.dang === 'dau', vay = el.hasAttribute('data-vay');
    const f = el.dataset.mau ? mau(el.dataset.mau) : 'url(#g-lip)', hat = ' filter="url(#hat)"';
    let s = `<svg viewBox="${dau ? '10 0 180 150' : '0 0 200 200'}" aria-hidden="true" focusable="false">`;
    if (!el.dataset.mau) s += `<rect x="26" y="26" width="148" height="118" rx="54" fill="url(#g-lip)" filter="url(#toa)" opacity=".65"/>`;
    if (!dau) {
      s += `<rect x="40" y="136" width="18" height="40" rx="9" fill="${f}"${hat} transform="rotate(24 49 138)"/>`;
      s += vay ? `<g class="tay-vay"><rect x="146" y="96" width="18" height="46" rx="9" fill="${f}"${hat} transform="rotate(14 155 140)"/></g>`
               : `<rect x="142" y="136" width="18" height="40" rx="9" fill="${f}"${hat} transform="rotate(-24 151 138)"/>`;
      s += `<rect x="62" y="124" width="76" height="62" rx="28" fill="${f}"${hat}/><circle cx="100" cy="160" r="7" fill="#F07A95" filter="url(#sang)"/>`;
    }
    s += `<rect x="16" y="66" width="20" height="40" rx="10" fill="${f}"${hat}/><rect x="164" y="66" width="20" height="40" rx="10" fill="${f}"${hat}/>`;
    s += `<g class="anten"><path d="M100 30V14" stroke="#24183D" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="11" r="9" fill="#F07A95" filter="url(#sang)"/></g>`;
    s += `<rect x="30" y="28" width="140" height="112" rx="52" fill="${f}"${hat}/>`;
    s += `<rect x="50" y="50" width="100" height="70" rx="30" fill="#24183D"/>`;
    s += `<g class="mat">${mat(el.dataset.mood, true, 100, 85)}</g></svg>`;
    return s;
  };
  const banHinh = el => {
    const [hinh, mac] = VAI[el.dataset.ms] || [el.dataset.ms, '#7B93F5'];
    const d = duong(HINH[hinh] || HINH.tron);
    return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="${d}" fill="${el.dataset.mau ? mau(el.dataset.mau) : mac}" filter="url(#hat)"/><g class="mat">${mat(el.dataset.mood, false, 100, 92)}</g></svg>`;
  };
  $$('[data-ms]').forEach(el => {
    el.innerHTML = el.dataset.ms === 'lip' ? robot(el) : banHinh(el);
    if (!el.style.getPropertyValue('--tre')) el.style.setProperty('--tre', (Math.random() * -5).toFixed(2) + 's');
  });
  // khối hình phẳng không mặt (nền cho chữ, cụm khối chân trang)
  $$('[data-hinh]').forEach(el => el.insertAdjacentHTML('afterbegin',
    `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="${duong(HINH[el.dataset.hinh] || HINH.tron)}" fill="${mau(el.dataset.mau || '#F5BDF2')}" filter="url(#hat)"/></svg>`));

  /* ---------- mắt nhìn theo chuột ---------- */
  if (!giam) {
    let xy = null;
    addEventListener('pointermove', e => {
      if (!xy) requestAnimationFrame(() => { root.style.setProperty('--mx', xy[0]); root.style.setProperty('--my', xy[1]); xy = null; });
      xy = [(e.clientX / innerWidth * 2 - 1).toFixed(2), (e.clientY / innerHeight * 2 - 1).toFixed(2)];
    }, { passive: true });
  }

  /* ---------- hiện dần khi cuộn tới ---------- */
  $$('section, footer').forEach(s => $$('[data-hien]', s).forEach((el, i) => el.style.setProperty('--i', Math.min(i, 6))));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('da-hien'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-hien]').forEach(el => io.observe(el));

  /* ---------- lời dẫn hiện từng chữ theo cuộn (giữ bản đọc nguyên cho trình đọc màn hình) ---------- */
  const chu = $$('[data-chu]').map(p => {
    const ban = document.createElement('span');
    ban.className = 'an-di'; ban.textContent = p.textContent;
    const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nut = [], tu = [];
    while (tw.nextNode()) nut.push(tw.currentNode);
    nut.forEach(n => {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(x => {
        if (!x) return;
        if (/^\s+$/.test(x)) { f.append(x); return; }
        const s = document.createElement('span');
        s.className = 'tu'; s.setAttribute('aria-hidden', 'true'); s.textContent = x;
        f.append(s); tu.push(s);
      });
      n.replaceWith(f);
    });
    p.append(ban);
    return { p, tu };
  });

  /* ---------- cuộn: thanh tiến trình, chữ ---------- */
  let cho = false;
  const cuon = () => {
    cho = false;
    const vh = innerHeight;
    root.style.setProperty('--doc', kep(scrollY / (root.scrollHeight - vh)).toFixed(4));
    chu.forEach(({ p, tu }) => {
      const t = kep((vh * .9 - p.getBoundingClientRect().top) / (vh * .45));
      tu.forEach((w, i) => w.style.setProperty('--p', kep(t * tu.length * 1.15 - i).toFixed(2)));
    });
  };
  addEventListener('scroll', () => { if (!cho) { cho = true; requestAnimationFrame(cuon); } }, { passive: true });
  addEventListener('resize', cuon);
  cuon();

  /* ---------- thẻ chọn: [data-tab] chứa .tab-nut button[data-chon] và các [data-o] ---------- */
  $$('[data-tab]').forEach((t, n) => {
    const nut = $$('.tab-nut button', t), o = $$('[data-o]', t);
    const chon = k => {
      nut.forEach(b => { const on = b.dataset.chon === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      o.forEach(p => { p.hidden = p.dataset.o !== k; });
    };
    $('.tab-nut', t).setAttribute('role', 'tablist');
    o.forEach(p => { p.id ||= `tab${n}-${p.dataset.o}`; p.setAttribute('role', 'tabpanel'); });
    nut.forEach((b, i) => {
      b.setAttribute('role', 'tab');
      const p = o.find(x => x.dataset.o === b.dataset.chon);
      if (p) b.setAttribute('aria-controls', p.id);
      b.addEventListener('click', () => chon(b.dataset.chon));
      // mũi tên trái/phải chuyển thẻ, như thanh thẻ chuẩn
      b.addEventListener('keydown', e => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const k = nut[(i + d + nut.length) % nut.length];
        k.focus(); k.click();
      });
    });
    chon((nut.find(b => b.getAttribute('aria-selected') === 'true') || nut[0]).dataset.chon);
  });

  /* ---------- thẻ lật ---------- */
  $$('.lat').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));

  /* ---------- hình động [data-dong]: chạy khi vào giữa màn hình, lặp lại, cuộn đi thì dừng và về đầu.
     Hoạt ảnh chỉ khai báo dưới .dang-chay; khung tĩnh (không có lớp này) phải là khung đọc được ý. Giảm chuyển động: giữ khung tĩnh. ---------- */
  /* Đồng hồ nhịp: data-buoc="N" thì khi chạy, --b tăng 0 → N mỗi data-nhip ms (mặc định 400), đứng ở N thêm data-nghi nhịp (mặc định 4) rồi lặp.
     CSS so --b với số thứ tự --n của từng phần tử (xem [style*="--n:"] trong ltl-cuon.css). Khi không chạy, --b = data-tinh (mặc định N: khung cuối).
     [data-dem] bên trong hiện số nhịp hiện tại (counter() của CSS không tự vẽ lại khi --b đổi). */
  const khungTinh = el => el.dataset.tinh ?? el.dataset.buoc ?? 0;
  const datB = (el, b) => { el.style.setProperty('--b', b); $$('[data-dem]', el).forEach(x => { x.textContent = b; }); };
  const dongHo = new Map();
  $$('[data-dong]').forEach(el => datB(el, khungTinh(el)));
  if (!giam) {
    const dong = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      el.classList.toggle('dang-chay', e.isIntersecting);
      clearInterval(dongHo.get(el));
      if (e.isIntersecting && el.dataset.buoc) {
        const n = +el.dataset.buoc, vong = n + 1 + +(el.dataset.nghi ?? 4);
        let b = 0; datB(el, 0);
        dongHo.set(el, setInterval(() => { b = (b + 1) % vong; datB(el, Math.min(b, n)); }, +(el.dataset.nhip || 400)));
      } else datB(el, khungTinh(el));
    }), { rootMargin: '-15% 0px -15% 0px' });
    $$('[data-dong]').forEach(el => dong.observe(el));
  }

  /* ---------- hỏi nhanh [data-hoi]: các button[data-giai] (đáp án đúng có thêm data-dung), .phan-hoi để báo ngay ---------- */
  $$('[data-hoi]').forEach(h => {
    const nut = $$('button[data-giai]', h), bao = $('.phan-hoi', h);
    if (bao) { bao.setAttribute('aria-live', 'polite'); bao.setAttribute('role', 'status'); }
    nut.forEach(b => {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        const dung = b.hasAttribute('data-dung');
        nut.forEach(x => { x.classList.remove('chon-dung', 'chon-sai'); x.setAttribute('aria-pressed', x === b); });
        b.classList.add(dung ? 'chon-dung' : 'chon-sai');
        h.dataset.kq = dung ? 'dung' : 'sai';
        if (bao) bao.textContent = (dung ? 'Đúng rồi. ' : 'Chưa đúng. ') + b.dataset.giai;
      });
    });
  });

  /* ---------- xếp loại [data-xep]: thẻ button[data-vao] kéo vào (hoặc bấm thẻ rồi bấm) ô button[data-thung].
     Đúng ô: thẻ nằm lại trong ô. Sai ô: thẻ quay về, .phan-hoi giải thích (data-giai). [data-xep-lai] để làm lại. ---------- */
  $$('[data-xep]').forEach(x => {
    const the = $$('button[data-vao]', x), thung = $$('button[data-thung]', x), bao = $('.phan-hoi', x), kho = the[0]?.parentElement;
    if (!kho) return;
    if (bao) { bao.setAttribute('aria-live', 'polite'); bao.setAttribute('role', 'status'); }
    let dangChon = null;
    const chon = t => { dangChon = t; the.forEach(k => k.setAttribute('aria-pressed', k === t)); x.classList.toggle('xep-dang-chon', !!t); };
    const bo = (t, o) => {
      const dung = t.dataset.vao === o.dataset.thung;
      if (dung) {
        $('.trong-thung', o.parentElement).append(t); t.disabled = true; t.classList.add('da-xep');
        const con = the.filter(k => !k.disabled).length;
        if (bao) bao.textContent = con ? `Đúng: “${t.textContent.trim()}” → ${o.dataset.ten || o.textContent.trim()}. Còn ${con}\u00a0thẻ.` : 'Xong! Bạn xếp đúng hết.';
      } else {
        t.classList.remove('lac'); void t.offsetWidth; t.classList.add('lac');
        if (bao) bao.textContent = `Chưa đúng: ${t.dataset.giai || 'thử ô còn lại.'}`;
      }
      chon(null);
    };
    the.forEach(t => {
      t.setAttribute('aria-pressed', 'false');
      t.addEventListener('click', () => { if (!t.dataset.vuaKeo) chon(dangChon === t ? null : t); delete t.dataset.vuaKeo; });
      // kéo bằng chuột hoặc ngón tay: bóng thẻ đi theo, thả lên ô nào thì bỏ vào ô đó
      t.addEventListener('pointerdown', e => {
        if (t.disabled || e.button > 0) return;
        const x0 = e.clientX, y0 = e.clientY; let bong = null;
        const di = m => {
          if (!bong && Math.hypot(m.clientX - x0, m.clientY - y0) < 8) return;
          if (!bong) { bong = t.cloneNode(true); bong.className = t.className + ' bong-keo'; bong.removeAttribute('id'); bong.setAttribute('aria-hidden', 'true'); document.body.append(bong); t.classList.add('dang-keo'); }
          bong.style.left = m.clientX + 'px'; bong.style.top = m.clientY + 'px';
          thung.forEach(o => { const r = o.getBoundingClientRect(); o.classList.toggle('sap-tha', m.clientX > r.left && m.clientX < r.right && m.clientY > r.top && m.clientY < r.bottom); });
        };
        const tha = m => {
          removeEventListener('pointermove', di); removeEventListener('pointerup', tha); removeEventListener('pointercancel', tha);
          if (!bong) return;
          bong.remove(); t.classList.remove('dang-keo'); t.dataset.vuaKeo = '1'; setTimeout(() => delete t.dataset.vuaKeo, 60);
          const o = thung.find(q => q.classList.contains('sap-tha')); thung.forEach(q => q.classList.remove('sap-tha'));
          if (o && m.type === 'pointerup') bo(t, o);
        };
        addEventListener('pointermove', di); addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
      });
    });
    thung.forEach(o => o.addEventListener('click', () => {
      if (dangChon) bo(dangChon, o); else if (bao) bao.textContent = 'Chọn một thẻ trước, rồi bấm ô muốn bỏ vào.';
    }));
    $('[data-xep-lai]', x)?.addEventListener('click', () => {
      the.forEach(t => { t.disabled = false; t.classList.remove('da-xep', 'lac'); kho.append(t); });
      chon(null); if (bao) bao.textContent = '';
    });
  });

  /* ---------- M1: bàn phím đoán chữ ---------- */
  const bp = $('.ban-phim');
  if (bp && !giam) {
    const CAU = [['Chúc mừng năm', ['mới', 'nay', 'học']], ['Cảm ơn bạn đã', ['tham gia', 'gửi', 'đến']], ['Hẹn gặp lại', ['bạn', 'lần sau', 'nhé']]];
    const go = $('.o-go', bp), gy = $$('.goi-y span', bp);
    let k = 0, hen;
    const chay = () => {
      const [cau, goi] = CAU[k++ % CAU.length];
      let n = 0;
      gy.forEach((s, i) => { s.textContent = goi[i]; s.classList.remove('chon'); });
      const go1 = () => {
        go.textContent = cau.slice(0, ++n);
        if (n < cau.length) { hen = setTimeout(go1, 60); return; }
        hen = setTimeout(() => {
          gy[0].classList.add('chon');
          const i = document.createElement('i'); i.textContent = goi[0];
          go.append(' ', i);
          hen = setTimeout(chay, 1900);
        }, 650);
      };
      go1();
    };
    new IntersectionObserver(([e]) => { clearTimeout(hen); if (e.isIntersecting) chay(); }).observe(bp);
  }

  /* ---------- M1: công thức – 4 yếu tố nhân với nhau ---------- */
  const ct = $('.cong-thuc');
  if (ct) {
    const yt = $$('.yt', ct), cs = $$('.ket-qua circle', ct), so = $('.ket-qua .so', ct), loi = $('.loi-kq', ct), mk = $('.mat-kq', ct);
    const GOC = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    const tinh = () => {
      const v = yt.map(y => +y.dataset.v), kq = v.reduce((a, b) => a * b, 1), xa = 78 - 52 * kq;
      cs.forEach((c, i) => {
        c.style.r = (8 + 44 * v[i]) + 'px';
        c.style.cx = (150 + GOC[i][0] * xa) + 'px';
        c.style.cy = (150 + GOC[i][1] * xa) + 'px';
      });
      so.textContent = Math.round(kq * 100) + '%';
      loi.textContent = kq === 1 ? 'Poster dùng được gần như ngay.'
        : kq >= .5 ? 'Khá rồi, còn phải sửa một ít.'
        : kq > 0 ? 'Có kết quả nhưng kém. Nâng yếu tố thấp nhất lên.'
        : 'Một yếu tố bằng 0 là kết quả bằng 0.';
      mk.style.opacity = kq >= .5 ? 1 : 0;
    };
    ct.addEventListener('click', e => {
      const b = e.target.closest('.muc button');
      if (!b) return;
      b.closest('.yt').dataset.v = b.dataset.v;
      $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b));
      tinh();
    });
    tinh();
  }
})();
