import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Code2,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Zap,
  Smartphone,
  Box,
  Code,
  Users,
} from "lucide-react";

import { PRODUCTS } from "../../../data/products";
import { CONTACT_INFO } from "@/data/company";
import ProductVisualShowcase from "@/components/ProductVisualShowcase";
import ProductActionCard from "@/components/ProductActionCard";

const TechIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Server,
  Code2,
  Database,
  Layout,
  Smartphone,
  ShieldCheck,
  Zap,
  Code,
  Users,
};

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

  const ogImageUrl =
    project.visualShowcases && project.visualShowcases.length > 0
      ? `${baseUrl}${project.visualShowcases[0].imagePath}`
      : `${baseUrl}/opengraph-image.png`;

  return {
    title: project.title,
    description: project.desc,
    openGraph: {
      title: project.title,
      description: project.desc,
      type: "article",
      url: `${baseUrl}/products/${project.id}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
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
    <div className="bg-white text-slate-800 font-sans pb-24 w-full overflow-hidden text-[15px] pt-16">
      {/* 1. BREADCRUMB */}
      <div className="border-b border-slate-200 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Link
            href="/"
            className="hover:text-brand-600 transition-colors flex-shrink-0"
          >
            NhatSoft
          </Link>

          <span className="material-symbols-outlined text-[14px] text-slate-300 flex-shrink-0">
            chevron_right
          </span>

          <Link
            href="/#case-studies-section"
            className="hover:text-brand-600 transition-colors flex-shrink-0"
          >
            Dự án
          </Link>

          <span className="material-symbols-outlined text-[14px] text-slate-300 flex-shrink-0">
            chevron_right
          </span>

          <span className="text-brand-600 truncate font-bold">
            {project.title}
          </span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* 2. PROJECT HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 mb-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3 mb-6 font-mono">
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-brand-50 text-brand-700 border border-brand-200 uppercase tracking-wider">
                {categoryName}
              </span>

              <span className="text-[10px] text-slate-600 font-bold bg-slate-100 px-2.5 py-1 rounded border border-slate-200 uppercase tracking-wider">
                {project.version}
              </span>
            </div>

            <h1 className="text-3xl md:text-[42px] lg:text-[48px] font-extrabold text-slate-900 mb-5 leading-[1.15] tracking-tight">
              {project.title}
            </h1>

            <p className="text-[15.5px] text-slate-600 mb-8 leading-relaxed max-w-xl">
              {project.fullDescription}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Category
                </div>
                <div className="text-[13px] font-semibold text-slate-800">
                  {categoryName}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Version
                </div>
                <div className="text-[13px] font-semibold text-slate-800">
                  {project.version}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Updated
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
                className="inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-700 transition-all shadow-sm text-[14px] group"
              >
                <span className="material-symbols-outlined text-[18px]">
                  chat
                </span>
                Nhắn Zalo trao đổi ngay
                <span className="material-symbols-outlined text-[16px] opacity-70 group-hover:translate-x-0.5 transition-transform">
                  arrow_forward
                </span>
              </a>

              <Link
                href="/#case-studies-section"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all text-[14px]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  grid_view
                </span>
                Xem dự án khác
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative rounded-xl overflow-hidden shadow-md border border-slate-200 aspect-[4/3] sm:aspect-video bg-slate-50 flex items-center justify-center w-full group">
            {heroImage ? (
              <>
                <Image
                  src={heroImage}
                  alt={`${project.title} - Giao diện hệ thống`}
                  fill
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  priority
                />

                <div className="absolute inset-0 border border-slate-900/5 rounded-xl pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="px-2.5 py-1.5 rounded-md bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-mono">
                    PROJECT / {project.id}
                  </div>

                  <div className="px-2.5 py-1.5 rounded-md bg-white/90 backdrop-blur-sm text-slate-600 text-[10px] font-mono border border-white/50">
                    {project.version}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 opacity-50" />

                <div className="text-center p-6 relative z-10">
                  <div className="w-14 h-14 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center justify-center mx-auto mb-4">
                    <Box className="w-6 h-6 text-slate-400" />
                  </div>

                  <p className="text-slate-600 font-medium text-[14px]">
                    Giao diện hệ thống
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 3. VISUAL SHOWCASE */}
        <div className="mb-24">
          <ProductVisualShowcase product={project} />

          {project.id === "saas-core-engine" && (
            <section className="mt-20">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-600 font-semibold mb-2">
                APPLICATION DOMAINS // LĨNH VỰC ỨNG DỤNG
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Các bài toán có thể áp dụng
              </h2>

              <div className="flex flex-wrap gap-2.5 font-mono text-[12px]">
                {[
                  "ERP",
                  "CRM",
                  "HRM",
                  "Hotel Management",
                  "Workflow",
                  "E-Office",
                  "Asset Management",
                  "SaaS Platform",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded bg-slate-50 border border-slate-200 text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:bg-brand-50 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 4. TECHNICAL INFORMATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8 space-y-20">
            <section>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-600 font-semibold mb-2">
                TECHNOLOGY STACK // NGĂN XẾP CÔNG NGHỆ
              </div>

              <h2 className="text-[26px] font-extrabold text-slate-900 mb-6 tracking-tight">
                Nền tảng kỹ thuật
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {project.techStack.map((tech, idx) => {
                  const TechIcon = TechIconMap[tech.iconName] || Code2;

                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center gap-3 hover:border-brand-300 hover:shadow-sm transition-all"
                    >
                      <div className="p-2 rounded border border-slate-100 bg-slate-50 flex items-center justify-center">
                        <TechIcon className="w-4 h-4 text-slate-600" />
                      </div>

                      <span className="font-semibold text-slate-800 text-[13.5px] font-mono">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-600 font-semibold mb-2">
                FUNCTIONAL SCOPE // PHẠM VI CHỨC NĂNG
              </div>

              <h2 className="text-[26px] font-extrabold text-slate-900 mb-6 tracking-tight">
                Phạm vi chức năng
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[20px] text-brand-600 shrink-0 mt-0.5">
                      check_circle
                    </span>

                    <span className="text-slate-700 text-[14px] leading-relaxed">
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
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-600 font-semibold mb-2">
                PROJECT NOTES // GHI CHÚ DỰ ÁN
              </div>

              <h2 className="text-[26px] font-extrabold text-slate-900 mb-6 tracking-tight">
                Tổng quan triển khai
              </h2>

              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 md:p-8">
                <p className="text-[14.5px] text-slate-600 leading-relaxed">
                  Dự án được xây dựng theo hướng tập trung vào yêu cầu nghiệp vụ
                  thực tế, khả năng mở rộng và tính ổn định trong quá trình vận
                  hành. Kiến trúc và công nghệ có thể được điều chỉnh tùy theo
                  quy mô, môi trường triển khai và yêu cầu cụ thể của từng hệ
                  thống.
                </p>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <ProductActionCard
              productId={project.id}
              productName={project.title}
              categoryName={categoryName}
              version={project.version}
              lastUpdate={project.lastUpdate}
              techStack={project.techStack.map((t) => t.name)}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}