# Nối các tiếng của một từ/cụm bằng &nbsp; để trình duyệt không tách đôi khi xuống dòng.
# Chỉ sửa phần chữ hiển thị (bỏ qua thẻ, thuộc tính, <script>, <style>). Chạy lại nhiều lần vẫn an toàn.
# Dùng: python noi-tu.py <file.html> [...]
import io, re, sys

CUM = [
    # từ ghép hay bị tách
    'tích hợp', 'nghiên cứu', 'doanh nghiệp', 'giọng nói', 'cộng đồng', 'tự động hoá', 'truyền thống',
    'nghỉ phép', 'văn phòng', 'làm việc', 'công cụ', 'tài khoản', 'tài liệu', 'nguyên tắc', 'giao việc',
    'đối tác', 'chuyên môn', 'nội bộ', 'đa phương tiện', 'thiết kế', 'tìm kiếm', 'số một', 'đội thợ',
    'vẽ đường', 'đặt đích', 'ứng dụng', 'kết quả', 'hiệu quả', 'mô hình', 'trợ lý', 'quy trình',
    'dữ liệu', 'kế hoạch', 'báo cáo', 'văn bản', 'thông tin', 'nội dung', 'hình ảnh', 'âm thanh',
    'chỉ số', 'thời gian', 'chất lượng', 'cập nhật', 'bản quyền', 'thương hiệu', 'kiểm tra',
    'tuần này', 'tuần trước', 'đang dùng', 'lưu ý', 'vai trò',
    'suy nghĩ', 'sản phẩm', 'chấm công', 'sự kiện', 'tư vấn', 'hội thoại', 'hạn mức', 'tiết kiệm',
    'hoá đơn', 'kế toán', 'bằng chứng', 'đối chiếu', 'phỏng vấn', 'bàn giao', 'tin nhắn', 'đồng nghiệp',
    # tên riêng, cụm cố định
    'vibe coding', 'agentic coding', 'ra ngoài?', 'đúng chưa?', 'nhận diện?', 'điều khoản?',
    'Claude Cowork', 'Claude Code', 'Claude in Chrome', 'Gemini Notebook', 'ChatGPT Work', 'Google Apps Script',
]
DAC_BIET = {
    'Kho của Anthropic': 'Kho của Anthropic',
    'Danh mục trong Claude': 'Danh mục trong Claude',
    'Làm thế nào': 'Làm thế nào', 'làm thế nào': 'làm thế nào',
    'USB-C': '<span class="lien">USB-C</span>',
}
bang = dict(DAC_BIET)
for c in CUM:
    for v in {c, c[0].upper() + c[1:]}:
        bang.setdefault(v, v.replace(' ', ' '))
# cụm dài thay trước, để "đa phương tiện" không bị "phương tiện" chen ngang
khoa = sorted(bang, key=len, reverse=True)
mau = re.compile('|'.join(re.escape(k) for k in khoa))

for f in sys.argv[1:]:
    s = io.open(f, encoding='utf-8').read()
    phan = re.split(r'(<script[\s\S]*?</script>|<style[\s\S]*?</style>|<[^>]+>)', s)
    dem = 0
    for i in range(0, len(phan), 2):
        if 'lien">' in (phan[i - 1] if i else ''):  # đã bọc span.lien rồi
            continue
        phan[i], n = mau.subn(lambda m: bang[m.group(0)], phan[i])
        dem += n
        phan[i] = phan[i].replace('\u00a0', '&nbsp;')  # chỉ phần chữ; trong <script>, <style> giữ nguyên ký tự
    s = ''.join(phan)
    io.open(f, 'w', encoding='utf-8').write(s)
    print(f, dem)
