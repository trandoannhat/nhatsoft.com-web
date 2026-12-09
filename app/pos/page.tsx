/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Coffee,
  HelpCircle,
  MonitorSmartphone,
  PackageCheck,
  Printer,
  QrCode,
  ShieldCheck,
  Store,
  Utensils,
  WifiOff,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import { POS_FAQS, POS_HERO_METRICS } from "@/data/pos";
import PosCtaButtons from "@/components/PosCtaButtons";
import PosVideoShowcase from "@/components/pos/PosVideoShowcase";
import PosPricingGrid from "@/components/pos/PosPricingGrid";

const POS_CANONICAL_URL = "https://nhatsoft.com/pos";
const POS_OG_IMAGE =
  "https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1200,h_630,c_fill,g_north/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png";

export const metadata: Metadata = {
  title: {
    absolute:
      "NhatSoft POS – Phần mềm quản lý bán hàng Cà phê, Trà sữa & Quán ăn",
  },
  description:
    "Phần mềm bán hàng F&B gọn nhẹ, có App Windows Offline-First, in hóa đơn nhiệt K80 tức thì, thanh toán VietQR tự động xác nhận chặn bill giả và trừ kho nguyên liệu theo công thức.",
  alternates: {
    canonical: POS_CANONICAL_URL,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: POS_CANONICAL_URL,
    siteName: "NhatSoft",
    title:
      "NhatSoft POS – Phần mềm bán hàng Quán Cà phê, Trà sữa & Quán ăn",
    description:
      "In bill K80 tức thì không hộp thoại, VietQR tự động báo tiền về chặn bill giả, trừ kho theo định lượng. Dùng thử miễn phí 100%.",
    images: [
      {
        url: POS_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Giao diện thu ngân thực tế NhatSoft POS F&B",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "NhatSoft POS – Phần mềm bán hàng Quán Cà phê, Trà sữa & Quán ăn",
    description:
      "In bill K80 tức thì, VietQR tự động xác nhận tiền về, trừ kho theo định lượng pha chế.",
    images: [POS_OG_IMAGE],
  },
};

const FEATURES = [
  {
    icon: Printer,
    title: "App Windows riêng & In bill K80 tức thì",
    desc: "Chạy mượt trên trình duyệt hoặc cài ứng dụng Windows độc lập. Kết nối thẳng máy in nhiệt 80mm (K80) & két tiền — bấm thanh toán là ra bill ngay, không vướng hộp thoại in.",
  },
  {
    icon: QrCode,
    title: "VietQR động tự xác nhận – Chặn bill giả",
    desc: "Mỗi đơn hàng tự sinh mã QR đúng số tiền. Khách chuyển khoản xong, tiền vào tài khoản là màn hình thu ngân tự báo thành công, không cần chụp ảnh gửi chủ quán kiểm tra.",
  },
  {
    icon: WifiOff,
    title: "Bán hàng Offline-First khi đứt Wi-Fi",
    desc: "Rớt mạng Internet giờ cao điểm vẫn lên đơn, tính tiền và in hóa đơn K80 bình thường tại quầy. Có mạng trở lại hệ thống tự động đồng bộ an toàn, chống trùng đơn.",
  },
  {
    icon: PackageCheck,
    title: "Trừ kho tự động theo định lượng pha chế",
    desc: "Cài sẵn công thức nguyên liệu một lần (cà phê, sữa tươi, trà, trân châu...). Mỗi ly bán ra tự động khấu trừ tồn kho tương ứng, cảnh báo sớm mặt hàng sắp cạn.",
  },
  {
    icon: MonitorSmartphone,
    title: "Đồng bộ Bếp / Pha chế (KDS) & Gọi món",
    desc: "Nhân viên bấm order trên điện thoại hoặc tại quầy, món đẩy xuống màn hình pha chế theo thời gian thực và tích điểm hội viên tự động cho khách quen.",
  },
  {
    icon: ShieldCheck,
    title: "Phân quyền chặt theo ca, chống thất thoát",
    desc: "Tách bạch quyền Chủ quán, Quản lý, Thu ngân và Pha chế. Ẩn giá vốn & tổng doanh thu với nhân viên; lưu vết mọi thao tác hủy món, giảm giá để đối chiếu khi giao ca.",
  },
];

const MODELS = [
  {
    icon: Coffee,
    title: "Quán Cà phê, Trà sữa & Bánh mì",
    desc: "Lên đơn nhanh khung giờ cao điểm sáng – trưa, chọn mức đường/đá/topping trực quan và tự động xác nhận VietQR cho cả khách ngồi lại lẫn mang đi.",
  },
  {
    icon: Utensils,
    title: "Quán ăn, Điểm tâm & Nhà hàng nhỏ",
    desc: "Quản lý sơ đồ bàn trực quan, theo dõi gọi thêm món, chuyển/gộp bàn rõ ràng và kiểm soát hao hụt nguyên liệu bếp mỗi ngày.",
  },
  {
    icon: Store,
    title: "Cửa hàng bán lẻ & Hộ kinh doanh",
    desc: "Chuyển từ ghi sổ tay sang phần mềm gọn nhẹ, nhân viên mới học 5 phút là bán được ngay, chi phí minh bạch và có kỹ thuật đồng hành sát sao.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Nhận tài khoản Dùng thử 0đ",
    desc: "Đăng ký trên web hoặc nhắn Zalo 0937 120 121 để nhận ngay tài khoản trải nghiệm đầy đủ tính năng trên chính máy tính và điện thoại của bạn.",
  },
  {
    step: "02",
    title: "Cài đặt máy in & Nạp sẵn Menu",
    desc: "Kỹ thuật NhatSoft hỗ trợ từ xa (UltraViewer/AnyDesk) hoặc tận nơi: cài App Windows, kết nối máy in K80, chèn logo/Wi-Fi lên bill và nhập sẵn thực đơn.",
  },
  {
    step: "03",
    title: "Đồng hành trực tiếp 1-1 lâu dài",
    desc: "Làm việc trực tiếp với đội ngũ kỹ sư phát triển sản phẩm — không phải chờ tổng đài tự động, dễ dàng mở rộng thêm Kho hoặc chi nhánh mới khi quán lớn mạnh.",
  },
];

export default function PosLandingPage() {
  const posJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "NhatSoft POS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows 10, Windows 11, Web Browser",
        url: POS_CANONICAL_URL,
        image: POS_OG_IMAGE,
        description:
          "Phần mềm quản lý bán hàng F&B cho quán cà phê, trà sữa, quán ăn: in hóa đơn K80 tức thì, tự động xác nhận VietQR, bán hàng Offline-First và trừ kho theo định lượng.",
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "99000",
          highPrice: "169000",
          priceCurrency: "VND",
          offerCount: "3",
          description:
            "Dùng thử miễn phí 100%, miễn phí cài đặt máy in K80 và nạp sẵn thực đơn ban đầu.",
        },
        provider: {
          "@type": "Organization",
          name: "NhatSoft",
          url: "https://nhatsoft.com",
          telephone: `+84${CONTACT_INFO.hotlineRaw.replace(/^0/, "")}`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: POS_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ NhatSoft",
            item: "https://nhatsoft.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "NhatSoft POS",
            item: POS_CANONICAL_URL,
          },
        ],
      },
    ],
  };

  const safePosJsonLd = JSON.stringify(posJsonLd).replace(/</g, "\\u003c");

  return (
    <div className="min-h-screen bg-white pt-16 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safePosJsonLd }}
      />

      {/* 1. HERO SECTION + DESKTOP APP FRAME */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-brand-50/60 via-white to-white blueprint-grid hero-glow-light">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-brand-700 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>NhatSoft POS • Phần mềm bán hàng F&amp;B thực chiến</span>
            </div>

            <h1 className="text-3xl leading-[1.14] font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[50px]">
              Bán hàng nhanh tại quầy,{" "}
              <span className="text-brand-600">chặn đứng thất thoát</span> cho
              quán Cà phê &amp; Quán ăn
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Kết nối liền mạch từ <strong>Order &amp; In bill K80 tức thì</strong>{" "}
              – <strong>VietQR tự động báo tiền về</strong> –{" "}
              <strong>Trừ kho theo công thức</strong> –{" "}
              <strong>Bán mượt cả khi mất Wi-Fi</strong>. Nhân viên mới thao tác
              thành thạo chỉ sau 5 phút.
            </p>

            <PosCtaButtons variant="hero" />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Có App Desktop Windows riêng
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Miễn phí cài máy in &amp; nạp Menu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Dùng thử miễn phí 100%
              </span>
            </div>
          </div>

          {/* Khung cửa sổ ứng dụng thu ngân thực tế */}
          <div className="mx-auto mt-11 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-900 px-4 py-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-2 font-mono text-[11px] font-semibold text-white">
                    NhatSoft POS Desktop • Màn hình Thu ngân Quầy
                  </span>
                </div>
                <div className="hidden items-center gap-3 font-mono text-[11px] sm:flex">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Máy in K80: Sẵn sàng
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="text-blue-300">VietQR Auto: Bật</span>
                </div>
              </div>

              <div className="bg-slate-100">
                <img
                  src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1280/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png"
                  alt="Giao diện màn hình thu ngân NhatSoft POS thực tế"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            </div>

            {/* 3 Chỉ số vận hành thực địa */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {POS_HERO_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs"
                >
                  <div className="font-mono text-xl font-extrabold text-brand-600">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900">
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. BẰNG CHỨNG VẬN HÀNH THỰC TẾ (SOCIAL PROOF) */}
      <section className="border-b border-slate-200/80 bg-slate-50/80 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="mt-1 flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 sm:mt-0" />
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
              <strong className="font-bold text-slate-950">
                Đã kiểm chứng vận hành thực tế giờ cao điểm:
              </strong>{" "}
              Triển khai tại{" "}
              <span className="font-semibold text-slate-900">
                Cà phê &amp; Bánh mì Từ Quân (Cao Thắng, TP.HCM)
              </span>{" "}
              cùng các mô hình quán cà phê, trà sữa &amp; điểm tâm cần tốc độ ra
              bill nhanh, ổn định.
            </p>
          </div>

          <a
            href="https://nhatdev.top/bai-viet/nhatsoft-pos-phan-mem-quan-ly-ban-hang-tich-hop-kho-thanh-toan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline"
          >
            <span>Đọc bài phân tích vận hành trên NhatDev</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* 3. TÍNH NĂNG CỐT LÕI (6 Ô CÂN ĐỐI 3x2) */}
      <section id="tinh-nang" className="scroll-mt-20 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="mb-2 inline-block font-mono text-xs font-bold uppercase tracking-wider text-brand-600">
              Giải quyết đúng nỗi đau chủ quán
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              6 chốt chặn giúp quầy thu ngân chạy mượt và không thất thoát
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Không nhồi nhét menu rườm rà — tập trung tối đa vào tốc độ phục vụ
              khách, chính xác tiền bạc và kiểm soát nguyên vật liệu.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:border-brand-300 hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HÌNH ẢNH THỰC TẾ: VIETQR ĐỘNG -> HÓA ĐƠN K80 */}
      <section
        id="vietqr-hoa-don"
        className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-2 inline-block font-mono text-xs font-bold uppercase tracking-wider text-brand-600">
              Hình ảnh vận hành thực tế
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Thanh toán VietQR tự động &amp; Hóa đơn nhiệt K80 sắc nét
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Chấm dứt hoàn toàn cảnh thu ngân phải dùng điện thoại cá nhân chụp
              lại màn hình chuyển khoản của khách để gửi chủ quán đối chiếu.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:items-stretch">
            {/* Thẻ 1: VietQR */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-700">
                    Bước 01 • Quét mã tại quầy
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-600">
                    Tự điền số tiền
                  </span>
                </div>

                <div className="mb-5 flex min-h-[340px] w-full items-center justify-center rounded-xl border border-slate-100 bg-slate-50/90 p-4">
                  <img
                    src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_800/v1796010474/nhatdev_blog/ut1kgq07ygpwybimmx06.png"
                    alt="Màn hình thanh toán VietQR tự động trên NhatSoft POS"
                    loading="lazy"
                    decoding="async"
                    className="max-h-[360px] w-auto rounded-lg object-contain shadow-xs"
                  />
                </div>

                <h3 className="text-lg font-bold text-slate-950">
                  Mã VietQR động theo từng đơn hàng
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Khách mở bất kỳ ứng dụng ngân hàng nào quét là hiện sẵn số tiền
                  và mã đơn. Tiền về tài khoản chủ quán, màn hình thu ngân tự báo
                  hoàn tất tức thì.
                </p>
              </div>
            </div>

            {/* Thẻ 2: Bill K80 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-700">
                    Bước 02 • Chốt đơn &amp; In nhiệt
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-600">
                    Khổ 80mm (K80)
                  </span>
                </div>

                <div className="mb-5 flex min-h-[340px] w-full items-center justify-center rounded-xl border border-slate-100 bg-slate-50/90 p-4">
                  <img
                    src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_800/v1796010500/nhatdev_blog/ahdrygl1r7c1ueyorrww.png"
                    alt="Mẫu hóa đơn K80 in thực tế từ phần mềm NhatSoft POS"
                    loading="lazy"
                    decoding="async"
                    className="max-h-[360px] w-auto rounded-lg object-contain shadow-xs"
                  />
                </div>

                <h3 className="text-lg font-bold text-slate-950">
                  Mẫu hóa đơn K80 chuyên nghiệp, rõ ràng
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Bố cục tiếng Việt sắc nét: đầy đủ tên quán, địa chỉ, mật khẩu
                  Wi-Fi, chi tiết món/chiết khấu và hỗ trợ in mã QR thanh toán
                  ngay trên phiếu tạm tính.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KHUNG VIDEO DEMO / TRÌNH CHIẾU TƯƠNG TÁC 45s */}
      <PosVideoShowcase />

      {/* 6. BẢNG GÓI & CHI PHÍ TRIỂN KHAI MINH BẠCH */}
      <PosPricingGrid />

      {/* 7. MÔ HÌNH PHÙ HỢP & QUY TRÌNH TRIỂN KHAI 3 BƯỚC */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Thiết kế tối ưu cho các mô hình bán hàng thực tế
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MODELS.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-2xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-slate-950">
                      {m.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {m.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quy trình 3 bước */}
          <div className="rounded-3xl bg-slate-900 p-7 text-white sm:p-10 lg:p-12">
            <div className="mb-10 max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400">
                Triển khai gọn trong ngày
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Bắt đầu bán hàng trơn tru chỉ với 3 bước đơn giản
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Hỗ trợ trực tiếp 1-1 từ đội ngũ kỹ sư phát triển, không qua trung
                gian hay tổng đài chờ đợi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-slate-800 bg-slate-800/70 p-6"
                >
                  <span className="font-mono text-3xl font-extrabold text-blue-400">
                    {s.step}
                  </span>
                  <h3 className="mt-3 mb-2 text-lg font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CÂU HỎI THƯỜNG GẶP (ACCORDION ĐÓNG/MỞ MƯỢT) */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-2.5">
            <HelpCircle className="h-6 w-6 text-brand-600" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Câu hỏi thường gặp khi triển khai cho quán
            </h2>
          </div>

          <div className="space-y-3.5">
            {POS_FAQS.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition-colors open:border-brand-200 sm:px-6 sm:py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-slate-950">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-brand-600" />
                </summary>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA CHỐT ĐƠN CUỐI TRANG */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-8 text-center text-white shadow-xl shadow-brand-900/20 sm:p-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Sẵn sàng trải nghiệm NhatSoft POS cho quán của bạn?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brand-100 sm:text-base">
            Nhận ngay tài khoản dùng thử miễn phí, kiểm tra tương thích với máy
            in K80 sẵn có tại quầy và được kỹ thuật hỗ trợ nạp sẵn thực đơn.
          </p>

          <PosCtaButtons variant="footer" />

          <div className="mt-6 text-xs text-brand-100">
            Hotline / Zalo hỗ trợ trực tiếp:{" "}
            <a
              href={CONTACT_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-bold text-white underline"
            >
              {CONTACT_INFO.hotlineDisplay}
            </a>{" "}
            • Email:{" "}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-medium underline hover:text-white"
            >
              {CONTACT_INFO.email}
            </a>{" "}
            •{" "}
            <Link href="/" className="underline hover:text-white">
              Trang chủ NhatSoft
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}