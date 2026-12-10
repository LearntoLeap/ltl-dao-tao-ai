# E2. Tự động hoá quy trình

_Tổng kết và bài tập · v2 · 10/12/2026 · theo nội dung training v3 · Hợp nhất với HCNS-KT và Dự án_

## Tổng kết

Một luồng tự động gồm 5 thành phần: **kích hoạt → hành động → điều kiện → dữ liệu → kết nối**.

Tự động hoá truyền thống chỉ xử lý được dữ liệu có cấu trúc. Có AI, luồng tự động đọc được cả email, văn bản, PDF, ảnh hoá đơn, đoạn chat Zalo.

**Nên tự động hoá** việc lặp lại thường xuyên, quy tắc rõ, đầu vào ổn định, làm tay dễ sai.
**Không nên** với việc hiếm khi xảy ra, quy trình còn đang thay đổi, hoặc việc cần phán đoán phức tạp.

Nguyên tắc: **chuẩn hoá trước, tự động hoá sau**. Mỗi luồng cần có:
- người phụ trách;
- thông báo khi lỗi;
- cách tắt nhanh;
- điểm duyệt của con người ở những bước quan trọng.

Khi AI đọc và trích thông tin (ghi lại trao đổi với khách, nhập hoá đơn):
- AI **không tự điền chỗ không chắc**; những chỗ đó ghi "không rõ" và gom thành danh sách để người kiểm.
- Trước khi chạy thật, **thí điểm bằng cách so sánh**: cho AI làm lại việc của tuần trước, so với kết quả người đã làm. Chỗ nào lệch là chỗ cần kiểm kỹ.

Với LtL, **Google Apps Script** là điểm bắt đầu tự nhiên, vì công ty làm việc trên Google Drive.

## Key takeaway

1. Luồng tự động: **kích hoạt → hành động → điều kiện → dữ liệu → kết nối**.
2. AI mở rộng tự động hoá sang **dữ liệu không có cấu trúc** (email, văn bản, PDF).
3. Bắt đầu từ **workflow cố định** và **workflow có bước AI**, trước khi nghĩ tới agent.
4. **Chuẩn hoá trước, tự động hoá sau.** Bắt đầu nhỏ, có người phụ trách, có báo lỗi, có cách tắt.
5. **AI không tự điền chỗ không chắc:** ghi "không rõ", gom thành danh sách cho người kiểm. Thí điểm bằng cách so với kết quả người đã làm.
6. Với LtL, **Google Apps Script** là điểm bắt đầu tự nhiên.

## Bài tập

**Bài 1. Tìm việc đáng tự động hoá** (cá nhân, khoảng 20 phút)
- Liệt kê 3 việc lặp lại của bạn hoặc của phòng.
- Mỗi việc, ước lượng: **thời gian làm tay mỗi lần × số lần mỗi tháng**.
- Đối chiếu với mục 7 của bài học, ghi *nên* hoặc *chưa nên* tự động hoá, kèm lý do.

**Bài 2. Vẽ một luồng và thí điểm** (cá nhân hoặc theo cặp, khoảng 40 phút)
- Lấy việc đáng làm nhất ở Bài 1. Mô tả luồng theo 5 thành phần: kích hoạt, hành động, điều kiện, dữ liệu, kết nối.
- Ghi thêm:
  - ai phụ trách luồng;
  - bước nào cần người duyệt;
  - chỗ nào AI phải ghi "không rõ" thay vì tự điền, và ai kiểm danh sách đó;
  - khi lỗi thì ai được báo, báo bằng cách nào.
- **Thí điểm bằng cách so sánh:** chạy bước AI trên 5–10 mục của tuần trước, so với kết quả đã làm tay, đếm số chỗ lệch. Ví dụ: đoạn chat Zalo với khách (che tên, số điện thoại) hoặc hoá đơn.
- Tuỳ chọn: nhờ Claude viết Google Apps Script cho luồng và chạy thử trên **một bản sao** dữ liệu.

**Nộp:**
- bảng 3 việc kèm ước lượng;
- bản mô tả luồng;
- kết quả thí điểm: bao nhiêu mục, bao nhiêu chỗ lệch, lệch ở đâu.
