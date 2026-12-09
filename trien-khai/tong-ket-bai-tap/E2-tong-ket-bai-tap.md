# E2. Tự động hoá quy trình

_Tổng kết và bài tập · v1 · 09/12/2026 · Hợp nhất với HCNS-KT và Dự án_

## Tổng kết

Một luồng tự động gồm 5 thành phần: **kích hoạt → hành động → điều kiện → dữ liệu → kết nối**.

Tự động hoá truyền thống chỉ xử lý được dữ liệu có cấu trúc. Có AI, luồng tự động đọc được cả email, văn bản, PDF.

**Nên tự động hoá** việc lặp lại thường xuyên, quy tắc rõ, đầu vào ổn định, làm tay dễ sai.
**Không nên** với việc hiếm khi xảy ra, quy trình còn đang thay đổi, hoặc việc cần phán đoán phức tạp.

Nguyên tắc: **chuẩn hoá trước, tự động hoá sau**. Mỗi luồng cần có:
- người phụ trách;
- thông báo khi lỗi;
- cách tắt nhanh;
- điểm duyệt của con người ở những bước quan trọng.

Với LtL, **Google Apps Script** là điểm bắt đầu tự nhiên, vì công ty làm việc trên Google Drive.

## Key takeaway

1. Luồng tự động: **kích hoạt → hành động → điều kiện → dữ liệu → kết nối**.
2. AI mở rộng tự động hoá sang **dữ liệu không có cấu trúc** (email, văn bản, PDF).
3. Bắt đầu từ **workflow cố định** và **workflow có bước AI**, trước khi nghĩ tới agent.
4. **Chuẩn hoá trước, tự động hoá sau.** Bắt đầu nhỏ, có người phụ trách, có báo lỗi, có cách tắt.
5. Với LtL, **Google Apps Script** là điểm bắt đầu tự nhiên.

## Bài tập

**Bài 1. Tìm việc đáng tự động hoá** (cá nhân, khoảng 20 phút)
- Liệt kê 3 việc lặp lại của bạn hoặc của phòng.
- Mỗi việc, ước lượng: **thời gian làm tay mỗi lần × số lần mỗi tháng**.
- Đối chiếu với mục 7 của bài học, ghi *nên* hoặc *chưa nên* tự động hoá, kèm lý do.

**Bài 2. Vẽ một luồng** (cá nhân hoặc theo cặp, khoảng 30 phút)
- Lấy việc đáng làm nhất ở Bài 1. Mô tả luồng theo 5 thành phần: kích hoạt, hành động, điều kiện, dữ liệu, kết nối.
- Ghi thêm:
  - ai phụ trách luồng;
  - bước nào cần người duyệt;
  - khi lỗi thì ai được báo, báo bằng cách nào.
- Tuỳ chọn: nhờ Claude viết Google Apps Script cho luồng đó và chạy thử trên **một bản sao** dữ liệu.

**Nộp:** bảng 3 việc kèm ước lượng, và bản mô tả luồng (thêm ảnh chụp kết quả chạy thử, nếu có).
