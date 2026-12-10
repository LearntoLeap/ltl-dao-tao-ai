# E3. AI tạo nội dung đa phương tiện

_Nội dung training · v3 · đã duyệt · 10/12/2026 · bổ sung từ nhatanh.ai · Phần mở rộng, phù hợp nhất với Marketing và Chuyên môn_

**Sau phần này, người học:**
- Nắm các khái niệm chính về AI tạo hình ảnh, video, âm thanh, slide.
- Biết cách mô tả (prompt) cho hình ảnh và video.
- Biết giữ nhất quán thương hiệu và những lưu ý về bản quyền, hình ảnh người thật.

---

## 1. Định nghĩa

**AI tạo nội dung đa phương tiện** là dùng AI tạo sinh để **tạo mới hoặc chỉnh sửa** hình ảnh, video, âm thanh, slide từ mô tả bằng lời, từ ảnh có sẵn, hoặc từ văn bản.

Những việc trước đây cần nhiếp ảnh gia, người dựng phim, người lồng tiếng, nhà thiết kế, giờ có thể làm ra **bản nháp** trong vài phút. Con người vẫn giữ vai trò lên ý tưởng, chọn lọc, chỉnh sửa và duyệt.

---

## 2. Hình ảnh

| Khái niệm | Nghĩa | Ví dụ tại LtL |
|---|---|---|
| **Text-to-image** | Tạo ảnh từ mô tả bằng chữ | Ảnh minh hoạ cho bài viết về giáo dục STEM |
| **Image-to-image** | Tạo ảnh mới hoặc chỉnh ảnh dựa trên một ảnh có sẵn, theo mô tả | Từ ảnh phòng học trống, tạo ảnh phối cảnh phòng STEM sau khi lắp đặt |
| **Chỉnh sửa bằng lời** | Mô tả thay đổi, AI sửa ảnh: đổi màu, thêm bớt vật thể, đổi bối cảnh | "Đổi màu tường sang xanh nhạt, thêm logo LtL trên bảng" |
| **Inpainting** | Sửa hoặc thay một vùng trong ảnh | Xoá vật thừa trong ảnh chụp sự kiện |
| **Outpainting** | Mở rộng ảnh ra ngoài khung gốc | Ảnh dọc thành ảnh ngang để làm ảnh bìa |
| **Xoá nền** | Tách chủ thể khỏi nền | Ảnh sản phẩm robot trên nền trắng |
| **Upscale** | Tăng độ phân giải, làm ảnh nét hơn | Ảnh cũ độ phân giải thấp dùng để in |

---

## 3. Video

| Khái niệm | Nghĩa | Ví dụ tại LtL |
|---|---|---|
| **Text-to-video** | Tạo đoạn video từ mô tả bằng chữ | Cảnh mở đầu cho video giới thiệu giải pháp |
| **Image-to-video** | Làm cho ảnh tĩnh chuyển động | Ảnh phòng STEM thành đoạn video máy quay lướt qua |
| **Avatar AI** | Người dẫn ảo nói theo kịch bản | Video hướng dẫn sử dụng thiết bị cho giáo viên |
| **Lip-sync** | Khớp khẩu hình miệng với lời thoại | Lồng tiếng video sang ngôn ngữ khác mà miệng vẫn khớp |
| **Phụ đề tự động** | Nhận giọng nói và tạo phụ đề | Phụ đề cho video tập huấn |
| **Dựng video có AI hỗ trợ** | Tự cắt đoạn thừa, chọn cảnh hay, thêm hiệu ứng | Cắt video sự kiện dài thành các clip ngắn |
| **Video dựng bằng code** | AI không "vẽ" từng khung hình mà viết ra video gồm chữ, hình, sơ đồ chuyển động, rồi xuất thành file video | Video hướng dẫn sử dụng thiết bị, video trả lời câu hỏi hay gặp gửi khách qua Zalo |

**Hai cách làm video bằng AI khác nhau thế nào:**
- **Tạo từ mô tả (text-to-video):** ra được cảnh như quay thật, nhưng sai một chi tiết thường phải tạo lại cả đoạn, và hay sai chữ, nhất là tiếng Việt có dấu.
- **Dựng bằng code:** không ra cảnh người thật, nhưng sửa được đúng chỗ cần sửa, chữ tiếng Việt luôn đúng, đúng màu và logo. Hợp với video giải thích, hướng dẫn, có nhiều chữ và sơ đồ.

---

## 4. Âm thanh

| Khái niệm | Nghĩa | Ví dụ tại LtL |
|---|---|---|
| **Text-to-speech (TTS)** | Chuyển văn bản thành giọng đọc | Lồng tiếng video giới thiệu sản phẩm |
| **Voice cloning** | Tạo giọng nói giống một người thật từ mẫu giọng | Chỉ dùng với giọng của chính mình hoặc khi có sự đồng ý |
| **Speech-to-text** | Chuyển giọng nói thành văn bản | Biên bản họp, phỏng vấn khách hàng |
| **Tạo nhạc** | Tạo nhạc nền từ mô tả | Nhạc nền cho video ngắn |

---

## 5. Slide và tài liệu trình bày

**Text-to-slide** là tạo slide hoặc tài liệu trình bày từ mô tả hay từ văn bản có sẵn. AI tự chia ý, dàn trang, chọn hình minh hoạ.
- Công cụ: Gamma, Canva, các trợ lý như Claude (tạo file PowerPoint).
- Phù hợp: bản nháp bài trình bày, tài liệu giới thiệu, đề xuất cho khách hàng.
- Luôn cần chỉnh lại theo bộ nhận diện và kiểm tra nội dung.

---

## 6. Cách mô tả (prompt) cho hình ảnh và video

### 6.1. Các thành phần của một mô tả hình ảnh

| Thành phần | Câu hỏi | Ví dụ |
|---|---|---|
| **Chủ thể** | Ai, cái gì? | Một nhóm 4 học sinh THCS |
| **Hành động** | Đang làm gì? | Đang lắp ráp một robot nhỏ |
| **Bối cảnh** | Ở đâu, khi nào? | Trong phòng STEM hiện đại, nhiều ánh sáng tự nhiên |
| **Phong cách** | Ảnh chụp, minh hoạ, 3D, phẳng? | Ảnh chụp chân thực, kiểu ảnh báo chí |
| **Góc máy** | Nhìn từ đâu? | Góc ngang tầm mắt, hơi chếch |
| **Ánh sáng, màu sắc** | Tông màu thế nào? | Ánh sáng ấm, tông màu xanh dương và trắng |
| **Bố cục** | Sắp xếp thế nào? Chừa khoảng trống không? | Chừa khoảng trống phía trên để đặt tiêu đề |
| **Tỉ lệ khung hình** | Dùng ở đâu? | 1:1 (bài đăng), 4:5 (Facebook, Instagram), 16:9 (slide, YouTube), 9:16 (video dọc) |

**Ví dụ mô tả hoàn chỉnh:**
> Ảnh chụp chân thực, kiểu ảnh báo chí: một nhóm 4 học sinh THCS Việt Nam mặc đồng phục đang cùng lắp ráp một robot nhỏ trên bàn, trong phòng STEM hiện đại, nhiều ánh sáng tự nhiên. Góc ngang tầm mắt. Tông màu xanh dương và trắng. Chừa khoảng trống phía trên để đặt tiêu đề. Tỉ lệ 4:5.

### 6.2. Mô tả cho video

Thêm vào mô tả hình ảnh:
- **Chuyển động của camera:** đứng yên, lướt ngang, tiến lại gần, quay quanh chủ thể.
- **Chuyển động của chủ thể:** học sinh giơ robot lên, robot bắt đầu di chuyển.
- **Thời lượng:** thường mỗi đoạn vài giây; video dài được ghép từ nhiều đoạn.
- **Âm thanh:** tiếng nói, tiếng động, nhạc nền (với công cụ hỗ trợ).

### 6.3. Mẹo

- **Lặp và chọn lọc:** tạo nhiều phương án, chọn cái tốt nhất, rồi chỉnh tiếp.
- **Dùng ảnh tham chiếu:** đưa ảnh mẫu về phong cách, màu sắc, bố cục để AI làm theo.
- **Nhờ AI viết mô tả:** mô tả ý tưởng bằng lời thường, nhờ Claude hoặc ChatGPT viết lại thành mô tả chi tiết cho công cụ tạo ảnh.

---

## 7. Nhất quán thương hiệu

Nội dung do AI tạo rất dễ "trông giống AI" và lệch khỏi nhận diện của công ty. Để giữ nhất quán:
- **Brand kit:** lưu logo, màu, font của LtL trong công cụ thiết kế (ví dụ Canva) để mọi thiết kế dùng chung.
- **Ảnh tham chiếu và mẫu cố định:** dùng một bộ ảnh mẫu, mẫu bố cục cho từng loại nội dung (bài đăng, banner, slide).
- **Mô tả phong cách cố định:** lưu lại một đoạn mô tả phong cách chuẩn của LtL và dùng lại mỗi lần tạo ảnh.
- **Luôn chỉnh lại theo bộ nhận diện** (logo, màu, font, giọng văn) trước khi đăng.

---

## 8. Quy trình làm nội dung với AI

```
Ý tưởng, kịch bản → AI tạo bản nháp → Chọn lọc → Chỉnh sửa → Duyệt → Đăng tải
```

- **Ý tưởng, kịch bản:** con người quyết định nói gì, cho ai, để làm gì. AI có thể hỗ trợ lên ý tưởng.
- **AI tạo bản nháp:** nhiều phương án.
- **Chọn lọc:** chọn phương án phù hợp nhất.
- **Chỉnh sửa:** sửa lỗi, đưa về đúng bộ nhận diện.
- **Duyệt:** người có thẩm quyền kiểm tra trước khi đăng.

**Với video:** duyệt **kịch bản và bảng phân cảnh** trước khi dựng, vì sửa trên giấy rẻ hơn nhiều so với sửa video đã dựng. Chưa chắc phong cách thì cho làm thử vài giây trước. Xem bản nháp **trên điện thoại** và kiểm 4 điểm: chữ đủ to; không bị nút của ứng dụng che; không bị cắt mép; mỗi cảnh đủ lâu để đọc hết chữ.

---

## 9. Giới hạn và lưu ý

| Giới hạn, lưu ý | Giải thích |
|---|---|
| **Chữ trong ảnh** | AI tạo ảnh dễ viết sai chữ, nhất là tiếng Việt có dấu. Nên để trống và thêm chữ bằng công cụ thiết kế. |
| **Chi tiết kỹ thuật** | Bàn tay, cấu tạo thiết bị, linh kiện dễ bị sai. Thiết bị thật của LtL nên dùng **ảnh chụp thật**, không dùng ảnh AI tạo để mô tả sản phẩm. |
| **Bản quyền** | Mỗi công cụ có quy định riêng về việc dùng ảnh, video AI tạo cho mục đích thương mại. Cần kiểm tra trước khi dùng cho quảng cáo. Không yêu cầu AI tạo nội dung bắt chước tác phẩm, nhân vật, thương hiệu của người khác. |
| **Hình ảnh người thật, đặc biệt là học sinh** | Cần có sự đồng ý của người trong ảnh (với học sinh là phụ huynh và nhà trường) trước khi dùng hoặc chỉnh sửa bằng AI. |
| **Giọng nói người thật** | Chỉ nhân bản giọng khi có sự đồng ý của chính người đó. |
| **Deepfake** | Không tạo nội dung giả mạo người thật: giả lời nói, giả hành động. |
| **Minh bạch** | Với nội dung có thể gây hiểu lầm là ảnh thật (ví dụ ảnh phòng STEM "đã lắp đặt"), nên ghi rõ là ảnh minh hoạ hoặc phối cảnh. |

---

## 10. Ý chính cần nhớ

1. AI tạo được **bản nháp** hình ảnh, video, âm thanh, slide trong vài phút; con người lên ý tưởng, chọn lọc, chỉnh sửa và duyệt.
2. Mô tả hình ảnh tốt gồm: **chủ thể, hành động, bối cảnh, phong cách, góc máy, ánh sáng, bố cục, tỉ lệ khung hình**. Video thêm chuyển động và thời lượng.
3. Giữ **nhất quán thương hiệu** bằng brand kit, ảnh tham chiếu, mô tả phong cách cố định.
4. **Sản phẩm thật dùng ảnh thật.** Ảnh AI chỉ để minh hoạ, và ghi rõ khi có thể gây hiểu lầm.
5. Tôn trọng **bản quyền** và **hình ảnh, giọng nói của người thật**, đặc biệt là học sinh.

---

_Tham khảo bổ sung (10/12/2026): các bài hướng dẫn trên [nhatanh.ai](https://nhatanh.ai/) (Nhật Anh AI). Ý tưởng đã được viết lại và điều chỉnh cho bối cảnh LtL._
