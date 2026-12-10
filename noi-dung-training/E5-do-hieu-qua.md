# E5. Đo hiệu quả dùng AI

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai · Phần mở rộng, phù hợp nhất với trưởng phòng; mọi người cùng ghi số liệu_

**Sau phần này, người học:**
- Hiểu vì sao phải đo, và các khái niệm baseline, metric, KPI, ROI.
- Biết chọn chỉ số, cách đo đơn giản, cách quy đổi ra giá trị.
- Biết viết KPI theo SMART, làm nền cho kế hoạch của phòng ở Giai đoạn 2.

---

## 1. Định nghĩa và lý do

**Đo hiệu quả dùng AI** là so sánh kết quả công việc **trước và sau** khi dùng AI bằng **số liệu**, để biết AI giúp thật đến đâu.

**Vì sao phải đo:**
1. **Cảm giác hay đánh lừa.** Có việc tưởng nhanh hơn nhưng thực ra mất nhiều thời gian sửa; có việc tưởng không đáng kể nhưng cộng dồn lại rất lớn.
2. **Biết nên đầu tư vào đâu.** Việc nào AI giúp nhiều thì nhân rộng, làm thành skill, tự động hoá; việc nào AI giúp ít thì không mất công.
3. **Có cơ sở để đặt KPI.** Ở Giai đoạn 2, mỗi phòng tự lập kế hoạch và KPI; không có số đo thì KPI chỉ là con số đoán.
4. **Thấy được tiến bộ.** Số liệu cụ thể giúp mỗi người và cả công ty thấy rõ mình đã tiến được bao xa.

---

## 2. Các khái niệm

| Khái niệm | Nghĩa | Ví dụ |
|---|---|---|
| **Mốc ban đầu (baseline)** | Số đo của công việc **trước** khi áp dụng AI. Không có mốc này thì không so sánh được. | Soạn một báo giá sơ bộ trước đây mất trung bình 3 giờ |
| **Chỉ số (metric)** | Bất kỳ con số nào đo được về công việc | Số giờ, số lỗi, số hồ sơ |
| **KPI (Key Performance Indicator)** | Chỉ số **then chốt**, gắn trực tiếp với mục tiêu | Thời gian gửi báo giá cho khách hàng |
| **Chỉ số hoạt động (leading)** | Đo **việc làm**, báo trước kết quả | Số người dùng AI hằng tuần; số việc đã chuyển sang dùng AI |
| **Chỉ số kết quả (lagging)** | Đo **kết quả** đạt được | Thời gian tiết kiệm; tỷ lệ lỗi giảm; số hồ sơ hoàn thành tăng |
| **ROI (lợi tức đầu tư)** | (Giá trị thu được − Chi phí) ÷ Chi phí | Đầu tư 1 đồng thu về bao nhiêu đồng giá trị |

Chỉ số hoạt động cho biết **mọi người có đang dùng không**; chỉ số kết quả cho biết **dùng có hiệu quả không**. Cần cả hai.

---

## 3. Bốn nhóm chỉ số

| Nhóm | Chỉ số | Ví dụ tại LtL |
|---|---|---|
| **Thời gian** | Thời gian hoàn thành một việc | Soạn một báo giá, một đề án, một giáo án |
| | Thời gian từ khi nhận yêu cầu đến khi bàn giao | Từ lúc trường hỏi đến lúc gửi được báo giá |
| **Chất lượng** | Tỷ lệ đạt ngay lần đầu | Số hồ sơ được trưởng phòng duyệt ngay, không phải sửa |
| | Số lỗi, số lần phải sửa | Số lỗi sai giá, sai căn cứ bị phát hiện |
| | Phản hồi của khách hàng, người dùng | Khách hàng khen, phàn nàn |
| **Khối lượng, năng suất** | Số việc hoàn thành trong cùng một khoảng thời gian | Số báo giá, bài đăng, giáo án mỗi tuần |
| **Mức độ áp dụng** | Số người dùng AI thường xuyên | Bao nhiêu người dùng Claude ít nhất 3 ngày mỗi tuần |
| | Số quy trình đã có AI hoặc skill | Bao nhiêu quy trình của phòng đã có skill |
| | Số công cụ nội bộ đang được dùng | Bao nhiêu công cụ vibe coding đang được dùng thật |

**Lưu ý:** không đo tất cả. Mỗi việc chọn **1–2 chỉ số quan trọng nhất**.

---

## 4. Cách đo

### 4.1. Năm bước

1. **Chọn việc để đo:** việc lặp lại, tốn thời gian, có kết quả rõ ràng.
2. **Đo mốc ban đầu:** ghi lại thời gian và chất lượng qua **vài lần** làm theo cách cũ (không chỉ một lần, vì mỗi lần có thể khác nhau).
3. **Áp dụng AI.**
4. **Đo lại theo đúng cách đã đo:** cùng loại việc, cùng cách tính.
5. **So sánh**, và **tính cả thời gian kiểm tra, sửa kết quả của AI**.

### 4.2. Nhật ký công việc

Cách đo đơn giản nhất là ghi **nhật ký công việc** trên một bảng tính chung:

| Ngày | Người | Việc | Cách làm (cũ / AI) | Thời gian làm | Thời gian kiểm tra, sửa | Số lần phải sửa | Đạt ngay lần đầu? | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| 02/12 | A | Báo giá sơ bộ THCS X | Cũ | 3h00 | 0h20 | 1 | Không | |
| 16/12 | A | Báo giá sơ bộ THCS Y | AI | 0h45 | 0h30 | 0 | Có | Dùng skill dự toán |

Ghi nhật ký trong 1–2 tuần là đủ để có số liệu đáng tin cho một việc.

### 4.3. Bộ đề chuẩn của phòng

Nhật ký đo **thời gian**; còn **chất lượng** thì đo bằng **bộ đề chuẩn**: một số việc tiêu biểu của phòng, mỗi việc kèm dữ liệu mẫu (không nhạy cảm) và **kết quả mong muốn** đã được trưởng phòng duyệt. Ví dụ phòng Dự án: 3 hồ sơ mời thầu cũ cùng bản tóm tắt chuẩn; phòng Kế toán: 10 hoá đơn cùng bảng nhập đúng.

- Chạy bộ đề khi bắt đầu dùng AI cho việc đó, và **chạy lại mỗi khi có mô hình, skill hoặc cách làm mới**.
- Chấm mỗi việc theo 3 mức: **đúng**, **đúng một phần**, **chưa làm được**.
- Việc nào lên mức "đúng" ổn định qua nhiều lần chạy thì có thể giao cho AI nhiều hơn, giảm bớt mức kiểm tra.

Vì AI có thể cho kết quả khác nhau mỗi lần (M1, mục 3.6), mỗi việc trong bộ đề nên chạy vài lần chứ không chỉ một lần.

---

## 5. Quy đổi ra giá trị

**Giá trị thời gian tiết kiệm = Số giờ tiết kiệm × Chi phí một giờ công**

> **Ví dụ minh hoạ cách tính** (số liệu giả định):
> - Báo giá sơ bộ: trước đây trung bình **3 giờ**; dùng AI mất **45 phút làm + 30 phút kiểm tra = 1,25 giờ**.
> - Tiết kiệm **1,75 giờ** mỗi báo giá.
> - Mỗi tháng làm **12 báo giá** → tiết kiệm **21 giờ/tháng**.
> - Nếu chi phí một giờ công là **100.000 đ** → giá trị khoảng **2,1 triệu đồng/tháng**, chỉ riêng một việc của một phòng.
> - Ngoài ra: khách hàng nhận báo giá trong ngày thay vì sau 2–3 ngày, tăng khả năng chốt hợp đồng. Đây là **giá trị khó quy đổi** nhưng thường lớn hơn cả thời gian tiết kiệm.

**So sánh với chi phí** (tiền mua công cụ, thời gian học, thời gian làm skill) để thấy ROI.

**Thời gian tiết kiệm được dùng vào đâu** cũng cần được ghi nhận: làm thêm được việc gì, chăm sóc được thêm khách hàng nào, nâng chất lượng ở đâu.

---

## 6. Viết KPI theo SMART

| Chữ | Nghĩa | Câu hỏi kiểm tra |
|---|---|---|
| **S** – Specific | Cụ thể | Đo việc gì, của ai? |
| **M** – Measurable | Đo được | Đo bằng con số nào? |
| **A** – Achievable | Khả thi | Dựa trên số đo thực tế, có làm được không? |
| **R** – Relevant | Liên quan | Có gắn với mục tiêu của phòng, của công ty không? |
| **T** – Time-bound | Có thời hạn | Đến khi nào? |

**Ví dụ:**

| KPI chưa tốt | KPI theo SMART |
|---|---|
| "Dùng AI nhiều hơn." | "100% nhân sự Phòng Dự án dùng skill dự toán cho mọi báo giá sơ bộ, từ tháng 3/2027." |
| "Làm báo giá nhanh hơn." | "Giảm thời gian lập báo giá sơ bộ một phòng STEM từ 3 giờ xuống dưới 1,5 giờ (tính cả kiểm tra), trước 30/6/2027." |
| "Nâng cao chất lượng hồ sơ." | "Tăng tỷ lệ hồ sơ thầu được duyệt nội bộ ngay lần đầu từ 60% lên 85% trong quý 2/2027." |

**Nguyên tắc:** KPI nên kết hợp **một chỉ số hoạt động** (có dùng không) và **một chỉ số kết quả** (dùng có hiệu quả không).

---

## 7. Những bẫy khi đo

| Bẫy | Hậu quả | Cách tránh |
|---|---|---|
| Chỉ đo bằng cảm giác ("thấy nhanh hơn nhiều") | Số liệu không đáng tin | Ghi nhật ký thời gian thật |
| Quên tính thời gian kiểm tra và sửa kết quả AI | Phóng đại hiệu quả | Luôn tính tổng: làm + kiểm tra + sửa |
| Chỉ đo số lượng, bỏ qua chất lượng | Làm nhiều hơn nhưng sai nhiều hơn | Đo kèm ít nhất một chỉ số chất lượng |
| So sánh hai việc không giống nhau | Kết luận sai | So sánh cùng loại việc, cùng độ khó |
| Không có mốc ban đầu | Không biết đã tiến bộ bao nhiêu | Đo mốc ban đầu **trước** khi áp dụng AI |
| Đo quá nhiều chỉ số | Tốn công ghi chép, bỏ dở giữa chừng | Mỗi việc 1–2 chỉ số |

---

## 8. Ý chính cần nhớ

1. Đo để **biết AI giúp thật đến đâu**, không dựa vào cảm giác.
2. **Không có mốc ban đầu thì không so sánh được:** đo trước khi áp dụng AI.
3. Bốn nhóm chỉ số: **thời gian, chất lượng, khối lượng, mức độ áp dụng**. Mỗi việc chọn 1–2 chỉ số.
4. **Luôn tính cả thời gian kiểm tra và sửa** kết quả của AI.
5. Viết KPI theo **SMART**, kết hợp chỉ số hoạt động và chỉ số kết quả. Đây là nền cho kế hoạch và KPI của các phòng ở Giai đoạn 2.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
