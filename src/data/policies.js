// Các trang chính sách công bố theo hồ sơ thông báo website với Bộ Công Thương (nguồn: "07 TÀI LIỆU-TRIP").
// Nội dung từng trang nằm trong src/data/policies/<slug>.md, giữ đúng câu chữ của tài liệu đã nộp:
// muốn đổi nội dung thì cập nhật cả hồ sơ trên online.gov.vn cho khớp.
const fs = require('node:fs');
const path = require('node:path');

// label: chữ ngắn ở chân trang; title: tên đầy đủ trong tài liệu; description: mô tả trên Google
const policies = [
  { slug: 'chinh-sach-bao-mat', label: 'Chính sách bảo mật', title: 'Chính sách bảo mật thông tin cá nhân',
    description: 'TRIP thu thập, sử dụng, lưu trữ và bảo mật thông tin cá nhân của khách hàng như thế nào, và cách yêu cầu chỉnh sửa hoặc hủy bỏ.' },
  { slug: 'giai-quyet-khieu-nai', label: 'Giải quyết khiếu nại', title: 'Phương thức tiếp nhận và giải quyết phản ánh, yêu cầu, khiếu nại',
    description: 'Đầu mối tiếp nhận và quy trình 4 bước giải quyết phản ánh, yêu cầu, khiếu nại của khách hàng tại TRIP Đà Nẵng.' },
  { slug: 'chinh-sach-gia', label: 'Chính sách giá', title: 'Chính sách giá',
    description: 'Nguyên tắc niêm yết giá, căn cứ xác định và điều chỉnh giá dịch vụ dịch thuật, visa, du lịch tại TRIP Đà Nẵng.' },
  { slug: 'chinh-sach-thanh-toan', label: 'Chính sách thanh toán', title: 'Chính sách về thanh toán',
    description: 'Hình thức thanh toán, quy định đặt cọc, tất toán và xuất hóa đơn khi sử dụng dịch vụ tại TRIP Đà Nẵng.' },
  { slug: 'dieu-kien-cung-cap-dich-vu', label: 'Điều kiện cung cấp dịch vụ', title: 'Các điều kiện hoặc hạn chế trong việc cung cấp hàng hóa, dịch vụ trên nền tảng',
    description: 'Điều kiện đối với khách hàng và các trường hợp TRIP từ chối hoặc tạm ngừng cung cấp dịch vụ.' },
  { slug: 'huy-dich-vu-va-hoan-tien', label: 'Hủy dịch vụ & hoàn tiền', title: 'Chính sách cung cấp dịch vụ, chấm dứt dịch vụ và hoàn tiền',
    description: 'Cách TRIP bàn giao dịch vụ, chính sách chấm dứt, hủy đổi và thời gian hoàn tiền cho khách hàng.' },
  { slug: 'ho-tro-truc-tuyen', label: 'Hỗ trợ trực tuyến', title: 'Hình thức hỗ trợ trực tuyến',
    description: 'Các kênh hỗ trợ khách hàng của TRIP Đà Nẵng: hotline, Zalo, email, văn phòng, cùng thời gian làm việc và phản hồi.' },
];

module.exports = policies.map((p) => ({
  ...p,
  href: `/chinh-sach/${p.slug}`,
  content: fs.readFileSync(path.join(__dirname, 'policies', `${p.slug}.md`), 'utf8'),
}));
