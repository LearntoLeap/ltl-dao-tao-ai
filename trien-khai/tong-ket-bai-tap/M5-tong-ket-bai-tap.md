# M5. Vibe coding

_Tổng kết và bài tập · v2 · 10/12/2026 · theo nội dung training v3_

## Tổng kết

**Vibe coding** là làm phần mềm bằng cách mô tả bằng lời: AI viết code, mình chạy thử rồi phản hồi.

Kỹ năng cốt lõi không phải lập trình, mà là **mô tả yêu cầu rõ ràng** và **kiểm tra kết quả kỹ**.

Trước khi mô tả công cụ, bắt đầu từ **vấn đề**, với 3 câu hỏi:
1. ai đang gặp vấn đề;
2. gặp vào lúc nào, và hiện xoay xở ra sao;
3. không giải quyết thì mất gì.

Quy trình: mô tả → AI dựng → chạy thử → phản hồi → lặp lại → đưa vào dùng.
- Để AI **phỏng vấn và trình kế hoạch trước** khi làm.
- Bắt đầu từ bản đơn giản nhất chạy được, rồi thêm dần.
- Báo lỗi theo khuôn **"mong đợi gì, thực tế ra sao"**, kèm ảnh chụp khoanh đúng chỗ.
- **Không bao giờ dán mật khẩu hay key** vào khung chat.

Với LtL, vibe coding giúp người hiểu nghiệp vụ **tự làm công cụ nhỏ cho việc của mình**: tra giá, ước tính dự toán, biểu mẫu, bảng theo dõi.

Hệ thống quan trọng và dữ liệu nhạy cảm vẫn cần người chuyên môn kiểm tra.

## Key takeaway

1. **Vibe coding:** mô tả bằng lời, AI viết code, mình chạy thử và phản hồi.
2. Kỹ năng cốt lõi là **mô tả yêu cầu rõ** và **kiểm tra kỹ**, không phải lập trình. Bắt đầu từ **vấn đề**, chưa phải từ công cụ.
3. **Bắt đầu nhỏ, thêm dần**; để AI trình kế hoạch trước; mỗi lần phản hồi một vài điểm.
4. **Báo lỗi theo khuôn "mong đợi gì, thực tế ra sao".** Không bao giờ dán mật khẩu, key vào khung chat.
5. **Người hiểu nghiệp vụ tự làm công cụ cho nghiệp vụ của mình.**
6. Hợp với **công cụ nhỏ, nội bộ, bản thử**. Dữ liệu nhạy cảm và hệ thống quan trọng cần người chuyên môn kiểm tra.

## Bài tập

**Bài 1. Từ vấn đề đến mô tả** (cá nhân, khoảng 25 phút)
- Chọn **một công cụ nhỏ** phòng bạn cần (gợi ý ở bảng mục 9).
- Trả lời 3 câu về vấn đề:
  - ai gặp;
  - gặp lúc nào, hiện xoay xở ra sao;
  - không giải quyết thì mất gì.
- Viết mô tả trả lời đủ 8 câu hỏi ở mục 4:
  - công cụ để làm gì;
  - ai dùng, dùng ở đâu;
  - đầu vào là gì;
  - đầu ra là gì;
  - quy tắc nghiệp vụ;
  - giao diện, thao tác;
  - ràng buộc;
  - ví dụ.

**Bài 2. Làm và kiểm tra** (cá nhân, khoảng 45 phút)
- Đưa mô tả ở Bài 1 cho Claude, yêu cầu **phỏng vấn bạn và trình kế hoạch trước**, duyệt xong mới làm thành artifact.
- Chạy thử, phản hồi và lặp lại **ít nhất 3 vòng**. Mỗi lỗi báo theo khuôn "mong đợi gì, thực tế ra sao".
- Kiểm tra theo các bước ở mục 5:
  - thử trường hợp bình thường;
  - tính tay vài trường hợp để so;
  - thử trường hợp đặc biệt (để trống, nhập 0, nhập chữ);
  - nhờ một đồng nghiệp dùng thử.
- Dùng **dữ liệu mẫu**, không dùng dữ liệu khách hàng thật, không dán mật khẩu hay key.

**Nộp:**
- 3 câu về vấn đề và bản mô tả;
- các câu báo lỗi đã gửi;
- ảnh chụp hoặc link công cụ;
- kết quả các bước kiểm tra.
