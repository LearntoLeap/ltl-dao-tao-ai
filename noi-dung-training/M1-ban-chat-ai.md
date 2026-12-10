# M1. Bản chất của việc sử dụng AI vào công việc

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai_

**Sau module này, người học hiểu được:**
- AI tạo sinh là gì và "làm việc" như thế nào.
- Vì sao AI có lúc rất giỏi, có lúc sai một cách tự tin.
- Bản chất của việc dùng AI trong công việc là **giao việc**, và vai trò của mình thay đổi ra sao.

---

## 1. Vì sao AI quan trọng với công việc hôm nay

Trong vài năm gần đây, AI đã chuyển từ một công nghệ trong phòng thí nghiệm thành **công cụ làm việc hằng ngày**, dùng được bằng tiếng Việt, không cần biết lập trình. Những việc trước đây cần nhiều giờ (đọc hồ sơ dài, soạn văn bản, tổng hợp số liệu, làm công cụ nhỏ) giờ có thể làm trong vài phút, nếu biết cách giao việc.

Với Learn to Leap, điều này có ba ý nghĩa:

1. **LtL bán giải pháp STEM, Robotics và AI cho trường học, trọng tâm Tiểu học và THCS.** Khách hàng kỳ vọng người tư vấn cho họ là người dùng AI thật, hiểu AI thật. Không thể tư vấn thuyết phục về thứ mình không dùng.
2. **Nhà trường và Phòng/Sở GD&ĐT đang được yêu cầu chuyển đổi số và đưa AI vào giáo dục** (Nghị quyết 57-NQ/TW, Nghị quyết 71-NQ/TW). Họ sẽ hỏi LtL nhiều hơn về AI, và LtL cần đi trước họ một bước.
3. **LtL là công ty khoảng 20 người.** AI là cách để một đội nhỏ làm được khối lượng và chất lượng công việc của một đội lớn hơn.

Với từng người, AI giúp bớt những việc lặp lại, nhàm chán, để dành thời gian cho việc cần chuyên môn và quan hệ con người. Kỹ năng dùng AI cũng là kỹ năng nghề nghiệp mỗi người mang theo suốt sự nghiệp.

---

## 2. AI là gì: từ khái niệm rộng đến công cụ mình đang dùng

Có thể hình dung các khái niệm như những vòng tròn lồng vào nhau, từ rộng đến hẹp:

```
Trí tuệ nhân tạo (AI)
 └── Học máy (Machine Learning)
      └── Học sâu (Deep Learning)
           └── AI tạo sinh (Generative AI)
                └── Mô hình ngôn ngữ lớn (LLM): Claude, ChatGPT, Gemini…
```

- **Trí tuệ nhân tạo (AI)** là lĩnh vực rộng nhất: làm cho máy tính thực hiện được những việc vốn cần trí tuệ con người, như hiểu ngôn ngữ, nhận diện hình ảnh, suy luận, ra quyết định. Bộ lọc thư rác, gợi ý video trên YouTube, nhận diện khuôn mặt mở khoá điện thoại… đều là AI.
- **Học máy (Machine Learning)** là cách phổ biến để làm ra AI: thay vì lập trình từng quy tắc, người ta cho máy xem thật nhiều dữ liệu để **tự rút ra quy luật**. Ví dụ: không ai viết quy tắc "thư rác thường có chữ X", mà cho máy xem hàng triệu thư đã được đánh dấu để máy tự học cách phân biệt.
- **Học sâu (Deep Learning)** là một nhánh của học máy, dùng mạng nơ-ron nhiều lớp, mô phỏng một cách đơn giản cách các nơ-ron trong não kết nối với nhau. Đây là nền tảng của hầu hết AI hiện đại.
- **AI tạo sinh (Generative AI)** là loại AI **tạo ra nội dung mới**: văn bản, hình ảnh, âm thanh, video, code. Khác với AI truyền thống chỉ phân loại hay dự đoán ("thư này là rác hay không"), AI tạo sinh "sáng tác" ra thứ chưa có.
- **Mô hình ngôn ngữ lớn (LLM, Large Language Model)** là loại AI tạo sinh làm việc với ngôn ngữ, là "bộ não" của Claude, ChatGPT, Gemini. Các LLM hiện nay hầu hết là **đa phương thức (multimodal)**: ngoài chữ còn đọc được ảnh, file, biểu đồ, và có thể nghe, nói.

---

## 3. LLM "làm việc" như thế nào

### 3.1. Một cỗ máy dự đoán chữ tiếp theo

Hãy nghĩ đến bàn phím điện thoại: khi gõ "Chúc mừng năm", bàn phím gợi ý "mới". Bàn phím đoán chữ tiếp theo dựa trên những gì nó từng thấy.

LLM về bản chất cũng là **cỗ máy dự đoán chữ tiếp theo**, nhưng ở quy mô lớn hơn rất nhiều: nó đã "đọc" một lượng văn bản khổng lồ (sách, báo, website, tài liệu, code). Từ việc học cách đoán chữ tiếp theo trên lượng dữ liệu đó, mô hình hình thành được những năng lực rất rộng: hiểu câu hỏi, viết mạch lạc, tóm tắt, dịch, phân tích, suy luận, lập trình.

Một LLM được tạo ra qua hai giai đoạn chính:
1. **Huấn luyện trước (pre-training):** mô hình đọc lượng văn bản khổng lồ và học cách dự đoán chữ tiếp theo. Sau giai đoạn này, mô hình "biết" rất nhiều nhưng chưa biết cách làm một trợ lý.
2. **Tinh chỉnh (post-training):** mô hình được dạy cách làm một trợ lý hữu ích: trả lời đúng trọng tâm, làm theo yêu cầu, từ chối việc có hại, thừa nhận khi không biết.

Khi mình gửi một câu hỏi, mô hình tạo câu trả lời **từng chút một**: dự đoán phần tiếp theo hợp lý nhất, nối vào, rồi lại dự đoán tiếp, cho đến khi xong.

### 3.2. Token: đơn vị AI đọc và viết

AI không đọc theo từng chữ cái hay từng từ, mà theo **token**, những mảnh văn bản nhỏ (một từ, một phần của từ, hoặc dấu câu). Một trang văn bản tiếng Việt khoảng vài trăm đến hơn một nghìn token.

Token quan trọng vì **giới hạn độ dài** và **chi phí** của AI đều tính theo token. Tài liệu càng dài, càng nhiều token, càng tốn "sức chứa" của AI.

### 3.3. Hệ quả 1: AI dự đoán, không tra cứu

Đây là điều quan trọng nhất cần hiểu: **AI không tra trong một kho sự thật**. Nó tạo ra câu trả lời *nghe hợp lý nhất*. Phần lớn thời gian, câu trả lời hợp lý nhất cũng là câu trả lời đúng. Nhưng không phải lúc nào cũng vậy.

**Ảo giác (hallucination)** là khi AI tạo ra thông tin nghe rất hợp lý nhưng sai hoặc bịa hoàn toàn: số liệu, trích dẫn, tên người, đường link, điều khoản luật.

> **Ví dụ:** Hỏi AI "Văn bản nào quy định danh mục thiết bị phòng STEM cấp THCS, điều mấy?" mà không đưa tài liệu. AI có thể trả lời bằng một số hiệu thông tư và số điều nghe rất thật, nhưng văn bản đó không tồn tại, đã hết hiệu lực, hoặc nội dung điều khoản bị nói sai.

Vì sao AI bịa?
- Cơ chế của AI là tạo ra câu trả lời *có vẻ đúng*, không phải *kiểm tra là đúng*.
- Khi thiếu thông tin, AI có xu hướng "lấp chỗ trống" bằng thứ nghe hợp lý, thay vì nói "tôi không biết".
- AI nói sai với giọng văn tự tin y như khi nói đúng, nên rất khó nhận ra.

Cách giảm ảo giác:
- **Đưa nguồn:** cung cấp tài liệu gốc cho AI (văn bản luật, bảng giá, hồ sơ).
- **Yêu cầu dẫn nguồn:** "Trả lời dựa trên tài liệu tôi gửi, ghi rõ trích từ đâu. Nếu tài liệu không có thì nói không có."
- **Kiểm chứng:** luôn kiểm tra lại số liệu, tên riêng, căn cứ pháp lý trước khi dùng.

### 3.4. Hệ quả 2: AI có mốc kiến thức

Mô hình chỉ biết thông tin đến thời điểm dữ liệu huấn luyện được thu thập, gọi là **mốc kiến thức (knowledge cutoff)**. Văn bản mới ban hành, giá mới, sản phẩm mới sau mốc đó thì AI không biết, trừ khi:
- AI được bật tính năng **tìm kiếm web**, hoặc
- mình **đưa tài liệu** đó cho AI.

> **Ví dụ:** Một thông tư mới về thiết bị giáo dục vừa ban hành tháng trước. Nếu không đưa văn bản vào, AI có thể trả lời theo quy định cũ mà không hề báo là đã cũ.

### 3.5. Hệ quả 3: AI chỉ "nhìn thấy" những gì trên bàn làm việc

**Cửa sổ ngữ cảnh (context window)** là lượng thông tin AI nhìn thấy cùng lúc trong một cuộc hội thoại: câu hỏi của mình, tài liệu đính kèm, các lượt trao đổi trước đó.

Hãy hình dung đó là **mặt bàn làm việc** của AI:
- Chỉ những gì đặt trên bàn thì AI mới dùng được. Tài liệu nằm trong máy mình, trong đầu mình, AI không biết.
- Mặt bàn có giới hạn. Hội thoại quá dài thì những thứ cũ bị đẩy ra hoặc bị nén lại, AI bắt đầu "quên" chi tiết đầu cuộc trao đổi.
- Mở một cuộc hội thoại mới là **dọn sạch bàn**. Mặc định AI không nhớ gì từ các cuộc hội thoại trước, trừ khi dùng các tính năng như bộ nhớ (memory) hoặc Project (xem M4).

**Ngữ cảnh (context)** là tất cả những gì mình đặt lên bàn cho AI: yêu cầu, tài liệu, ví dụ, thông tin nền. **Chất lượng đầu ra phụ thuộc trực tiếp vào chất lượng ngữ cảnh.**

### 3.6. Hệ quả 4: Mỗi lần hỏi có thể ra kết quả khác nhau

AI có **tính ngẫu nhiên**: cùng một câu hỏi, hỏi hai lần có thể nhận hai câu trả lời khác nhau về cách diễn đạt, đôi khi cả về nội dung. Đây là đặc tính giúp AI sáng tạo, nhưng cũng có nghĩa là:
- Không nên coi một câu trả lời là "chân lý".
- Muốn kết quả ổn định, đúng chuẩn, cần đưa **mẫu, tiêu chí, ví dụ** rõ ràng (xem M4).

### 3.7. Chế độ suy luận

Các mô hình mới có **chế độ suy luận (reasoning / thinking)**: AI "suy nghĩ" từng bước trước khi trả lời, giống như người làm nháp trước khi làm bài.
- **Nên bật** với việc phức tạp: phân tích nhiều yếu tố, tính toán, lập kế hoạch, so sánh phương án, rà soát lỗi.
- **Không cần** với việc đơn giản: viết lại một đoạn văn, dịch, tóm tắt ngắn. Chế độ suy luận chậm hơn và tốn lượt dùng hơn.

---

## 4. Bản chất của việc dùng AI trong công việc: giao việc

### 4.1. AI là người thực hiện, mình là người giao việc

Khi dùng AI trong công việc, quan hệ giữa mình và AI giống quan hệ giữa **người giao việc** và **người thực hiện**:

| Mình (người giao việc) | AI (người thực hiện) |
|---|---|
| Xác định cần làm gì, để làm gì | Thực hiện nhanh |
| Cung cấp bối cảnh, tài liệu, tiêu chí | Làm theo bối cảnh và tiêu chí được đưa |
| Kiểm tra, phản hồi, yêu cầu sửa | Sửa theo phản hồi |
| Quyết định dùng hay không, và **chịu trách nhiệm** | Không chịu trách nhiệm |

### 4.2. Hình mẫu: một trợ lý mới cực kỳ giỏi

Cách dễ nhất để làm việc đúng với AI là coi AI như **một trợ lý mới vào công ty, cực kỳ giỏi**:
- Làm rất nhanh, biết rất rộng, viết tốt, tính toán tốt, không biết mệt.
- Nhưng **không biết gì về LtL**: không biết khách hàng là ai, sản phẩm có gì, quy trình làm báo giá ra sao, văn phong công ty thế nào.
- Và đôi khi **tự tin nói sai** mà không biết mình sai.

Với một trợ lý như vậy, người quản lý giỏi sẽ: giao việc rõ ràng, đưa đủ tài liệu, nói rõ thế nào là đạt, kiểm tra kết quả, phản hồi cụ thể để sửa. **Làm việc với AI cũng đúng như vậy.**

### 4.3. Công thức kết quả

> **Kết quả = Năng lực mô hình × Chất lượng ngữ cảnh × Chất lượng giao việc × Kiểm duyệt**

- **Năng lực mô hình** do hãng AI quyết định. Mình chỉ chọn công cụ.
- **Chất lượng ngữ cảnh:** mình đưa cho AI tài liệu gì, đúng và đủ đến đâu (M4.1).
- **Chất lượng giao việc:** mình mô tả yêu cầu rõ đến đâu (M4.3).
- **Kiểm duyệt:** mình kiểm tra và sửa kết quả kỹ đến đâu.

Đây là phép nhân, không phải phép cộng: chỉ một yếu tố bằng 0 thì kết quả bằng 0. Mô hình giỏi nhất thế giới mà giao việc mơ hồ, không có tài liệu thì kết quả vẫn kém. **Ba trên bốn yếu tố nằm trong tay người dùng.**

### 4.4. Vai trò của mình thay đổi thế nào

Khi AI làm phần lớn phần "thực hiện", giá trị của người làm việc chuyển sang:

1. **Xác định đúng vấn đề:** biết cần làm gì và vì sao.
2. **Diễn đạt yêu cầu rõ ràng:** giao việc sao cho AI hiểu đúng ngay từ đầu.
3. **Chuyên môn để thẩm định:** biết kết quả đúng hay sai, tốt hay chưa tốt.
4. **Ra quyết định và chịu trách nhiệm.**
5. **Quan hệ con người:** gặp khách hàng, thuyết phục, xây dựng niềm tin.

> **Điểm then chốt:** AI không thay thế chuyên môn, mà **khuếch đại** chuyên môn. Người giỏi chuyên môn dùng AI sẽ làm nhanh hơn và tốt hơn rất nhiều, vì họ biết giao việc gì và nhận ra ngay khi AI sai. Người không có chuyên môn dùng AI thì không biết AI sai ở đâu.

---

## 5. Ba cấp độ sử dụng AI

| Cấp độ | Mô tả | Ví dụ tại LtL | Mình làm gì |
|---|---|---|---|
| **1. Hỏi đáp** | Hỏi một câu, nhận một câu trả lời | "Phòng STEM khác phòng Tin học ở điểm nào?" | Hỏi và đọc |
| **2. Cộng tác** | Giao việc có bối cảnh, tài liệu, tiêu chí; trao đổi qua lại để chỉnh | Soạn đề án phòng STEM cho một trường từ biên bản khảo sát, mẫu đề án và các văn bản căn cứ | Giao việc, phản hồi, chỉnh |
| **3. Uỷ thác** | AI tự làm cả chuỗi việc nhiều bước; mình duyệt ở các mốc | AI tự đọc 30 file báo giá cũ, tổng hợp thành bảng giá chuẩn, liệt kê các chỗ giá mâu thuẫn để mình quyết | Đặt mục tiêu, duyệt kết quả |

Phần lớn người mới dùng AI dừng ở **cấp độ 1**. Giá trị lớn nhất của AI nằm ở **cấp độ 2 và 3**.

---

## 6. Dùng AI "ngây thơ" và dùng AI có hệ thống

**Dùng AI ngây thơ** là dùng AI như một công cụ tìm kiếm thông minh: hỏi một câu ngắn, lấy câu trả lời đầu tiên, không kiểm tra, rồi thất vọng vì kết quả chung chung hoặc sai.

**Dùng AI có hệ thống** là dùng AI như một đồng nghiệp: giao việc đầy đủ, có tài liệu, có tiêu chí, trao đổi để chỉnh, kiểm tra trước khi dùng, và lưu lại cách làm tốt để dùng lại.

| | Ngây thơ | Có hệ thống |
|---|---|---|
| Cách hỏi | Câu ngắn, không bối cảnh | Đủ bối cảnh, mục tiêu, tiêu chí, định dạng |
| Tài liệu | Không đưa, để AI tự đoán | Đưa đúng tài liệu cần thiết |
| Kết quả đầu tiên | Dùng luôn | Đọc, phản hồi, chỉnh đến khi đạt |
| Kiểm tra | Không | Kiểm tra số liệu, nguồn, căn cứ |
| Lần sau | Làm lại từ đầu | Dùng lại mẫu, Project, skill đã có |
| Trong tổ chức | Mỗi người một kiểu | Dùng chung source, mẫu, skill của công ty |

> **Ví dụ cùng một việc: soạn email gửi báo giá cho trường.**
> - *Ngây thơ:* "Viết email gửi báo giá phòng STEM." → AI viết một email chung chung, có thể đem gửi cho bất kỳ trường nào, sai giọng văn công ty, có khi tự bịa ra thông số.
> - *Có hệ thống:* nêu rõ trường nào, đã trao đổi gì, thầy cô quan tâm điều gì, muốn bước tiếp theo là gì, độ dài, giọng văn, kèm một email mẫu tốt → AI viết một email dùng được gần như ngay.

---

## 7. Việc nên và không nên giao cho AI

**Nên giao cho AI:**
- Soạn bản nháp: email, công văn, đề án, bài đăng, giáo án.
- Tóm tắt, rút ý chính từ tài liệu dài: hồ sơ mời thầu, văn bản pháp lý, biên bản họp.
- Dịch và chuẩn hoá văn bản.
- Phân tích, tổng hợp, so sánh dữ liệu.
- Lên ý tưởng, liệt kê phương án.
- Rà soát lỗi: chính tả, logic, số liệu không khớp.
- Chuẩn hoá định dạng, trình bày.
- Làm công cụ nhỏ (xem M5).

**Thận trọng hoặc không giao trọn cho AI:**
- **Quyết định cuối cùng:** chốt giá, ký hợp đồng, quyết định về nhân sự. AI có thể phân tích giúp, con người quyết định.
- **Số liệu và căn cứ pháp lý chưa kiểm chứng:** luôn đối chiếu với văn bản gốc.
- **Việc cần quan hệ và niềm tin giữa người với người:** gặp gỡ, đàm phán, chăm sóc khách hàng.
- **Dữ liệu nhạy cảm:** thông tin cá nhân, dữ liệu học sinh, hồ sơ thầu chưa công bố. Chỉ dùng trên tài khoản công ty.

**Trách nhiệm:** người dùng chịu trách nhiệm hoàn toàn về kết quả gửi đi dưới tên mình hoặc tên công ty. "Do AI viết" không phải là lý do khi có sai sót.

**Xét từng đầu việc, không xét cả nghề.** Một vị trí công việc gồm nhiều đầu việc nhỏ. Với mỗi đầu việc, đánh dấu ba điểm:
1. Làm **hoàn toàn trên máy tính**.
2. **Lặp lại** hằng ngày hoặc hằng tuần.
3. **Dễ kiểm** đúng hay sai.

Đủ ba điểm thì sớm muộn việc đó nên giao cho AI làm phần lớn, mình chuyển sang kiểm duyệt. Thiếu điểm nào thì AI chỉ hỗ trợ một phần. Ví dụ: tổng hợp chấm công hằng tháng đủ cả ba điểm; gặp hiệu trưởng để tư vấn thì không đạt điểm nào.

Khi phần việc lặp lại được giao cho AI, người được trọng dụng là người **hiểu quy trình**, **biết kiểm tra kết quả của AI** và **hướng dẫn được đồng nghiệp**.

---

## 8. Những hiểu lầm thường gặp

| Hiểu lầm | Thực tế |
|---|---|
| "AI biết mọi thứ." | AI biết rất rộng, nhưng có mốc kiến thức, không biết gì về công ty mình, và có thể bịa. |
| "Câu trả lời tự tin là câu trả lời đúng." | AI nói sai với giọng văn tự tin y như khi nói đúng. |
| "Phải giỏi công nghệ mới dùng được AI." | Chỉ cần giao việc rõ ràng bằng tiếng Việt. Kỹ năng quan trọng nhất là diễn đạt và chuyên môn. |
| "Dùng AI là lười, là gian lận." | Dùng AI là kỹ năng nghề nghiệp, giống như biết dùng máy tính, Excel. Trách nhiệm với kết quả vẫn là của mình. |
| "AI dở, hỏi mãi không ra kết quả tốt." | Phần lớn kết quả kém đến từ giao việc mơ hồ và thiếu tài liệu, không phải từ AI. |
| "AI sẽ làm thay hết, mình không cần học gì nữa." | AI khuếch đại chuyên môn. Không có chuyên môn thì không biết giao việc gì và không nhận ra khi AI sai. |

---

## 9. Ý chính cần nhớ

1. AI tạo sinh là cỗ máy **dự đoán**, không phải kho tra cứu sự thật, nên có thể sai một cách tự tin.
2. AI chỉ biết những gì nó đã học (đến mốc kiến thức) và những gì mình **đặt lên bàn** cho nó.
3. **Chất lượng đầu ra phụ thuộc chất lượng ngữ cảnh và chất lượng giao việc.**
4. Bản chất của việc dùng AI là **giao việc**: AI thực hiện, mình giao việc, kiểm duyệt và chịu trách nhiệm.
5. AI **khuếch đại** chuyên môn chứ không thay thế chuyên môn.
6. Giá trị lớn nhất của AI nằm ở cấp độ **cộng tác** và **uỷ thác**, không phải hỏi đáp.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
