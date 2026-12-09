/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Building2,
  CheckCircle2,
  CloudCog,
  Layers,
  LayoutGrid,
  Mail,
  MessageCircle,
  Network,
  PackageCheck,
  PhoneCall,
  Printer,
  Server,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

import { PRODUCTS } from "@/data/products";
import {
  COMPANY_STATS,
  CONTACT_INFO,
  SERVICES,
  WORKFLOW_STEPS,
} from "@/data/company";
import ConsultationModal, {
  type LeadProductCode,
} from "@/components/ConsultationModal";

const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  corporate_fare: Building2,
  cloud_sync: CloudCog,
  terminal: Terminal,
  integration_instructions: Blocks,
};

export default function NhatSoftProductHome() {
  const [modalState, setModalState] = useState<{
    open: boolean;
    code?: LeadProductCode;
    name?: string;
  }>({ open: false });

  const openConsultation = (code?: LeadProductCode, name?: string) => {
    setModalState({ open: true, code, name });
  };

  const closeConsultation = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  const flagshipProjects = PRODUCTS.filter(
    (project) => project.visualShowcases && project.visualShowcases.length > 0,
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white pt-16 font-sans text-[15px] leading-relaxed text-slate-800">
      {/* ======================================================
          1. HERO SECTION
      ====================================================== */}
      <section className="relative w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-brand-50/60 via-white to-white blueprint-grid hero-glow-light">
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-18 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Hero Left */}
            <div className="z-10 flex flex-col items-start text-left lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-brand-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>NHATSOFT • SẢN PHẨM SAAS &amp; PHÁT TRIỂN PHẦN MỀM</span>
              </div>

              <h1 className="mb-5 font-sans text-[36px] leading-[1.13] font-extrabold tracking-[-0.03em] text-slate-950 sm:text-[46px] lg:text-[52px]">
                Phần mềm thực chiến
                <br />
                <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
                  cho vận hành &amp; tăng trưởng.
                </span>
              </h1>

              <p className="mb-8 max-w-xl text-[16px] leading-relaxed text-slate-600">
                Cung cấp các sản phẩm phần mềm đóng gói sẵn đang vận hành thực
                tế (<strong>NhatSoft POS F&amp;B</strong>,{" "}
                <strong>Quản lý Kho Offline/Cloud</strong>) và phát triển hệ
                thống Web, nền tảng doanh nghiệp theo yêu cầu riêng.
              </p>

              <div className="mb-9 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                <Link
                  href="/pos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm shadow-brand-600/20 transition-all hover:bg-brand-700 sm:w-auto"
                >
                  <Printer className="h-4 w-4" />
                  <span>Khám phá NhatSoft POS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-[15px] font-semibold text-slate-800 shadow-2xs transition-all hover:border-brand-600 hover:text-brand-600 sm:w-auto"
                >
                  <span>Tư vấn dự án riêng</span>
                </button>
              </div>

              {/* Technical Highlights */}
              <div className="grid w-full grid-cols-3 gap-4 border-t border-slate-200/90 pt-5 font-mono text-[12px]">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Backend Core
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-800">
                    .NET 8 / Web API
                  </div>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Client &amp; Desktop
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-800">
                    React / Next.js / Electron
                  </div>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Data &amp; Sync
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-800">
                    PostgreSQL / Offline
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right: Ecosystem Architecture Panel */}
            <div className="relative w-full lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 font-sans text-slate-800 shadow-xl shadow-slate-900/5">
                <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-50 opacity-70 blur-3xl" />

                {/* Window Header */}
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5 font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-1 font-semibold text-slate-600">
                      nhatsoft // production-ecosystem
                    </span>
                  </div>

                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    ONLINE
                  </span>
                </div>

                {/* Stack Pillars */}
                <div className="mb-4 grid grid-cols-3 gap-3 font-mono">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Backend
                    </div>
                    <div className="mt-0.5 text-[17px] font-extrabold text-slate-950">
                      .NET 8
                    </div>
                    <div className="mt-1 text-[10.5px] text-slate-500">
                      Modular Monolith
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Frontend
                    </div>
                    <div className="mt-0.5 text-[17px] font-extrabold text-slate-950">
                      React 19
                    </div>
                    <div className="mt-1 text-[10.5px] text-slate-500">
                      Next.js &amp; Desktop
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Database
                    </div>
                    <div className="mt-0.5 text-[17px] font-extrabold text-brand-600">
                      SQL
                    </div>
                    <div className="mt-1 text-[10.5px] text-slate-500">
                      PostgreSQL / SQL
                    </div>
                  </div>
                </div>

                {/* Ecosystem Modules */}
                <div className="space-y-2.5">
                  <Link
                    href="/pos"
                    className="group flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50/50 p-3.5 transition-colors hover:border-brand-400 hover:bg-brand-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-2xs">
                        <Printer className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-slate-950 group-hover:text-brand-700">
                          NhatSoft POS F&amp;B (Offline-First)
                        </div>
                        <div className="font-mono text-[11px] text-slate-500">
                          In nhiệt K80 • VietQR tự xác nhận • Trừ kho BOM
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 font-mono text-[10px] font-bold text-brand-700 shadow-2xs">
                      <span>XEM POS</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-brand-600">
                        <Server className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-slate-950">
                          Quản lý Kho &amp; Hệ thống Nghiệp vụ Web
                        </div>
                        <div className="font-mono text-[11px] text-slate-500">
                          Giá vốn FIFO • Cloud SaaS &amp; Windows Offline
                        </div>
                      </div>
                    </div>

                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      READY
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Network className="h-4 w-4 text-brand-600" />
                        <span className="text-[12.5px] font-bold text-slate-950">
                          Multi-Tenant SaaS Core Architecture
                        </span>
                      </div>
                      <span className="rounded bg-brand-100 px-2 py-0.5 font-mono text-[10px] font-bold text-brand-800">
                        MODULAR
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                      <div className="rounded-lg border border-slate-200/80 bg-white p-2">
                        <span className="text-slate-500">Isolation:</span>
                        <span className="ml-1 font-semibold text-slate-900">
                          Tenant &amp; OrgUnit
                        </span>
                      </div>
                      <div className="rounded-lg border border-slate-200/80 bg-white p-2">
                        <span className="text-slate-500">Security:</span>
                        <span className="ml-1 font-semibold text-slate-900">
                          Dynamic RBAC
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-brand-600">$</span>
                    <span>production-verified</span>
                  </div>
                  <a
                    href="https://nhatdev.top"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline"
                  >
                    <span>Nhật ký kỹ thuật nhatdev.top</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          2. SẢN PHẨM SAAS CHỦ LỰC (FLAGSHIP SUITE)
      ====================================================== */}
      <section
        id="flagship-products"
        className="w-full border-b border-slate-200/80 bg-white py-18 lg:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-600">
                FLAGSHIP SOLUTIONS // SẢN PHẨM ĐANG VẬN HÀNH
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-[38px]">
                 Triển khai ngay cho cửa hàng &amp; doanh nghiệp
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Phần mềm được hoàn thiện từ thực địa vận hành, hỗ trợ cài đặt tận
              tâm 1-1 và có sẵn tài khoản dùng thử miễn phí.
            </p>
          </div>

          {/* Thẻ lớn: NhatSoft POS F&B */}
          <div className="overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50/80 via-white to-slate-50 p-6 shadow-md sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-5 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Sản phẩm chủ lực • Dùng thử miễn phí 100%</span>
                </div>

                <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  NhatSoft POS – Phần mềm quản lý bán hàng Cà phê, Trà sữa &amp;
                  Quán ăn
                </h3>

                <p className="text-[15px] leading-relaxed text-slate-600">
                  Tối ưu cho quầy thu ngân giờ cao điểm: bấm thanh toán là phóng
                  hóa đơn nhiệt K80 ngay không hộp thoại, tự động xác nhận tiền
                  về qua VietQR động chặn bill giả, trừ kho theo định lượng pha
                  chế và bán mượt cả khi đứt Wi-Fi.
                </p>

                <ul className="grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                  {[
                    "App Windows riêng & In bill K80 tức thì",
                    "VietQR tự động báo tiền về màn hình",
                    "Bán hàng Offline-First khi rớt mạng",
                    "Trừ kho định lượng & Phân quyền ca",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/pos"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-brand-700"
                  >
                    <span>Xem tính năng &amp; Bảng giá POS</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      openConsultation("POS", "NhatSoft POS F&B")
                    }
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    <Sparkles className="h-4 w-4 text-brand-600" />
                    <span>Nhận tài khoản Demo POS</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Link
                  href="/pos"
                  className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2 font-mono text-[10px] text-slate-300">
                    <span>NhatSoft POS • Màn hình Thu ngân</span>
                    <span className="text-emerald-400">K80 &amp; VietQR Ready</span>
                  </div>
                  <img
                    src="https://res.cloudinary.com/dl8ov7i4i/image/upload/f_auto,q_auto,w_1000/v1796010455/nhatdev_blog/aybvrxlz18trlit83cva.png"
                    alt="Giao diện thu ngân thực tế NhatSoft POS"
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* 2 Thẻ Giải pháp song hành: Kho & Nền tảng SaaS */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-brand-300 hover:shadow-md">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">
                    <PackageCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                    Cloud &amp; Windows Offline
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-950">
                  Hệ thống Quản lý Kho Vật tư &amp; Giá vốn FIFO
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Quản lý phiếu nhập – xuất – tồn, kiểm kê cân bằng kho, thẻ kho
                  lịch sử, tính giá vốn FIFO và đối chiếu công nợ. Hỗ trợ cả bản
                  Cloud đa chi nhánh lẫn bản cài Windows Offline độc lập.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm font-semibold">
                <Link
                  href="/products/inventory-management"
                  className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-700"
                >
                  <span>Chi tiết phân hệ Kho</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openConsultation(
                      "KHO",
                      "NhatSoft Kho (Cloud / Windows Offline)",
                    )
                  }
                  className="cursor-pointer text-slate-600 hover:text-brand-600"
                >
                  Đăng ký nhận Demo &rarr;
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-brand-300 hover:shadow-md">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">
                    <Layers className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                    Multi-Tenant &amp; RBAC
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-950">
                  Nền tảng Multi-Tenant SaaS &amp; Phần mềm Nghiệp vụ
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kiến trúc lõi sẵn sàng mở rộng cho các hệ thống Quản lý Dân cư
                  địa bàn, CRM, HRM, Quản lý Ngân sách – Hợp đồng với phân quyền
                  động theo cây tổ chức và nhật ký kiểm toán đầy đủ.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm font-semibold">
                <Link
                  href="/products/saas-core-engine"
                  className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-700"
                >
                  <span>Xem kiến trúc nền tảng</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openConsultation(
                      "CORE",
                      "Phát triển Hệ thống Nghiệp vụ / Multi-Tenant SaaS",
                    )
                  }
                  className="cursor-pointer text-slate-600 hover:text-brand-600"
                >
                  Trao đổi bài toán riêng &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Chỉ số năng lực gọn gàng */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {COMPANY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-center"
              >
                <div
                  className={`font-mono text-3xl font-extrabold tracking-tight sm:text-4xl ${
                    stat.color || "text-brand-600"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-900">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          3. NĂNG LỰC PHÁT TRIỂN PHẦN MỀM
      ====================================================== */}
      <section
        className="w-full border-b border-slate-200/80 bg-slate-50/60 py-20"
        id="services-section"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
              SOFTWARE ENGINEERING // NĂNG LỰC PHÁT TRIỂN
            </div>

            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-slate-950 sm:text-[38px]">
              Thiết kế hệ thống phù hợp với từng bài toán doanh nghiệp.
            </h2>

            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Xây dựng các ứng dụng Web, API và hệ thống phần mềm có cấu trúc rõ
              ràng, bảo mật phân quyền chặt chẽ và dễ bảo trì lâu dài.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv) => {
              const ServiceIcon = SERVICE_ICON_MAP[srv.icon] || Layers;
              return (
                <div
                  key={srv.title}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:border-brand-300 hover:shadow-md"
                >
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <ServiceIcon className="h-6 w-6" />
                    </div>

                    <h3 className="mb-2 font-sans text-[19px] font-bold text-slate-950">
                      {srv.title}
                    </h3>

                    <p className="mb-6 text-[14px] leading-relaxed text-slate-600">
                      {srv.desc}
                    </p>
                  </div>

                  <div>
                    <div className="mb-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-600">
                      {srv.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openConsultation("CUSTOM", srv.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-bold text-brand-600 transition-colors group-hover:text-brand-700"
                    >
                      <span>Trao đổi nhu cầu</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================
          4. PROJECTS / TECHNICAL SHOWCASE
      ====================================================== */}
      <section
        id="saas-core-section"
        className="border-b border-slate-200/80 bg-white py-20"
      >
        <div
          id="case-studies-section"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
              SYSTEM ARCHITECTURE // MÔ HÌNH HỆ THỐNG TIÊU BIỂU
            </div>

            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-950 md:text-[38px]">
              Các phân hệ quản trị nghiệp vụ trên nền tảng Web
            </h2>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Minh họa cách tổ chức kiến trúc dữ liệu, phân quyền đơn vị và
              luồng xử lý công việc cho các bài toán quản trị thực tế.
            </p>
          </div>

          <div className="space-y-20">
            {flagshipProjects.map((project, index) => {
              const isEven = index % 2 === 0;
              const showcase = project.visualShowcases?.[0];

              return (
                <div
                  key={project.id}
                  className={`flex flex-col items-center gap-10 lg:gap-14 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="w-full lg:w-1/2">
                    <Link
                      href={`/products/${project.id}`}
                      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-md"
                    >
                      {showcase ? (
                        <Image
                          src={showcase.imagePath}
                          alt={showcase.title || project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <LayoutGrid className="h-16 w-16 text-slate-300" />
                        </div>
                      )}
                    </Link>
                  </div>

                  <div className="w-full space-y-5 lg:w-1/2">
                    <div className="inline-flex items-center gap-2 rounded-md border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-brand-700">
                      {project.categoryId === "webapp"
                        ? "Hệ thống Web"
                        : project.categoryId === "platform"
                          ? "Nền tảng"
                          : "Phát triển phần mềm"}
                    </div>

                    <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-slate-950 md:text-3xl">
                      {project.title}
                    </h3>

                    <p className="text-base leading-relaxed text-slate-600">
                      {project.desc}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                          <span className="leading-relaxed">
                            {feature.replace(
                              /[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD10-\uDDFF]/g,
                              "",
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {project.techStack && project.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech.name}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600"
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-2">
                      <Link
                        href={`/products/${project.id}`}
                        className="group inline-flex items-center gap-2 font-semibold text-brand-600 transition-colors hover:text-brand-700"
                      >
                        <span>Xem chi tiết kiến trúc &amp; phạm vi</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================
          5. QUY TRÌNH TRIỂN KHAI
      ====================================================== */}
      <section
        className="w-full border-b border-slate-200/80 bg-slate-50/60 py-20"
        id="process-section"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl text-left">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-600">
              ENGINEERING WORKFLOW // QUY TRÌNH LÀM VIỆC
            </div>

            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-slate-950 sm:text-[38px]">
              Quy trình phát triển rõ ràng và sát thực tế.
            </h2>

            <p className="mt-2 text-[16px] leading-relaxed text-slate-600">
              Từ khảo sát nghiệp vụ đến bàn giao và đồng hành vận hành, mọi giai
              đoạn đều minh bạch về phạm vi và tiến độ.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-mono text-xs font-bold text-white shadow-2xs">
                      {wf.step}
                    </span>
                  </div>

                  <h3 className="mb-2 font-sans text-[17px] font-bold text-slate-950">
                    {wf.title}
                  </h3>

                  <p className="text-[13.5px] leading-relaxed text-slate-600">
                    {wf.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          6. CONTACT CTA
      ====================================================== */}
      <section className="w-full bg-white py-18 lg:py-22" id="contact-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-8 text-white shadow-2xl sm:p-12 lg:p-14">
            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/20 px-3 py-1 font-mono text-xs uppercase tracking-wider text-brand-200">
                  NHATSOFT CONSULTING &amp; DEMO
                </div>

                <h2 className="mb-4 font-sans text-[28px] leading-[1.2] font-extrabold tracking-tight text-white sm:text-[38px]">
                  Cần trải nghiệm Demo sản phẩm hoặc tư vấn hệ thống riêng?
                </h2>

                <p className="mb-7 max-w-2xl text-[15.5px] leading-relaxed text-slate-300">
                  Trao đổi trực tiếp 1-1 với kỹ sư phát triển để nhận tài khoản
                  dùng thử NhatSoft POS, Quản lý Kho hoặc phác thảo kiến trúc
                  phần mềm cho doanh nghiệp của bạn.
                </p>

                <div className="flex flex-wrap items-center gap-6 font-mono text-sm text-slate-300">
                  <a
                    href={`tel:${CONTACT_INFO.hotlineRaw}`}
                    className="flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <PhoneCall className="h-4 w-4 text-emerald-400" />
                    <span>
                      Hotline / Zalo:{" "}
                      <strong className="font-semibold text-white">
                        {CONTACT_INFO.hotlineDisplay}
                      </strong>
                    </span>
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-brand-300" />
                    <span>
                      Email:{" "}
                      <strong className="font-semibold text-white">
                        {CONTACT_INFO.email}
                      </strong>
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-[15px] font-bold text-white shadow-lg transition-all hover:bg-brand-500 lg:w-auto"
                >
                  <span>Đăng ký Tư vấn &amp; Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={CONTACT_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-600 hover:bg-slate-800 lg:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-brand-300" />
                  <span>Chat Zalo trực tiếp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={modalState.open}
        onClose={closeConsultation}
        defaultProductCode={modalState.code}
        productName={modalState.name}
      />
    </div>
  );
}