export interface PosVideoStep {
  id: string;
  duration: string;
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PosPricingPlan {
  id: string;
  name: string;
  badge: string;
  priceDisplay: string;
  periodDisplay: string;
  billingNote: string;
  description: string;
  isPopular?: boolean;
  ctaLabel: string;
  productLabelForLead: string;
  features: string[];
}

export interface PosFaqItem {
  q: string;
  a: string;
}

/**
 * KHI CO VIDEO DEMO 30-45s (YouTube link hoac file .mp4 tren Cloudinary),
 * chi can dan URL vao truong `videoUrl` ben duoi (VD: "https://www.youtube.com/watch?v=..." hoac "https://res.cloudinary.com/.../pos-demo.mp4").
 * Neu de trong "", giao dien tu dong hien thi Khung Trinh Chieu Tuong Tac 3 Buoc.
 */
export const POS_VIDEO_CONFIG = {
  videoUrl: "",
  posterUrl:
    "https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1280/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png",
  steps: [
    {
      id: "step-order",
      duration: "00:00 – 00:15",
      badge: "Bước 1 • Chọn món siêu tốc",
      title: "Chạm chọn món, size, mức đường/đá & ghi chú trong 3 giây",
      description:
        "Giao diện thu ngân tối ưu cho giờ cao điểm: phân nhóm món rõ ràng, tìm nhanh theo tên/mã, hỗ trợ cả bán mang đi (take-away) lẫn phục vụ tại bàn.",
      imageUrl:
        "https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1280/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png",
      imageAlt: "Giao diện chọn món trên màn hình thu ngân NhatSoft POS",
    },
    {
      id: "step-vietqr",
      duration: "00:15 – 00:30",
      badge: "Bước 2 • Quét VietQR động",
      title: "Sinh mã VietQR đúng số tiền, tiền về tự báo trên màn hình",
      description:
        "Khách quét mã tại quầy hoặc trên bill tạm. Ngay khi ngân hàng nhận tiền, hệ thống tự động xác nhận hoàn tất đơn — chặn đứng chiêu trò chỉnh sửa ảnh bill giả.",
      imageUrl:
        "https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_900/v1796010474/nhatdev_blog/ut1kgq07ygpwybimmx06.png",
      imageAlt: "Màn hình thanh toán VietQR tự động xác nhận trên NhatSoft POS",
    },
    {
      id: "step-bill",
      duration: "00:30 – 00:45",
      badge: "Bước 3 • Ra bill K80 & Trừ kho",
      title: "Phóng hóa đơn nhiệt K80 tức thì, bung két tiền & trừ kho tự động",
      description:
        "Không hiện hộp thoại in trình duyệt làm chậm tay thu ngân. Hóa đơn 80mm in sắc nét tên quán, mật khẩu Wi-Fi, chi tiết món và tự động khấu trừ định lượng nguyên liệu.",
      imageUrl:
        "https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_900/v1796010500/nhatdev_blog/ahdrygl1r7c1ueyorrww.png",
      imageAlt: "Mẫu hóa đơn nhiệt K80 in thực tế từ NhatSoft POS",
    },
  ] satisfies PosVideoStep[],
};

export const POS_HERO_METRICS = [
  {
    value: "< 1 giây",
    label: "In hóa đơn K80 tức thì",
    detail: "Qua Print Agent riêng, không hộp thoại chờ",
  },
  {
    value: "100% Tự động",
    label: "Đối soát tiền về VietQR",
    detail: "Chặn triệt để bill chuyển khoản giả",
  },
  {
    value: "Offline-First",
    label: "Đứt Wi-Fi vẫn bán mượt",
    detail: "Lưu đơn cục bộ, có mạng tự đồng bộ",
  },
] as const;

export const POS_PRICING_PLANS: PosPricingPlan[] = [
  {
    id: "starter",
    name: "Gói Khởi Đầu",
    badge: "Quán nhỏ & Take-away",
    priceDisplay: "99.000đ",
    periodDisplay: "/ tháng",
    billingNote: "Miễn phí cài đặt máy in K80 & nhập thực đơn ban đầu",
    description:
      "Phù hợp cho xe cà phê, quầy trà sữa mang đi, tiệm bánh mì hoặc cửa hàng nhỏ 1 quầy thu ngân cần bán nhanh – gọn – chuẩn tiền.",
    ctaLabel: "Dùng thử Gói Khởi Đầu",
    productLabelForLead: "NhatSoft POS – Gói Khởi Đầu (99k/tháng)",
    features: [
      "1 quầy thu ngân (Web + App Desktop Windows)",
      "Order nhanh & In hóa đơn nhiệt K80 không hộp thoại",
      "Tạo mã VietQR động điền sẵn đúng số tiền từng đơn",
      "Quản lý ca làm việc, sổ quỹ thu chi & báo cáo cuối ngày",
      "Bán hàng Offline-First ngay cả khi chập chờn Wi-Fi",
    ],
  },
  {
    id: "standard",
    name: "Gói Quán Tiêu Chuẩn",
    badge: "Phổ biến nhất cho F&B",
    priceDisplay: "169.000đ",
    periodDisplay: "/ tháng",
    billingNote: "Tối ưu cho quán Cà phê, Trà sữa & Quán ăn phục vụ tại bàn",
    description:
      "Trọn bộ quy trình khép kín từ gọi món tại bàn, pha chế, tự động báo tiền về VietQR đến trừ kho nguyên liệu theo công thức.",
    isPopular: true,
    ctaLabel: "Nhận Demo Gói Tiêu Chuẩn",
    productLabelForLead: "NhatSoft POS – Gói Quán Tiêu Chuẩn (169k/tháng)",
    features: [
      "Đầy đủ tính năng Gói Khởi Đầu + Quản lý sơ đồ bàn/khu vực",
      "VietQR tự động báo tiền về màn hình (chặn đứng bill giả)",
      "Trừ kho tự động theo định lượng công thức pha chế (BOM)",
      "Đồng bộ màn hình Bếp / Pha chế (KDS) & Mobile Order thời gian thực",
      "Phân quyền chặt 4 vị trí, lưu vết hủy món & ẩn doanh thu với nhân viên",
      "Tích điểm khách hàng thân thiết & hỗ trợ kỹ thuật trực tiếp 1-1",
    ],
  },
  {
    id: "enterprise",
    name: "Gói Chuỗi & Bản Riêng",
    badge: "Đa chi nhánh / Trọn đời",
    priceDisplay: "Theo quy mô",
    periodDisplay: "",
    billingNote: "Báo giá minh bạch một lần hoặc thuê bao theo cụm chi nhánh",
    description:
      "Dành cho chuỗi nhiều điểm bán, mô hình kết hợp Kho tổng FIFO hoặc chủ quán muốn cài bản độc lập / tùy biến theo nghiệp vụ riêng.",
    ctaLabel: "Nhận tư vấn & Báo giá riêng",
    productLabelForLead: "NhatSoft POS – Gói Chuỗi / Bản Riêng",
    features: [
      "Quản lý tập trung đa chi nhánh, thực đơn & bảng giá theo điểm bán",
      "Liên thông phân hệ Quản lý Kho chuyên sâu (nhập xuất tồn, giá vốn FIFO)",
      "Tùy chọn đóng gói Server riêng hoặc bản Windows Offline độc lập",
      "Thiết kế mẫu bill, tem nhãn & báo cáo đặc thù theo yêu cầu chủ quán",
      "Cam kết SLA & đồng hành trực tiếp từ kỹ sư trưởng NhatSoft",
    ],
  },
];

export const POS_TRANSPARENCY_COMMITMENTS = [
  "Dùng thử miễn phí 100% đầy đủ tính năng thực tế trước khi quyết định",
  "Miễn phí cài đặt từ xa (UltraViewer/AnyDesk), cấu hình máy in K80 & nạp sẵn Menu",
  "Không ép mua máy POS độc quyền — tận dụng ngay laptop/PC Windows sẵn có của quán",
] as const;

export const POS_FAQS: PosFaqItem[] = [
  {
    q: "Quán có cần mua máy POS cảm ứng đắt tiền mới dùng được không?",
    a: "Hoàn toàn không cần. Bạn có thể tận dụng ngay máy tính bàn hoặc laptop Windows sẵn có tại quầy, kết hợp với bất kỳ dòng máy in hóa đơn nhiệt 80mm (K80 USB hoặc LAN) phổ thông nào trên thị trường để tiết kiệm tối đa chi phí đầu tư ban đầu.",
  },
  {
    q: "Đang giờ cao điểm mà quán bị rớt mạng Wi-Fi thì có bán hàng và in bill được không?",
    a: "Vẫn bán và in hóa đơn K80 bình thường. Bản Desktop Windows của NhatSoft POS được thiết kế theo kiến trúc Offline-First: đơn hàng được lưu an toàn ngay trên máy thu ngân, máy in vẫn chạy qua mạng nội bộ/USB, và hệ thống tự động đồng bộ chống trùng đơn ngay khi có Internet trở lại.",
  },
  {
    q: "Tính năng chặn bill chuyển khoản giả qua VietQR hoạt động như thế nào?",
    a: "Mỗi đơn hàng tự sinh một mã VietQR động gắn đúng số tiền và mã tham chiếu đơn. Khi khách quét chuyển khoản thành công, cổng thanh toán đối soát tự động và báo xanh ngay trên màn hình thu ngân trong vài giây — tiền về thẳng tài khoản chủ quán, nhân viên không cần chụp ảnh màn hình gửi hỏi chủ quán nữa.",
  },
  {
    q: "Nhân viên mới hoặc người không rành máy tính học mất bao lâu?",
    a: "Chỉ khoảng 5 đến 10 phút làm quen. Giao diện thu ngân được tinh giản tối đa các nút thừa, chữ to rõ tiếng Việt. Đội ngũ NhatSoft trực tiếp cài đặt sẵn mẫu hóa đơn (logo, mật khẩu Wi-Fi), nhập sẵn danh sách món và hướng dẫn nhân viên thao tác thực tế đến khi bán trơn tru.",
  },
  {
    q: "Chi phí triển khai có phát sinh phí ẩn hay phí khởi tạo không?",
    a: "Không có phí ẩn. Bạn được cấp tài khoản dùng thử miễn phí để test lên đơn, in bill K80 và quét VietQR thật tại quán. Khi chính thức sử dụng chỉ thanh toán đúng gói đã chọn, miễn phí hoàn toàn khâu nạp menu ban đầu và hỗ trợ kết nối máy in.",
  },
];