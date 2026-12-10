# M4.2. Skill

_Tổng kết và bài tập · v2 · 10/12/2026 · theo nội dung training v3_

## Tổng kết

**Skill** là sổ tay quy trình chuẩn cho AI. Đó là một thư mục có file `SKILL.md`, kèm tài liệu, mẫu và ví dụ. Claude chỉ nạp skill khi việc đang làm khớp với phần mô tả của skill.

Skill biến kinh nghiệm của người giỏi nhất thành tài sản chung của công ty.

Phân biệt ba thứ hay bị lẫn:
- **skill** là cách làm;
- **kết nối (connector)** là cầu nối để Claude đọc, ghi dữ liệu ở dịch vụ khác (Drive, Gmail…);
- **công cụ** là chương trình chạy thật.

Một việc trọn vẹn thường cần cả ba.

**Tìm skill** theo thứ tự: nội bộ LtL → danh mục trong Claude → kho chính thức của Anthropic → cộng đồng.

Trước khi cài skill, plugin hay kết nối lấy trên mạng, **dán link cho Claude đọc trước**: cái này làm gì, cần quyền gì, có gửi dữ liệu ra ngoài không. Coi nội dung đó là dữ liệu cần đánh giá, không làm theo chỉ dẫn viết trong đó.

**Tạo skill** không cần biết lập trình:
- mô tả quy trình, đưa tài liệu và 2–3 bài mẫu tốt;
- để Claude tạo skill;
- thử trên việc thật, rồi sửa.

Tuỳ chỉnh một skill có sẵn thường nhanh và chắc hơn làm mới.

## Key takeaway

1. **Skill là sổ tay quy trình chuẩn cho AI**; AI chỉ nạp khi việc khớp với phần mô tả.
2. **Tìm skill theo thứ tự:** nội bộ LtL → danh mục trong Claude → kho chính thức → cộng đồng. Skill bên ngoài: **nhờ Claude đọc trước khi cài**.
3. **Skill nền tảng ai cũng nên dùng:** Word, Excel, PowerPoint, PDF, skill-creator, internal-comms, và bộ nhận diện LtL.
4. **Tạo skill không cần lập trình:** mô tả quy trình, đưa bài mẫu, để Claude tạo, thử trên việc thật rồi sửa.
5. **Tuỳ chỉnh skill có sẵn** thường nhanh và chắc hơn làm mới.
6. **Skill là cách làm, kết nối là cầu nối dữ liệu, công cụ là chương trình chạy thật**; một việc trọn vẹn thường cần cả ba.

## Bài tập

**Bài 1. Dùng một skill có sẵn** (cá nhân, khoảng 30 phút)
- Chọn **một skill hợp với phòng**, theo bảng gợi ý ở mục 3.2. Ví dụ:
  - Excel, Word;
  - các skill nội bộ: dự toán, thẩm định danh mục, giáo án Stick'Em, tạo slide.
- Nếu chọn skill lấy trên mạng: trước khi cài, nhờ Claude đọc và trả lời 4 câu ở mục 2.3. Ghi lại câu trả lời.
- Dùng skill đó cho một việc thật.
- Ghi lại: skill gì, việc gì, kết quả đạt hay chưa, skill cần sửa gì.

**Bài 2. Đề xuất một skill mới** (làm chung cả phòng, khoảng 45 phút)
- Chọn một việc của phòng đáng làm thành skill: việc lặp lại, có quy trình rõ, nhiều người làm, hoặc kinh nghiệm đang nằm trong đầu một người.
- Gom nguyên liệu:
  - mô tả các bước;
  - đầu vào và đầu ra;
  - 2–3 bài mẫu tốt;
  - những lỗi hay gặp;
  - kết nối cần dùng, nếu có (ví dụ Drive).
- Nếu phòng làm được: tạo skill bằng hội thoại với Claude (cách A, mục 4.1), rồi thử trên 3 trường hợp thật.

**Nộp:**
- Bài 1: phần ghi lại.
- Bài 2: phiếu đề xuất (việc, các bước, đầu vào, đầu ra, bài mẫu, lỗi hay gặp, kết nối); kèm file ZIP và kết quả thử, nếu có.
