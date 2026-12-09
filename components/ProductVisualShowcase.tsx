import Image from "next/image";
import { Product } from "@/data/products";
import {
  BarChart3,
  CalendarCheck2,
  CalendarDays,
  Clock,
  CloudCog,
  Code2,
  Compass,
  CreditCard,
  Gauge,
  GitBranch,
  Laptop,
  Layers,
  LayoutDashboard,
  LineChart,
  MonitorSmartphone,
  Network,
  PackageCheck,
  ReceiptText,
  Server,
  ShieldCheck,
  Table2,
  Terminal,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

interface ProductVisualShowcaseProps {
  product: Product;
}

const SHOWCASE_ICON_MAP: Record<string, LucideIcon> = {
  Dashboard: LayoutDashboard,
  LayoutDashboard: LayoutDashboard,
  Assessment: BarChart3,
  BarChart3: BarChart3,
  TrendingUp: TrendingUp,
  Analytics: LineChart,
  LineChart: LineChart,
  TableChart: Table2,
  Table2: Table2,
  CalendarMonth: CalendarDays,
  CalendarDays: CalendarDays,
  EventAvailable: CalendarCheck2,
  Schedule: Clock,
  AccountTree: GitBranch,
  Hub: Network,
  Dns: Server,
  Architecture: Compass,
  Security: ShieldCheck,
  ShieldCheck: ShieldCheck,
  Speed: Gauge,
  Code: Code2,
  Code2: Code2,
  Terminal: Terminal,
  Laptop: Laptop,
  Devices: MonitorSmartphone,
  CloudDone: CloudCog,
  Payments: CreditCard,
  ReceiptLong: ReceiptText,
  Inventory: PackageCheck,
  Inventory2: PackageCheck,
  People: Users,
  Groups: Users,
  Users: Users,
  Layers: Layers,
};

export default function ProductVisualShowcase({
  product,
}: ProductVisualShowcaseProps) {
  const showcases = product.visualShowcases;

  if (!showcases || showcases.length === 0) return null;

  return (
    <section className="mt-12 border-t border-slate-200/90 bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="text-center">
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
            PROJECT SHOWCASE // HÌNH ẢNH HỆ THỐNG
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
            Giao diện &amp; chức năng tiêu biểu
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Một số màn hình và phân hệ được xây dựng trong quá trình phát triển
            hệ thống, thể hiện cách tổ chức giao diện và xử lý nghiệp vụ thực
            tế.
          </p>
        </div>

        {showcases.map((showcase, index) => {
          const isEven = index % 2 === 0;
          const LucideIconComponent =
            SHOWCASE_ICON_MAP[showcase.icon] || Layers;

          return (
            <div
              key={`${product.id}-${index}`}
              className="group grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
            >
              <div
                className={`relative ${isEven ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                  <Image
                    src={showcase.imagePath}
                    alt={`${showcase.title} - ${product.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    priority={index === 0}
                  />

                  <div className="pointer-events-none absolute inset-0 rounded-2xl border border-slate-900/5" />

                  <div className="absolute bottom-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-white backdrop-blur-sm">
                    SCREEN {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>

              <div
                className={`space-y-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 rounded-xl border border-brand-100 bg-brand-50 p-2.5 shadow-2xs">
                    <LucideIconComponent className="h-6 w-6 text-brand-600" />
                  </div>

                  <div>
                    <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      FEATURE / MODULE
                    </div>

                    <h3 className="text-[22px] font-bold tracking-tight text-slate-950">
                      {showcase.title}
                    </h3>
                  </div>
                </div>

                <p className="max-w-xl text-[15px] leading-relaxed text-slate-600">
                  {showcase.desc}
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Production Architecture
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}