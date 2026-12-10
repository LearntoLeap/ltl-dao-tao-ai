# Visual guide – Training AI cơ bản LtL

_Chốt hướng: 09/12/2026 · **Trang cuộn kể chuyện có mascot** · mỗi module là một trang HTML cuộn dọc, tương tác, không có tài liệu phát tay_

Hướng slide deck (B · Gradient LtL) đã bị loại; các file cũ để lưu trong `deck/` và `phuong-an/`.
Hướng hiện tại lấy cảm hứng từ ba mẫu người dùng gửi:
- Chân trang Google Labs: hình phẳng, nhãn dán viên thuốc xoay nghiêng, chữ thương hiệu đen khổng lồ.
- Poster ID Studio: giấy kẻ ô, chữ in hoa đen có mascot chèn giữa chữ, chữ sáp màu.
- Khối gradient sần có mắt viên thuốc phát sáng.

Màu và font vẫn lấy từ bộ nhận diện LtL: tím `#6C43B1`, hồng `#F07A95`, font Montserrat.

## Các file

| File | Dùng để |
|---|---|
| `cuon/index.html` | Trang khoá học: dẫn tới M1–M5, M4-2 và bốn phần mở rộng. |
| `cuon/m1-ban-chat-ai.html`, `m2-cac-loai-ai.html`, `m3-cong-cu-ai.html`, `m4-dung-ai-hieu-qua.html`, `m4-2-skill.html`, `m5-vibe-coding.html`, `e2-tu-dong-hoa.html`, `e3-noi-dung-da-phuong-tien.html`, `e5-do-hieu-qua.html`, `e7-tu-cap-nhat-ai.html` | Mỗi module một trang. **M1 là trang mẫu**: copy cấu trúc của nó. Thứ tự đọc: M1 → M5 (M4-2 sau M4), rồi E2 → E3 → E5 → E7 → trang khoá học. |
| `kiem-tra/bo-cuc.mjs` | Công cụ đo bố cục (mục 8). |
| `kiem-tra/noi-tu.py` | Nối bằng `&nbsp;` các từ ghép hay bị tách dòng (mục 8). |
| `cuon/ltl-cuon.css` | Màu, chữ, lưới, mọi khối dùng chung. Mọi trang dùng chung, **không sửa riêng cho một trang**. |
| `cuon/ltl-cuon.js` | Vẽ mascot, các bộ lọc SVG, hiện dần khi cuộn, chữ hiện theo cuộn, thẻ chọn, thẻ lật, thanh tiến trình. |
| `assets/logo-ltl*.png` | Logo (màu, trắng, rút gọn). |

Phần riêng của một trang (một sơ đồ, một trò tương tác) viết trong `<style>` và `<script>` ngay trong file trang đó.

---

## 1. Bốn quy tắc bố cục (người dùng đã phàn nàn về đúng những lỗi này)

1. **Không chồng chữ.** Chữ không bao giờ nằm đè lên mascot, nhãn dán hay chữ khác. Nhãn dán, lời thoại, mascot đi trong dòng (flex/grid), không đặt `position:absolute` lên vùng có chữ. Chỉ khối trang trí không có chữ (cụm hình chân trang) mới được xếp chồng.
2. **Không để trống.** Mỗi màn hình có một thứ chính và nội dung của nó. Khoảng cách giữa các phần là `--khoang` (56–104px), không dùng khoảng trống lớn hơn. Không có cảnh ghim (sticky) kéo dài nhiều màn hình.
3. **Ngắn và có hình.** Mỗi phần một ý, tối đa 2–3 câu chữ thường. Ý nào minh hoạ được thì vẽ ra (mascot, truyện tranh nhiều khung, poster, khung chat, sơ đồ), đừng viết thành đoạn văn. Một trang module khoảng 10–14 phần.
4. **Không ngắt dòng cắt nghĩa.** Tiếng Việt có từ nhiều tiếng, trình duyệt sẵn sàng tách “công / cụ” ra hai dòng. `ltl-cuon.css` đã cho tiêu đề, nhãn dán, lời thoại `text-wrap: balance` và đoạn văn `pretty`; còn lại tự nối: trong tiêu đề, nhãn dán, câu xen, nối các tiếng của một từ hoặc một cụm không được tách bằng `&nbsp;` (`TỰ&nbsp;ĐỘNG&nbsp;HOÁ`, `vibe&nbsp;coding`, `15:00&nbsp;Thứ&nbsp;Sáu`) hoặc bọc `<span class="lien">`. Không để một tiếng đứng trơ ở dòng cuối.

## 2. Màu

| Biến | Hex | Dùng cho |
|---|---|---|
| `--giay` | `#F7F6F2` | Nền giấy, có lưới ô 28px |
| `--muc` | `#121016` | Chữ, viền 2.5px, nền dải tối |
| `--muc-2` | `#4A4656` | Chữ phụ (chỉ chú thích) |
| `--tim` | `#6C43B1` | Màu thương hiệu: thanh tiến trình, nhãn gắn, nút khi rê chuột |
| `--hong` / `--hong-chu` | `#F07A95` / `#B83A63` | Nhấn; `--hong-chu` cho chữ hồng trên nền giấy |
| `--vang` `--xanh` `--cam` `--tia` `--chanh` `--la` | `#FFE94D` `#7B93F5` `#F2935C` `#F5BDF2` `#DCEB6E` `#86E39A` | Màu nhãn dán, thẻ, hình khối |
| Nền dải | `.nen-tia` `.nen-hong` `.nen-vang` `.nen-toi` | Xen kẽ nền giữa các phần để nhịp cuộn rõ |

Chữ trên nền màu luôn là `--muc` (trừ `.nen-toi`, `.the.toi`, `.dan-nhan.den`). Chữ sáp màu (`.chu-sap`) chỉ dùng cho 1–2 từ trong một câu xen giữa.

## 3. Chữ

Một font Montserrat (500–900), một font phụ JetBrains Mono chỉ cho nhãn chương và ví dụ câu lệnh.

| Lớp | Dùng cho |
|---|---|
| `.khong-lo` | Tiêu đề mở đầu trang (h1), in hoa, có thể chèn mascot giữa chữ bằng `.chen` |
| `.tieu-de` | Tiêu đề phần (h2), in hoa, **tối đa 2 dòng** ở mọi khổ màn hình (~30 ký tự) |
| `.tieu-vua` | Tiêu đề nhỏ (h3) |
| `.dan` | Câu dẫn 19–23px, tối đa 36 ký tự/dòng |
| `.ke-chuyen` + `data-chu` | Lời kể hiện dần từng chữ khi cuộn; dùng 1 lần mỗi chương |
| `.phat-bieu` | Câu chốt lớn, ≤ 6 từ |
| `.cau-xen` | Câu xen giữa hai chương, ≤ 2 dòng ngắn |
| `.chuong` | Nhãn chương: `<p class="chuong"><b>Chương 2</b> Tên ngắn</p>` |
| `mark` | Gạch vàng dưới cụm từ quan trọng |

**Khoảng cách dòng:** dấu tiếng Việt chồng trên chữ hoa (Ấ, Ể, Ỗ) cao tới 1,08 lần cỡ chữ, dấu nặng (Ọ, Ệ) sâu 0,27 lần, nên chữ đậm nhiều dòng giữ `line-height` ≥ 1.25 nếu in hoa, ≥ 1.2 nếu chữ thường. Sát hơn là dấu chạm vào dòng trên.

Chữ đọc được không nhỏ hơn 13px. Câu tiếng Việt viết hoa đầu câu (sentence case), trừ tiêu đề in hoa bằng CSS.

## 4. Mascot

Vẽ bằng `ltl-cuon.js`, chỉ cần một thẻ rỗng:

```html
<div class="ms" data-ms="lip"></div>                         <!-- robot Líp đầy đủ -->
<div class="ms" data-ms="lip" data-dang="dau"></div>         <!-- chỉ đầu (ảnh đại diện, chèn giữa chữ) -->
<div class="ms" data-ms="lip" data-mood="vui" data-vay></div><!-- vui, vẫy tay -->
<div class="ms" data-ms="co" data-mau="cam" data-mood="vui"></div> <!-- bạn hình khối -->
```

- **Líp**: robot mềm, đầu bo tròn màu gradient hồng → tím có hạt nhiễu, màn hình mặt tím than, mắt viên thuốc trắng phát sáng, ăng-ten đèn hồng. Líp là AI trong mọi module: Líp làm việc, Líp nói, Líp lo lắng khi thiếu thông tin.
- `data-mood`: (trống) bình thường · `vui` · `lo` · `ngu` (nhắm mắt) · `ngac` (ngạc nhiên).
- `data-mau` đổi màu robot hoặc hình khối: `xanh vang cam la tia hong chanh tim` hoặc mã hex.
- **Bạn hình khối** (`data-ms`): `banh` (bánh răng cưa), `vuong`, `co` (cỏ bốn lá), `hoa`, `tron`. Dùng làm nhân vật phụ, minh hoạ khái niệm (mỗi khái niệm một hình một màu), hoặc đánh dấu ý mang về. Trong M1, 4 tên `mo-hinh`, `ngu-canh`, `giao-viec`, `kiem-duyet` là 4 yếu tố của công thức.
- Kích thước bằng `--co` (mặc định 180px). Thêm `.troi` để lơ lửng.
- `data-hinh="banh|vuong|co|hoa|tron"` + `data-mau`: hình phẳng không mặt, làm nền cho chữ (`.khoi-chu`) hoặc trang trí chân trang.

## 5. Khối dựng sẵn (trong `ltl-cuon.css`)

| Khối | Dùng khi |
|---|---|
| `.hai` (`.trai-rong`, `.phai-rong`, `.dau`), `.ba`, `.bon`, `.cot` | Lưới 2/3/4 cột, tự về 1 cột trên điện thoại |
| `.dan-nhan` (+ màu) trong `.dong-nhan` | Nhãn dán viên thuốc xoay nghiêng; liệt kê ý ngắn |
| `.noi` + `.loi` | Mascot nói một câu (lời thoại đặt cạnh, không đè) |
| `.khung-chat` + `.tin` (`.toi`) + `.bong` + `.nhan-gan` | Khung trò chuyện người – AI; `.nhan-gan` đánh dấu từng phần của câu lệnh |
| `.truoc-sau` (`.sau`) | So sánh trước / sau |
| `.truyen` + `.tranh` (`.ve`, `p > b`) + `.giay-to` (`.mo`) + `.ban-nho` | Truyện tranh 2–4 khung có mascot và giấy tờ |
| `.bac` (`--so`, `--h`, `--c`) | Bậc thang tăng dần (cấp độ, mức tự chủ) |
| `[data-tab]` + `.tab-nut button[data-chon]` + `[data-o]` | Thẻ chọn: bấm để xem từng loại |
| `.luoi-lat` + `.lat` | Thẻ lật hiểu lầm → sự thật |
| `.tach` | Hai phía Bạn / Líp |
| `.the` (+ màu, `.dac` bỏ viền) | Thẻ nội dung |
| `.khoi-chu` + `data-hinh` | Chữ nằm trong hình phẳng |
| `.minh-hoa` | Khung trắng viền đen cho một hình vẽ tự làm |
| `.xen` + `.cau-xen` | Câu xen giữa chương |
| `.y-chinh` | Danh sách ý mang về, mỗi ý một mascot |
| `.dau-trang`, `.chan` | Đầu trang, chân trang (copy nguyên từ M1, đổi tên module và liên kết) |

Hiện dần khi cuộn: thêm `data-hien` vào khối (tối đa ~6 khối mỗi phần).

Lưu ý khi viết phần riêng của trang:
- **Tên lớp đã dùng chung, không đặt trùng:** `hong vang tia xanh chanh cam la den trang vien toi dac nho mono chot hoi mo dang-chon`. Ví dụ đặt `.cam` cho một sơ đồ sẽ làm hỏng mọi nhãn dán màu cam.
- `[hidden]` luôn ẩn, kể cả khối có `display` riêng. Thẻ chọn tự gắn `role="tabpanel"`, `aria-controls` và hỗ trợ phím mũi tên.

## 5b. Hình động tự chạy và tương tác (thêm ngày 11/12/2026)

Người dùng muốn trang bớt “chỉ đọc chữ”: hình động tự chạy khi cuộn tới (kiểu video minh hoạ ngắn), và vài chỗ để bấm, kéo, chọn. Mẫu đã làm ở M1 (`#doan`: token, hỏi nhanh; `#mat-ban`: bàn có giới hạn; `#nen-giao`: xếp việc).

**Hình động `[data-dong]`** (khung chung trong `ltl-cuon.js`): vào giữa màn hình thì chạy và lặp; cuộn đi thì dừng và về khung tĩnh; giảm chuyển động thì chỉ có khung tĩnh.
- Đồng hồ nhịp: `data-buoc="N"` cho biến `--b` đi 0 → N, mỗi nhịp `data-nhip` ms (mặc định 400), đứng ở N thêm `data-nghi` nhịp (mặc định 4) rồi lặp. Khi không chạy, `--b` = `data-tinh` (mặc định N).
- Phần tử có `style="--n:3"` (viết liền, không dấu cách) tự có `--da` = 0 trước nhịp 3, = 1 từ nhịp 3. Dùng `--da` cho `opacity`, `translate`, màu nền… kèm `transition` để mượt. Muốn “biến mất sau k nhịp” thì tự tính thêm biến (xem `.ban-dong li { --di }`).
- `[data-dem]` bên trong hiện số nhịp hiện tại (đếm token, đếm lượt).
- Hoạt ảnh liên tục (nhấp nháy, lắc) chỉ khai báo dưới `.dang-chay`, để cuộn đi là dừng.
- **Khung tĩnh phải tự đọc được ý**: chọn `data-tinh` là khung nói rõ nhất. Đặt `style="--b:N"` trên khối để không có JS vẫn đúng.
- Khối hình động: `<figure class="hinh-dong" … role="img" aria-label="nói ý của hình">` với phần vẽ `aria-hidden="true"` và một `figcaption` ngắn. Nếu hình nằm trong khung có sẵn (ví dụ `.tranh .ve` đã `aria-hidden`), chữ bên cạnh phải nói được ý.
- Mỗi hình một ý, 4–12 nhịp, chu kỳ 4–8 giây, ít phần tử, chữ trong hình ≥ 13px. Phần tử chưa tới lượt để `opacity: 0` (công cụ đo bỏ qua chữ trong suốt), không đặt tuyệt đối đè lên chữ.
- Có sẵn: `.token-hang` + `.token-dem` (câu tách thành token, đếm), `.ban-dong` (bàn chứa `--cho` tờ, tự còn 2 tờ khi bàn hẹp dưới 300px; tờ cũ bị đẩy ra bên trái) + `p.quen` đặt trong `.ban-dong` sau `ol` (hiện khi đã có tờ bị đẩy ra).

**Hỏi nhanh `[data-hoi]`**: `.hoi-nhanh` > `.hoi-cau` + `.hoi-chon` > `button[data-giai]` (đáp án đúng thêm `data-dung`) + `p.phan-hoi`. Bấm là báo ngay “Đúng rồi. / Chưa đúng.” kèm lời giải; bấm lại được. Dùng cho câu hỏi kiểm hiểu, chọn mô hình theo việc, chọn cách làm.

**Xếp loại `[data-xep]`**: `.xep.hoi-nhanh` > `.hoi-cau`, `.xep-kho` > `button[data-vao="khoa"][data-giai="giải thích khi xếp sai"]`, `.xep-thung` > `.o-thung` (`--c` màu nền) > `button[data-thung="khoa"]` + `.trong-thung`, rồi `.xep-chan` > `p.phan-hoi` + `button.nut-phu[data-xep-lai]`. Kéo bằng chuột/ngón tay, hoặc bấm thẻ rồi bấm ô (bàn phím dùng được). 5–8 thẻ, 2–3 ô.

**Mở đáp án**: `<details class="mo-dap"><summary>Câu hỏi</summary>…</details>`.

**Thanh kéo**: `<input type="range" class="keo">` + `<output>`; phần tính toán viết trong `<script>` của trang, nhãn đọc được bằng `aria-valuetext` nếu giá trị là chữ. Chỉ dùng số có trong nội dung nguồn; số minh hoạ phải ghi “minh hoạ”.

**Trước / sau**: `.truoc-sau` có sẵn; muốn bấm để đổi thì dùng `[data-tab]` hai thẻ “Trước”, “Sau”.

Nguyên tắc: mỗi trang 2–4 chỗ tương tác hoặc hình động, đặt ở ý chính, thay cho khối tĩnh cùng ý khi được (không làm trang dài thêm nhiều). Không chép mã, hình, minh hoạ của trang tham khảo (nhatanh.ai dùng video MP4 dựng sẵn, lặp, tắt tiếng); ở đây làm bằng HTML/CSS cho nhẹ và sửa chữ được.

## 6. Ví dụ dùng trong bài

- Ví dụ chung, ai cũng làm: **soạn văn bản** (thông báo, kế hoạch, báo cáo), **thiết kế** (poster, slide), tóm tắt tài liệu, phân tích bảng số.
- Không dùng ví dụ gửi email cho hiệu trưởng hay tình huống quá riêng của một bộ phận.
- Ví dụ xuyên suốt M1: làm poster cho buổi chia sẻ nội bộ “AI cho dân văn phòng”. Các module sau có thể nhắc lại.
- Không bịa số liệu, khách hàng hay trích dẫn. Tên công cụ thật (Claude, ChatGPT, Gemini, Canva…) dùng đúng như nội dung đào tạo.

## 7. Cấu trúc một trang module

1. Đầu trang (`.dau-trang`): logo dẫn về `index.html`, 3–4 liên kết chương, nhãn “Mx · Tên”.
2. Mở đầu (`.mo-dau`): h1 `.khong-lo` có đầu Líp chèn **sau một từ trọn vẹn** (`Hoá&nbsp;<span class="chen">…</span>`), **không bao giờ thay một chữ cái** (người đọc thấy “VIDE” thay vì “VIDEO”), 1 câu tóm, nút “Bắt đầu”, Líp lớn + 1 lời thoại.
3. 8–12 phần nội dung, xen nền giấy và nền dải màu, mỗi phần một hình minh hoạ chính.
4. Ít nhất **một thứ để bấm** gắn với ý chính của module (M1: công thức kết quả).
5. Hiểu lầm (thẻ lật) nếu nội dung có.
6. Ý mang về (`.y-chinh`).
7. Chân trang (`.chan`): nhãn dán, cụm hình, nút sang module sau, danh sách module (`aria-current="page"` ở trang hiện tại), chữ “Learn to Leap” khổng lồ.

## 8. Kiểm tra trước khi giao

Đo bố cục (cần Playwright cài toàn cục, `npm i -g @playwright/cli`):

```bash
NP="$(npm root -g)/@playwright/cli/node_modules" node visual/kiem-tra/bo-cuc.mjs http://127.0.0.1:8765/cuon/<trang>.html
```

Công cụ đo 7 bề rộng (1440 đến 360px), mỗi bề rộng hai lượt (như mở ra, và mở hết tab ẩn), báo: nét chữ đè nét chữ (tính theo dấu tiếng Việt thật), mascot hoặc nhãn đè chữ, chữ tràn khung, một tiếng đứng một mình ở dòng cuối. Phải bằng 0 hết. Thêm `DONG=1` để in từng dòng của mọi tiêu đề nhiều dòng, rồi đọc và nối các từ bị tách.

Từ 11/12/2026 công cụ đo báo thêm loại **cắt**: chữ hoặc hình trong tiêu đề bị khung `overflow: hidden/clip` hay mép màn hình cắt mất một phần (khung cuộn được thì bỏ qua). Dòng kết quả sạch: `đè 0 · vật 0 · tràn 0 · cắt 0 · mồ côi 0`. Ở 320px một số trang (M4, M5) còn tràn nhẹ; chuẩn tối thiểu là 360px.

Nối từ ghép: `python visual/kiem-tra/noi-tu.py visual/cuon/<trang>.html`. Script giữ một danh sách từ ghép hay bị tách (công cụ, tự động hoá, báo cáo…), thay dấu cách giữa chúng bằng `&nbsp;`, bỏ qua thẻ, `<script>`, `<style>`, chạy lại nhiều lần vẫn an toàn. Gặp từ mới bị tách thì thêm vào danh sách `CUM`. Sau khi nối phải đo lại: chữ nối dài có thể tràn ô hẹp, khi đó cho xuống dòng có chủ ý (`<br>`) hoặc rút gọn chữ.

Sau đó chạy công cụ soát thiết kế:

```bash
node C:/Users/HP/.claude/skills/design-taste-frontend/scripts/inspect.mjs http://127.0.0.1:8765/cuon/<trang>.html --out <thư-mục-tạm> --allow eyebrow,mono,shadow,few-pictures,numbering,hairline,text-shadow
```

Mở ảnh chụp ở 1440 / 768 / 390px, sửa đến khi không còn chồng chữ, tiêu đề quá 2 dòng, chữ dưới 13px.
Các cảnh báo đã chấp nhận, kèm lý do:
- `palette-cream`: nền giấy theo mẫu người dùng gửi.
- `palette-purple`: tím `#6C43B1` là màu thương hiệu LtL.
- `no-footage`: không có video thật phù hợp.
- `dashed`: giấy tờ “chưa đặt lên bàn”.
- `card-rows`: chấp nhận ở mức vừa phải.

`impeccable detect <file>` báo `cramped-padding` cho các dải nền màu là báo nhầm: `.khung` đã có lề hai bên.
Tôn trọng `prefers-reduced-motion`: mọi chuyển động trong `ltl-cuon.css` đã tắt sẵn, phần riêng của trang cũng phải tắt.
