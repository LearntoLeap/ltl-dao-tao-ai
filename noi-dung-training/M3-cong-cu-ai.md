# M3. Các công cụ AI và tính chất của từng công cụ

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai_

> **Lưu ý cho người đứng lớp:** thông tin công cụ trong module này đã đối chiếu với trang chính thức và báo chí đến 09/12/2026. Công cụ AI thay đổi tính năng, giá và tên gói theo tháng: cần kiểm tra lại trên trang chính thức của từng hãng trước khi dạy.

**Sau module này, người học:**
- Biết dùng các tiêu chí để hiểu và so sánh một công cụ AI bất kỳ.
- Nắm được bản đồ các nhóm công cụ AI chính và tính chất nổi bật của từng công cụ.
- Hiểu các thành phần của Claude, công cụ chính của LtL, và khi nào cần dùng công cụ khác.

---

## 1. Nguyên tắc khi tìm hiểu công cụ AI

1. **Không có công cụ "tốt nhất", chỉ có công cụ phù hợp nhất với việc.** Công cụ giỏi viết chưa chắc giỏi tạo ảnh; công cụ giỏi tạo video chưa chắc giỏi phân tích tài liệu.
2. **Hiểu tiêu chí quan trọng hơn nhớ tên công cụ.** Tên và tính năng thay đổi liên tục, còn cách đánh giá thì dùng được lâu dài.
3. **Ít mà tinh.** Dùng thành thạo một công cụ chính hiệu quả hơn nhiều so với dùng sơ sơ mười công cụ.
4. **Dữ liệu công ty đi đâu là câu hỏi bắt buộc** trước khi dùng bất kỳ công cụ nào cho công việc.

---

## 2. Bảy tiêu chí để hiểu một công cụ AI

| # | Tiêu chí | Câu hỏi cần trả lời | Vì sao quan trọng |
|---|---|---|---|
| 1 | **Năng lực chính** | Công cụ mạnh nhất ở việc gì: viết, phân tích, hình ảnh, video, lập trình, tìm kiếm? | Chọn đúng công cụ cho đúng việc |
| 2 | **Tiếng Việt** | Hiểu và viết tiếng Việt tốt đến đâu? Có sai dấu, sai ngữ pháp, văn dịch không? | Phần lớn công việc của LtL bằng tiếng Việt |
| 3 | **Làm việc với tài liệu** | Đọc được những loại file nào, dài bao nhiêu? Có Project, bộ nhớ không? | Công việc thật luôn gắn với tài liệu thật |
| 4 | **Kết nối** | Kết nối được với Google Drive, email, lịch, ứng dụng khác không? | Kết nối càng tốt càng đỡ phải tải lên tải xuống thủ công |
| 5 | **Mức tự chủ** | Chỉ trò chuyện, hay làm được việc nhiều bước như một agent? | Quyết định mức độ công việc có thể giao |
| 6 | **Dữ liệu và quyền riêng tư** | Dữ liệu đưa vào có bị dùng để huấn luyện mô hình không? Lưu ở đâu, bao lâu? | Bảo vệ thông tin khách hàng, hồ sơ thầu, dữ liệu học sinh |
| 7 | **Chi phí và giới hạn** | Miễn phí, trả theo người hay theo lượng dùng? Giới hạn số lượt thế nào? | Tính được chi phí, tránh bị gián đoạn giữa chừng |

---

## 3. Bản đồ công cụ AI theo nhóm

### 3.1. Trợ lý đa năng

Đây là nhóm công cụ dùng nhiều nhất, làm được phần lớn công việc văn phòng.

**Claude (Anthropic)**: công cụ chính của LtL
- **Thế mạnh:** viết tự nhiên, mạch lạc; đọc và phân tích tài liệu dài; lập trình; làm việc với file (Word, Excel, PowerPoint, PDF); làm theo hướng dẫn phức tạp.
- **Tính năng nổi bật:** Projects, Skills, Artifacts, Research, kết nối ứng dụng; các dạng agent như Claude Code, Claude Cowork, Claude in Chrome (xem mục 5).
- **Giới hạn:** không tạo ảnh chụp, tranh minh hoạ như các công cụ tạo ảnh chuyên dụng; chỉ vẽ được sơ đồ, biểu đồ, hình đơn giản.

**ChatGPT (OpenAI)**
- **Thế mạnh:** đa năng, hệ sinh thái lớn, nhiều người dùng nhất.
- **Tính năng nổi bật:** tạo ảnh ngay trong khung chat; trò chuyện bằng giọng nói; Deep Research; ChatGPT Work (giao việc nhiều bước, thay cho chế độ agent trước đây); Projects; plugin (trợ lý, quy trình tuỳ chỉnh, thay cho GPTs; GPTs ngừng chạy từ 11/12/2026).

**Gemini (Google)**
- **Thế mạnh:** gắn sâu với hệ sinh thái Google: Gmail, Drive, Docs, Sheets, Meet. Phù hợp khi công ty làm việc chủ yếu trên Google Drive.
- **Tính năng nổi bật:** tạo và chỉnh ảnh; tạo video (Veo); Deep Research; skills tuỳ chỉnh (đang thay dần cho Gems từ cuối 2026).

**Microsoft Copilot**
- **Thế mạnh:** gắn với Microsoft 365: Word, Excel, PowerPoint, Outlook, Teams. Phù hợp với tổ chức dùng hệ sinh thái Microsoft.

### 3.2. Tìm kiếm và nghiên cứu

**Perplexity**
- Công cụ tìm kiếm trả lời bằng AI: thay vì đưa danh sách đường link như Google, Perplexity đọc các trang và viết câu trả lời, **luôn kèm nguồn trích dẫn** để kiểm tra.
- Phù hợp: tra cứu nhanh thông tin mới, có nguồn rõ ràng.

**Deep Research / Research** (trong Claude, ChatGPT, Gemini)
- AI tự lên kế hoạch tìm kiếm, đọc nhiều nguồn trong vài phút đến vài chục phút, viết thành báo cáo dài có trích dẫn.
- Phù hợp: nghiên cứu thị trường, đối thủ, chính sách; tổng hợp kiến thức về một chủ đề mới.

### 3.3. Hỏi đáp trên tài liệu của mình

**Gemini Notebook (Google, trước đây là NotebookLM; đổi tên từ 7/2026)**
- Nạp tài liệu của mình vào một "sổ" (notebook): PDF, Google Docs, trang web, video YouTube…
- AI **chỉ trả lời dựa trên các tài liệu đó**, có trích dẫn tới đúng đoạn gốc, nên ít bịa hơn.
- Tạo được bản tóm tắt dạng audio (hai người dẫn trò chuyện về nội dung tài liệu), video, sơ đồ tư duy.
- Phù hợp: học nhanh một bộ tài liệu, ví dụ một bộ thông tư, hồ sơ một dự án.

**Projects** (trong Claude, ChatGPT)
- Không gian làm việc có sẵn bộ tài liệu và hướng dẫn riêng; mọi cuộc hội thoại trong Project đều dùng bộ tài liệu đó (xem M4).

### 3.4. Thiết kế và trình bày

**Canva (với các tính năng AI)**
- Thiết kế ấn phẩm, slide, ảnh mạng xã hội, video ngắn; AI hỗ trợ tạo ảnh, viết nội dung, đổi kích thước thiết kế cho nhiều nền tảng.
- **Brand kit:** lưu logo, màu, font của công ty để mọi thiết kế đúng nhận diện.

**Gamma**
- Tạo slide, tài liệu, trang web từ một đoạn mô tả hoặc từ văn bản có sẵn; tự dàn trang.
- Phù hợp: làm nhanh bản nháp bài trình bày.

### 3.5. Hình ảnh

| Công cụ | Tính chất nổi bật |
|---|---|
| **Midjourney** | Ảnh có tính nghệ thuật, thẩm mỹ cao |
| **Tạo ảnh trong ChatGPT** | Tiện, làm ngay trong khung chat, chỉnh sửa bằng lời |
| **Tạo ảnh trong Gemini** | Chỉnh sửa ảnh bằng lời tốt, giữ được nhân vật, chi tiết qua nhiều lần sửa |
| **Adobe Firefly** | Chú trọng an toàn bản quyền khi dùng thương mại; tích hợp với Photoshop |

### 3.6. Video

| Công cụ | Tính chất nổi bật |
|---|---|
| **Veo (Google)** | Tạo video từ mô tả, có cả âm thanh |
| **Kling, Runway** | Tạo video từ mô tả hoặc từ ảnh; nhiều công cụ chỉnh sửa |
| **CapCut** | Phần mềm dựng video phổ biến, nhiều tính năng AI: phụ đề tự động, cắt ghép, hiệu ứng |
| **HeyGen** | Người dẫn ảo nói theo kịch bản; dịch và lồng tiếng video sang ngôn ngữ khác |

### 3.7. Giọng nói

| Công cụ | Tính chất nổi bật |
|---|---|
| **ElevenLabs** | Giọng đọc rất tự nhiên, nhiều ngôn ngữ; lồng tiếng |
| **Dịch vụ trong nước** (ví dụ Vbee, FPT.AI) | Giọng đọc tiếng Việt theo vùng miền |
| **Tính năng ghi âm, chép lời** trong các trợ lý và ứng dụng họp | Chuyển giọng nói thành văn bản để làm biên bản |

### 3.8. Lập trình và vibe coding

| Nhóm | Công cụ | Dành cho |
|---|---|---|
| Tạo ứng dụng bằng mô tả, ít cần kỹ thuật | Claude Artifacts, Lovable, Bolt, v0, Replit, Google AI Studio | Người không chuyên lập trình |
| Agent lập trình, trợ lý lập trình | Claude Code, Cursor, OpenAI Codex, GitHub Copilot | Người có chút kỹ thuật trở lên |

Chi tiết xem **M5. Vibe coding**.

### 3.9. Tự động hoá

Google Apps Script, Zapier, Make, n8n. Chi tiết xem **E2. Tự động hoá quy trình**.

---

## 4. Các gói sử dụng và vấn đề dữ liệu

| Gói | Đặc điểm chung |
|---|---|
| **Miễn phí** | Giới hạn số lượt dùng; thường không có mô hình mạnh nhất và tính năng mới nhất; tuỳ chính sách và cài đặt, dữ liệu có thể được dùng để cải thiện mô hình |
| **Cá nhân trả phí** (Claude Pro, Max, Ultra; ChatGPT Plus, Pro…) | Dùng nhiều hơn; có mô hình mạnh và tính năng mới; dữ liệu vẫn theo chính sách dành cho cá nhân |
| **Nhóm / doanh nghiệp** (Team, Business, Enterprise) | Quản trị tập trung (thêm, bớt thành viên); chia sẻ Project, skill trong tổ chức; theo chính sách của các hãng lớn, dữ liệu thường **không** được dùng để huấn luyện mô hình |

**Vì sao nên dùng tài khoản công ty cho công việc** (đầy đủ nhất khi công ty dùng gói nhóm / doanh nghiệp, với Claude là Team hoặc Enterprise):
- Dữ liệu được bảo vệ theo chính sách dành cho doanh nghiệp: với Claude Team và Enterprise, mặc định nội dung không được dùng để huấn luyện mô hình.
- Tài liệu, Project, skill nằm trong tổ chức: người nghỉ việc thì tài sản vẫn ở lại công ty.
- Công ty quản lý được ai đang dùng.

Nếu công ty trả phí cho từng tài khoản cá nhân (Pro, Max…), dữ liệu theo chính sách cá nhân: mỗi người cần tự kiểm tra cài đặt cho phép dùng dữ liệu để huấn luyện, và Project, skill thuộc về tài khoản của từng người.

Chính sách khác nhau giữa các hãng và thay đổi theo thời gian: cần đọc kỹ điều khoản của gói đang dùng.

---

## 5. Claude: công cụ chính của LtL

### 5.1. Các thành phần của Claude

| Thành phần | Là gì | Khi nào dùng |
|---|---|---|
| **Chat** | Trò chuyện, giao việc trực tiếp; đính kèm file, ảnh | Hầu hết công việc hằng ngày |
| **Projects** | Không gian làm việc có sẵn tài liệu và hướng dẫn chung cho một mảng việc | Mảng việc thường xuyên: dự thầu, marketing, giáo án… |
| **Artifacts** | Sản phẩm Claude tạo ra hiển thị riêng bên cạnh khung chat: tài liệu, bảng, biểu đồ, trang web, công cụ chạy được ngay | Khi cần một sản phẩm hoàn chỉnh để xem, dùng, chia sẻ |
| **Skills** | Gói hướng dẫn và tài liệu giúp Claude làm đúng chuẩn một loại việc | Việc lặp lại cần đúng chuẩn công ty (xem M4) |
| **Research** | Nghiên cứu sâu, tổng hợp nhiều nguồn có trích dẫn | Nghiên cứu thị trường, chính sách, đối thủ |
| **Tìm kiếm web** | Lấy thông tin mới từ internet | Câu hỏi cần thông tin cập nhật |
| **Kết nối (connectors)** | Kết nối Claude với Google Drive, Gmail, lịch và các ứng dụng khác | Làm việc trực tiếp với dữ liệu trong các ứng dụng đó |
| **Bộ nhớ (memory)** | Claude ghi nhớ thông tin về người dùng, công việc giữa các cuộc hội thoại | Không phải giải thích lại bối cảnh nhiều lần |
| **Claude Code** | Agent lập trình: đọc, viết, chạy code, làm việc với file trên máy | Vibe coding, tự động hoá, xử lý file hàng loạt |
| **Claude Cowork** | Agent cho công việc văn phòng: tự làm việc nhiều bước với file, thư mục, tài liệu, bảng tính, nghiên cứu; dùng được kết nối, plugin; đặt việc chạy định kỳ theo lịch. Có trên mọi gói trả phí từ 4/2026 | Sắp xếp, tổng hợp, xử lý nhiều tài liệu; việc lặp lại hằng tuần, hằng tháng |
| **Claude in Chrome** | Agent thao tác trên trình duyệt Chrome: mở trang, đọc, bấm, điền thông tin. Có trên mọi gói trả phí từ 8/2026 | Việc lặp lại trên các trang web |

Claude có trên web, ứng dụng máy tính và ứng dụng điện thoại; một số tính năng chỉ có trên một số nền tảng hoặc một số gói.

**Chọn dạng sản phẩm theo việc:** nội dung chủ yếu là chữ → tài liệu; con số phải đúng → bảng tính; cần trình bày → slide; cần xem, bấm, dùng thử → trang web hoặc công cụ nhỏ.

**Mẹo khi nhờ Claude làm bảng tính** (ví dụ bảng dự toán):
- Các giả định (đơn giá, tỉ lệ, số lượng) nhập một lần ở một trang riêng; các ô khác tham chiếu tới đó.
- Tô hai màu khác nhau cho ô lấy từ nguồn và ô ước tính.
- Đặt quy tắc tự tô đỏ khi vượt ngân sách.
- Yêu cầu dùng công thức chứ không điền số cứng, để kiểm được bằng cách bấm vào ô.

**Sửa có mục tiêu:** chỉ rõ chỗ cần sửa (bôi đen đoạn văn, nêu số mục, số slide) và dặn giữ nguyên phần còn lại. Với slide và tài liệu dài, duyệt dàn ý trước khi để Claude làm chi tiết.

### 5.2. Các mô hình của Claude

Claude có các dòng mô hình với kích cỡ khác nhau:
- **Fable:** mạnh nhất, cho suy luận khó và việc agent kéo dài; không có ở gói miễn phí, một số gói phải trả thêm mới dùng được.
- **Opus:** rất mạnh, cho việc phức tạp: phân tích sâu, lập trình, việc agent.
- **Sonnet:** cân bằng giữa năng lực và tốc độ, cho phần lớn công việc hằng ngày.
- **Haiku:** nhanh và nhẹ, cho việc đơn giản.

Số phiên bản (ví dụ Opus 5.5) thay đổi theo từng đợt phát hành; tên dòng mô hình thì ổn định hơn.

### 5.3. Chọn mô hình và mức suy nghĩ theo việc

**So chi phí để xong cả việc, không so giá từng lượt.** Mô hình nhỏ rẻ hơn, nhưng nếu làm sai phải làm lại nhiều lần thì tổng chi phí lại cao hơn.

| Việc | Nên dùng |
|---|---|
| Đơn giản, có khuôn rõ: trích thông tin, phân loại, chuẩn hoá định dạng | Mô hình nhỏ, nhanh |
| Phần lớn việc hằng ngày: soạn thảo, tóm tắt, phân tích thông thường | Mô hình cân bằng |
| Lập kế hoạch, việc cần phán đoán, việc khó nhất | Mô hình mạnh nhất |

Một cách kết hợp hay dùng: **mô hình mạnh lập kế hoạch, mô hình vừa làm theo kế hoạch.** Giao mọi việc cho mô hình mạnh nhất cũng giống như nhờ giám đốc đi photo tài liệu: làm được, nhưng lãng phí.

**Mức suy nghĩ (effort).** Một số giao diện cho chọn AI suy nghĩ ít hay nhiều trước khi trả lời. Chọn theo câu hỏi:
- Việc đơn giản? → mức thấp.
- Sai mà không ai phát hiện thì mất tiền hoặc mất khách? → mức cao.
- Việc dài, muốn giao rồi đi làm việc khác? → mức cao nhất.
- Không thuộc các trường hợp trên → mức trung bình.

**Tự đánh giá mô hình mới:** đừng chỉ tin bảng xếp hạng. Giao cùng một việc thật, cùng tài liệu, cho hai mô hình, rồi so kết quả theo danh sách tiêu chí viết sẵn từ trước.

### 5.4. Dùng Claude không hết lượt

Gói trả phí có **giới hạn lượt dùng**: một giới hạn theo khung vài giờ và một giới hạn theo tuần, tính chung cho mọi nơi dùng tài khoản đó. Ở LtL, mỗi phòng dùng chung một tài khoản nên **cả phòng dùng chung hạn mức**.

**Vì sao hết lượt nhanh:** mỗi lần gửi tin nhắn, AI đọc lại **toàn bộ** hội thoại và tài liệu đã đính kèm. Tin nhắn thứ 50 phải "gánh" cả 49 tin nhắn trước đó.

| Chỗ tốn lượt vô ích | Cách làm |
|---|---|
| Một hội thoại ôm nhiều việc, kéo dài | Mỗi việc một hội thoại; hội thoại dài thì bàn giao sang hội thoại mới (xem M4, mục 4.3.7) |
| Tài liệu dài bị đọc lại ở mọi tin nhắn | Mở một hội thoại riêng để trích đúng phần cần (ví dụ chỉ phần yêu cầu kỹ thuật của hồ sơ mời thầu), rồi chỉ đưa phần đó vào hội thoại chính |
| Dùng mô hình mạnh nhất cho việc nhỏ | Chọn mô hình theo việc (mục 5.3) |
| Để mức suy nghĩ cao cho việc đơn giản | Chọn mức suy nghĩ theo việc |
| Giao việc mơ hồ, phải sửa qua lại nhiều lần | Giao việc đủ 6 thành phần ngay từ đầu (M4) |

### 5.5. Khi nào dùng công cụ khác ngoài Claude

- **Tạo ảnh, video, giọng nói:** dùng công cụ chuyên dụng (mục 3.5 – 3.7).
- **Thiết kế ấn phẩm theo bộ nhận diện:** Canva.
- **Làm việc trong một hệ sinh thái cụ thể:** ví dụ Gemini ngay trong Google Docs khi chỉ cần hỗ trợ nhanh tại chỗ.
- **Học nhanh một bộ tài liệu, nghe tóm tắt dạng audio:** Gemini Notebook.

---

## 6. Những hiểu lầm thường gặp

| Hiểu lầm | Thực tế |
|---|---|
| "Càng dùng nhiều công cụ càng giỏi." | Dùng thành thạo một công cụ chính tốt hơn dùng sơ sơ nhiều công cụ. |
| "Công cụ A luôn tốt hơn công cụ B." | Mỗi công cụ mạnh ở việc khác nhau, và thứ hạng thay đổi theo từng đợt cập nhật. |
| "Bản miễn phí là đủ dùng cho công việc." | Bản miễn phí giới hạn lượt dùng, thiếu mô hình mạnh, và chính sách dữ liệu không phù hợp cho thông tin của công ty. |
| "Dùng tài khoản cá nhân cũng như tài khoản công ty." | Khác về chính sách dữ liệu, và tài sản (Project, skill) không thuộc về công ty. |
| "Công cụ mới ra chắc chắn tốt hơn." | Cần thử trên việc thật trước khi tin. |

---

## 7. Ý chính cần nhớ

1. Không có công cụ tốt nhất, chỉ có công cụ **phù hợp nhất với việc**.
2. Đánh giá công cụ theo **7 tiêu chí**: năng lực, tiếng Việt, tài liệu, kết nối, mức tự chủ, dữ liệu, chi phí.
3. **Claude là công cụ chính của LtL**; dùng công cụ khác khi Claude không có năng lực tương ứng (ảnh, video, giọng nói, thiết kế).
4. **Dùng tài khoản công ty cho công việc** để bảo vệ dữ liệu và giữ tài sản cho công ty.
5. Công cụ thay đổi liên tục: **hiểu tiêu chí quan trọng hơn nhớ tên**.
6. **Chọn mô hình và mức suy nghĩ theo việc**; mỗi việc một hội thoại để không hết lượt, nhất là khi cả phòng dùng chung một tài khoản.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
