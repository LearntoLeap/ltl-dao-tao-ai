// node bo-cuc.mjs <url> [width...]  → báo: chữ đè chữ (theo nét mực thật), mascot/nhãn đè chữ, chữ tràn khung, chữ hoặc hình trong tiêu đề bị cắt (overflow, mép màn hình),
// tiêu đề nhiều dòng (in từng dòng) và chữ mồ côi (1 tiếng đứng một mình ở dòng cuối).
// Đo: trang như mở ra; rồi bấm lần lượt từng tab (role=tab) và đo trong nhóm tab đó; rồi hiện các phần [hidden] khác (ngoài nhóm tab).
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.NP + '/playwright');
const [url, ...ws] = process.argv.slice(2);
const widths = ws.length ? ws.map(Number) : [1440, 1280, 1024, 900, 768, 390, 360];
const ten = url.split('/').pop().replace('.html', '') || 'index';

function measure(vungTab) {
  const goc = vungTab ? (vungTab.closest('[data-tab]') || vungTab.closest('section') || document.body) : document.body;
  const cv = document.createElement('canvas').getContext('2d');
  const TIEU = 'h1,h2,h3,h4,.tieu-de,.khong-lo,.cau-xen,.phat-bieu,.tieu-vua,.ke-chuyen';
  const NGAN = TIEU + ',.dan-nhan,.loi,.nut,button,figcaption,th,.dan,.y-chinh li,q,.giay-to,.tom,label,.bong,summary';
  const tenEl = e => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const khoiCache = new Map();
  const khoi = e => { if (khoiCache.has(e)) return khoiCache.get(e); let k = e; while (k.parentElement && getComputedStyle(k).display.startsWith('inline')) k = k.parentElement; khoiCache.set(e, k); return k; };
  const tu = [];
  const catCache = new Map();
  const vungCat = e => {  // hình chữ nhật nhìn thấy được (màn hình theo chiều ngang, rồi các tổ tiên overflow != visible); cuon = có tổ tiên cuộn được
    if (catCache.has(e)) return catCache.get(e);
    let r = { l: 0, t: -1e9, r: innerWidth, b: 1e9, cuon: false };
    for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        const q = x.getBoundingClientRect();
        r = { l: Math.max(r.l, q.left), t: Math.max(r.t, q.top), r: Math.min(r.r, q.right), b: Math.min(r.b, q.bottom), cuon: r.cuon || /auto|scroll/.test(cs.overflowX + cs.overflowY) };
      }
    }
    catCache.set(e, r); return r;
  };
  const cat = [];  // chữ, hình bị cắt mất một phần: overflow hidden/clip hoặc ra ngoài màn hình (khung cuộn được thì bỏ qua)
  const thuCat = (q, el, ten) => {
    const c = vungCat(el);
    if (c.cuon) return true;  // trong khung cuộn: phần ngoài là phần chưa cuộn tới
    const ra = Math.max(c.l - q.left, q.right - c.r, c.t - q.top, q.bottom - c.b);
    if (ra > 2) cat.push(`${ten} bị cắt ${Math.round(ra)}px`);
    return ra <= 2;
  };
  const wk = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = wk.nextNode())) {
    const par = n.parentElement;
    if (!n.textContent.trim() || par.closest('.an-di,script,style,svg,noscript,.lat:not([aria-pressed="true"]) .mat-sau,.lat[aria-pressed="true"] .mat-truoc')) continue;
    if (!par.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const cs = getComputedStyle(par);
    const f = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily.split(',')[0]}`;
    cv.font = f;
    const hoa = cs.textTransform === 'uppercase';
    for (const m of n.textContent.matchAll(/\S+/g)) {
      const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const mm = cv.measureText(hoa ? m[0].toUpperCase() : m[0]);
      for (const q of r.getClientRects()) {
        if (q.width < 1) continue;
        { const c = vungCat(par), cx = (q.left + q.right) / 2, cy = (q.top + q.bottom) / 2;
          if (!c.cuon) thuCat({ left: q.left, right: q.right, top: q.top + q.height * .25, bottom: q.bottom - q.height * .25 }, par, `"${m[0]}" (${tenEl(khoi(par))})`);
          if (cx < c.l || cx > c.r || cy < c.t || cy > c.b) continue; }
        const base = q.bottom - mm.fontBoundingBoxDescent;
        tu.push({ n, s: m.index, f, hoa, t: m[0], x0: q.left, x1: q.right, it: base - mm.actualBoundingBoxAscent, ib: base + mm.actualBoundingBoxDescent, base, k: khoi(par), ng: par.closest(NGAN), td: par.closest(TIEU) });
      }
    }
  }
  // hình đặt trong tiêu đề (đầu Líp thay chữ, biểu tượng): không được bị cắt
  for (const e of goc.querySelectorAll(`:is(${TIEU}) :is(.chen,.ms,svg,img)`)) {
    if (!e.checkVisibility({ opacityProperty: true }) || e.closest('.an-di')) continue;
    thuCat(e.getBoundingClientRect(), e, `hình ${tenEl(e)} trong ${tenEl(e.closest(TIEU))}`);
  }
  const out = { de: [], vat: [], tran: [], dong: [], mo: [], cat: [...new Set(cat)] };
  const kyTu = w => {
    if (w.c) return w.c;
    cv.font = w.f; w.c = []; let i = 0;
    for (const ch of w.t) {
      const r = document.createRange(); r.setStart(w.n, w.s + i); r.setEnd(w.n, w.s + i + ch.length); i += ch.length;
      const q = r.getClientRects()[0]; if (!q) continue;
      const m = cv.measureText(w.hoa ? ch.toUpperCase() : ch);
      w.c.push({ x0: q.left - m.actualBoundingBoxLeft * 0, x1: q.right, it: w.base - m.actualBoundingBoxAscent, ib: w.base + m.actualBoundingBoxDescent });
    }
    return w.c;
  };
  const deKyTu = (a, b) => { let max = 0; for (const x of kyTu(a)) for (const y of kyTu(b)) { const ox = Math.min(x.x1, y.x1) - Math.max(x.x0, y.x0), oy = Math.min(x.ib, y.ib) - Math.max(x.it, y.it); if (ox > 0.5 && oy > max) max = oy; } return max; };
  // 1. chữ đè chữ
  tu.sort((a, b) => a.it - b.it);
  const daBao = new Set();
  for (let i = 0; i < tu.length; i++) {
    const a = tu[i];
    for (let j = i + 1; j < tu.length && tu[j].it < a.ib; j++) {
      const b = tu[j];
      if (a.k === b.k && Math.abs(a.base - b.base) < 2) continue;
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.ib, b.ib) - Math.max(a.it, b.it);
      const oyc = ox > 1 && oy > 0.5 ? deKyTu(a, b) : 0;
      if (oyc > 0.5) {
        const key = a.t + '|' + b.t + '|' + Math.round(a.base);
        if (daBao.has(key)) continue; daBao.add(key);
        out.de.push(`${oyc.toFixed(1)}px  "${a.t}" (${tenEl(a.k)}) × "${b.t}" (${tenEl(b.k)})  y=${Math.round(a.base + scrollY)}`);
      }
    }
  }
  // 2. mascot / nhãn dán / giấy tờ đè lên chữ không thuộc nó
  const vat = [...goc.querySelectorAll('.ms,.dan-nhan,.giay-to')].filter(e => e.checkVisibility({ opacityProperty: true }));
  for (const v of vat) {
    const R = v.getBoundingClientRect(), co = v.classList.contains('ms') ? 0.14 : 0.02;
    const x0 = R.left + R.width * co, x1 = R.right - R.width * co, y0 = R.top + R.height * co, y1 = R.bottom - R.height * co;
    for (const w of tu) {
      if (v.contains(w.k) || w.k.contains(v)) continue;
      const ox = Math.min(x1, w.x1) - Math.max(x0, w.x0), oy = Math.min(y1, w.ib) - Math.max(y0, w.it);
      if (ox > 3 && oy > 3) { out.vat.push(`${tenEl(v)} đè "${w.t}" (${tenEl(w.k)}) ${ox.toFixed(0)}×${oy.toFixed(0)}px y=${Math.round(w.base + scrollY)}`); break; }
    }
  }
  // 3. chữ tràn ra ngoài khối chứa
  for (const w of tu) {
    const R = w.k.getBoundingClientRect();
    if (getComputedStyle(w.k).whiteSpace === 'nowrap') continue;
    if (w.x1 > R.right + 2 || w.x0 < R.left - 2) out.tran.push(`"${w.t}" tràn ${tenEl(w.k)} ${Math.round(Math.max(w.x1 - R.right, R.left - w.x0))}px`);
  }
  if (document.documentElement.scrollWidth > innerWidth + 1) out.tran.push(`trang rộng ${document.documentElement.scrollWidth} > ${innerWidth}`);
  // 4. dòng của tiêu đề, chữ mồ côi
  const nhom = new Map();
  for (const w of tu) if (w.ng && !w.k.querySelector(".chen")) { const g = w.ng.contains(w.k) ? w.k : w.ng; if (!nhom.has(g)) nhom.set(g, []); nhom.get(g).push(w); }
  for (const [e, ds] of nhom) {
    ds.sort((a, b) => a.base - b.base || a.x0 - b.x0);
    const dong = [];
    for (const w of ds) { const d = dong.at(-1); if (d && Math.abs(d.b - w.base) < 4) d.t.push(w.t); else dong.push({ b: w.base, t: [w.t] }); }
    if (dong.length < 2) continue;
    const txt = dong.map(d => d.t.join(' ')).join('  |  ');
    if (dong.at(-1).t.length === 1) out.mo.push(`${tenEl(e)}: ${txt}`);
    else if (e.closest(TIEU)) out.dong.push(`${tenEl(e)}: ${txt}`);
  }
  return out;
}

const b = await chromium.launch({ channel: 'chrome' });
const inRa = (nhan, r, dong) => {
  const viec = [['ĐÈ CHỮ', r.de], ['VẬT ĐÈ', r.vat], ['TRÀN', r.tran], ['CẮT', r.cat], ['MỒ CÔI', r.mo], ...(dong ? [['TIÊU ĐỀ NHIỀU DÒNG', r.dong]] : [])];
  console.log(`== ${nhan}: đè ${r.de.length} · vật ${r.vat.length} · tràn ${r.tran.length} · cắt ${r.cat.length} · mồ côi ${r.mo.length}`);
  for (const [t, a] of viec) for (const x of [...new Set(a)].slice(0, 25)) console.log(`  [${t}] ${x}`);
};
const gop = rs => ({ de: rs.flatMap(r => r.de), vat: rs.flatMap(r => r.vat), tran: rs.flatMap(r => r.tran), cat: rs.flatMap(r => r.cat), mo: rs.flatMap(r => r.mo), dong: [] });
for (const w of widths) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  for (let lan = 0; ; lan++) { try { await p.goto(url, { waitUntil: 'networkidle' }); break; } catch (e) { if (lan > 4) throw e; await p.waitForTimeout(1500); } }
  await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important} .dan-nhan,.giay-to{transform:none!important;rotate:none!important}' });
  await p.evaluate(async () => {
    document.querySelectorAll('[data-hien]').forEach(e => e.classList.add('da-hien'));
    document.querySelectorAll('[data-chu] .tu').forEach(e => e.style.setProperty('--p', 1));
    await document.fonts.ready;
  });
  inRa(`${ten} @${w}`, await p.evaluate(measure, null), process.env.DONG === '1');
  // từng tab chưa chọn: bấm rồi đo trong nhóm tab đó
  const tab = [];
  for (const t of await p.$$('[role="tab"]')) {
    if (await t.getAttribute('aria-selected') === 'true') continue;
    await t.evaluate(e => e.click()); await p.waitForTimeout(60);
    tab.push(await p.evaluate(measure, t));
  }
  // các phần [hidden] khác (không thuộc nhóm tab): hiện ra rồi đo
  const an = await p.$$('main [hidden], section [hidden]');
  for (const e of an) {
    if (await e.evaluate(x => !!x.closest('[data-tab],[role="tabpanel"]') || !x.hidden)) continue;
    await e.evaluate(x => { x.hidden = false; });
    tab.push(await p.evaluate(measure, e));
    await e.evaluate(x => { x.hidden = true; });
  }
  if (tab.length) inRa(`${ten} @${w} (${tab.length} trạng thái ẩn)`, gop(tab), false);
  await p.close();
}
await b.close();
