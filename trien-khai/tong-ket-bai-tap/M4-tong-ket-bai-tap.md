# M4. Dùng AI hiệu quả: source và giao việc

_Tổng kết và bài tập · v2 · 10/12/2026 · theo nội dung training v3 · Phần skill có file riêng: `M4-2-tong-ket-bai-tap.md`_

## Tổng kết

**Source** là tài liệu mình đưa cho AI. Source quyết định chất lượng kết quả: rác vào, rác ra.

Mỗi loại tài liệu nên có **một bản chuẩn**: có phiên bản, đặt tên rõ ràng, có người phụ trách. Đặt source đúng chỗ:
- việc làm một lần: đính kèm vào cuộc trò chuyện;
- mảng việc thường xuyên: Project;
- quy trình chuẩn: skill;
- dự án kéo dài: file context.

Hướng dẫn của Project nên **ngắn**: quy tắc chính, cộng mục lục trỏ tới tài liệu. Điều gì phải **nhắc AI đến lần thứ hai thì ghi thành quy tắc**.

**Giao việc** theo 6 thành phần: vai trò, bối cảnh, nhiệm vụ, tiêu chí, định dạng, ví dụ. Bối cảnh và tiêu chí là hai thứ hay bị thiếu nhất.

Những cách giúp AI làm đúng hơn:
- **Câu chống bịa:** "Chỉ dùng thông tin trong tài liệu tôi đưa. Thiếu thì ghi [cần bổ sung], đọc không rõ thì ghi [không rõ], không tự điền."
- **Để AI phỏng vấn mình trước** với việc lớn: mỗi lần hỏi một câu, hỏi xong tóm tắt yêu cầu để mình duyệt.
- **Một mẫu thật đáng giá hơn mười tính từ.** Khi đưa mẫu, nói rõ phần nào giữ, phần nào đổi.

Kết quả đầu tiên hiếm khi hoàn hảo: phản hồi cụ thể để sửa. Hội thoại dài thì nhờ AI viết **lời nhắn bàn giao** 4 phần, rồi mở hội thoại mới:
1. đã làm xong gì;
2. còn việc gì;
3. tài liệu ở đâu;
4. điều gì đã chốt, vì sao.

Trước khi tự kiểm, để AI **tự kiểm theo thang 4 nấc**:
1. tự đối chiếu với tiêu chí;
2. hỏi lại xem còn sót gì;
3. đặt điều kiện "xong" kiểm được và đòi bằng chứng;
4. nhờ một hội thoại mới soát lại.

## Key takeaway

1. **Source quyết định chất lượng.** Mỗi loại tài liệu một bản chuẩn, có phiên bản, đặt tên rõ, có người phụ trách.
2. **Đặt source đúng chỗ:** đính kèm cho việc một lần; Project cho mảng việc thường xuyên; skill cho quy trình chuẩn; file context cho dự án dài.
3. **Giao việc theo 6 thành phần:** vai trò, bối cảnh, nhiệm vụ, tiêu chí, định dạng, ví dụ.
4. **Phản hồi cụ thể** ("rút đoạn 2 còn 3 câu"), không chung chung ("viết lại hay hơn"). Nhắc đến lần thứ hai thì ghi thành quy tắc.
5. **Kiểm duyệt trước khi dùng.** Người dùng chịu trách nhiệm về kết quả cuối cùng.
6. **Cho AI chỗ để nói "không biết"** (câu chống bịa), để AI tự kiểm theo thang 4 nấc, và **bàn giao sang hội thoại mới** khi hội thoại đã dài.

## Bài tập

**Bài 1. Bộ source và Project của phòng** (làm chung cả phòng, khoảng 45 phút)
- Liệt kê 5–10 tài liệu phòng hay cần đưa cho AI: mẫu biểu, bảng giá, quy trình, bài mẫu tốt…
- Với mỗi tài liệu, ghi:
  - bản chuẩn nằm ở đâu trên Drive;
  - ngày cập nhật gần nhất;
  - ai phụ trách;
  - đang thiếu gì.
- Trong tài khoản Claude của phòng, tạo hoặc cập nhật **một Project** cho một mảng việc thường xuyên (xem ví dụ Project "Dự thầu" ở mục 6.1):
  - đưa tài liệu vào;
  - viết hướng dẫn ngắn, có **câu chống bịa**;
  - ghi thêm các điều phòng hay phải nhắc AI.

**Bài 2. Giao việc, tự kiểm và bàn giao** (cá nhân, khoảng 40 phút)
- Lấy một việc thật. Viết lời giao việc đủ 6 thành phần, **có câu chống bịa**, rồi chạy trên Claude.
- Phản hồi để sửa **ít nhất 2 lần**, mỗi lần nói cụ thể cần sửa gì.
- Cho AI tự kiểm ít nhất 3 nấc đầu của thang 4 nấc. Sau đó tự kiểm lại theo danh sách ở mục 8.
- Cuối cùng, nhờ AI viết **lời nhắn bàn giao 4 phần**. Dán vào một hội thoại mới và hỏi một câu để xem AI đã nắm đúng việc chưa.

**Nộp:**
- Bài 1: bảng tài liệu và ảnh chụp Project (cả phần hướng dẫn).
- Bài 2:
  - lời giao việc và các câu phản hồi;
  - những chỗ AI ghi [cần bổ sung] hoặc [không rõ];
  - kết quả cuối, kèm danh sách kiểm duyệt đã đánh dấu;
  - lời nhắn bàn giao.
