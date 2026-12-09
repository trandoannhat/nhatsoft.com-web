import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronRight,
  Code,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Layout,
  LayoutGrid,
  MessageCircle,
  Server,
  ShieldCheck,
  Smartphone,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { PRODUCTS } from "@/data/products";
import { CONTACT_INFO } from "@/data/company";
import ProductVisualShowcase from "@/components/ProductVisualShowcase";
import ProductActionCard from "@/components/ProductActionCard";

const TechIconMap: Record<string, LucideIcon> = {
  Server,
  Code2,
  Database,
  Layout,
  Smartphone,
  ShieldCheck,
  Zap,
  Code,
  Users,
  DotNet: Cpu,
  NextJs: Layers,
  React: Layers,
  Docker: Box,
  WordPress: Globe,
};

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = PRODUCTS.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return {
      title: "Dự án không tồn tại",
    };
  }

  const baseUrl = "https://nhatsoft.com";
  const canonicalUrl = `${baseUrl}/products/${project.id}`;

  const ogImageUrl =
    project.visualShowcases && project.visualShowcases.length > 0
      ? `${baseUrl}${project.visualShowcases[0].imagePath}`
      : `${baseUrl}/opengraph-image.png`;

  return {
    title: project.title,
    description: project.desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | NhatSoft`,
      description: project.desc,
      type: "article",
      locale: "vi_VN",
      siteName: "NhatSoft",
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | NhatSoft`,
      description: project.desc,
      images: [ogImageUrl],
    },
  };
}

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const project = PRODUCTS.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  const heroImage =
    project.visualShowcases && project.visualShowcases.length >= 3
      ? project.visualShowcases[2].imagePath
      : project.visualShowcases && project.visualShowcases.length > 0
        ? project.visualShowcases[0].imagePath
        : null;

  const categoryName =
    project.categoryId === "webapp"
      ? "Hệ thống Web"
      : project.categoryId === "platform"
        ? "Nền tảng & API"
        : project.categoryId === "prototype"
          ? "Nghiên cứu & Prototype"
          : project.categoryId === "development"
            ? "Phát triển phần mềm"
            : "Technical Showcase";

  return (
    <div className="w-full overflow-hidden bg-white pt-16 pb-24 font-sans text-[15px] text-slate-800">
      {/* 1. BREADCRUMB */}
      <div className="border-b border-slate-200 bg-slate-50/80">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap text-slate-500 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden">
          <Link
            href="/"
            className="shrink-0 transition-colors hover:text-brand-600"
          >
            NhatSoft
          </Link>

          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />

          <Link
            href="/#case-studies-section"
            className="shrink-0 transition-colors hover:text-brand-600"
          >
            Dự án &amp; Giải pháp
          </Link>

          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />

          <span className="truncate font-bold text-brand-600">
            {project.title}
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* 2. PROJECT HERO */}
        <div className="mb-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex flex-wrap items-center gap-2.5 font-mono">
              <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
                {categoryName}
              </span>

              <span className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                {project.version}
              </span>
            </div>

            <h1 className="mb-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-950 md:text-[40px] lg:text-[44px]">
              {project.title}
            </h1>

            <p className="mb-8 max-w-xl text-[15.5px] leading-relaxed text-slate-600">
              {project.fullDescription}
            </p>

            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Phân nhóm
                </div>
                <div className="text-[13px] font-semibold text-slate-800">
                  {categoryName}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Mô hình
                </div>
                <div className="text-[13px] font-semibold text-slate-800">
                  {project.version}
                </div>
              </div>

              <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:col-span-1">
                <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Cập nhật
                </div>
                <div className="text-[13px] font-semibold text-slate-800">
                  {project.lastUpdate}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-[14px] font-semibold text-white shadow-xs transition-all hover:bg-brand-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Nhắn Zalo trao đổi ngay</span>
                <ArrowRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5" />
              </a>

              <Link
                href="/#case-studies-section"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[14px] font-semibold text-slate-700 transition-all hover:border-brand-600 hover:text-brand-600"
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Xem giải pháp khác</span>
              </Link>
            </div>
          </div>

          <div className="group relative order-1 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-md sm:aspect-video lg:order-2">
            {heroImage ? (
              <>
                <Image
                  src={heroImage}
                  alt={`${project.title} - Giao diện hệ thống`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  priority
                />

                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-slate-900/5" />

                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between">
                  <div className="rounded-md bg-slate-900/80 px-2.5 py-1.5 font-mono text-[10px] text-white backdrop-blur-sm">
                    SYSTEM / {project.id}
                  </div>

                  <div className="rounded-md border border-white/50 bg-white/90 px-2.5 py-1.5 font-mono text-[10px] text-slate-700 backdrop-blur-sm">
                    {project.version}
                  </div>
                </div>
              </>
            ) : (
              <div className="relative z-10 p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-xs">
                  <Box className="h-6 w-6 text-slate-400" />
                </div>
                <p className="text-[14px] font-medium text-slate-600">
                  Giao diện hệ thống
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 3. VISUAL SHOWCASE */}
        <div className="mb-20">
          <ProductVisualShowcase product={project} />

          {project.id === "saas-core-engine" && (
            <section className="mt-16">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
                APPLICATION DOMAINS // LĨNH VỰC ỨNG DỤNG
              </div>

              <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-slate-950">
                Các bài toán có thể triển khai trên nền tảng lõi
              </h2>

              <div className="flex flex-wrap gap-2.5 font-mono text-[12px]">
                {[
                  "POS F&B Multi-Branch",
                  "Inventory & FIFO Warehouse",
                  "CRM & Lead Automation",
                  "HRM & Attendance",
                  "Resident Management",
                  "Workflow & E-Office",
                  "Multi-Tenant SaaS",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 4. TECHNICAL INFORMATION & STICKY ACTION CARD */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-8">
            <section>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
                TECHNOLOGY STACK // NGĂN XẾP CÔNG NGHỆ
              </div>

              <h2 className="mb-6 text-[26px] font-extrabold tracking-tight text-slate-950">
                Nền tảng kỹ thuật
              </h2>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {project.techStack.map((tech) => {
                  const TechIcon = TechIconMap[tech.iconName] || Code2;

                  return (
                    <div
                      key={tech.name}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-brand-300 hover:shadow-xs"
                    >
                      <div className="flex items-center justify-center rounded-lg border border-brand-100 bg-brand-50 p-2">
                        <TechIcon className="h-4 w-4 text-brand-600" />
                      </div>

                      <span className="font-mono text-[13.5px] font-semibold text-slate-800">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
                FUNCTIONAL SCOPE // PHẠM VI CHỨC NĂNG
              </div>

              <h2 className="mb-6 text-[26px] font-extrabold tracking-tight text-slate-950">
                Phạm vi chức năng đáp ứng
              </h2>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />

                    <span className="text-[14px] leading-relaxed text-slate-700">
                      {feature.replace(
                        /[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD10-\uDDFF]/g,
                        "",
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
                DEPLOYMENT // TRIỂN KHAI &amp; MỞ RỘNG
              </div>

              <h2 className="mb-5 text-[26px] font-extrabold tracking-tight text-slate-950">
                Linh hoạt mô hình vận hành
              </h2>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 md:p-7">
                <p className="text-[14.5px] leading-relaxed text-slate-600">
                  Hệ thống được thiết kế theo kiến trúc Modular Monolith rõ
                  ràng, cho phép triển khai nhanh dưới dạng Cloud SaaS đa chi
                  nhánh hoặc đóng gói bản cài đặt độc lập (On-Premise / Windows
                  Offline) tùy theo quy mô và yêu cầu bảo mật dữ liệu của từng
                  đơn vị.
                </p>
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <ProductActionCard
              productId={project.id}
              productName={project.title}
              categoryName={categoryName}
              version={project.version}
              lastUpdate={project.lastUpdate}
              techStack={project.techStack.map((t) => t.name)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}