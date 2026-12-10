# M5. Vibe coding

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai_

**Sau module này, người học:**
- Hiểu vibe coding là gì, khác gì với lập trình truyền thống.
- Hiểu vì sao kỹ năng này quan trọng với từng người và với LtL.
- Biết những ứng dụng thực tế, cách mô tả yêu cầu, cách kiểm tra, và giới hạn của vibe coding.

---

## 1. Vibe coding là gì

**Vibe coding** là cách làm phần mềm trong đó người dùng **mô tả bằng ngôn ngữ tự nhiên** điều mình muốn, còn **AI viết toàn bộ code**. Người dùng đánh giá bằng cách **chạy thử và phản hồi**, không cần đọc hay viết code.

**Nguồn gốc thuật ngữ:**
- Do **Andrej Karpathy** (đồng sáng lập OpenAI, nguyên Giám đốc AI của Tesla) đặt ra vào tháng 2/2025. Ông mô tả cách làm phần mềm mà người làm gần như "quên rằng code tồn tại": chỉ nói điều mình muốn, xem kết quả, rồi nói tiếp.
- Thuật ngữ lan rộng rất nhanh; từ điển Collins chọn "vibe coding" là **Từ của năm 2025**.

> **Hình ảnh dễ nhớ:** trước đây, muốn có một ngôi nhà phải tự biết xây, hoặc thuê thợ. Vibe coding giống như có một đội thợ giỏi luôn sẵn sàng: mình chỉ cần **nói rõ muốn nhà thế nào**, xem họ làm, rồi yêu cầu sửa chỗ chưa ưng. Mình không cần biết trộn vữa, nhưng cần biết **mình muốn gì** và **nhìn ra chỗ chưa đúng**.

---

## 2. Phân biệt các cách làm phần mềm

| Cách làm | Ai viết code | Người làm cần gì | Ví dụ |
|---|---|---|---|
| **Lập trình truyền thống** | Người viết từng dòng | Kiến thức lập trình vững | Lập trình viên tự viết ứng dụng |
| **Lập trình có AI hỗ trợ** (AI-assisted coding) | Người viết, AI gợi ý và hoàn thiện | Kiến thức lập trình; đọc hiểu code AI viết | Lập trình viên dùng AI gợi ý code |
| **Vibe coding** | AI viết | Mô tả rõ yêu cầu; kiểm tra kết quả chạy thử | Nhân viên văn phòng mô tả và nhờ AI làm công cụ tính dự toán |
| **Agentic coding** | AI agent tự lập kế hoạch, viết, chạy thử, sửa lỗi qua nhiều bước | Mô tả mục tiêu; duyệt ở các mốc | Giao cho Claude Code xây cả một ứng dụng, agent tự làm và tự kiểm tra |

Ranh giới giữa các cách làm không cứng nhắc. Điểm cốt lõi của vibe coding: **người làm tập trung vào "cần gì", AI lo "làm thế nào"**.

---

## 3. Quy trình vibe coding cơ bản

```
Mô tả → AI dựng → Chạy thử → Phản hồi → Lặp lại → Đưa vào dùng
```

1. **Mô tả:** nói rõ công cụ để làm gì, ai dùng, dữ liệu vào, kết quả ra.
2. **AI dựng:** AI viết code và tạo ra bản chạy được.
3. **Chạy thử:** dùng thử như người dùng thật, với dữ liệu thật hoặc dữ liệu mẫu.
4. **Phản hồi:** chỉ rõ chỗ sai, chỗ chưa tiện, chỗ muốn thêm.
5. **Lặp lại** bước 2–4 cho đến khi đạt.
6. **Đưa vào dùng:** chia sẻ cho người cần dùng; lưu lại phiên bản đang chạy tốt.

> **Ví dụ quy trình: công cụ tra cứu giá thiết bị STEM**
> - **Lần 1:** "Làm một trang web tra cứu giá thiết bị. Tôi dán bảng giá vào, gõ tên thiết bị thì hiện giá." → AI làm ra trang tìm kiếm cơ bản.
> - **Chạy thử:** gõ "robot" chỉ ra đúng tên thiết bị có chữ "robot" ở đầu; giá hiện dạng 12500000 khó đọc.
> - **Lần 2:** "Tìm được cả khi gõ một phần tên, không phân biệt hoa thường, không cần gõ dấu. Giá hiển thị dạng 12.500.000 đ." → AI sửa.
> - **Lần 3:** "Thêm ô nhập số lượng cạnh mỗi thiết bị, cuối trang tính tổng tiền. Có nút xuất danh sách đã chọn ra Excel." → AI bổ sung.
> - Sau vài lần như vậy, có một công cụ dùng được, mà người làm không viết một dòng code nào.

---

## 4. Mô tả yêu cầu thế nào cho tốt

Kỹ năng quan trọng nhất trong vibe coding là **mô tả yêu cầu**. Trước khi mô tả công cụ, hãy bắt đầu từ **vấn đề**, với 3 câu hỏi: ai đang gặp vấn đề; gặp vào lúc nào và hiện đang xoay xở ra sao; nếu không giải quyết thì mất gì. Trả lời được 3 câu này thì mới biết có nên làm công cụ hay không.

Một mô tả tốt trả lời được:

| Câu hỏi | Ví dụ |
|---|---|
| **Công cụ để làm gì?** | Giúp chuyên viên dự án ước tính nhanh chi phí phòng STEM khi gặp khách |
| **Ai dùng, dùng ở đâu?** | Chuyên viên dự án, dùng trên điện thoại khi đang ở trường |
| **Dữ liệu đầu vào là gì?** | Số học sinh mỗi lớp, cấp học, mức ngân sách |
| **Kết quả đầu ra là gì?** | Danh mục thiết bị gợi ý, số lượng, tổng tiền |
| **Quy tắc nghiệp vụ là gì?** | Mỗi nhóm 5 học sinh một bộ thiết bị; cảm biến dùng chung cho 2 nhóm; giá lấy theo bảng giá đính kèm |
| **Giao diện, thao tác thế nào?** | Một trang, ô nhập ở trên, kết quả ở dưới, chữ to dễ đọc trên điện thoại |
| **Ràng buộc gì?** | Tiếng Việt; không cần đăng nhập; không lưu dữ liệu khách hàng |
| **Có ví dụ không?** | "Lớp 40 học sinh, THCS → ra kết quả như file mẫu đính kèm" |

**Mẹo:**
- **Bắt đầu nhỏ:** làm phiên bản đơn giản nhất chạy được trước, rồi thêm dần tính năng.
- **Mỗi lần phản hồi một vài điểm**, không dồn hai mươi yêu cầu vào một lần.
- **Mô tả hiện tượng khi gặp lỗi** theo khuôn "mong đợi gì, thực tế ra sao": "Bấm nút Tính, mong đợi hiện tổng tiền, thực tế không có gì xảy ra", "Nhập 40 học sinh, mong đợi 8 bộ, thực tế ra 0 bộ". Chụp màn hình và khoanh đỏ đúng chỗ lỗi.
- **Để AI phỏng vấn trước, chưa làm ngay:** "Trước khi làm, hãy hỏi tôi từng câu những điều chưa rõ, rồi trình bày kế hoạch để tôi duyệt." Sửa lúc còn là kế hoạch rẻ nhất; sửa khi đã làm xong đắt hơn nhiều.
- **Không bao giờ dán mật khẩu, mã truy cập (key) của dịch vụ vào khung chat.**

---

## 5. Kiểm tra công cụ do AI làm

Không đọc code thì phải **kiểm tra bằng cách dùng thử thật kỹ**:

1. **Trường hợp bình thường:** nhập dữ liệu thường gặp, kết quả có đúng không?
2. **Đối chiếu với cách làm tay:** tính tay vài trường hợp rồi so với kết quả của công cụ, nhất là với các phép tính tiền.
3. **Trường hợp đặc biệt:** nhập 0, để trống, nhập số rất lớn, nhập chữ vào ô số. Công cụ có báo lỗi hợp lý không, hay ra kết quả vô lý?
4. **Người khác dùng thử:** nhờ đồng nghiệp dùng mà không hướng dẫn, xem có chỗ nào khó hiểu không.
5. **Nếu bên trong công cụ có dùng AI** (ví dụ công cụ tự trích thông tin từ email): AI có thể cho kết quả khác nhau mỗi lần, nên mỗi trường hợp thử phải chạy **nhiều lần** (ví dụ 10 lần), không chỉ một lần. Công cụ chỉ đọc dữ liệu thì có thể tự chạy; công cụ ghi, sửa dữ liệu thì nên có nút để người xác nhận trước khi ghi.

---

## 6. Những khái niệm cần biết để giao tiếp với AI

Không cần biết lập trình, nhưng biết các khái niệm sau giúp mô tả yêu cầu và hiểu AI đang nói gì:

| Khái niệm | Nghĩa | Hình ảnh dễ nhớ |
|---|---|---|
| **Frontend** | Phần người dùng nhìn thấy và thao tác: nút bấm, ô nhập, bảng | Phòng khách của ngôi nhà |
| **Backend** | Phần xử lý, lưu trữ phía sau mà người dùng không nhìn thấy | Bếp và kho |
| **HTML, CSS, JavaScript** | Ba ngôn ngữ làm nên một trang web: HTML là nội dung, CSS là trình bày, JavaScript là xử lý tương tác | Khung nhà, sơn trang trí, điện nước |
| **Cơ sở dữ liệu (database)** | Nơi lưu dữ liệu của ứng dụng | Tủ hồ sơ |
| **API** | "Cổng giao tiếp" để phần mềm này lấy dữ liệu hoặc ra lệnh cho phần mềm khác | Quầy giao dịch |
| **Deploy** | Đưa ứng dụng lên mạng để người khác dùng được qua đường link | Khai trương cửa hàng |
| **Prototype** | Bản thử để xem ý tưởng có ổn không | Nhà mẫu |
| **Production** | Bản chính thức dùng hằng ngày | Nhà đã vào ở |
| **Bug** | Lỗi khiến phần mềm chạy sai | |
| **Phiên bản (version)** | Các bản lưu theo thời gian, để quay lại khi bản mới bị lỗi | |

---

## 7. Công cụ làm ra chạy ở đâu

| Hình thức | Đặc điểm | Phù hợp |
|---|---|---|
| **Artifact trong Claude** | Công cụ chạy ngay trong Claude; chia sẻ được bằng đường link | Công cụ nhỏ, dùng nội bộ, làm nhanh |
| **File HTML trên máy** | Một file mở bằng trình duyệt, không cần mạng | Công cụ cá nhân, đơn giản |
| **Google Apps Script** | Code chạy bên trong Google Sheets, Docs, Drive | Tự động hoá trên dữ liệu Google của công ty |
| **Nền tảng tạo ứng dụng** (Lovable, Bolt, Replit…) | Có sẵn nơi lưu dữ liệu, đăng nhập, đưa lên mạng | Ứng dụng nhiều người dùng, cần lưu dữ liệu |

---

## 8. Vì sao cần kỹ năng vibe coding

1. **Rào cản làm phần mềm gần như biến mất.** Trước đây, muốn có một công cụ phải biết lập trình hoặc thuê người. Giờ người **hiểu nghiệp vụ nhất** (chính là người làm việc đó hằng ngày) tự làm được công cụ cho mình.
2. **Công ty nhỏ, không có đội lập trình.** Không phải chờ đợi hay thuê ngoài cho những công cụ nhỏ; ý tưởng hôm nay, có công cụ ngay hôm nay.
3. **Phần mềm "may đo".** Công cụ làm đúng theo quy trình của LtL, thay vì phải thay đổi cách làm để chạy theo phần mềm đóng gói sẵn.
4. **Hiểu cách AI agent làm việc.** Vibe coding là cách gần gũi nhất để hiểu AI tự lập kế hoạch, tự làm, tự sửa ra sao: nền tảng cho tự động hoá về sau.
5. **Rèn kỹ năng mô tả yêu cầu rõ ràng.** Mô tả được một công cụ rõ ràng cũng chính là kỹ năng giao việc cho AI, và cho con người.
6. **Gắn trực tiếp với khách hàng của LtL.** Trường học đang đưa AI và lập trình vào giảng dạy. Nhân sự LtL hiểu và làm được vibe coding thì tư vấn thuyết phục hơn, và có thể làm học liệu, công cụ minh hoạ cho khách hàng.

---

## 9. Ứng dụng thực tế

| Nhóm | Ví dụ | Phòng |
|---|---|---|
| **Công cụ tính toán** | Ước tính dự toán phòng STEM theo số học sinh và ngân sách; tính chi phí vận chuyển, lắp đặt | Dự án |
| **Tra cứu** | Tra cứu giá, thông số thiết bị; tra cứu nhanh các văn bản căn cứ | Dự án, Chuyên môn |
| **Biểu mẫu** | Form khảo sát nhu cầu của trường; form đăng ký tham quan, tập huấn; checklist bàn giao | Dự án, Marketing |
| **Báo cáo, theo dõi** | Bảng theo dõi tiến độ dự án, công nợ, kho thiết bị lấy dữ liệu từ Google Sheets | HCNS-KT, Dự án |
| **Trang web** | Landing page cho chiến dịch; trang giới thiệu một giải pháp; trang sự kiện | Marketing |
| **Tự động hoá** | Script tự sắp xếp, đổi tên file trên Drive; tự gửi email nhắc hạn | HCNS-KT, tất cả |
| **Học liệu** | Quiz, mô phỏng, trò chơi học tập cho lớp STEM; công cụ hỗ trợ giáo viên chấm điểm | Chuyên môn, R&D |
| **Bản thử ý tưởng** | Prototype một sản phẩm, tính năng để trao đổi với đối tác hoặc lập trình viên trước khi làm thật | R&D |

---

## 10. Giới hạn và rủi ro

| Giới hạn, rủi ro | Giải thích | Cách xử lý |
|---|---|---|
| **Lỗi ẩn** | Code AI viết có thể sai ở những trường hợp ít gặp mà người không đọc code không nhận ra | Kiểm tra kỹ (mục 5), nhất là phép tính tiền |
| **Lỗ hổng bảo mật** | Công cụ có thể để lộ dữ liệu nếu không được thiết kế cẩn thận | Không đưa dữ liệu nhạy cảm vào công cụ chưa được kiểm tra |
| **Bảo trì** | Người làm ra công cụ nghỉ việc hoặc quên cách làm, công cụ hỏng không ai sửa | Lưu lại mô tả yêu cầu và các phiên bản; ghi rõ ai phụ trách |
| **Phạm vi** | Phù hợp với công cụ nhỏ, nội bộ, bản thử | Không thay thế hệ thống quan trọng khi chưa có người chuyên môn kiểm tra |

**Khi nào cần chuyển cho R&D hoặc đối tác chuyên môn:**
- Công cụ lưu **dữ liệu nhạy cảm** (khách hàng, học sinh, tài chính).
- Cần **đăng nhập, phân quyền** nhiều người dùng.
- Công cụ trở thành **phần quan trọng** của quy trình, hỏng là ảnh hưởng công việc.
- Kết quả của công cụ được dùng **chính thức** với khách hàng (báo giá, hợp đồng) mà chưa được kiểm tra kỹ.
- Cần kết nối với các **hệ thống cốt lõi** của công ty.

---

## 11. Những hiểu lầm thường gặp

| Hiểu lầm | Thực tế |
|---|---|
| "Vibe coding chỉ dành cho dân kỹ thuật." | Dành cho người hiểu nghiệp vụ và mô tả rõ được yêu cầu. Không cần biết lập trình. |
| "AI làm ra là dùng được ngay, không cần kiểm tra." | Phải kiểm tra kỹ, nhất là với tính toán và dữ liệu quan trọng. |
| "Vibe coding thay được lập trình viên." | Phù hợp với công cụ nhỏ và bản thử. Hệ thống lớn, quan trọng vẫn cần người chuyên môn. |
| "Phải làm được ứng dụng lớn mới có giá trị." | Giá trị lớn nhất thường đến từ những công cụ nhỏ giúp tiết kiệm vài giờ mỗi tuần. |

---

## 12. Ý chính cần nhớ

1. **Vibe coding:** mô tả bằng lời, AI viết code, mình chạy thử và phản hồi.
2. Kỹ năng cốt lõi là **mô tả yêu cầu rõ ràng** và **kiểm tra kết quả kỹ lưỡng**, không phải lập trình.
3. Quy trình: **mô tả → AI dựng → chạy thử → phản hồi → lặp lại → đưa vào dùng**. Bắt đầu nhỏ, thêm dần.
4. Với LtL, vibe coding giúp **người hiểu nghiệp vụ tự làm công cụ cho nghiệp vụ của mình**, không phụ thuộc đội lập trình.
5. Phù hợp với **công cụ nhỏ, nội bộ, bản thử**. Dữ liệu nhạy cảm và hệ thống quan trọng cần người chuyên môn kiểm tra.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
