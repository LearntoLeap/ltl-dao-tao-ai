# E2. Tự động hoá quy trình

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai · Phần mở rộng, phù hợp nhất với HCNS-KT và Dự án_

**Sau phần này, người học:**
- Hiểu tự động hoá quy trình là gì và các thành phần của một luồng tự động.
- Phân biệt tự động hoá truyền thống với tự động hoá có AI.
- Biết việc nào nên và không nên tự động hoá, và các công cụ phổ biến.

---

## 1. Tự động hoá quy trình là gì

**Tự động hoá quy trình** là dùng phần mềm để thực hiện một **chuỗi công việc lặp lại** mà không cần con người thao tác từng bước.

Ở M2, tự động hoá được giới thiệu là loại AI có **đường đi cố định**: con người thiết kế sẵn kịch bản, phần mềm làm đúng theo kịch bản mỗi khi có sự kiện kích hoạt.

> **Ví dụ quen thuộc:** đặt lịch tự động trả lời email khi đi công tác; điện thoại tự sao lưu ảnh lên Google Photos mỗi tối. Đó đều là những luồng tự động đơn giản.

---

## 2. Thành phần của một luồng tự động

| Thành phần | Nghĩa | Ví dụ |
|---|---|---|
| **Kích hoạt (trigger)** | Sự kiện làm luồng bắt đầu chạy | Có dòng mới trong Google Sheet; có email mới; đến 8 giờ sáng thứ 2; có file mới trong thư mục |
| **Hành động (action)** | Việc phần mềm thực hiện | Tạo thư mục, gửi email, ghi dữ liệu, tạo file, gửi thông báo |
| **Điều kiện (logic)** | Rẽ nhánh theo tình huống | Nếu giá trị hợp đồng trên 500 triệu thì báo BOD; nếu không thì chỉ báo trưởng phòng |
| **Dữ liệu** | Thông tin đi vào và đi ra ở mỗi bước | Tên dự án, tên trường, hạn chót, người phụ trách |
| **Kết nối (integration)** | Cách các phần mềm trao đổi với nhau | Gmail kết nối với Drive và Sheets |

**Ví dụ một luồng hoàn chỉnh:**
```
[Kích hoạt]   Có dòng mới trong bảng "Danh sách dự án" (Google Sheets)
    ↓
[Hành động]   Tạo thư mục dự án trên Drive theo cấu trúc chuẩn:
              01_HoSo / 02_BaoGia / 03_HopDong / 04_BanGiao
    ↓
[Hành động]   Ghi đường link thư mục vào bảng
    ↓
[Điều kiện]   Giá trị dự án trên 500 triệu?
    ├── Có    → Gửi email báo BOD và người phụ trách
    └── Không → Gửi email báo người phụ trách
```

---

## 3. Tự động hoá truyền thống và tự động hoá có AI

| | Truyền thống (theo quy tắc) | Có AI |
|---|---|---|
| **Cách làm việc** | Làm đúng theo quy tắc cứng, "nếu A thì B" | Có bước AI đọc hiểu, phân loại, tóm tắt, soạn thảo |
| **Loại dữ liệu xử lý được** | Dữ liệu có cấu trúc: bảng, biểu mẫu, ô có định dạng cố định | Cả dữ liệu không có cấu trúc: email, văn bản, ảnh, file PDF |
| **Ví dụ** | Có dòng mới trong bảng thì gửi email thông báo | Có email mới thì AI đọc, xác định đây là hỏi giá hay khiếu nại, trích tên trường và nhu cầu, ghi vào bảng |

> **Điểm khác biệt then chốt:** trước đây, tự động hoá dừng lại ở chỗ "cần một người đọc và hiểu". Giờ AI làm được bước đọc hiểu đó, nên phạm vi tự động hoá rộng hơn rất nhiều.

---

## 4. Ba mức tự động hoá

| Mức | Mô tả | Ví dụ |
|---|---|---|
| **1. Workflow cố định** | Chuỗi bước A → B → C, không có AI | Đến thứ 6, tự gửi email nhắc nộp báo cáo tuần |
| **2. Workflow có bước AI** | Đường đi cố định, nhưng có bước do AI xử lý | Có hồ sơ mời thầu mới trong thư mục → AI tóm tắt → gửi bản tóm tắt cho Phòng Dự án |
| **3. Agent** | AI tự quyết các bước để đạt mục tiêu | Giao agent "chuẩn bị bộ hồ sơ năng lực cho gói thầu này", agent tự tìm, chọn, sắp xếp tài liệu |

Nên bắt đầu từ **mức 1 và 2**: ổn định, dễ kiểm soát. Mức 3 dùng khi việc phức tạp và đã có kinh nghiệm.

---

## 5. Các khái niệm liên quan

- **API:** "cổng giao tiếp" để phần mềm này lấy dữ liệu hoặc ra lệnh cho phần mềm khác. Phần mềm có API thì tự động hoá được dễ dàng.
- **Webhook:** cách một phần mềm **tự báo tin** cho phần mềm khác ngay khi có sự kiện, thay vì phần mềm kia phải liên tục hỏi "có gì mới không?".
- **RPA (Robotic Process Automation):** "robot phần mềm" bắt chước thao tác chuột, bàn phím của con người trên giao diện. Dùng khi phần mềm không có API.
- **Kết nối có sẵn (connector):** các công cụ tự động hoá có sẵn kết nối tới hàng nghìn ứng dụng phổ biến; chỉ cần đăng nhập là dùng được, không cần viết code.

---

## 6. Công cụ tự động hoá

| Công cụ | Tính chất | Phù hợp |
|---|---|---|
| **Google Apps Script** | Có sẵn miễn phí trong Google Workspace; tự động hoá Drive, Sheets, Docs, Gmail, Calendar; viết bằng code (có thể nhờ AI viết, xem M5) | Công ty làm việc chủ yếu trên Google Drive, như LtL |
| **Zapier** | Dễ dùng nhất; kéo thả; kết nối hàng nghìn ứng dụng; chi phí tăng theo số lượt chạy | Người mới bắt đầu, luồng đơn giản |
| **Make** | Kéo thả trực quan, xử lý tốt luồng nhiều nhánh, nhiều bước; giá thường mềm hơn Zapier | Luồng phức tạp hơn |
| **n8n** | Công khai mã nguồn (fair-code: miễn phí khi tự cài để dùng nội bộ, không được bán lại thành dịch vụ), có thể tự cài trên máy chủ riêng; rất linh hoạt, mạnh về luồng có AI; cần chút kỹ thuật | Khi cần kiểm soát dữ liệu và luồng phức tạp có AI |

**Lưu ý với các công cụ LtL đang dùng:**
- **Google Drive, Sheets, Gmail:** tự động hoá rất tốt bằng Apps Script hoặc các công cụ trên.
- **Zalo:** tài khoản Zalo **cá nhân** gần như không tự động hoá được theo cách chính thức. **Zalo Official Account (OA)** dành cho doanh nghiệp có API để gửi tin, nhận tin tự động. Từ 6/2026, API chỉ có ở gói OA Growth và Complete; tin nhắn vượt hạn mức miễn phí tính phí theo tin. Kiểm tra bảng giá của Zalo trước khi triển khai.

---

## 7. Khi nào nên và không nên tự động hoá

**Nên tự động hoá khi:**
- Việc **lặp lại thường xuyên** (hằng ngày, hằng tuần).
- **Quy tắc rõ ràng**, các bước giống nhau mỗi lần.
- **Đầu vào ổn định:** dữ liệu luôn đến cùng một dạng, cùng một chỗ.
- Làm tay **dễ sai**, và sai thì tốn kém (quên hạn nộp hồ sơ, gửi nhầm file).

**Không nên tự động hoá khi:**
- Việc **hiếm khi** xảy ra: công sức làm luồng tự động lớn hơn công sức làm tay.
- Quy trình **còn thay đổi liên tục**: luồng vừa làm xong đã phải sửa.
- Việc cần **phán đoán phức tạp** hoặc quan hệ con người.

> **Cách ước lượng nhanh:** (Thời gian làm tay mỗi lần × Số lần mỗi tháng) so với Thời gian làm và bảo trì luồng tự động. Nếu một việc mất 15 phút, làm 20 lần mỗi tháng, thì mỗi tháng mất 5 giờ. Một luồng tự động mất vài giờ để làm sẽ "hoàn vốn" ngay trong tháng đầu.

---

## 8. Nguyên tắc tự động hoá

1. **Chuẩn hoá trước, tự động hoá sau.** Tự động hoá một quy trình lộn xộn chỉ khiến nó lộn xộn nhanh hơn. Cần thống nhất cách làm, mẫu biểu, nơi lưu trước.
2. **Bắt đầu từ luồng nhỏ.** Một luồng nhỏ chạy ổn định có giá trị hơn một luồng lớn hay lỗi.
3. **Mỗi luồng có người chịu trách nhiệm** theo dõi và sửa khi cần.
4. **Có thông báo khi lỗi.** Luồng tự động lỗi âm thầm là nguy hiểm nhất: mọi người tưởng việc đã được làm.
5. **Có cách tắt nhanh** khi luồng chạy sai.
6. **Điểm duyệt của con người** ở những bước quan trọng: gửi cho khách hàng, thay đổi dữ liệu quan trọng.

---

## 9. Ví dụ minh hoạ tại LtL

| Việc | Kích hoạt | Luồng tự động |
|---|---|---|
| Tạo hồ sơ dự án | Có dự án mới trong bảng theo dõi | Tạo bộ thư mục chuẩn trên Drive, gửi link cho người phụ trách |
| Nhắc hạn | Mỗi sáng | Kiểm tra bảng theo dõi, gửi email nhắc các hồ sơ thầu, hạn bàn giao trong 3 ngày tới |
| Tổng hợp chấm công | Cuối tháng | Gom dữ liệu chấm công từ các sheet, tạo bảng tổng hợp, gửi cho kế toán |
| Báo cáo tuần | Chiều thứ 6 | Lấy tiến độ dự án từ bảng theo dõi, AI viết tóm tắt, gửi email cho BOD |
| Lưu file đính kèm | Có email kèm file từ khách hàng | Lưu file vào đúng thư mục dự án trên Drive |
| Phân loại yêu cầu | Có email mới vào hộp thư tư vấn | AI đọc, phân loại, trích thông tin, ghi vào bảng khách hàng, báo người phụ trách |
| Ghi lại trao đổi với khách | Nhân viên dán đoạn chat Zalo hoặc email với khách | AI trích: khách hàng, nhu cầu, việc mình đã hứa, hạn, bước tiếp theo; người phụ trách duyệt rồi mới ghi vào bảng khách hàng |
| Nhập hoá đơn | Có lô hoá đơn mới (ảnh, PDF) | AI đọc từng hoá đơn, tự đối chiếu (tiền trước thuế + VAT = tổng); chỗ đọc không rõ hoặc không khớp ghi "không rõ" và đưa vào danh sách cho kế toán kiểm |

**Hai ví dụ cuối có chung một nguyên tắc:** AI làm phần đọc và trích, **nhưng không tự điền chỗ không chắc**. Những chỗ đó được gom thành danh sách để người kiểm. Trước khi chạy thật, nên **thí điểm bằng cách so sánh**: cho AI xử lý 10 hoá đơn của tuần trước, so với bảng kế toán đã tự nhập; ô nào lệch là chỗ cần kiểm kỹ khi giao việc này cho AI.

---

## 10. Ý chính cần nhớ

1. Một luồng tự động gồm: **kích hoạt → hành động → điều kiện → dữ liệu → kết nối**.
2. AI mở rộng phạm vi tự động hoá sang cả **dữ liệu không có cấu trúc** (email, văn bản, PDF).
3. Bắt đầu từ **workflow cố định** và **workflow có bước AI**, trước khi nghĩ tới agent.
4. **Chuẩn hoá trước, tự động hoá sau.** Bắt đầu nhỏ, có người phụ trách, có thông báo lỗi, có cách tắt.
5. Với LtL, **Google Apps Script** là điểm bắt đầu tự nhiên vì công ty làm việc trên Google Drive.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
