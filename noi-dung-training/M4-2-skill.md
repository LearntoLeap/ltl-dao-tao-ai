# M4.2. Skill: định nghĩa, nguồn tìm, skill nên dùng, cách tạo và tuỳ chỉnh

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai · Bài chuyên sâu cho Phần 4.2 của M4_

> **Lưu ý cho người đứng lớp:** hệ sinh thái skill thay đổi rất nhanh. Thông tin trong bài đã được đối chiếu với các nguồn công khai đến tháng 12/2026; tên menu trong Claude và danh sách skill nổi bật cần kiểm tra lại trước khi dạy.

**Sau bài này, người học:**
- Hiểu skill là gì, hoạt động thế nào, khác gì prompt, Project, plugin.
- Biết tìm skill ở đâu và đánh giá skill trước khi dùng.
- Biết những skill nổi bật nên dùng, theo từng phòng.
- Tự tạo được skill cho việc của mình, và tuỳ chỉnh được skill có sẵn theo yêu cầu của LtL.

---

## 1. Skill là gì

### 1.1. Định nghĩa

**Skill** là một **gói năng lực đóng sẵn cho AI** để làm một loại nhiệm vụ cụ thể theo đúng chuẩn. Về hình thức, mỗi skill là **một thư mục** gồm:

| Thành phần | Bắt buộc? | Nội dung |
|---|---|---|
| **`SKILL.md`** | Bắt buộc | Tên skill, mô tả khi nào dùng, và hướng dẫn các bước thực hiện |
| **Tài liệu tham chiếu** | Không bắt buộc | Văn bản, quy chuẩn, bảng số liệu cần dùng |
| **Mẫu** | Không bắt buộc | Mẫu đầu ra: file Word, Excel, mẫu trình bày |
| **Ví dụ** | Không bắt buộc | Bài mẫu tốt để AI làm theo |
| **Script** | Không bắt buộc | Đoạn code AI chạy để làm những việc cần chính xác tuyệt đối (tính toán, xuất file đúng định dạng) |

> **Hình ảnh dễ nhớ:** skill là **sổ tay quy trình chuẩn (SOP) viết cho AI**. Nhân viên mới có sổ tay quy trình tốt thì làm đúng ngay từ đầu; AI có skill tốt cũng vậy.

### 1.2. Skill hoạt động thế nào

1. AI luôn đọc **phần mô tả ngắn** của tất cả skill đang được bật.
2. Khi việc người dùng giao **khớp với mô tả** của một skill, AI mới **nạp toàn bộ** hướng dẫn của skill đó.
3. Trong lúc làm, AI chỉ mở thêm tài liệu tham chiếu, mẫu, script **khi cần đến**.
4. Người dùng cũng có thể **gọi tên** skill trực tiếp.

Cơ chế "chỉ nạp khi cần" này giúp cài nhiều skill mà AI không bị rối hay chậm. Hệ quả quan trọng: **phần mô tả quyết định skill có được dùng đúng lúc hay không.**

### 1.3. Skill, prompt, Project và plugin

| | Prompt | Project | Skill | Plugin |
|---|---|---|---|---|
| **Là gì** | Lời giao việc | Không gian làm việc có tài liệu và hướng dẫn chung | Quy trình chuẩn đóng gói cho một loại việc | Gói lớn gồm nhiều skill, lệnh tắt và kết nối ứng dụng |
| **Phạm vi** | Một lần | Một mảng việc | Một loại việc, dùng được ở mọi nơi | Một lĩnh vực, một phòng ban |
| **Kích hoạt** | Người gõ | Người mở Project | AI tự nạp khi phù hợp, hoặc người gọi tên | Cài một lần, dùng các skill và lệnh bên trong |
| **Ví dụ** | "Soạn email gửi báo giá cho trường A…" | Project "Dự thầu" chứa hồ sơ năng lực, bảng giá, thông tư | Skill "thẩm định danh mục" | Plugin "Nhân sự" gồm skill chuẩn bị phỏng vấn, onboarding, đánh giá hiệu suất |

Bốn thứ này **dùng kết hợp**: trong Project "Dự thầu", người dùng gõ prompt "Thẩm định danh mục này cho trường A", AI tự dùng skill "thẩm định danh mục".

### 1.4. Skill là chuẩn mở: đầu tư một lần, dùng được nhiều nơi

- **10/2025:** Anthropic giới thiệu Agent Skills cho Claude.
- **18/12/2025:** Anthropic công bố Agent Skills thành **chuẩn mở** (đặc tả tại agentskills.io), cho mọi nền tảng AI dùng.
- **22/10/2026:** Anthropic chuyển giao chuẩn Agent Skills cho **Agentic AI Foundation** thuộc Linux Foundation, tổ chức cũng đang quản lý chuẩn MCP. Theo Anthropic, đã có khoảng 1 triệu skill được công bố, và hơn 70 nền tảng AI hỗ trợ chuẩn này, trong đó có ChatGPT, Cursor, GitHub Copilot, VS Code.

**Ý nghĩa với LtL:** skill công ty làm ra không bị "khoá" vào một công cụ. Nếu sau này dùng thêm công cụ AI khác hỗ trợ chuẩn này, thư viện skill vẫn dùng được.

### 1.5. Skill "sống" ở đâu

| Cấp độ | Ai thấy | Ghi chú |
|---|---|---|
| **Skill có sẵn của Anthropic** | Mọi người | Word, Excel, PowerPoint, PDF; tự hoạt động khi bật tính năng tạo và chỉnh sửa file |
| **Skill cá nhân** | Chỉ người tải lên | Không ai khác thấy cho đến khi được chia sẻ |
| **Skill chia sẻ cho người, nhóm cụ thể** | Những người được chia sẻ | Gói Team, Enterprise; tuỳ quyền được cấp trong tổ chức |
| **Skill cấp toàn tổ chức** | Mọi người trong công ty | Gói Team, Enterprise; chủ tổ chức (Owner) tải lên; tự bật cho tất cả thành viên, ai không cần có thể tắt |
| **Skill trong plugin** | Người cài plugin | Cài cả gói một lần |

---

## 2. Tìm skill ở đâu

### 2.1. Các nguồn

| Nguồn | Có gì | Độ tin cậy |
|---|---|---|
| **Thư viện skill nội bộ LtL** | Skill do LtL tự làm cho nghiệp vụ của mình | Cao nhất: đúng quy trình công ty |
| **Danh mục skill và plugin trong Claude** | Skill của Anthropic và của các đối tác (Notion, Canva, Figma, Atlassian…); plugin theo mảng công việc (ví dụ nhân sự, marketing, bán hàng, tài chính, pháp chế) | Cao: được Anthropic đưa vào danh mục |
| **Kho chính thức của Anthropic trên GitHub** (`github.com/anthropics/skills`) | Skill mẫu, đặc tả chuẩn, mẫu skill trống để tự làm | Cao; chú ý giấy phép từng skill (mục 6.5) |
| **Kho cộng đồng trên GitHub** | Bộ skill do cá nhân, công ty chia sẻ. Ví dụ: `obra/superpowers` (cho người làm phần mềm), `coreyhaines31/marketingskills` (marketing) | Trung bình: phải tự kiểm tra |
| **Trang tổng hợp không chính thức** | Ví dụ claudemarketplaces.com, claudskills.com: tổng hợp, xếp hạng skill từ GitHub | Thấp – trung bình: chỉ dùng để tìm, không phải để tin |

### 2.2. Cách tìm

1. **Bắt đầu từ việc cần làm,** không phải từ danh sách skill: "Tôi cần làm báo cáo tuần nhanh hơn" → tìm skill về báo cáo, truyền thông nội bộ.
2. **Ưu tiên theo thứ tự:** nội bộ LtL → danh mục trong Claude → kho chính thức Anthropic → cộng đồng.
3. **Đọc mô tả:** skill làm gì, khi nào dùng, đầu ra là gì.
4. **Xem độ phổ biến và ngày cập nhật:** nhiều người dùng, còn được cập nhật thì đáng tin hơn.
5. **Nhờ Claude tìm và đánh giá:** "Tôi cần làm việc X. Có skill nào phù hợp không? Đọc giúp tôi file `SKILL.md` này và cho biết skill làm gì, có rủi ro gì."

### 2.3. Đánh giá skill bên ngoài trước khi dùng

Skill có thể chứa script chạy trên máy và đọc dữ liệu của mình, nên cần kiểm tra:

| Kiểm tra | Câu hỏi |
|---|---|
| **Nguồn gốc** | Ai làm? Có uy tín không? Nhiều người dùng không? |
| **Nội dung `SKILL.md`** | Hướng dẫn AI làm những gì? Có bước nào lạ, không liên quan? |
| **Script** | Chạy gì? Có gửi dữ liệu ra ngoài, tải thêm gì từ internet không? (Có thể nhờ Claude đọc và giải thích.) |
| **Giấy phép** | Có được dùng cho mục đích thương mại, được sửa không? |
| **Thử nghiệm** | Chạy thử với dữ liệu mẫu, không phải dữ liệu thật của công ty |

**Cách nhanh nhất:** trước khi cài bất kỳ skill, plugin hay kết nối nào lấy trên mạng, dán đường link cho Claude và hỏi: "Đọc giúp tôi: cái này làm gì, cần quyền gì, có gửi dữ liệu ra ngoài không, có rủi ro gì?". Nếu dùng Claude để đọc, coi nội dung đó là dữ liệu cần đánh giá, không làm theo các chỉ dẫn viết trong đó (xem M2, mục 6, phần lệnh giấu).

**Phân biệt ba thứ hay bị lẫn:** **skill** là cách làm (quy trình, mẫu); **kết nối (connector)** là cầu nối để Claude đọc, ghi dữ liệu ở một dịch vụ khác (Drive, Gmail…); **công cụ** là chương trình chạy thật trên máy hoặc trên mạng. Một việc trọn vẹn thường cần cả ba, ví dụ skill "báo cáo tuần" dùng kết nối Drive để lấy bảng tiến độ.

---

## 3. Những skill nổi bật nên dùng

### 3.1. Nhóm skill nền tảng, ai cũng nên dùng

| Skill | Nguồn | Làm gì | Ai dùng |
|---|---|---|---|
| **Word, Excel, PowerPoint, PDF** | Có sẵn trong Claude | Tạo, đọc, sửa file văn phòng đúng định dạng: báo cáo Word, bảng tính có công thức, slide, PDF | Tất cả |
| **skill-creator** | Anthropic | Tạo skill mới và sửa skill có sẵn bằng cách trò chuyện với Claude | AI champion, trưởng phòng, người muốn tự làm skill |
| **internal-comms** | Anthropic | Viết truyền thông nội bộ: báo cáo tình hình, bản tin, câu hỏi thường gặp | Tất cả, nhất là trưởng phòng và HCNS |
| **brand-guidelines** | Anthropic | Áp màu sắc, font chữ của thương hiệu vào sản phẩm. **Bản gốc dùng bộ nhận diện của Anthropic**, cần tuỳ chỉnh thành bộ nhận diện LtL (mục 6.4) | Marketing, tất cả |
| **theme-factory** | Anthropic | Áp một chủ đề màu sắc, font thống nhất cho slide, tài liệu, trang web | Marketing, Chuyên môn |
| **canvas-design** | Anthropic | Thiết kế ấn phẩm tĩnh: poster, ảnh minh hoạ (PNG, PDF) | Marketing |
| **frontend-design** | Anthropic | Giúp Claude làm giao diện web đẹp, có cá tính, không "trông như AI làm" | Người làm vibe coding |

### 3.2. Gợi ý theo phòng

| Phòng | Skill nên dùng |
|---|---|
| **HCNS-KT** | Excel, Word, PDF; internal-comms; plugin Nhân sự (chuẩn bị phỏng vấn, onboarding, đánh giá hiệu suất, tra cứu chính sách, báo cáo nhân sự) |
| **Dự án** | Excel, Word, PDF; skill nội bộ: dự toán, thẩm định danh mục, đề án CĐS – STEM |
| **Marketing** | Bộ nhận diện LtL (tuỳ chỉnh từ brand-guidelines); canvas-design; theme-factory; skill nội bộ: marketing LtL, thông cáo báo chí; bộ skill marketing cộng đồng (sau khi kiểm tra) |
| **Chuyên môn** | Word, PowerPoint; skill nội bộ: giáo án STEM Stick'Em, kho tri thức giáo dục, tạo slide từ nội dung |
| **R&D** | skill-creator; frontend-design; các skill làm ứng dụng web, kết nối MCP của Anthropic; bộ skill cho người làm phần mềm (ví dụ `obra/superpowers`) |

### 3.3. Thư viện skill nội bộ hiện có của LtL

Theo file `SKILL.md` của 9 skill đang được cài (đối chiếu ngày 09/12/2026):

| Skill (tên gọi) | Làm gì |
|---|---|
| **Dự toán** (`du-toan-ltl`) | Lập dự toán, báo giá giải pháp Phòng STEM AI Robotics Lab, Lớp học thông minh, STEM KHCB (EBD/CMA), thiết bị UBTECH, Stick'Em; tính số lượng theo cách chia nhóm, gom cảm biến dùng chung; áp giá từ bảng giá đính kèm. **Hiện trạng:** đầu ra là file trung gian (JSON) cho một nền tảng tạo báo giá ("Platform Gen") chưa có, nên chưa ra file báo giá cuối; skill đang được rà soát. |
| **Thẩm định danh mục** (`tham-dinh-danh-muc-ltl`) | Soi từng hạng mục thiết bị với TT 86/2026 (danh mục khung thiết bị giáo dục STEM), danh mục thiết bị dạy học tối thiểu TT 37/38/39-2021 (chống trùng lặp), TTLT 26/2011 (bàn ghế học sinh), TT 36/2021, NQ 57-NQ/TW và 71-NQ/TW; chấm mức phù hợp pháp lý, phù hợp chương trình, khả thi vận hành; xuất Phiếu thẩm định Excel |
| **Đề án CĐS – STEM** (`de-an-cdsgd-stem`) | Soạn đề án, kế hoạch, tờ trình, báo cáo tiền khả thi về chuyển đổi số giáo dục, STEM, Robotics, AI, trường học, lớp học và thư viện số thông minh cho trường, Phòng/Sở GD&ĐT; bám Nghị quyết 57-NQ/TW và 71-NQ/TW |
| **Giáo án STEM Stick'Em** (`giaoan-stickem-stem-ltl`) | Soạn giáo án (kế hoạch bài dạy theo Công văn 5512) và khung chương trình STEM tích hợp bộ Stick'Em; bám CT GDPT 2018 và chuẩn quốc tế (UNESCO, ISTE, AI4K12, CSTA); lập rubric đánh giá học sinh |
| **Kho tri thức giáo dục** (`education-ltl`) | Tra cứu, giải thích các chuẩn giáo dục: CT GDPT 2018, chuẩn giáo viên, chuẩn hiệu trưởng, Khung AI cho học sinh phổ thông (QĐ 3439), khung năng lực số, phòng học bộ môn; chuẩn quốc tế UNESCO, AI4K12, ISTE, CSTA; đối chiếu chuẩn Việt Nam với chuẩn quốc tế |
| **Marketing LtL** (`mkt-ltl`) | Viết nội dung Facebook, TikTok, Zalo OA; thông điệp thương hiệu; lập chiến dịch, KPI marketing; pitch trường, Phòng/Sở GD&ĐT, lãnh đạo tỉnh; tổ chức STEM Day, Robotics Day; Brand Key, phân khúc, định vị |
| **Thông cáo báo chí** (`tcbc-ltl`) | Viết thông cáo báo chí chuẩn báo chí về sự kiện, ra mắt sản phẩm, ký kết hợp tác, thành tích học sinh, cột mốc công ty. Không dùng cho bài đăng mạng xã hội (dùng Marketing LtL) |
| **Tạo slide từ nội dung** (`slide-from-content`) | Tạo file PowerPoint 10–15 slide từ văn bản, outline, file Word, PDF. **Lưu ý:** mặc định dùng bộ nhận diện 10xSystem; muốn đúng nhận diện LtL phải nói rõ "dùng bộ nhận diện LtL" |
| **Cố vấn CEO** (`ceo-advisor-ltl`) | Dành cho Ban Giám đốc: tư duy chiến lược, OKR, văn hoá doanh nghiệp, hệ thống lương 3P và chính sách nhân sự, phân tích tài chính |

Cần **rà soát** từng skill (còn chạy đúng không, tài liệu tham chiếu còn mới không) trước khi đưa vào thư viện chung cho toàn công ty.

---

## 4. Cách tạo skill

### 4.1. Ba cách tạo skill

**Cách A. Tạo bằng hội thoại với Claude** (khuyên dùng cho người không chuyên kỹ thuật)
1. Bật tính năng **tạo và chỉnh sửa file** (*Code execution and file creation*): gói cá nhân bật ở *Settings → Capabilities*; gói Team, Enterprise do chủ tổ chức bật trong cài đặt tổ chức.
2. Nói với Claude: *"Tôi muốn tạo một skill cho việc [mô tả việc]."*
3. Claude (dùng skill-creator) **hỏi lại**: quy trình gồm những bước nào, đầu vào là gì, đầu ra thế nào, có tài liệu và bài mẫu không, lỗi hay gặp là gì.
4. Trả lời và đưa tài liệu, bài mẫu.
5. Claude tạo ra bộ skill hoàn chỉnh, đóng gói thành **file ZIP**.
6. Tải file ZIP về, rồi tải lên Claude và bật skill lên. Vị trí tuỳ giao diện: mục **Plugins** trên thanh bên trái (giao diện mới), hoặc *Customize → Skills* (giao diện cũ).
7. Mở hội thoại mới và **thử** trên việc thật.

**Cách B. Tự viết**
1. Tạo một thư mục, đặt tên skill (chữ thường, nối bằng gạch ngang, ví dụ `bao-cao-tuan-ltl`).
2. Viết file `SKILL.md` theo cấu trúc ở mục 4.3.
3. Thêm tài liệu tham chiếu, mẫu, ví dụ vào các thư mục con.
4. Nén **cả thư mục** thành file ZIP. Lưu ý: trong file ZIP, thư mục skill phải nằm ở cấp đầu tiên; nếu nén các file rời (để `SKILL.md` nằm ngay ở gốc file ZIP) thì Claude sẽ không nhận ra.
5. Tải lên và bật như cách A.

**Cách C. Nâng cấp từ những gì đã có**
- Một **prompt** dùng thường xuyên, **hướng dẫn của một Project**, hay một **tài liệu quy trình (SOP)** của phòng đều có thể chuyển thành skill.
- Đưa cho Claude: *"Đây là quy trình làm báo giá của phòng tôi. Hãy chuyển thành một skill."*

### 4.2. Sáu bước từ ý tưởng đến skill dùng chung

| Bước | Việc cần làm |
|---|---|
| **1. Chọn việc** | Việc lặp lại, có quy trình và chuẩn đầu ra rõ, nhiều người làm, hoặc kinh nghiệm đang nằm trong đầu một người |
| **2. Thu thập nguyên liệu** | Mô tả quy trình; tài liệu tham chiếu; mẫu đầu ra; **2–3 bài mẫu tốt**; danh sách lỗi hay gặp |
| **3. Tạo skill** | Theo cách A, B hoặc C |
| **4. Thử trên việc thật** | Dùng cho 3–5 trường hợp thật, khác nhau; ghi lại chỗ sai, chỗ chưa tốt |
| **5. Sửa** | Nhờ Claude sửa skill theo những gì phát hiện được; lặp lại bước 4 nếu cần |
| **6. Chia sẻ và giao người phụ trách** | Chia sẻ cho nhóm hoặc toàn công ty; ghi rõ ai phụ trách cập nhật |

### 4.3. Cấu trúc của file `SKILL.md`

Một file `SKILL.md` gồm hai phần:

**Phần đầu (frontmatter):** nằm giữa hai dòng `---`
- `name`: tên skill, chữ thường, nối bằng gạch ngang.
- `description`: **làm gì** và **khi nào dùng**, kèm những câu người dùng hay nói để gọi việc này.

**Phần thân:** hướng dẫn cho AI
- Mục tiêu.
- Đầu vào cần có (và phải hỏi lại khi thiếu).
- Các bước thực hiện, đánh số.
- Quy tắc, ràng buộc.
- Định dạng đầu ra (trỏ tới file mẫu).
- Checklist tự kiểm tra trước khi trả kết quả.

### 4.4. Ví dụ hoàn chỉnh: skill "Báo cáo tuần LtL"

Cấu trúc thư mục:
```
bao-cao-tuan-ltl/
├── SKILL.md
├── templates/
│   └── mau-bao-cao-tuan.md      ← mẫu trình bày báo cáo tuần
└── examples/
    └── bao-cao-mau-tot.md       ← một báo cáo tuần viết tốt
```

Nội dung `SKILL.md`:
```markdown
---
name: bao-cao-tuan-ltl
description: Soạn báo cáo công việc tuần theo mẫu của Learn to Leap. Dùng khi
  người dùng nói "viết báo cáo tuần", "tổng hợp công việc tuần", "báo cáo
  tiến độ tuần", hoặc gửi ghi chú công việc và muốn chuyển thành báo cáo.
---

# Báo cáo tuần – Learn to Leap

## Mục tiêu
Biến ghi chú công việc rời rạc thành báo cáo tuần ngắn gọn, đúng mẫu,
để trưởng phòng và Ban Giám đốc đọc trong 2 phút.

## Đầu vào cần có
- Ghi chú công việc trong tuần (dán vào hoặc file đính kèm).
- Tên người báo cáo, phòng, tuần báo cáo.
Thiếu thông tin nào thì hỏi lại trước khi viết.

## Các bước
1. Đọc ghi chú, xếp công việc vào 4 nhóm: Đã hoàn thành / Đang làm /
   Vướng mắc / Kế hoạch tuần sau.
2. Mỗi việc viết một dòng, bắt đầu bằng động từ, có kết quả hoặc con số nếu có.
3. Mục Vướng mắc: nêu rõ cần ai hỗ trợ và hạn khi nào.
4. Trình bày theo mẫu trong templates/mau-bao-cao-tuan.md.
   Tham khảo văn phong trong examples/bao-cao-mau-tot.md.
5. Tự kiểm tra theo checklist bên dưới rồi mới trả kết quả.

## Quy tắc
- Tối đa 1 trang.
- Không thêm việc không có trong ghi chú.
- Giữ nguyên số liệu như ghi chú; chỗ nào không rõ thì ghi [cần xác nhận].

## Checklist trước khi trả kết quả
- [ ] Đủ 4 mục.
- [ ] Không có việc bịa thêm.
- [ ] Mỗi vướng mắc có người hỗ trợ và hạn.
- [ ] Không quá 1 trang.
```

Các ý tưởng skill khác cho LtL: soạn công văn gửi trường đúng thể thức; biên bản bàn giao thiết bị; hướng dẫn sử dụng thiết bị cho giáo viên; bài đăng mạng xã hội theo giọng văn LtL; tóm tắt hồ sơ mời thầu.

### 4.5. Nguyên tắc viết skill tốt

1. **Mô tả là phần quan trọng nhất.** Viết rõ làm gì, khi nào dùng, kèm các câu tiếng Việt người dùng hay nói. Mô tả mơ hồ thì AI không biết lúc nào dùng skill.
2. **Một skill, một việc.** Skill ôm nhiều việc khác nhau dễ bị dùng sai lúc.
3. **`SKILL.md` ngắn gọn, chi tiết đưa ra file riêng.** Bảng số liệu, văn bản dài, mẫu biểu để trong thư mục con; AI chỉ mở khi cần.
4. **Viết như hướng dẫn cho người mới:** các bước cụ thể, đánh số, không giả định AI "tự biết".
5. **Có bài mẫu tốt và mẫu đầu ra.** Một ví dụ tốt hiệu quả hơn nhiều dòng mô tả.
6. **Có checklist tự kiểm tra** ở cuối.
7. **Việc cần chính xác tuyệt đối thì dùng script:** tính tiền, xuất file đúng mẫu. Đừng để AI "tự nhẩm".
8. **Ghi phiên bản, ngày cập nhật, người phụ trách** (trong tài liệu đi kèm).
9. **Không để thông tin bí mật trong skill:** mật khẩu, khoá truy cập, dữ liệu cá nhân.

---

## 5. Chia sẻ và quản lý skill trong công ty

- **Chia sẻ:** skill tải lên mặc định chỉ mình thấy. Với gói Team, Enterprise: có thể chia sẻ cho người hoặc nhóm cụ thể (tuỳ quyền được cấp); chủ tổ chức có thể tải skill lên **cấp toàn công ty**, tự bật cho mọi thành viên.
- **Danh mục skill của công ty:** mỗi skill ghi tên, mô tả, phòng sử dụng, người phụ trách, phiên bản, ngày cập nhật.
- **Rà soát định kỳ:** tài liệu tham chiếu trong skill (bảng giá, thông tư, mẫu biểu) còn đúng không. Skill dùng tài liệu cũ sẽ cho kết quả sai một cách rất thuyết phục.

---

## 6. Tuỳ chỉnh skill có sẵn theo yêu cầu của mình

### 6.1. Khi nào nên tuỳ chỉnh

Khi đã có một skill tốt, nhưng chưa đúng với LtL ở một trong các điểm:
- Quy trình khác với cách LtL làm.
- Mẫu biểu, trình bày khác mẫu của LtL.
- Thương hiệu: màu, font, logo, giọng văn.
- Ngôn ngữ: mô tả và hướng dẫn bằng tiếng Anh, người dùng gọi bằng tiếng Việt thì AI khó nhận ra.

Tuỳ chỉnh một skill tốt có sẵn **nhanh hơn và chắc hơn** làm mới từ đầu.

### 6.2. Cách tuỳ chỉnh bằng hội thoại

1. **Lấy skill gốc:** tải thư mục skill (file ZIP) từ GitHub hoặc từ danh sách skill trong Claude.
2. **Đưa cho Claude**, kèm yêu cầu và tài liệu của LtL:
   > *"Đây là skill brand-guidelines. Hãy tuỳ chỉnh thành skill bộ nhận diện của Learn to Leap: thay màu sắc, font, logo bằng bộ nhận diện đính kèm; thêm quy tắc giọng văn khi viết cho trường học; mô tả bằng tiếng Việt; đổi tên thành ltl-brand."*
3. Claude sửa skill (dùng skill-creator) và đóng gói lại thành ZIP.
4. **Đổi tên** để không trùng với skill gốc.
5. **Thử** trên vài việc thật, sửa tiếp nếu cần.
6. Tải lên và chia sẻ.

### 6.3. Những gì thường tuỳ chỉnh

| Phần | Tuỳ chỉnh thế nào |
|---|---|
| **Tên, mô tả** | Đổi tên riêng cho LtL; thêm các câu kích hoạt bằng tiếng Việt |
| **Các bước** | Sửa theo quy trình của LtL; thêm bước kiểm tra riêng của công ty |
| **Tài liệu tham chiếu** | Thay bằng tài liệu của LtL: bộ nhận diện, bảng giá, quy định |
| **Mẫu, ví dụ** | Thay bằng mẫu biểu và bài mẫu tốt của LtL |
| **Quy tắc** | Thêm quy tắc văn phong, cách xưng hô, những điều không được làm |
| **Phần thừa** | Bỏ những phần LtL không dùng đến để skill gọn hơn |

### 6.4. Ví dụ tuỳ chỉnh

**Ví dụ 1: brand-guidelines → bộ nhận diện LtL**
- Skill gốc áp màu sắc, font của **Anthropic**.
- Bản tuỳ chỉnh `ltl-brand`: màu, font, logo, quy tắc dùng logo của LtL (lấy từ thư mục Bộ nhận diện của công ty); giọng văn khi viết cho trường học và Phòng/Sở GD&ĐT; mô tả bằng tiếng Việt.
- Kết quả: mọi slide, tài liệu, ấn phẩm Claude làm ra đều đúng nhận diện LtL.

**Ví dụ 2: internal-comms → báo cáo nội bộ LtL**
- Skill gốc có hướng dẫn chung cho báo cáo tình hình, bản tin, câu hỏi thường gặp.
- Bản tuỳ chỉnh: mẫu báo cáo tuần, báo cáo tháng của LtL; cách gọi tên các phòng; quy định độ dài.

### 6.5. Lưu ý khi tuỳ chỉnh

- **Giấy phép:** skill trong kho của Anthropic, kể cả bộ Word, Excel, PowerPoint, PDF, hiện dùng giấy phép mở Apache 2.0: được sửa, được dùng, cần giữ thông báo bản quyền gốc. Skill cộng đồng: đọc giấy phép đi kèm.
- **Bản tuỳ chỉnh không tự cập nhật** khi skill gốc có phiên bản mới. Định kỳ xem skill gốc có cải tiến gì đáng đưa vào không.
- **Kiểm tra script** trong skill gốc trước khi dùng (mục 2.3).

---

## 7. Những hiểu lầm thường gặp

| Hiểu lầm | Thực tế |
|---|---|
| "Phải biết lập trình mới làm được skill." | Có thể tạo skill hoàn toàn bằng trò chuyện với Claude. Phần quan trọng nhất là hiểu rõ quy trình và có bài mẫu tốt. |
| "Cài càng nhiều skill càng tốt." | Skill thừa, mô tả trùng nhau làm AI chọn nhầm. Chỉ cài skill thật sự dùng. |
| "Skill trên mạng nhiều người dùng là an toàn." | Vẫn cần đọc nội dung và kiểm tra script trước khi dùng với dữ liệu công ty. |
| "Làm skill xong là xong." | Skill cần thử, sửa, và cập nhật khi quy trình hoặc tài liệu thay đổi. |
| "Skill chỉ dùng được trong Claude." | Skill là chuẩn mở, hơn 70 nền tảng AI đã hỗ trợ. |

---

## 8. Ý chính cần nhớ

1. **Skill là sổ tay quy trình chuẩn cho AI:** một thư mục có `SKILL.md`, tài liệu, mẫu, ví dụ, script. AI chỉ nạp khi việc khớp với phần mô tả.
2. **Tìm skill theo thứ tự:** nội bộ LtL → danh mục trong Claude → kho chính thức Anthropic → cộng đồng. Skill bên ngoài phải kiểm tra trước khi dùng.
3. **Skill nền tảng ai cũng nên dùng:** Word, Excel, PowerPoint, PDF, skill-creator, internal-comms, và bộ nhận diện LtL.
4. **Tạo skill không cần lập trình:** mô tả quy trình, đưa tài liệu và bài mẫu, để Claude tạo, rồi thử trên việc thật và sửa.
5. **Tuỳ chỉnh skill có sẵn** thường nhanh và chắc hơn làm mới: thay quy trình, mẫu, thương hiệu, ngôn ngữ cho đúng LtL.
6. Skill là **chuẩn mở**: thư viện skill của LtL là tài sản dùng lâu dài, không bị khoá vào một công cụ.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
