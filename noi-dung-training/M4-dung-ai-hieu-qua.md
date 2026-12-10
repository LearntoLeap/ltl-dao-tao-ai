# M4. Cách sử dụng AI hiệu quả

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai_

**Sau module này, người học:**
- Hiểu vì sao **tài liệu đưa cho AI (source)** quyết định chất lượng kết quả, và biết cách quản trị source.
- Hiểu **skill** là gì, phân biệt được với prompt và Project, biết tìm, đánh giá và đề xuất skill.
- Biết **giao việc cho AI** theo cấu trúc, biết phản hồi để sửa và kiểm duyệt kết quả.

Ba phần của module này tương ứng với ba yếu tố nằm trong tay người dùng trong công thức ở M1:

> Kết quả = Năng lực mô hình × **Chất lượng ngữ cảnh** (4.1, 4.2) × **Chất lượng giao việc** (4.3) × **Kiểm duyệt** (4.3)

---

# Phần 4.1. Quản trị source

## 1. Source là gì

**Source (nguồn)** là tài liệu và dữ liệu mà AI dựa vào để làm việc, thay vì chỉ dựa vào kiến thức chung nó đã học.

Không có source, AI chỉ biết những gì "ai cũng biết". Có source, AI biết những gì **LtL biết**: sản phẩm của LtL, khách hàng của LtL, cách LtL làm báo giá, văn phong của LtL.

> **Hình ảnh dễ nhớ:** AI là một đầu bếp giỏi; source là nguyên liệu. Đầu bếp giỏi đến mấy mà nguyên liệu ôi, thiếu, sai loại thì món ăn vẫn hỏng.

## 2. Vì sao source quan trọng

1. **AI không biết gì về LtL.** Bảng giá, danh mục thiết bị, quy trình, khách hàng của LtL không có trong dữ liệu AI đã học.
2. **Giảm bịa.** Khi có tài liệu gốc, AI dựa vào tài liệu thay vì tự "lấp chỗ trống".
3. **Đúng chuẩn và nhất quán.** Mọi người cùng dùng một bộ source chuẩn thì kết quả của mọi người cùng chuẩn.
4. **"Rác vào, rác ra" (garbage in, garbage out).** Tài liệu sai, cũ, lộn xộn thì kết quả cũng sai, cũ, lộn xộn, và AI sẽ trình bày cái sai đó rất thuyết phục.

> **Ví dụ:** Nếu trên Drive có ba bản bảng giá (tháng 3, tháng 6, tháng 9) mà không ghi rõ bản nào đang dùng, AI có thể lấy nhầm bản tháng 3 để làm báo giá, và không ai phát hiện cho đến khi khách hàng hỏi lại.

## 3. Hai khái niệm liên quan

**Neo vào nguồn (grounding)**
- Là yêu cầu AI **chỉ trả lời dựa trên tài liệu được cung cấp**, có dẫn nguồn; nếu tài liệu không có thông tin thì nói rõ là không có.
- Câu lệnh mẫu: *"Chỉ dựa vào các tài liệu tôi đính kèm. Với mỗi ý, ghi rõ lấy từ tài liệu nào, mục nào. Nếu tài liệu không có thông tin, ghi 'không có trong tài liệu', không tự suy đoán."*

**RAG (Retrieval-Augmented Generation)**
- Là kỹ thuật cho AI **tìm đoạn tài liệu liên quan trước, rồi mới trả lời** dựa trên đoạn đó.
- Đây là cách Project, Gemini Notebook, kết nối Drive vận hành phía sau khi tài liệu quá nhiều, không thể đặt hết lên "bàn làm việc" của AI cùng lúc.
- Người dùng không cần biết kỹ thuật, chỉ cần hiểu: **tài liệu càng rõ ràng, đặt tên càng dễ hiểu, AI càng tìm đúng đoạn cần dùng.**

## 4. Các loại source của một doanh nghiệp

| Loại | Là gì | Ví dụ tại LtL |
|---|---|---|
| **Tri thức nền** | Thông tin về công ty, sản phẩm, giải pháp | Hồ sơ năng lực; giới thiệu giải pháp phòng STEM, AI Robotics Lab, lớp học thông minh |
| **Quy trình, quy định** | Cách công ty làm việc | Quy trình làm báo giá, dự thầu, triển khai lắp đặt, bàn giao |
| **Mẫu biểu** | Khung chuẩn của các văn bản | Mẫu báo giá, hợp đồng, biên bản bàn giao, đề án, giáo án |
| **Dữ liệu** | Thông tin dạng bảng, cập nhật thường xuyên | Bảng giá, danh mục thiết bị, danh sách khách hàng, tồn kho |
| **Căn cứ pháp lý** | Văn bản pháp luật liên quan | Các thông tư về thiết bị dạy học, nghị quyết về chuyển đổi số và giáo dục |
| **Bài mẫu tốt** | Sản phẩm chất lượng đã làm | Đề án đã trúng; email tư vấn được khách khen; bài đăng có tương tác tốt |
| **Bộ nhận diện** | Quy chuẩn hình ảnh và giọng văn | Logo, màu, font, cách xưng hô, giọng văn khi viết cho trường học |

**Bài mẫu tốt** là loại source hay bị bỏ qua nhất nhưng hiệu quả nhất: một ví dụ tốt giúp AI hiểu "thế nào là đạt" nhanh hơn mọi lời mô tả.

## 5. Bảy nguyên tắc quản trị source

**1. Một bản chuẩn duy nhất (single source of truth).**
Mỗi loại tài liệu chỉ có **một bản chính thức** đang dùng. Không để "bảng giá final", "bảng giá final 2", "bảng giá mới nhất" cùng tồn tại.

**2. Có phiên bản và ngày cập nhật.**
Ghi rõ ngày hoặc số phiên bản trong tên file hoặc đầu tài liệu. Bản cũ chuyển vào thư mục lưu trữ, không để lẫn với bản đang dùng.

**3. Định dạng AI đọc tốt.**
- **Tốt:** văn bản có cấu trúc (Google Docs, Word có tiêu đề rõ ràng, Markdown); bảng tính có **tiêu đề cột rõ ràng**, mỗi dòng một bản ghi, không gộp ô lung tung.
- **Kém:** ảnh chụp tài liệu, bản scan mờ, PDF dạng ảnh, bảng tính nhiều ô gộp, nhiều bảng lồng trong một sheet.

**4. Đặt tên file rõ ràng, nhất quán.**
Ví dụ quy tắc: `[Phòng]_[Loại tài liệu]_[Nội dung]_[Ngày hoặc phiên bản]`
- `DA_BaoGia_THCS-NguyenTrai_2026-12-05.xlsx`
- `MKT_BrandGuide_v2.pdf`
- `CM_GiaoAn_StickEm-Lop6-Bai3_v1.docx`

Tên file rõ ràng giúp **cả người lẫn AI** tìm đúng tài liệu.

**5. Cấu trúc thư mục rõ ràng.**
Sắp xếp theo phòng, chức năng, dự án; có thư mục riêng cho tài liệu chuẩn dùng chung. Ví dụ:
```
LtL Drive/
├── 00_TaiLieuChuan/      ← hồ sơ năng lực, bảng giá, mẫu biểu, bộ nhận diện
├── 01_HCNS-KT/
├── 02_DuAn/
│   ├── 2026_THCS-NguyenTrai/
│   └── ...
├── 03_Marketing/
├── 04_ChuyenMon/
├── 05_R&D/
└── 99_LuuTru/            ← bản cũ, dự án đã đóng
```

**6. Phân quyền.**
Xác định rõ ai được xem, ai được sửa. Tài liệu chuẩn chỉ một số người được sửa, để không ai vô tình làm hỏng.

**7. Có người chịu trách nhiệm.**
Mỗi bộ source có một người phụ trách cập nhật. Ví dụ: bảng giá do Phòng Dự án cập nhật; bộ nhận diện do Phòng Marketing; căn cứ pháp lý do Phòng Chuyên môn.

## 6. Đặt source ở đâu khi làm việc với AI

| Nơi đặt | Đặc điểm | Khi nào dùng |
|---|---|---|
| **Đính kèm trong hội thoại** | Chỉ dùng trong cuộc hội thoại đó; hội thoại mới phải đính kèm lại | Việc một lần |
| **Project** (Claude, ChatGPT) / **Notebook** (Gemini Notebook) | Bộ tài liệu và hướng dẫn cố định, dùng chung cho mọi hội thoại trong đó | Một mảng việc thường xuyên |
| **Kết nối Drive** | AI tự tìm và đọc tài liệu trên Drive khi cần | Tài liệu nhiều, thay đổi thường xuyên |
| **Skill** | Đóng gói source cùng hướng dẫn cho một nhiệm vụ | Việc lặp lại cần đúng chuẩn (xem 4.2) |
| **File context** | Tài liệu tóm tắt bối cảnh, quyết định, trạng thái của một dự án | Dự án kéo dài qua nhiều buổi làm việc |

### 6.1. Project

**Project** là một không gian làm việc gồm:
- **Bộ tài liệu (knowledge):** những tài liệu AI luôn có sẵn trong mọi hội thoại của Project.
- **Hướng dẫn (instructions):** những yêu cầu chung áp dụng cho mọi hội thoại, ví dụ vai trò, văn phong, quy tắc.

> **Ví dụ: Project "Dự thầu" của Phòng Dự án**
> - **Tài liệu:** hồ sơ năng lực LtL; bảng giá hiện hành; danh mục thiết bị; các thông tư về thiết bị dạy học; 3 hồ sơ dự thầu tốt đã làm.
> - **Hướng dẫn:** "Bạn là chuyên viên dự thầu của Learn to Leap. Luôn dùng bảng giá trong tài liệu, không tự đưa giá. Khi nêu căn cứ pháp lý, ghi rõ số hiệu văn bản và điều khoản, lấy từ tài liệu. Văn phong trang trọng, phù hợp gửi cơ quan nhà nước."
>
> Từ đó, mỗi lần làm hồ sơ mới, chỉ cần mở hội thoại mới trong Project và giao việc, không phải đính kèm lại tài liệu hay giải thích lại từ đầu.

### 6.2. File context

**File context** là một tài liệu ngắn tóm tắt **bối cảnh, các quyết định đã chốt và trạng thái hiện tại** của một dự án. Đầu mỗi buổi làm việc, đưa file này cho AI để AI nắm ngay mọi thứ, không phải giải thích lại.

Một file context tốt thường có:
- Mục tiêu và phạm vi của dự án.
- Bối cảnh, các bên liên quan.
- Các quyết định đã chốt (kèm ngày).
- Trạng thái hiện tại: đã làm gì, đang làm gì.
- Các câu hỏi còn mở.
- Nhật ký thay đổi.

> **Ví dụ thực tế:** chương trình đào tạo này được xây dựng cùng AI qua nhiều buổi, dựa trên một file `context.md` ghi lại vai trò, định hướng, các quyết định và nhật ký. Mỗi buổi, AI đọc file này và làm tiếp đúng chỗ đã dừng.

**Hai nguyên tắc giữ hướng dẫn của Project và file context luôn tốt:**
- **Nhắc đến lần thứ hai thì ghi thành quy tắc.** Lần đầu phải nhắc AI một điều (ví dụ "không tự đưa giá"), chỉ cần nhắc trong hội thoại. Đến lần thứ hai thì thêm điều đó vào hướng dẫn của Project để không phải nhắc nữa.
- **Giữ hướng dẫn ngắn.** Phần hướng dẫn chỉ nên là các quy tắc chính và "mục lục" trỏ tới tài liệu chi tiết. Hướng dẫn quá dài làm AI dễ bỏ sót, và tốn lượt vì AI đọc lại ở mọi tin nhắn. Định kỳ rà lại để bỏ những quy tắc đã cũ hoặc trùng nhau.

### 6.3. Bộ nhớ của AI

Một số công cụ có **bộ nhớ (memory)**: tự ghi nhớ thông tin về người dùng và công việc qua các cuộc hội thoại. Bộ nhớ tiện cho những thông tin chung (mình là ai, làm phòng nào, thích văn phong thế nào), nhưng **không thay được source chuẩn**: bộ nhớ có thể thiếu, cũ, hoặc nhớ sai.

---

# Phần 4.2. Tìm và dùng skill

> **Nội dung đầy đủ:** xem bài chuyên sâu [M4-2-skill.md](M4-2-skill.md): định nghĩa, nguồn tìm, skill nổi bật nên dùng, cách tạo và tuỳ chỉnh skill.

**Tóm tắt:**
- **Skill** là gói năng lực đóng sẵn cho AI để làm một loại việc theo đúng chuẩn: một thư mục gồm file hướng dẫn `SKILL.md`, tài liệu tham chiếu, mẫu, ví dụ, và có thể có script. Hình ảnh dễ nhớ: **sổ tay quy trình chuẩn (SOP) viết cho AI**.
- AI chỉ đọc phần mô tả ngắn của mọi skill, và chỉ nạp toàn bộ skill khi việc được giao khớp với mô tả. Vì vậy **mô tả quyết định skill có được dùng đúng lúc hay không**.
- **Prompt** là lời giao việc một lần; **Project** là không gian làm việc cho một mảng việc; **skill** là quy trình chuẩn cho một loại việc; **plugin** là gói gồm nhiều skill, lệnh tắt và kết nối.
- Skill là **chuẩn mở**, nhiều nền tảng AI dùng được: thư viện skill của LtL là tài sản dùng lâu dài.
- **Tìm skill theo thứ tự:** nội bộ LtL → danh mục trong Claude → kho chính thức của Anthropic → cộng đồng. Skill bên ngoài phải kiểm tra trước khi dùng.
- **Tạo skill không cần lập trình:** mô tả quy trình, đưa tài liệu và bài mẫu tốt, để Claude tạo; thử trên việc thật và sửa.
- **Tuỳ chỉnh skill có sẵn** (thay quy trình, mẫu, thương hiệu, ngôn ngữ) thường nhanh và chắc hơn làm mới.

---

# Phần 4.3. Prompt giao việc

## 1. Prompt là gì

**Prompt** là **toàn bộ nội dung mình đưa cho AI để giao việc**: yêu cầu, bối cảnh, tài liệu, ví dụ. Prompt không chỉ là "câu hỏi".

## 2. Từ "prompt engineering" đến "context engineering"

Thời kỳ đầu, người ta tìm các câu chữ "thần chú" để AI làm tốt hơn, gọi là **prompt engineering**. Khi AI thông minh hơn, trọng tâm đã chuyển sang **context engineering**: đưa **đúng và đủ bối cảnh** cho AI.

> Một yêu cầu bình thường kèm bối cảnh tốt hiệu quả hơn nhiều so với câu chữ hay mà thiếu bối cảnh. **Hãy giao việc cho AI như giao việc cho một đồng nghiệp giỏi nhưng mới vào công ty.**

## 3. Cấu trúc giao việc 6 thành phần

| # | Thành phần | Trả lời câu hỏi | Ví dụ |
|---|---|---|---|
| 1 | **Vai trò** | AI đóng vai ai? | "Bạn là chuyên viên dự thầu có 10 năm kinh nghiệm trong lĩnh vực thiết bị giáo dục." |
| 2 | **Bối cảnh** | Tình huống thế nào? Cho ai? Để làm gì? | "Trường THCS A chuẩn bị đầu tư phòng STEM, đã gửi hồ sơ mời thầu…" |
| 3 | **Nhiệm vụ** | Cụ thể cần làm gì? | "Tóm tắt hồ sơ mời thầu đính kèm." |
| 4 | **Tiêu chí, ràng buộc** | Thế nào là đạt? Cần tránh gì? | "Nêu rõ hạn nộp, yêu cầu kỹ thuật chính, tiêu chí chấm điểm, các điểm bất lợi cho LtL. Không quá 1 trang." |
| 5 | **Định dạng đầu ra** | Kết quả trình bày thế nào? | "Trình bày dạng bảng, cột cuối ghi số trang trong hồ sơ." |
| 6 | **Ví dụ mẫu** | Có mẫu nào để làm theo không? | "Làm theo cấu trúc bản tóm tắt đính kèm." |

Không phải lúc nào cũng cần đủ 6 thành phần. Việc càng quan trọng, càng phức tạp thì càng nên đầy đủ. **Bối cảnh và tiêu chí** là hai thành phần hay bị thiếu nhất.

**Câu chống bịa:** nên có trong mọi việc giao có số liệu, tên riêng hoặc căn cứ:
> "Chỉ dùng thông tin trong tài liệu tôi đưa. Chỗ nào thiếu thông tin, ghi **[cần bổ sung]**; chỗ nào đọc không rõ, ghi **[không rõ]**; không tự điền. Phần nào là ước lượng của bạn thì đánh dấu rõ."

Câu này biến chỗ AI có thể bịa thành chỗ mình thấy ngay để bổ sung. Nên đưa vào hướng dẫn của Project và vào mọi skill nội bộ.

## 4. Ví dụ: trước và sau

**Giao việc ngây thơ:**
> Viết email gửi báo giá phòng STEM.

**Giao việc có cấu trúc:**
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

## 5. Ví dụ giao việc theo từng phòng

**HCNS-KT**
> Bạn là chuyên viên nhân sự. File đính kèm là dữ liệu chấm công tháng 11 của 20 nhân sự. Hãy tổng hợp: số ngày công, số lần đi muộn, số ngày nghỉ có phép và không phép của từng người. Đánh dấu những người có từ 3 lần đi muộn trở lên. Trình bày dạng bảng. Cuối bảng ghi những dòng dữ liệu bất thường mà bạn không chắc cách tính.

**Dự án**
> Bạn là chuyên viên dự thầu. Đính kèm là hồ sơ mời thầu gói thiết bị phòng STEM của trường B. Tóm tắt trong một trang: hạn nộp, giá trị gói thầu, yêu cầu năng lực nhà thầu, yêu cầu kỹ thuật chính, tiêu chí chấm điểm, các yêu cầu LtL có thể khó đáp ứng. Mỗi ý ghi số trang trong hồ sơ để tôi kiểm tra lại.

**Marketing**
> Bạn là người viết nội dung mạng xã hội cho Learn to Leap; đối tượng đọc là hiệu trưởng và giáo viên THCS. Viết 3 phương án bài đăng Facebook giới thiệu phòng AI Robotics Lab, mỗi bài dưới 150 chữ, giọng văn chuyên nghiệp nhưng gần gũi, kết thúc bằng lời mời đăng ký tham quan. Không dùng từ ngữ phóng đại như "số 1", "duy nhất". Tham khảo văn phong bài đăng mẫu đính kèm.

**Chuyên môn**
> Bạn là giáo viên STEM giàu kinh nghiệm. Soạn giáo án 2 tiết cho học sinh lớp 6 về chủ đề "Robot phân loại rác", dùng bộ thiết bị trong danh mục đính kèm. Theo cấu trúc giáo án mẫu đính kèm. Hoạt động phải làm được trong phòng học 40 học sinh chia 8 nhóm. Ghi rõ thiết bị dùng cho từng hoạt động.

**R&D**
> Bạn là kỹ sư viết tài liệu kỹ thuật. Từ bản thông số kỹ thuật tiếng Anh đính kèm, viết hướng dẫn sử dụng nhanh bằng tiếng Việt cho giáo viên không chuyên kỹ thuật: tối đa 1 trang, chia thành các bước có đánh số, ghi chú các lỗi thường gặp và cách xử lý. Giữ nguyên tên linh kiện bằng tiếng Anh trong ngoặc.

## 6. Các kỹ thuật giao việc

**Chia nhỏ việc lớn.**
Việc lớn làm một lần thường ra kết quả kém. Chia thành bước: dàn ý → duyệt dàn ý → viết từng phần → rà soát tổng thể.

**Để AI phỏng vấn mình trước khi làm.**
> "Trước khi làm, hãy phỏng vấn tôi để nắm đủ yêu cầu: mỗi lần hỏi một câu, kèm gợi ý câu trả lời để tôi chọn hoặc sửa. Hỏi xong, tóm tắt toàn bộ yêu cầu để tôi duyệt rồi mới làm."

Cách này hợp với việc lớn hoặc khi mình chưa rõ mình muốn gì: AI hỏi đúng những điều mình chưa nghĩ tới. Sửa lúc còn là yêu cầu bao giờ cũng rẻ hơn sửa khi đã làm xong.

**Nói thay vì gõ.** Nói nhanh hơn gõ nhiều lần, và khi nói, mình thường kể được nhiều bối cảnh hơn. Trên Windows, bấm **Windows + H** để đọc chính tả vào bất kỳ ô nhập nào. Nói như đang giao việc cho đồng nghiệp: việc gì, vì sao, tài liệu ở đâu, thế nào là xong. Không cần nói gọn gàng, nhưng đọc lại một lượt để sửa chỗ máy nghe nhầm (thường là tên riêng) trước khi gửi.

**Yêu cầu AI đề xuất cách làm trước.**
> "Đề xuất cách bạn sẽ làm việc này. Tôi duyệt rồi bạn mới làm."

**Cho ví dụ (few-shot).**
Đưa 1–3 mẫu tốt để AI bắt chước cấu trúc và văn phong. Đây là cách nhanh nhất để AI hiểu "thế nào là đạt". **Một mẫu thật đáng giá hơn mười tính từ:** những chữ như "hiện đại", "chuyên nghiệp" mỗi người hiểu một kiểu, còn một mẫu cụ thể thì không. Khi đưa mẫu, nói rõ **phần nào giữ, phần nào đổi**.

**Yêu cầu AI tự kiểm tra.**
> "Đối chiếu kết quả với các yêu cầu tôi đưa ra, và liệt kê những điểm bạn chưa chắc chắn."

**Nhờ AI viết prompt (meta-prompting).**
> "Tôi cần giao cho AI việc soạn đề án phòng STEM cho trường học. Hãy viết giúp tôi một lời giao việc đầy đủ, có chỗ trống để tôi điền thông tin từng trường."

**Dùng chế độ suy luận cho việc phức tạp:** phân tích, tính toán, lập kế hoạch, so sánh phương án.

## 7. Phản hồi và lặp

Kết quả đầu tiên hiếm khi hoàn hảo. Trao đổi qua lại để chỉnh là cách dùng AI bình thường, không phải dấu hiệu dùng sai.

**Phản hồi cụ thể, không chung chung:**

| Chung chung (kém) | Cụ thể (tốt) |
|---|---|
| "Viết lại hay hơn." | "Đoạn 2 quá dài, rút còn 3 câu, giữ nguyên số liệu." |
| "Chưa đúng ý." | "Giọng văn quá quảng cáo. Viết như một chuyên gia tư vấn, bỏ các từ 'tuyệt vời', 'đột phá'." |
| "Thêm nội dung vào." | "Thêm một đoạn về chế độ bảo hành 24 tháng và đào tạo giáo viên sau lắp đặt." |

**Khi hội thoại quá dài hoặc lạc hướng: bàn giao sang hội thoại mới.** Hội thoại càng dài, AI càng dễ quên điều đã thống nhất, dễ bịa hơn, và mỗi tin nhắn càng tốn lượt (xem M3, mục 5.4). Nhờ AI viết **lời nhắn bàn giao** gồm 4 phần:
1. Đã làm xong những gì.
2. Còn lại những việc gì, theo thứ tự.
3. Tài liệu, file liên quan nằm ở đâu.
4. Những điều đã chốt, kèm lý do.

Mở hội thoại mới và dán lời nhắn này vào đầu. "Bàn làm việc" sạch, AI làm việc tốt hơn.

## 8. Kiểm duyệt đầu ra

Trước khi dùng kết quả của AI, kiểm tra:

- [ ] **Số liệu và phép tính:** đúng với nguồn chưa? Cộng trừ đúng chưa?
- [ ] **Tên riêng:** tên trường, tên người, tên sản phẩm đúng chưa?
- [ ] **Căn cứ pháp lý, trích dẫn:** văn bản có thật không, còn hiệu lực không, điều khoản đúng không?
- [ ] **Phù hợp chuẩn công ty:** đúng mẫu, đúng giọng văn, đúng bộ nhận diện chưa?
- [ ] **Chính tả, trình bày.**
- [ ] **Thông tin nhạy cảm:** có lộ thông tin không nên đưa ra ngoài không?

Mức độ kiểm tra tuỳ theo mức độ quan trọng: bài đăng nội bộ kiểm tra nhanh; hồ sơ thầu, hợp đồng, báo giá kiểm tra kỹ từng dòng.

**Để AI tự kiểm trước khi mình kiểm: thang 4 nấc.** Việc càng quan trọng, càng dùng nhiều nấc:
1. **Tự đối chiếu:** yêu cầu AI so kết quả với từng tiêu chí đã giao và liệt kê điểm chưa chắc.
2. **Hỏi lại:** "Đã làm đủ hết yêu cầu chưa? Còn gì bỏ sót?". AI thường tìm ra thêm chỗ thiếu ở lần hỏi này.
3. **Đặt điều kiện "xong" kiểm được và đòi bằng chứng:** ví dụ "đủ 25 hạng mục, tổng tiền khớp với từng dòng cộng lại; dán phép kiểm vào cuối". Không chấp nhận "đã kiểm tra" suông.
4. **Cho người soát thứ hai:** mở một hội thoại mới (không có lịch sử của hội thoại cũ), đưa kết quả cùng yêu cầu gốc và nhờ tìm lỗi.

Sau 4 nấc này, mình vẫn là người kiểm cuối cùng theo danh sách ở trên.

## 9. Thư viện prompt

- Lưu lại các prompt **đã dùng hiệu quả** thành mẫu dùng chung trong phòng, có chỗ trống để điền thông tin mỗi lần.
- Prompt nào dùng **rất thường xuyên** thì nâng cấp thành **Project** (nếu cần bộ tài liệu chung) hoặc **skill** (nếu cần quy trình chuẩn).

## 10. Lỗi thường gặp khi giao việc

| Lỗi | Hậu quả | Cách sửa |
|---|---|---|
| Yêu cầu quá ngắn, mơ hồ | Kết quả chung chung | Thêm bối cảnh và tiêu chí |
| Nhồi nhiều việc khác nhau vào một lần | Việc nào cũng làm qua loa | Tách thành từng việc |
| Không đưa tài liệu, để AI tự đoán | AI bịa hoặc dùng thông tin cũ | Đính kèm tài liệu gốc |
| Tin ngay kết quả đầu tiên | Sai sót lọt ra ngoài | Kiểm duyệt trước khi dùng |
| Hỏi kiểu gõ từ khoá Google ("báo giá phòng STEM") | AI không biết mình cần gì | Viết thành câu giao việc đầy đủ |
| Phản hồi chung chung ("chưa hay") | AI sửa lung tung | Chỉ rõ chỗ nào, sửa thế nào |
| Một hội thoại kéo dài cho mọi việc | AI quên, bịa; tốn lượt | Mỗi việc một hội thoại; dài thì bàn giao sang hội thoại mới |
| Không cho AI chỗ để nói "không biết" | AI tự điền cho đủ | Thêm câu chống bịa: [cần bổ sung], [không rõ] |

---

## Ý chính cần nhớ của M4

1. **Source quyết định chất lượng.** Rác vào, rác ra. Mỗi loại tài liệu một bản chuẩn, có phiên bản, đặt tên rõ, có người phụ trách.
2. **Đặt source đúng chỗ:** đính kèm cho việc một lần; Project cho mảng việc thường xuyên; skill cho quy trình chuẩn; file context cho dự án dài.
3. **Skill là sổ tay quy trình chuẩn cho AI**, biến kinh nghiệm của người giỏi nhất thành tài sản chung. Kiểm tra kỹ skill bên ngoài trước khi dùng.
4. **Giao việc theo 6 thành phần:** vai trò, bối cảnh, nhiệm vụ, tiêu chí, định dạng, ví dụ. Bối cảnh và tiêu chí hay bị thiếu nhất.
5. **Phản hồi cụ thể, kiểm duyệt trước khi dùng.** Người dùng chịu trách nhiệm về kết quả cuối cùng.
6. **Cho AI chỗ để nói "không biết"** (câu chống bịa), để AI tự kiểm theo thang 4 nấc, và **bàn giao sang hội thoại mới** khi hội thoại đã dài.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
