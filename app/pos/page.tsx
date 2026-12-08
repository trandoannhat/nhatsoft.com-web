/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Printer,
  QrCode,
  PackageCheck,
  ShieldCheck,
  MonitorSmartphone,
  Coffee,
  Utensils,
  Store,
  HelpCircle,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import PosCtaButtons from "@/components/PosCtaButtons";

export const metadata: Metadata = {
  title:
    "NhatSoft POS – Phần mềm quản lý bán hàng cho Quán Cà phê, Trà sữa & Quán ăn",
  description:
    "Phần mềm bán hàng gọn nhẹ, có App Windows riêng, in hóa đơn nhiệt K80 tức thì, thanh toán VietQR tự động xác nhận và trừ kho nguyên liệu theo công thức.",
  alternates: {
    canonical: "https://nhatsoft.com/pos",
  },
};

const FEATURES = [
  {
    icon: Printer,
    title: "App Windows riêng & In bill K80 tức thì",
    desc: "Dùng mượt trên trình duyệt hoặc cài ứng dụng Windows độc lập. Kết nối trực tiếp máy in hóa đơn nhiệt 80mm (K80), bấm thanh toán là ra bill ngay không hiện hộp thoại rườm rà.",
  },
  {
    icon: QrCode,
    title: "Thanh toán VietQR tự động – Chặn bill giả",
    desc: "Mỗi đơn hàng tự sinh mã QR kèm đúng số tiền. Khách chuyển khoản xong, tiền vào tài khoản là màn hình tự báo đã thanh toán, không cần kiểm tra ảnh chụp màn hình.",
  },
  {
    icon: PackageCheck,
    title: "Trừ kho tự động theo công thức pha chế",
    desc: "Cài sẵn định lượng nguyên liệu một lần (sữa, trà, cà phê, topping...). Mỗi ly bán ra tự động khấu trừ tồn kho tương ứng, giúp chủ quán kiểm soát hao hụt hằng ngày.",
  },
  {
    icon: ShieldCheck,
    title: "Phân quyền chặt chẽ, chống thất thoát ca",
    desc: "Tách rõ quyền thu ngân, quản lý và chủ quán. Ẩn giá vốn và tổng doanh thu với nhân viên; mọi thao tác sửa đơn, hủy món đều lưu lịch sử để đối chiếu lúc giao ca.",
  },
  {
    icon: MonitorSmartphone,
    title: "Tích điểm khách quen & Màn hình phụ",
    desc: "Hỗ trợ tích điểm thành viên theo hạng khách hàng, đồng bộ trạng thái đơn sang màn hình pha chế / màn hình khách xem theo thời gian thực khi quán đông.",
  },
];

const MODELS = [
  {
    icon: Coffee,
    title: "Quán Cà phê, Trà sữa & Bánh mì",
    desc: "Lên đơn nhanh giờ cao điểm, in bill/tem gọn gàng và xác nhận chuyển khoản VietQR tự động cho mô hình ngồi lại lẫn mang đi (take-away).",
  },
  {
    icon: Utensils,
    title: "Quán ăn, Quán nhậu & Nhà hàng nhỏ",
    desc: "Quản lý bàn, theo dõi gọi thêm/hủy món rõ ràng và kiểm soát tồn kho nguyên vật liệu thực tế mỗi ngày.",
  },
  {
    icon: Store,
    title: "Cửa hàng bán lẻ & Hộ kinh doanh",
    desc: "Chuyển từ ghi sổ tay sang phần mềm gọn nhẹ, dễ dùng cho nhân viên mới, chi phí hợp lý và có hỗ trợ kỹ thuật sát sao.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Tư vấn & Dùng thử miễn phí",
    desc: "Đăng ký trực tiếp trên web hoặc nhắn Zalo để nhận tài khoản Demo trải nghiệm đầy đủ tính năng ngay trên máy tính hoặc điện thoại của bạn.",
  },
  {
    step: "02",
    title: "Cài đặt & Nạp sẵn thực đơn",
    desc: "Hỗ trợ cài đặt App Windows, kết nối máy in K80, chỉnh mẫu hóa đơn (logo, Wi-Fi) và nhập sẵn danh sách món ban đầu.",
  },
  {
    step: "03",
    title: "Đồng hành hỗ trợ 1-1",
    desc: "Hỗ trợ trực tiếp từ chính đội ngũ phát triển trong suốt quá trình vận hành, dễ dàng nâng cấp thêm phân hệ Kho hoặc đa chi nhánh.",
  },
];

const FAQS = [
  {
    q: "Quán có cần mua thêm máy móc đắt tiền không?",
    a: "Không cần. Bạn có thể tận dụng ngay máy tính Windows hoặc laptop sẵn có tại quán; nếu cần in hóa đơn chỉ cần gắn thêm máy in nhiệt K80 thông dụng.",
  },
  {
    q: "Chưa rành công nghệ có được hỗ trợ cài đặt không?",
    a: "Có. NhatSoft hỗ trợ cài đặt từ xa (Ultraview/AnyDesk) hoặc trực tiếp, cấu hình sẵn máy in và hướng dẫn nhân viên thao tác đến khi bán trơn tru.",
  },
  {
    q: "Có được dùng thử trước khi quyết định không?",
    a: "Hoàn toàn miễn phí. Bạn được cấp tài khoản dùng thử để tự lên đơn, test in bill K80 và quét VietQR thực tế trước khi triển khai chính thức.",
  },
];

export default function PosLandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 pt-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600/10 text-brand-600 text-xs font-bold uppercase tracking-wider mb-5">
              NhatSoft POS • Giải pháp bán hàng thực chiến
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Bán hàng nhanh tại quầy,{" "}
              <span className="text-brand-600">chặn đứng thất thoát</span> cho
              quán cà phê &amp; quán ăn
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Kết nối liền mạch từ <strong>Order &amp; In bill K80</strong> –{" "}
              <strong>VietQR tự động xác nhận</strong> –{" "}
              <strong>Trừ kho theo công thức</strong> –{" "}
              <strong>Báo cáo doanh thu theo ca</strong>. Nhân viên mới thao tác
              thành thạo chỉ sau 5 phút.
            </p>

            <PosCtaButtons variant="hero" />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Có App Desktop Windows
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Hỗ trợ cài đặt &amp; nạp menu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Dùng thử miễn phí 100%
              </span>
            </div>
          </div>

          <div className="mt-12 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-900/10 bg-slate-100">
            <img
              src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1280/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png"
              alt="Giao diện màn hình thu ngân NhatSoft POS"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* 2. TÍNH NĂNG CỐT LÕI */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Tập trung giải quyết 5 nỗi đau lớn nhất tại quầy thu ngân
            </h2>
            <p className="mt-3 text-slate-600">
              Không nhồi nhét tính năng phức tạp — mọi thao tác đều được tối ưu
              để quán chạy mượt ngay cả giờ cao điểm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-brand-600/40 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-600/10 text-brand-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HÌNH ẢNH THỰC TẾ: VIETQR & HÓA ĐƠN K80 */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Thanh toán VietQR tự động &amp; In hóa đơn K80 sắc nét
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Chấm dứt cảnh thu ngân phải chụp màn hình gửi chủ quán xác nhận
              tiền về mỗi lần khách chuyển khoản.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
              <div className="w-full flex justify-center bg-slate-50 rounded-xl p-4 mb-4">
                <img
                  src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_800/v1796010474/nhatdev_blog/ut1kgq07ygpwybimmx06.png"
                  alt="Màn hình thanh toán VietQR tự động"
                  loading="lazy"
                  decoding="async"
                  className="max-h-[380px] w-auto object-contain rounded-lg"
                />
              </div>
              <h3 className="font-bold text-slate-900">
                Mã VietQR động theo từng đơn hàng
              </h3>
              <p className="text-sm text-slate-600 text-center mt-1">
                Tự điền sẵn số tiền và nội dung chuyển khoản, tự động chốt đơn
                ngay khi tiền về tài khoản.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
              <div className="w-full flex justify-center bg-slate-50 rounded-xl p-4 mb-4">
                <img
                  src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_800/v1796010500/nhatdev_blog/ahdrygl1r7c1ueyorrww.png"
                  alt="Mẫu hóa đơn K80 in thực tế từ NhatSoft POS"
                  loading="lazy"
                  decoding="async"
                  className="max-h-[380px] w-auto object-contain rounded-lg"
                />
              </div>
              <h3 className="font-bold text-slate-900">
                Mẫu hóa đơn nhiệt 80mm (K80) chuẩn quán
              </h3>
              <p className="text-sm text-slate-600 text-center mt-1">
                Hiển thị rõ tên quán, Wi-Fi, danh sách món, giảm giá và mã QR
                thanh toán ngay trên bill.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MÔ HÌNH PHÙ HỢP */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Phù hợp với mô hình kinh doanh nào?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MODELS.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <Icon className="w-7 h-7 text-brand-600 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. QUY TRÌNH TRIỂN KHAI */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Triển khai nhanh gọn trong 3 bước
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              Hỗ trợ trực tiếp 1-1 từ đội ngũ kỹ thuật, không phải chờ tổng đài.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700"
              >
                <span className="text-3xl font-black text-blue-400">
                  {s.step}
                </span>
                <h3 className="text-lg font-bold mt-3 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CÂU HỎI THƯỜNG GẶP */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <HelpCircle className="w-6 h-6 text-brand-600" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Câu hỏi thường gặp
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white"
              >
                <h3 className="font-bold text-slate-900 text-base">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA CUỐI TRANG */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-brand-600 text-white p-8 sm:p-12 text-center shadow-xl shadow-blue-600/20">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sẵn sàng trải nghiệm NhatSoft POS cho quán của bạn?
          </h2>
          <p className="mt-3 text-blue-100 max-w-2xl mx-auto text-sm sm:text-base">
            Liên hệ ngay để nhận tài khoản Demo miễn phí, kiểm tra tương thích
            máy in K80 sẵn có và nhận báo giá triển khai tối ưu nhất.
          </p>

          <PosCtaButtons variant="footer" />

          <div className="mt-6 text-xs text-blue-100">
            Hoặc gửi yêu cầu qua Email:{" "}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="underline font-medium hover:text-white"
            >
              {CONTACT_INFO.email}
            </a>{" "}
            •{" "}
            <Link href="/" className="underline hover:text-white">
              Quay về trang chủ NhatSoft
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}