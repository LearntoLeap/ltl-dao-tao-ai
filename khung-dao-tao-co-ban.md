# Nội dung đào tạo AI cơ bản – Giai đoạn 1

_Bản v6 · đã duyệt · 10/12/2026 · thêm thuật ngữ từ đợt bổ sung nhatanh.ai_

- **Phạm vi:** định nghĩa và khái niệm cho từng chủ đề, dùng làm nội dung gốc để training. Cách truyền tải và trình bày do người đứng lớp tự thiết kế.
- **Gồm:** 5 module cốt lõi (M1–M5), 4 phần mở rộng (E2, E3, E5, E7), và bảng thuật ngữ ở cuối.
- **Nội dung training chi tiết** của từng phần: xem thư mục [noi-dung-training/](noi-dung-training/).
- **Lưu ý:** thông tin về công cụ (M3 và các phần nhắc tên công cụ) đã đối chiếu với nguồn công khai đến 09/12/2026. Công cụ AI thay đổi theo tháng, cần kiểm tra lại trước khi dạy.

---

## M1. Bản chất của việc sử dụng AI vào công việc

### 1.1. Các khái niệm nền

| Khái niệm | Định nghĩa |
|---|---|
| **Trí tuệ nhân tạo (AI)** | Lĩnh vực làm cho máy tính thực hiện được những việc vốn cần trí tuệ con người: hiểu ngôn ngữ, nhận diện hình ảnh, suy luận, ra quyết định. |
| **Học máy (Machine Learning)** | Cách xây dựng AI: thay vì lập trình từng quy tắc, máy tự rút ra quy luật từ rất nhiều dữ liệu. |
| **AI tạo sinh (Generative AI)** | Loại AI tạo ra nội dung mới (văn bản, hình ảnh, âm thanh, video, code) dựa trên những gì đã học. ChatGPT, Claude, Gemini đều là AI tạo sinh. |
| **Mô hình ngôn ngữ lớn (LLM)** | "Bộ não" của các chatbot. Được huấn luyện trên lượng văn bản khổng lồ để dự đoán từ tiếp theo hợp lý nhất. Từ khả năng dự đoán này mà có năng lực viết, tóm tắt, dịch, phân tích, lập trình, suy luận. |
| **Đa phương thức (Multimodal)** | Mô hình hiểu và xử lý được nhiều dạng dữ liệu cùng lúc: chữ, ảnh, âm thanh, video, file. |

### 1.2. AI "làm việc" như thế nào (mức đủ hiểu để dùng đúng)

- **Dự đoán, không tra cứu.** LLM tạo câu trả lời bằng cách dự đoán chuỗi chữ hợp lý nhất, chứ không tra trong một kho sự thật. Vì vậy AI có thể trả lời rất trôi chảy nhưng vẫn sai.
- **Token.** Đơn vị AI đọc và viết, thường là một phần của từ. Giới hạn độ dài và chi phí sử dụng được tính theo token.
- **Mốc kiến thức (knowledge cutoff).** Mô hình chỉ biết thông tin đến thời điểm dữ liệu huấn luyện được thu thập. Muốn có thông tin mới hơn thì phải cho AI tìm kiếm web hoặc đưa tài liệu vào.
- **Cửa sổ ngữ cảnh (context window).** Lượng thông tin AI "nhìn thấy" cùng lúc trong một cuộc hội thoại: câu hỏi, tài liệu đính kèm, lịch sử trao đổi. Hội thoại quá dài thì phần cũ bị quên hoặc bị nén lại. Mặc định AI không nhớ gì giữa các cuộc hội thoại khác nhau, trừ khi có tính năng bộ nhớ hoặc Project.
- **Ngữ cảnh (context).** Mọi thứ mình đưa cho AI: yêu cầu, tài liệu, ví dụ, thông tin nền. **Chất lượng đầu ra phụ thuộc trực tiếp vào chất lượng ngữ cảnh.**
- **Ảo giác (hallucination).** AI tạo ra thông tin nghe rất hợp lý nhưng sai hoặc bịa: số liệu, trích dẫn, điều luật, tên người, đường link. Nguyên nhân: cơ chế dự đoán cộng với thiếu ngữ cảnh. Cách giảm: đưa nguồn, yêu cầu dẫn nguồn, kiểm chứng lại.
- **Tính ngẫu nhiên.** Cùng một câu hỏi, mỗi lần hỏi có thể ra kết quả khác nhau.
- **Chế độ suy luận (reasoning / thinking).** Các mô hình mới có chế độ "suy nghĩ" trước khi trả lời. Chế độ này cho kết quả tốt hơn với việc phức tạp (phân tích, tính toán, lập kế hoạch) nhưng chậm hơn.

### 1.3. Bản chất của việc dùng AI vào công việc

- **Bản chất là giao việc.** AI là người thực hiện. Con người là người giao việc, cung cấp bối cảnh, kiểm duyệt và chịu trách nhiệm kết quả.
- **Hình mẫu tư duy:** AI giống một trợ lý mới cực kỳ giỏi, làm rất nhanh, biết rất rộng, nhưng:
  - không biết gì về LtL, khách hàng, quy trình và chuẩn mực của công ty;
  - đôi khi tự tin nói sai.
  
  Vì thế cách làm việc với AI giống cách làm việc với một nhân viên mới giỏi: giao việc rõ, đưa tài liệu, kiểm tra kết quả, phản hồi để sửa.
- **Công thức kết quả:** Kết quả = Năng lực mô hình × Chất lượng ngữ cảnh × Chất lượng giao việc × Kiểm duyệt. Năng lực mô hình là phần mình không quyết định được; ba yếu tố còn lại nằm trong tay người dùng.

**Ba cấp độ sử dụng AI**

| Cấp độ | Mô tả | Ví dụ |
|---|---|---|
| 1. Hỏi đáp | Hỏi một câu, nhận một câu trả lời | "Thông tư 86 quy định gì?" |
| 2. Cộng tác | Giao việc có bối cảnh, tài liệu, tiêu chí; trao đổi qua lại để chỉnh | Soạn đề án cho một trường cụ thể từ hồ sơ khảo sát và mẫu đề án của công ty |
| 3. Uỷ thác | AI tự làm cả chuỗi việc nhiều bước (agent, tự động hoá); con người duyệt ở các mốc quan trọng | AI tự đọc 30 file báo giá cũ, tổng hợp thành bảng giá chuẩn, báo lại các chỗ mâu thuẫn |

**Dùng AI "ngây thơ" và dùng AI có hệ thống**

| Ngây thơ | Có hệ thống |
|---|---|
| Câu hỏi ngắn, không bối cảnh | Giao việc đủ bối cảnh, tiêu chí, định dạng |
| Lấy ngay kết quả đầu tiên | Trao đổi, phản hồi, chỉnh đến khi đạt |
| Không kiểm chứng | Kiểm tra số liệu, nguồn, căn cứ |
| Mỗi người một kiểu, mỗi lần làm lại từ đầu | Dùng chung source, mẫu prompt, skill của công ty |
| Hỏi AI như hỏi Google | Giao việc cho AI như giao cho đồng nghiệp |

**Việc nên và không nên giao cho AI**

- **Nên giao:** soạn bản nháp, tóm tắt, dịch, phân tích tài liệu, tổng hợp dữ liệu, lên ý tưởng, rà soát lỗi, chuẩn hoá định dạng, viết công cụ nhỏ.
- **Thận trọng hoặc không giao trọn:**
  - quyết định cuối cùng (giá, hợp đồng, nhân sự);
  - số liệu và căn cứ pháp lý chưa kiểm chứng;
  - việc cần quan hệ và sự tin cậy giữa người với người;
  - dữ liệu nhạy cảm.
- **Trách nhiệm:** người dùng chịu trách nhiệm hoàn toàn về kết quả gửi đi dưới tên mình hoặc tên công ty. "Do AI viết" không phải lý do.

---

## M2. Các loại AI

### 2.1. Phân loại theo dạng nội dung AI xử lý

| Loại | AI làm gì | Ví dụ việc |
|---|---|---|
| AI văn bản | Viết, tóm tắt, dịch, phân tích, hỏi đáp | Soạn email, tóm tắt hồ sơ thầu |
| AI hình ảnh | Tạo ảnh từ mô tả, chỉnh sửa ảnh, nhận diện nội dung ảnh | Ảnh minh hoạ bài đăng, xoá nền ảnh sản phẩm |
| AI âm thanh | Giọng nói thành chữ, chữ thành giọng nói, tạo nhạc | Ghi biên bản họp, lồng tiếng video |
| AI video | Tạo video từ mô tả hoặc ảnh, phụ đề, lồng tiếng | Video giới thiệu sản phẩm ngắn |
| AI lập trình | Viết, sửa, giải thích code | Tạo công cụ tính dự toán |

Các AI hàng đầu hiện nay thường là đa phương thức: một công cụ làm được nhiều loại trên.

### 2.2. Phân loại theo mức độ tự chủ

**Chatbot (trợ lý hội thoại)**
- Giao tiếp qua khung chat. Mỗi lượt người hỏi, AI trả lời; người dùng dẫn dắt từng bước.
- Ví dụ: Claude, ChatGPT, Gemini.
- Hợp với: viết, hỏi đáp, phân tích nhanh.

**Trợ lý có công cụ (AI assistant with tools)**
- Chatbot được trang bị thêm công cụ: tìm kiếm web, đọc và tạo file, chạy code để phân tích dữ liệu, kết nối ứng dụng (Drive, email, lịch).
- Vẫn do người dẫn dắt, nhưng làm được nhiều hơn là trả lời bằng chữ.

**AI tìm kiếm và nghiên cứu (AI Search / Deep Research)**
- Người đặt câu hỏi, AI tự tìm nhiều nguồn, đọc, đối chiếu rồi tổng hợp thành câu trả lời hoặc báo cáo có trích dẫn.
- Ví dụ: Perplexity; chế độ Research / Deep Research trong Claude, ChatGPT, Gemini.

**AI tích hợp (Embedded AI / Copilot)**
- AI nằm sẵn trong phần mềm quen thuộc: Google Workspace, Microsoft 365, Canva, Notion…
- Tiện vì ở ngay chỗ đang làm việc, nhưng thường hẹp hơn một trợ lý chuyên dụng.

**Workflow tự động có AI (AI Automation)**
- Chuỗi bước do con người thiết kế sẵn, tự chạy khi có sự kiện kích hoạt; AI đảm nhận một vài bước (phân loại, tóm tắt, soạn thảo, trích thông tin).
- Đường đi cố định. Xem chi tiết ở E2.

**AI Agent (tác tử AI)**
- Nhận một **mục tiêu**, tự lập kế hoạch, tự chọn và dùng công cụ, thực hiện nhiều bước, tự kiểm tra và điều chỉnh cho đến khi xong.
- Đường đi do AI tự quyết; con người duyệt ở các mốc quan trọng.
- Ví dụ: Claude Code, Claude Cowork, ChatGPT Work.
- Hợp với: việc nhiều bước trên file, web, máy tính.

**Hệ đa tác tử (Multi-agent)**
- Nhiều agent phối hợp, mỗi agent một vai (người nghiên cứu, người viết, người kiểm tra), giống một nhóm làm việc.

**Phân biệt quan trọng:**
- **Workflow:** con người vẽ đường, AI đi theo.
- **Agent:** con người đặt đích, AI tự tìm đường.

**Bảng tổng hợp**

| Loại | Ai dẫn dắt | Mức tự chủ | Ví dụ | Hợp với |
|---|---|---|---|---|
| Chatbot | Người, từng lượt | Thấp | Claude, ChatGPT, Gemini | Viết, hỏi đáp, phân tích nhanh |
| Trợ lý có công cụ | Người | Thấp – vừa | Claude có tìm web, đọc file, kết nối Drive | Việc cần dữ liệu thật, file thật |
| AI tìm kiếm, nghiên cứu | Người đặt câu hỏi, AI tự tìm | Vừa | Perplexity, Deep Research | Tra cứu, tổng hợp nhiều nguồn |
| AI tích hợp | Người, ngay trong phần mềm | Thấp | Gemini trong Google Docs, Canva AI | Việc ngay trong phần mềm đang dùng |
| Workflow tự động | Kịch bản do người thiết kế | Vừa, đường đi cố định | n8n, Make, Zapier, Apps Script | Việc lặp lại, quy tắc rõ |
| AI Agent | AI tự lập kế hoạch | Cao | Claude Code, Claude Cowork | Việc nhiều bước, phức tạp |

**Nguyên tắc chung:** AI càng tự chủ thì càng cần điểm kiểm soát của con người (human-in-the-loop).

### 2.3. Khái niệm liên quan

- **Mô hình và ứng dụng.** Mô hình là "bộ não" (ví dụ Claude Fable, Opus, Sonnet, Haiku). Ứng dụng là nơi mình dùng nó (ứng dụng Claude trên web, máy tính, điện thoại). Một ứng dụng có thể cho chọn nhiều mô hình: mô hình lớn thông minh hơn nhưng chậm và tốn hơn; mô hình nhỏ nhanh và rẻ.
- **Công cụ (tools) và kết nối (connectors).** Cách để AI "chạm" vào hệ thống khác: tìm web, đọc Drive, gửi email, ghi vào bảng tính.
- **MCP (Model Context Protocol).** Chuẩn mở do Anthropic giới thiệu năm 2024 để kết nối AI với ứng dụng và dữ liệu; từ cuối 2025 do Linux Foundation quản lý. Có thể hình dung như "cổng USB-C" cho AI: một chuẩn chung, cắm được vào nhiều hệ thống.
- **Human-in-the-loop.** Con người tham gia duyệt ở những bước quan trọng trong quy trình AI tự động.

---

## M3. Các công cụ AI và tính chất của từng công cụ

### 3.1. Tiêu chí để hiểu và so sánh một công cụ AI

| Tiêu chí | Câu hỏi cần trả lời |
|---|---|
| Năng lực chính | Công cụ mạnh nhất ở việc gì: viết, phân tích, hình ảnh, video, lập trình, tìm kiếm? |
| Tiếng Việt | Hiểu và viết tiếng Việt tốt đến đâu? |
| Làm việc với tài liệu | Đọc được file gì, dài bao nhiêu? Có Project, bộ nhớ không? |
| Kết nối | Kết nối được với Drive, email, lịch, ứng dụng khác không? |
| Mức tự chủ | Chỉ trò chuyện, hay làm được việc nhiều bước (agent)? |
| Dữ liệu và quyền riêng tư | Dữ liệu mình đưa vào có bị dùng để huấn luyện mô hình không? Gói cá nhân hay gói doanh nghiệp? |
| Chi phí và giới hạn | Miễn phí, trả theo người hay theo lượng dùng? Giới hạn số lần dùng thế nào? |

### 3.2. Bản đồ công cụ theo nhóm

**Trợ lý đa năng**

| Công cụ | Hãng | Tính chất nổi bật |
|---|---|---|
| **Claude** (công cụ chính của LtL) | Anthropic | Mạnh về viết, phân tích tài liệu dài, lập trình, làm việc với file. Có Projects, Skills, Artifacts (tạo trang, công cụ chạy được ngay), Research, kết nối ứng dụng. Có các dạng agent: Claude Code (lập trình), Claude Cowork (công việc văn phòng nhiều bước với file, tài liệu, nghiên cứu; chạy được việc theo lịch), Claude in Chrome (thao tác trên trình duyệt). Các dòng mô hình: Fable, Opus, Sonnet, Haiku. Không tạo ảnh như các công cụ tạo ảnh chuyên dụng, chỉ vẽ được sơ đồ, biểu đồ. |
| **ChatGPT** | OpenAI | Đa năng, hệ sinh thái lớn. Tạo ảnh, trò chuyện bằng giọng nói, Deep Research, ChatGPT Work (việc nhiều bước), Projects, plugin (thay cho GPTs tuỳ chỉnh, ngừng từ 11/12/2026). |
| **Gemini** | Google | Gắn sâu với Google Workspace (Gmail, Drive, Docs, Sheets). Tạo và chỉnh ảnh, tạo video (Veo). Skills tuỳ chỉnh (đang thay cho Gems). |
| **Microsoft Copilot** | Microsoft | Gắn với Microsoft 365 (Word, Excel, Outlook, Teams). |

**Tìm kiếm và nghiên cứu**
- **Perplexity:** công cụ tìm kiếm trả lời bằng AI, luôn kèm nguồn trích dẫn.
- **Deep Research / Research** trong Claude, ChatGPT, Gemini: tự tìm và đọc nhiều nguồn, viết báo cáo dài có trích dẫn.

**Hỏi đáp trên tài liệu của mình**
- **Gemini Notebook (Google, trước đây là NotebookLM):** nạp tài liệu vào sổ, AI chỉ trả lời dựa trên các tài liệu đó, có trích dẫn tới đoạn gốc. Tạo được bản tóm tắt dạng audio, video, sơ đồ tư duy.
- **Projects** trong Claude / ChatGPT: không gian làm việc có sẵn bộ tài liệu và hướng dẫn riêng.

**Thiết kế và trình bày**
- **Canva AI:** thiết kế ấn phẩm, slide, ảnh có AI hỗ trợ; có bộ nhận diện thương hiệu (brand kit).
- **Gamma:** tạo slide, tài liệu, trang web từ mô tả hoặc từ văn bản có sẵn.

**Hình ảnh, video, giọng nói**
- Ảnh: Midjourney, tạo ảnh trong ChatGPT, Gemini, Adobe Firefly (chú trọng an toàn bản quyền khi dùng thương mại).
- Video: Veo (Google), Kling, Runway; CapCut có nhiều tính năng AI (phụ đề tự động, cắt ghép); HeyGen (người dẫn ảo, lồng tiếng).
- Giọng nói: ElevenLabs; một số dịch vụ trong nước cho giọng đọc tiếng Việt (ví dụ Vbee, FPT.AI).

**Lập trình và vibe coding**
- Dành cho người làm kỹ thuật: Claude Code, Cursor, OpenAI Codex, GitHub Copilot.
- Tạo ứng dụng bằng mô tả, ít cần kỹ thuật: Claude Artifacts, Lovable, Bolt, v0, Replit, Google AI Studio.

**Tự động hoá**
- Google Apps Script, Zapier, Make, n8n (xem E2).

### 3.3. Các gói sử dụng

| Gói | Đặc điểm chung |
|---|---|
| Miễn phí | Giới hạn số lần dùng; thường không có mô hình mạnh nhất; dữ liệu có thể được dùng để cải thiện mô hình (tuỳ chính sách và cài đặt) |
| Cá nhân trả phí (Pro, Max, Ultra, Plus…) | Dùng nhiều hơn, có mô hình mạnh và tính năng mới |
| Nhóm / doanh nghiệp (Team, Business, Enterprise) | Quản trị tập trung, chia sẻ Project và skill trong tổ chức; theo chính sách của các hãng lớn, dữ liệu thường không được dùng để huấn luyện mô hình |

Chính sách khác nhau theo từng hãng và thay đổi theo thời gian: cần đọc kỹ điều khoản của gói đang dùng.

### 3.4. Công cụ tại LtL

- **Claude là công cụ chính** (gói công ty trả phí): dùng cho viết, phân tích, làm việc với tài liệu, skill nghiệp vụ, vibe coding.
- **Công cụ khác** dùng khi Claude không có năng lực tương ứng, ví dụ tạo ảnh, video, giọng nói.

---

## M4. Cách sử dụng AI hiệu quả

### 4.1. Quản trị source (nguồn tài liệu cho AI)

**Định nghĩa.** Source là tài liệu và dữ liệu mà AI dựa vào để làm việc, thay vì chỉ dựa vào kiến thức chung của nó.

**Vì sao quan trọng**
- AI không biết gì về LtL. Không có source thì AI chỉ trả lời chung chung, hoặc tự bịa.
- "Rác vào, rác ra" (garbage in, garbage out): tài liệu sai, cũ, lộn xộn thì kết quả cũng sai, cũ, lộn xộn.
- Có source chuẩn thì kết quả đúng chuẩn công ty và nhất quán giữa mọi người.

**Khái niệm liên quan**
- **Neo vào nguồn (grounding):** yêu cầu AI chỉ trả lời dựa trên tài liệu được cung cấp, có dẫn nguồn. Không có trong tài liệu thì nói không có.
- **RAG (Retrieval-Augmented Generation):** kỹ thuật cho AI tìm đoạn tài liệu liên quan trước rồi mới trả lời. Đây là cách Project, Gemini Notebook, kết nối Drive vận hành phía sau.

**Các loại source của một doanh nghiệp**

| Loại | Ví dụ tại LtL |
|---|---|
| Tri thức nền | Giới thiệu công ty, hồ sơ năng lực, thông tin sản phẩm và giải pháp |
| Quy trình, quy định | Quy trình làm báo giá, dự thầu, triển khai, bàn giao |
| Mẫu biểu | Mẫu báo giá, hợp đồng, biên bản, đề án, giáo án |
| Dữ liệu | Bảng giá, danh mục thiết bị, danh sách khách hàng |
| Căn cứ pháp lý | Thông tư, nghị quyết, văn bản hướng dẫn |
| Bài mẫu tốt | Các sản phẩm đầu ra chất lượng đã làm |
| Bộ nhận diện | Logo, màu sắc, font chữ, giọng văn |

**Nguyên tắc quản trị source**
1. **Một bản chuẩn duy nhất** (single source of truth) cho mỗi loại tài liệu; không để nhiều bản trôi nổi.
2. **Có phiên bản và ngày cập nhật**; bản cũ đưa vào lưu trữ, không để lẫn với bản đang dùng.
3. **Định dạng AI đọc tốt:** văn bản có cấu trúc (Google Docs, Markdown), bảng tính có tiêu đề cột rõ ràng. Hạn chế ảnh chụp, bản scan mờ.
4. **Đặt tên file rõ ràng và nhất quán**, ví dụ: `[Phòng]_[Loại tài liệu]_[Nội dung]_[Ngày hoặc phiên bản]`.
5. **Cấu trúc thư mục rõ ràng** theo phòng, chức năng, dự án.
6. **Phân quyền:** ai được xem, ai được sửa.
7. **Có người chịu trách nhiệm** cập nhật từng bộ source.

**Các "nơi đặt" source khi làm việc với AI**

| Nơi đặt | Đặc điểm | Khi nào dùng |
|---|---|---|
| Đính kèm trong hội thoại | Chỉ dùng trong cuộc hội thoại đó | Việc một lần |
| Project (Claude, ChatGPT) / Notebook (Gemini Notebook) | Bộ tài liệu và hướng dẫn cố định, dùng lại cho mọi hội thoại trong đó | Một mảng việc thường xuyên, ví dụ "Dự thầu", "Marketing" |
| Kết nối Drive | AI tự tìm và đọc tài liệu trên Drive khi cần | Tài liệu nhiều, thay đổi thường xuyên |
| Skill | Đóng gói source cùng hướng dẫn cho một nhiệm vụ cụ thể | Việc lặp lại cần làm đúng chuẩn (xem 4.2) |
| File context (ví dụ `context.md`) | Tóm tắt bối cảnh, quyết định, trạng thái của một dự án | Dự án kéo dài nhiều buổi, để AI không phải nghe giải thích lại |

- **Bộ nhớ (memory)** của AI: một số công cụ tự ghi nhớ thông tin về người dùng giữa các cuộc hội thoại. Tiện, nhưng không thay được source chuẩn.

### 4.2. Tìm và dùng skill

**Định nghĩa.** Skill là một gói năng lực đóng sẵn cho AI. Mỗi skill là một thư mục gồm:
- file hướng dẫn (`SKILL.md`) mô tả cách làm một nhiệm vụ;
- tài liệu tham chiếu, mẫu biểu;
- có thể kèm script (đoạn code chạy tự động).

Skill do Anthropic giới thiệu tháng 10/2025, công bố thành chuẩn mở tháng 12/2025 (từ 10/2026 do Linux Foundation quản lý), nên nhiều công cụ AI khác cũng dùng được.

**Cơ chế hoạt động.** AI chỉ đọc phần mô tả ngắn của mọi skill đang có. Khi nhiệm vụ khớp với mô tả, AI mới nạp toàn bộ hướng dẫn của skill đó. Vì vậy cài nhiều skill không làm AI rối hay chậm.

**Phân biệt prompt, Project và skill**

| | Prompt | Project | Skill |
|---|---|---|---|
| Là gì | Lời giao việc | Không gian làm việc có tài liệu và hướng dẫn chung | Quy trình chuẩn đóng gói cho một loại nhiệm vụ |
| Phạm vi | Một lần | Một mảng việc | Một nhiệm vụ, dùng được ở mọi nơi |
| Kích hoạt | Người gõ | Người mở Project | AI tự nạp khi nhiệm vụ phù hợp, hoặc người gọi tên |
| Ví dụ | "Soạn email gửi báo giá cho trường A…" | Project "Dự thầu 2027" chứa hồ sơ năng lực, mẫu, thông tư | Skill "thẩm định danh mục": soi danh mục theo TT 86 và xuất phiếu Excel |

**Lợi ích**
- Chuẩn hoá đầu ra: mọi người cùng ra một chuẩn.
- Biến kinh nghiệm của người giỏi nhất thành tài sản chung của công ty.
- Tiết kiệm thời gian: không phải giải thích lại yêu cầu mỗi lần.

**Nguồn tìm skill**
- **Thư viện skill nội bộ của LtL (9 skill):** dự toán, thẩm định danh mục thiết bị, đề án CĐS – STEM, giáo án STEM Stick'Em, kho tri thức giáo dục, marketing, thông cáo báo chí, tạo slide, cố vấn CEO.
- **Skill có sẵn của Anthropic:** làm file Word, Excel, PowerPoint, PDF…
- **Thư viện công khai và cộng đồng:** GitHub, các kho plugin.

**Đánh giá skill bên ngoài trước khi dùng**
- Nguồn gốc: ai làm, có đáng tin không?
- Đọc file `SKILL.md`: skill hướng dẫn AI làm gì?
- Nếu có script: script chạy gì, có gửi dữ liệu ra ngoài không?
- Thử trên dữ liệu mẫu trước khi dùng với dữ liệu thật.

**Khi nào nên tạo skill mới**
- Việc lặp lại thường xuyên.
- Có quy trình và chuẩn đầu ra rõ ràng.
- Cần nhiều người làm giống nhau.
- Kinh nghiệm đang chỉ nằm trong đầu một người.

**Cấu trúc một skill tốt:** tên; mô tả khi nào dùng; các bước thực hiện; tài liệu tham chiếu; mẫu đầu ra; ví dụ.

**Plugin:** gói lớn hơn skill, có thể gồm nhiều skill, lệnh tắt và kết nối tới ứng dụng khác.

**Skill nổi bật nên dùng:** Word, Excel, PowerPoint, PDF; skill-creator; internal-comms; brand-guidelines (tuỳ chỉnh thành bộ nhận diện LtL); theme-factory; canvas-design; frontend-design; gợi ý theo từng phòng.

**Tạo và tuỳ chỉnh skill:** tạo bằng hội thoại với Claude, tự viết, hoặc nâng cấp từ prompt, SOP; tuỳ chỉnh skill có sẵn theo quy trình, mẫu, thương hiệu, ngôn ngữ của LtL.

Chi tiết: [noi-dung-training/M4-2-skill.md](noi-dung-training/M4-2-skill.md).

### 4.3. Prompt giao việc

**Định nghĩa.** Prompt là toàn bộ nội dung mình đưa cho AI để giao việc: yêu cầu, bối cảnh, tài liệu, ví dụ.

**Từ "prompt engineering" đến "context engineering".** Trọng tâm đã chuyển từ việc tìm câu chữ "thần chú" sang việc đưa **đúng và đủ bối cảnh** cho AI. Một yêu cầu bình thường kèm bối cảnh tốt hiệu quả hơn nhiều so với câu chữ hay mà thiếu bối cảnh.

**Cấu trúc giao việc 6 thành phần**

| # | Thành phần | Nội dung |
|---|---|---|
| 1 | Vai trò | AI đóng vai ai: chuyên viên dự toán, biên tập viên, chuyên gia giáo dục STEM… |
| 2 | Bối cảnh | Tình huống, khách hàng, mục đích, ai sẽ đọc kết quả |
| 3 | Nhiệm vụ | Cần làm gì, cụ thể |
| 4 | Tiêu chí, ràng buộc | Thế nào là đạt; điều cần tránh; độ dài; giọng văn |
| 5 | Định dạng đầu ra | Bảng, gạch đầu dòng, email, file Word / Excel |
| 6 | Ví dụ mẫu | Một bài tốt để AI làm theo |

**Ví dụ**

Giao việc ngây thơ:
> Viết email gửi báo giá phòng STEM.

Giao việc có cấu trúc:
> Bạn là chuyên viên tư vấn giải pháp giáo dục của Learn to Leap.
>
> **Bối cảnh:** Trường THCS A cần một phòng STEM cho lớp 40 học sinh. Hôm qua tôi đã gặp thầy hiệu trưởng; thầy quan tâm nhất hai điểm: dạy được theo chương trình GDPT 2018, và giáo viên dễ sử dụng.
>
> **Nhiệm vụ:** Soạn email gửi kèm file báo giá cho thầy hiệu trưởng.
>
> **Yêu cầu:** lịch sự, dưới 200 chữ; nhắc lại hai điểm thầy quan tâm và cách giải pháp đáp ứng; đề xuất lịch demo tuần sau; không nêu giá trong thân email.
>
> **Định dạng:** tiêu đề email và nội dung email.
>
> **Mẫu tham khảo:** [dán một email tốt đã gửi trước đây]

**Kỹ thuật giao việc**
- **Chia nhỏ việc lớn:** làm dàn ý trước, rồi viết từng phần.
- **Yêu cầu AI hỏi lại:** "Trước khi làm, hãy hỏi tôi những thông tin bạn còn thiếu."
- **Yêu cầu lập kế hoạch trước:** "Đề xuất cách làm, tôi duyệt rồi mới làm."
- **Cho ví dụ (few-shot):** đưa 1–3 mẫu tốt để AI bắt chước phong cách và cấu trúc.
- **Yêu cầu tự kiểm tra:** "Đối chiếu kết quả với tiêu chí và liệt kê những điểm bạn chưa chắc chắn."
- **Nhờ AI viết prompt (meta-prompting):** mô tả việc cần làm và nhờ AI soạn giúp một lời giao việc tốt.
- **Dùng chế độ suy luận** cho việc phức tạp: phân tích, tính toán, lập kế hoạch.

**Phản hồi và lặp**
- Sửa cụ thể. Ví dụ: "Đoạn 2 quá dài, rút còn 3 câu, giữ nguyên số liệu", thay vì "viết lại hay hơn".
- Hội thoại quá dài hoặc lạc hướng: nhờ AI tóm tắt, rồi mở hội thoại mới bằng bản tóm tắt đó.

**Kiểm duyệt đầu ra:** số liệu và phép tính; tên riêng; điều luật và trích dẫn; sự phù hợp với chuẩn công ty; chính tả và trình bày.

**Thư viện prompt:** lưu các prompt hiệu quả thành mẫu dùng chung. Prompt nào dùng nhiều thì nâng cấp thành skill.

**Lỗi thường gặp**
- Yêu cầu quá ngắn, mơ hồ.
- Nhồi nhiều việc khác nhau vào một lần.
- Không đưa tài liệu, để AI tự đoán.
- Tin ngay kết quả đầu tiên.
- Hỏi AI theo kiểu gõ từ khoá tìm kiếm Google.

---

## M5. Vibe coding

### 5.1. Định nghĩa

**Vibe coding** là cách làm phần mềm trong đó người dùng mô tả bằng ngôn ngữ tự nhiên điều mình muốn, còn AI viết toàn bộ code. Người dùng đánh giá bằng cách chạy thử và phản hồi, không cần đọc hay viết code.

- Thuật ngữ do Andrej Karpathy (đồng sáng lập OpenAI, nguyên Giám đốc AI của Tesla) đặt ra vào tháng 2/2025.
- Từ điển Collins chọn "vibe coding" là Từ của năm 2025.

### 5.2. Phân biệt các cách làm phần mềm

| Cách làm | Ai viết code | Người làm cần gì |
|---|---|---|
| Lập trình truyền thống | Người viết từng dòng | Kiến thức lập trình |
| Lập trình có AI hỗ trợ (AI-assisted coding) | Người viết, AI gợi ý và hoàn thiện | Kiến thức lập trình; đọc hiểu code |
| **Vibe coding** | AI viết | Mô tả rõ yêu cầu; kiểm tra kết quả chạy thử |
| Agentic coding | AI agent tự lập kế hoạch, viết, chạy thử, sửa lỗi qua nhiều bước | Mô tả mục tiêu; duyệt ở các mốc |

### 5.3. Quy trình vibe coding cơ bản

Mô tả → AI dựng → Chạy thử → Phản hồi → Lặp lại → Đưa vào dùng

### 5.4. Khái niệm cần biết để giao tiếp với AI khi vibe coding

| Khái niệm | Nghĩa |
|---|---|
| Frontend / Backend | Phần người dùng nhìn thấy và thao tác / phần xử lý, lưu trữ phía sau |
| HTML, CSS, JavaScript | Ba ngôn ngữ làm nên một trang web chạy trên trình duyệt |
| Cơ sở dữ liệu (database) | Nơi lưu dữ liệu của ứng dụng |
| API | "Cổng giao tiếp" để phần mềm này lấy dữ liệu hoặc ra lệnh cho phần mềm khác |
| Deploy | Đưa ứng dụng lên mạng để người khác dùng được qua đường link |
| Prototype và production | Bản thử để xem ý tưởng / bản chính thức dùng hằng ngày |
| Bug | Lỗi khiến phần mềm chạy sai |
| Phiên bản (version) | Các bản lưu theo thời gian, để quay lại khi bản mới bị lỗi |

### 5.5. Vì sao cần kỹ năng vibe coding

1. **Rào cản làm phần mềm gần như biến mất.** Người hiểu nghiệp vụ tự làm được công cụ cho chính nghiệp vụ của mình.
2. **Công ty nhỏ, không có đội lập trình.** Không phải chờ đợi hay thuê ngoài cho những công cụ nhỏ.
3. **Phần mềm "may đo".** Công cụ đúng với quy trình của LtL, thay vì phải chạy theo phần mềm đóng gói sẵn.
4. **Hiểu cách AI agent làm việc.** Đây là nền cho tự động hoá về sau.
5. **Rèn kỹ năng mô tả yêu cầu rõ ràng.** Đây cũng chính là kỹ năng giao việc cho AI nói chung.
6. **Gắn với khách hàng của LtL.** Trường học đang đưa AI và lập trình vào giảng dạy; nhân sự hiểu vibe coding thì tư vấn thuyết phục hơn.

### 5.6. Ứng dụng thực tế

| Nhóm | Ví dụ |
|---|---|
| Công cụ nội bộ | Tính dự toán, tạo báo giá; tra cứu bảng giá; form khảo sát; checklist bàn giao |
| Báo cáo, theo dõi | Bảng theo dõi dự án, công nợ, kho lấy dữ liệu từ Google Sheets |
| Trang web | Landing page cho chiến dịch, trang giới thiệu giải pháp |
| Tự động hoá | Script Google Apps Script sắp xếp file Drive, gửi nhắc việc |
| Học liệu | Quiz, mô phỏng, trò chơi học tập cho lớp STEM |
| Bản thử ý tưởng | Prototype để trao đổi với đối tác hoặc lập trình viên trước khi làm thật |

**Công cụ:** Claude (Artifacts), Claude Code, Lovable, Bolt, v0, Replit, Google AI Studio, Cursor.

### 5.7. Giới hạn và rủi ro

- Code do AI viết có thể có lỗi hoặc lỗ hổng bảo mật mà người không đọc code sẽ không nhận ra.
- Bảo trì: khi người làm ra công cụ nghỉ việc hoặc quên cách làm, công cụ có thể không ai sửa được.
- Phù hợp với công cụ nhỏ, công cụ nội bộ, bản thử. Không thay thế các hệ thống quan trọng (kế toán, dữ liệu khách hàng) khi chưa có người chuyên môn kiểm tra.
- Không đưa dữ liệu thật nhạy cảm vào công cụ chưa được kiểm tra.

---

## E2. Tự động hoá quy trình

### Định nghĩa

**Tự động hoá quy trình** là dùng phần mềm để thực hiện một chuỗi công việc lặp lại mà không cần con người thao tác từng bước.

### Thành phần của một luồng tự động

| Thành phần | Nghĩa | Ví dụ |
|---|---|---|
| Kích hoạt (trigger) | Sự kiện làm luồng bắt đầu chạy | Có dòng mới trong Google Sheet; đến 8 giờ sáng thứ 2 |
| Hành động (action) | Việc phần mềm thực hiện | Tạo thư mục, gửi email, ghi dữ liệu |
| Điều kiện (logic) | Rẽ nhánh theo tình huống | Nếu giá trị hợp đồng trên X thì báo BOD |
| Dữ liệu | Thông tin đi vào và đi ra ở mỗi bước | Tên dự án, hạn chót, người phụ trách |
| Kết nối (integration) | Cách các phần mềm trao đổi với nhau | Kết nối Gmail – Drive – Sheets |

### Tự động hoá truyền thống và tự động hoá có AI

- **Truyền thống (theo quy tắc):** làm đúng các quy tắc cứng; chỉ xử lý được dữ liệu có cấu trúc (bảng, biểu mẫu).
- **Có AI:** xử lý được cả dữ liệu không có cấu trúc (email, văn bản, ảnh, file PDF): phân loại, tóm tắt, trích thông tin, soạn trả lời.

### Ba mức tự động hoá

1. **Workflow cố định:** A → B → C, không có AI.
2. **Workflow có bước AI:** đường đi cố định, nhưng có bước do AI xử lý (ví dụ AI đọc email và phân loại yêu cầu).
3. **Agent:** AI tự quyết các bước để đạt mục tiêu (xem M2).

### Khái niệm liên quan

- **API:** cổng để phần mềm trao đổi dữ liệu với nhau.
- **Webhook:** một phần mềm tự "báo tin" cho phần mềm khác ngay khi có sự kiện.
- **RPA (Robotic Process Automation):** robot phần mềm bắt chước thao tác chuột, bàn phím của người trên giao diện; dùng khi phần mềm không có API.

### Công cụ

| Công cụ | Tính chất |
|---|---|
| Google Apps Script | Có sẵn trong Google Workspace, tự động hoá Drive, Sheets, Gmail; viết bằng code (có thể nhờ AI viết) |
| Zapier | Dễ dùng nhất, kéo thả, kết nối hàng nghìn ứng dụng; chi phí tăng theo số lượt chạy |
| Make | Kéo thả trực quan, xử lý luồng phức tạp tốt, giá mềm hơn Zapier |
| n8n | Công khai mã nguồn (fair-code), tự cài trên máy chủ riêng được; linh hoạt, mạnh về luồng có AI; cần chút kỹ thuật |

- **Lưu ý với Zalo:** tài khoản Zalo cá nhân gần như không tự động hoá được theo cách chính thức. Zalo Official Account (OA) có API cho doanh nghiệp; từ 6/2026, API chỉ có ở gói OA Growth và Complete.

### Khi nào nên và không nên tự động hoá

- **Nên:** việc lặp lại thường xuyên; quy tắc rõ ràng; đầu vào ổn định; làm tay dễ sai và sai thì tốn kém.
- **Không nên:** việc hiếm khi xảy ra; quy trình thay đổi liên tục; việc cần phán đoán phức tạp.

### Nguyên tắc

1. **Chuẩn hoá trước, tự động hoá sau.** Tự động hoá một quy trình lộn xộn chỉ khiến nó lộn xộn nhanh hơn.
2. Bắt đầu từ luồng nhỏ.
3. Mỗi luồng có người chịu trách nhiệm.
4. Có thông báo khi luồng bị lỗi.
5. Có cách tắt nhanh.

### Ví dụ minh hoạ tại LtL

- Có dự án mới trong bảng theo dõi → tự tạo bộ thư mục chuẩn trên Drive và gửi link cho người phụ trách.
- Tự nhắc trước hạn nộp hồ sơ thầu, hạn bàn giao.
- Tổng hợp chấm công từ nhiều sheet thành một báo cáo.
- Tự gửi email báo cáo tiến độ dự án hằng tuần.
- Tự lưu file đính kèm trong email vào đúng thư mục Drive.

---

## E3. AI tạo nội dung đa phương tiện

### Định nghĩa

Dùng AI tạo sinh để **tạo mới hoặc chỉnh sửa** hình ảnh, slide, video, âm thanh.

### Khái niệm

| Nhóm | Khái niệm | Nghĩa |
|---|---|---|
| Hình ảnh | Text-to-image | Tạo ảnh từ mô tả bằng chữ |
| | Image-to-image | Tạo ảnh mới hoặc chỉnh ảnh dựa trên một ảnh có sẵn |
| | Inpainting / Outpainting | Sửa một vùng trong ảnh / mở rộng ảnh ra ngoài khung |
| | Xoá nền, upscale | Tách chủ thể khỏi nền / tăng độ phân giải |
| Video | Text-to-video, Image-to-video | Tạo video từ mô tả, hoặc làm ảnh tĩnh chuyển động |
| | Avatar AI | Người dẫn ảo nói theo kịch bản |
| | Lip-sync | Khớp khẩu hình miệng với lời thoại |
| | Phụ đề tự động | Nhận giọng nói và tạo phụ đề |
| Âm thanh | Text-to-speech (TTS) | Chuyển văn bản thành giọng đọc |
| | Voice cloning | Tạo giọng nói giống một người thật |
| | Speech-to-text | Chuyển giọng nói thành văn bản |
| Trình bày | Text-to-slide | Tạo slide, tài liệu từ mô tả hoặc văn bản |

### Cách mô tả (prompt) cho hình ảnh và video

- **Hình ảnh:** chủ thể; hành động; bối cảnh; phong cách; góc máy; ánh sáng; bố cục; tỉ lệ khung hình (1:1, 4:5, 16:9, 9:16).
- **Video:** thêm chuyển động của camera, chuyển động của chủ thể, thời lượng, âm thanh.

### Nhất quán thương hiệu

- Dùng bộ nhận diện thương hiệu (brand kit) trong công cụ thiết kế, ảnh tham chiếu, mẫu cố định.
- Mọi sản phẩm do AI tạo đều phải chỉnh lại theo bộ nhận diện của LtL (logo, màu, font, giọng văn) trước khi dùng.

### Quy trình làm nội dung với AI

Ý tưởng, kịch bản → AI tạo bản nháp → chọn lọc → chỉnh sửa → duyệt → đăng tải

### Giới hạn và lưu ý

- Chữ trong ảnh, nhất là tiếng Việt có dấu, dễ bị sai.
- Chi tiết kỹ thuật dễ sai (bàn tay, cấu tạo thiết bị). Thiết bị STEM thật của LtL nên dùng ảnh chụp thật.
- **Bản quyền:** mỗi công cụ có quy định riêng về việc dùng thương mại; cần kiểm tra trước khi dùng cho quảng cáo.
- **Hình ảnh người thật, đặc biệt là học sinh:** cần có sự đồng ý trước khi dùng hoặc chỉnh sửa bằng AI.
- **Deepfake:** không tạo nội dung giả mạo người thật.

---

## E5. Đo hiệu quả dùng AI

### Định nghĩa

**Đo hiệu quả dùng AI** là so sánh kết quả công việc trước và sau khi dùng AI bằng số liệu, để biết AI giúp thật đến đâu, thay vì dựa trên cảm giác.

### Khái niệm

| Khái niệm | Nghĩa |
|---|---|
| Mốc ban đầu (baseline) | Số đo của công việc **trước** khi áp dụng AI; thiếu mốc này thì không so sánh được |
| Chỉ số (metric) | Bất kỳ con số nào đo được về công việc |
| KPI | Chỉ số then chốt, gắn trực tiếp với mục tiêu |
| Chỉ số hoạt động (leading) | Đo việc làm: số người dùng AI, số việc đã chuyển sang AI |
| Chỉ số kết quả (lagging) | Đo kết quả: thời gian tiết kiệm, chất lượng, doanh thu |
| ROI (lợi tức đầu tư) | (Giá trị thu được − Chi phí) ÷ Chi phí |

### Bốn nhóm chỉ số

| Nhóm | Ví dụ chỉ số |
|---|---|
| Thời gian | Thời gian hoàn thành một việc; thời gian từ lúc nhận yêu cầu đến lúc bàn giao (ví dụ gửi báo giá cho khách) |
| Chất lượng | Tỷ lệ đạt ngay lần đầu; số lỗi; số lần phải sửa; phản hồi của khách hàng |
| Khối lượng, năng suất | Số hồ sơ, sản phẩm hoàn thành trong cùng một khoảng thời gian |
| Mức độ áp dụng | Số người dùng AI thường xuyên; số quy trình đã có AI hoặc skill; số công cụ nội bộ |

### Cách đo

1. Chọn một việc lặp lại.
2. Đo mốc ban đầu: ghi thời gian và chất lượng qua vài lần làm theo cách cũ.
3. Áp dụng AI.
4. Đo lại theo đúng cách đã đo.
5. So sánh. **Tính cả thời gian kiểm tra và sửa lỗi của AI.**

### Quy đổi giá trị

- Giá trị thời gian tiết kiệm = Số giờ tiết kiệm × Chi phí một giờ công.
- So sánh với chi phí công cụ và thời gian đào tạo để thấy ROI.

### Viết KPI theo nguyên tắc SMART

| Chữ | Nghĩa |
|---|---|
| S – Specific | Cụ thể |
| M – Measurable | Đo được |
| A – Achievable | Khả thi |
| R – Relevant | Liên quan đến mục tiêu của phòng, công ty |
| T – Time-bound | Có thời hạn |

Ví dụ: "Giảm thời gian lập dự toán sơ bộ một phòng STEM từ X giờ xuống Y giờ, trước ngày 30/6/2027."

### Những bẫy khi đo

- Chỉ đo bằng cảm giác.
- Quên tính thời gian kiểm tra và sửa kết quả của AI.
- Chỉ đo số lượng mà bỏ qua chất lượng.
- So sánh hai việc không giống nhau.

---

## E7. Tự cập nhật AI

### Vì sao phải tự cập nhật

- AI thay đổi theo tuần, theo tháng: mô hình mới, tính năng mới, giá mới.
- Kiến thức về công cụ hôm nay có thể lỗi thời sau vài tháng. Khoá học chỉ là điểm bắt đầu.

### Khái niệm

- **Phát hành mô hình (model release):** hãng AI ra mô hình mới hoặc phiên bản mới.
- **Ghi chú phát hành (release notes / changelog):** danh sách thay đổi của mỗi lần cập nhật.
- **Benchmark:** bài kiểm tra chuẩn để so sánh các mô hình. Chỉ để tham khảo; điều quan trọng là mô hình làm tốt việc thật của mình.
- **Hype và giá trị thật:** không phải công cụ nào được nhắc nhiều cũng hữu ích cho công việc của mình.

### Nguồn cập nhật

| Loại | Ví dụ |
|---|---|
| Chính thức | Trang tin tức, release notes, tài liệu hướng dẫn, khoá học miễn phí của Anthropic, OpenAI, Google |
| Tổng hợp | Bản tin AI, kênh YouTube, podcast chuyên về AI |
| Cộng đồng | Các nhóm, diễn đàn về AI trong và ngoài nước |
| Nội bộ | AI champion của các phòng, buổi chia sẻ, kho chia sẻ chung |

### Phương pháp tự cập nhật

1. **Lọc:** không chạy theo mọi công cụ mới; chỉ quan tâm đến điều giúp được việc của mình.
2. **Thử có kiểm soát:** thử trên một việc thật nhỏ, với dữ liệu không nhạy cảm.
3. **Ghi lại và chia sẻ:** cái gì hiệu quả thì đưa vào kho prompt, skill chung.
4. **Rà định kỳ:** xem lại công cụ và skill đang dùng còn phù hợp không.

### AI champion

**Định nghĩa.** Người ở mỗi phòng đi trước về AI, có vai trò:
- thử nghiệm cái mới;
- hỗ trợ đồng nghiệp;
- đề xuất skill mới cho phòng;
- làm cầu nối giữa phòng với người phụ trách chuyển đổi số.

---

## Phụ lục: Bảng thuật ngữ

| Thuật ngữ | Nghĩa ngắn gọn |
|---|---|
| AI tạo sinh (Generative AI) | AI tạo ra nội dung mới: chữ, ảnh, âm thanh, video, code |
| LLM | Mô hình ngôn ngữ lớn, "bộ não" của chatbot |
| Mô hình (model) | Phiên bản "bộ não" AI cụ thể, ví dụ Claude Fable, Opus, Sonnet |
| Đa phương thức (multimodal) | Xử lý được nhiều dạng dữ liệu: chữ, ảnh, âm thanh, video |
| Token | Đơn vị AI đọc và viết; cơ sở để tính giới hạn và chi phí |
| Cửa sổ ngữ cảnh (context window) | Lượng thông tin AI nhìn thấy cùng lúc trong một hội thoại |
| Mốc kiến thức (knowledge cutoff) | Thời điểm cuối cùng của dữ liệu mà mô hình được học |
| Ảo giác (hallucination) | AI tạo ra thông tin nghe hợp lý nhưng sai hoặc bịa |
| Chế độ suy luận (reasoning) | AI "suy nghĩ" trước khi trả lời, tốt cho việc phức tạp |
| Prompt | Nội dung đưa cho AI để giao việc |
| Context engineering | Kỹ năng đưa đúng và đủ bối cảnh cho AI |
| Few-shot | Đưa vài ví dụ mẫu để AI làm theo |
| Source | Tài liệu, dữ liệu AI dựa vào để làm việc |
| Grounding | Yêu cầu AI chỉ trả lời dựa trên nguồn được cung cấp |
| RAG | Kỹ thuật cho AI tìm tài liệu liên quan trước rồi mới trả lời |
| Project | Không gian làm việc có sẵn tài liệu và hướng dẫn chung |
| Skill | Gói hướng dẫn, tài liệu, mẫu cho một nhiệm vụ, AI tự nạp khi cần |
| Plugin | Gói gồm nhiều skill, lệnh và kết nối |
| Connector / MCP | Cách kết nối AI với ứng dụng và dữ liệu khác |
| Bộ nhớ (memory) | Tính năng AI ghi nhớ thông tin giữa các hội thoại |
| Chatbot | AI trò chuyện, người dẫn dắt từng lượt |
| AI Agent | AI nhận mục tiêu, tự lập kế hoạch và làm nhiều bước |
| Multi-agent | Nhiều agent phối hợp, mỗi agent một vai |
| Workflow | Chuỗi bước tự động do con người thiết kế sẵn |
| Human-in-the-loop | Con người duyệt ở các bước quan trọng |
| Lệnh giấu (prompt injection) | Câu viết sẵn trong email, trang web, tài liệu nhằm ra lệnh cho AI; nội dung AI đọc vào là dữ liệu, không phải mệnh lệnh |
| Lỗi cộng dồn | Mỗi bước đúng 99% nhưng chuỗi 69 bước chỉ còn khoảng 50% đúng; lý do cần điểm duyệt giữa chừng |
| Mức suy nghĩ (effort) | Mức AI suy nghĩ trước khi trả lời; chọn theo độ khó và hậu quả nếu sai |
| Câu chống bịa | Dặn AI ghi [cần bổ sung], [không rõ] thay vì tự điền chỗ thiếu thông tin |
| Lời nhắn bàn giao | Bản tóm tắt 4 phần (đã xong, còn lại, file ở đâu, điều đã chốt) để chuyển sang hội thoại mới |
| Bộ đề chuẩn | Bộ việc mẫu kèm kết quả mong muốn, chạy lại để đo chất lượng AI khi có mô hình hoặc cách làm mới |
| Vibe coding | Mô tả bằng lời để AI viết phần mềm |
| Agentic coding | AI agent tự lập kế hoạch, viết, chạy thử và sửa code |
| Artifact | Trang, tài liệu hoặc công cụ chạy được do AI tạo ngay trong cuộc hội thoại |
| API | Cổng để phần mềm trao đổi dữ liệu với nhau |
| Webhook | Phần mềm tự báo tin cho phần mềm khác khi có sự kiện |
| Trigger | Sự kiện kích hoạt một luồng tự động |
| Deploy | Đưa ứng dụng lên mạng để người khác dùng |
| Prototype | Bản thử để kiểm tra ý tưởng |
| Baseline | Số đo trước khi áp dụng thay đổi |
| KPI | Chỉ số then chốt gắn với mục tiêu |
| ROI | Lợi tức đầu tư |
| Text-to-image / video / speech | Tạo ảnh / video / giọng nói từ văn bản |
| Deepfake | Nội dung giả mạo người thật bằng AI |
| AI champion | Người đi trước về AI ở mỗi phòng, hỗ trợ đồng nghiệp |
