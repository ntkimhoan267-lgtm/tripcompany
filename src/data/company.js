// Thông tin công ty — nguồn: [TRIP] BẢNG BÁO GIÁ DỊCH VỤ, tripdn.com, xác nhận của TRIP.
// Các giá trị liên hệ (hotline, Facebook...) có thể ghi đè trong Dashboard > Cài đặt.
module.exports = {
  // Ảnh hiện khi chia sẻ link lên Facebook/Zalo (có in giờ làm việc và hotline). Đổi ảnh thì tăng ?v= để các nơi này tải ảnh mới
  ogImage: '/img/og-image.jpg?v=2',
  brand: 'TRIP',
  legalName: 'Công ty TNHH Dịch thuật và Dịch vụ Du lịch TRIP',
  taxCode: '0402222965',
  slogan: 'Let Your Adventures Begin With Us',
  domain: 'tripdn.com',
  address: 'Phòng 406, Tầng 4, 35 Cao Thắng, Hải Châu, Đà Nẵng',
  mapQuery: '35 Cao Thắng, Hải Châu, Đà Nẵng',
  email: 'triptranslate.com@gmail.com',
  // Thông tin pháp lý hiện ở chân trang, theo giấy đăng ký doanh nghiệp và hồ sơ trên online.gov.vn
  legal: {
    address: 'Số 35 Cao Thắng, Phường Hải Châu, Thành phố Đà Nẵng, Việt Nam',
    registration: 'Đăng ký lần đầu ngày 30/01/2024, thay đổi lần thứ 2 ngày 09/04/2026 tại Phòng Doanh nghiệp và Đăng ký kinh doanh – Sở Tài chính Thành phố Đà Nẵng',
    phone: '0931918413',
    email: 'triptranslate.com@gmail.com',
    // Trang xác nhận của Bộ Công Thương dành riêng cho tripdn.com (logo ở chân trang dẫn tới đây)
    moitUrl: 'https://online.gov.vn/nen-tang/ee185ab6-0266-41ae-bdce-10e802083fa6',
  },
  hours: [
    { label: 'Thứ 2 – Thứ 6', value: '08:00 – 11:30, 13:30 – 17:00' },
    { label: 'Thứ 7', value: '08:00 – 11:30' },
  ],
  // Bản ngắn (đầu trang, chân trang, Liên hệ) và bản cho Google; giữ khớp với trang Hỗ trợ trực tuyến
  hoursShort: 'T2–T6 8:00–11:30, 13:30–17:00 · T7 8:00–11:30',
  openingHours: ['Mo-Fr 08:00-11:30', 'Mo-Fr 13:30-17:00', 'Sa 08:00-11:30'],
  facebook: 'https://www.facebook.com/tripdn.com2024/',
  // Gmail nhận thông báo khách mới & được chia sẻ Google Sheet. Danh sách thật nằm trong google-apps-script/Code.gs;
  // ở đây chỉ dùng để hiển thị và gửi thử bản tin.
  notifyEmails: ['ntkimhoan267@gmail.com', 'triptranslate.com@gmail.com'],
  // Số liệu thành tích (theo video giới thiệu chính thức của TRIP, đã được TRIP xác nhận)
  stats: [
    { value: 5, suffix: ' năm', label: 'Đồng hành cùng khách hàng' },
    { value: 10000, suffix: '+', label: 'Hồ sơ đã thực hiện', note: 'Giấc mơ xuất ngoại thành hiện thực' },
    { value: 98, suffix: '%', label: 'Tỉ lệ đậu visa' },
  ],
  hotlines: [
    { label: 'Visa & Tour', name: 'Phạm Minh Trí', phone: '0931918413' },
    { label: 'Dịch thuật', name: 'Phạm Trang', phone: '0768141862' },
  ],
  // Tư vấn viên theo mảng (hiển thị trên trang dịch vụ tương ứng)
  consultants: {
    visa: [
      { name: 'Phạm Minh Trí', phone: '0931918413' },
      { name: 'Lê Kim Ngọc Nhi', phone: '0886933786' },
      { name: 'Lâm Thị Yến Nhị', phone: '0971712254' },
    ],
    translation: [
      { name: 'Phạm Trang', phone: '0768141862' },
      { name: 'Lâm Thị Yến Nhị', phone: '0971712254' },
    ],
    passport: [{ name: 'Phan Sỹ Nhật Anh', phone: '0935182687' }],
    flight: [{ name: 'Lâm Thị Yến Nhị', phone: '0971712254' }],
    car: [
      { name: 'Phạm Minh Trí', phone: '0931918413' },
      { name: 'Phan Sỹ Nhật Anh', phone: '0935182687' },
    ],
    tour: [{ name: 'Phạm Minh Trí', phone: '0931918413' }],
    other: [{ name: 'Phạm Trang', phone: '0768141862' }],
  },
};
