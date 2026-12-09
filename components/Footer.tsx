"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  MessageCircle,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <footer className="w-full border-t border-slate-200/90 bg-slate-50 pt-14 pb-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* BRAND */}
            <div className="space-y-4 lg:col-span-4">
              <Link href="/" className="group inline-flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 shadow-2xs">
                  <Zap className="h-4 w-4 text-white" />
                </div>

                <span className="text-xl font-extrabold tracking-tight text-slate-950">
                  Nhat<span className="text-brand-600">Soft</span>
                </span>
              </Link>

              <p className="max-w-sm text-[13.5px] leading-relaxed text-slate-600">
                Cung cấp phần mềm quản lý bán hàng NhatSoft POS F&amp;B, Quản lý
                Kho Offline/Cloud và phát triển hệ thống Web, nền tảng SaaS theo
                nhu cầu thực tế của doanh nghiệp.
              </p>

              <div className="space-y-2 pt-1 text-[13px] text-slate-700">
                <div className="flex items-center gap-2">
                  <span className="w-20 shrink-0 font-mono text-xs uppercase text-slate-400">
                    ZALO/SĐT:
                  </span>
                  <a
                    href={CONTACT_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-900 transition-colors hover:text-brand-600"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-brand-600" />
                    <span>{CONTACT_INFO.hotlineDisplay}</span>
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-20 shrink-0 font-mono text-xs uppercase text-slate-400">
                    EMAIL:
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-medium transition-colors hover:text-brand-600"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* SẢN PHẨM CHỦ LỰC */}
            <div className="space-y-3 lg:col-span-3">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-950">
                SẢN PHẨM &amp; PHÂN HỆ
              </div>

              <ul className="space-y-2.5 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/pos"
                    className="inline-flex items-center gap-1.5 font-semibold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    <span>NhatSoft POS (F&amp;B)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/inventory-management"
                    className="transition-colors hover:text-brand-600"
                  >
                    Quản lý Kho &amp; Giá vốn FIFO
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/saas-core-engine"
                    className="transition-colors hover:text-brand-600"
                  >
                    Nền tảng Multi-Tenant SaaS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/budget-management"
                    className="transition-colors hover:text-brand-600"
                  >
                    Quản lý Dữ liệu Nghiệp vụ
                  </Link>
                </li>
              </ul>
            </div>

            {/* DỊCH VỤ & CÔNG NGHỆ */}
            <div className="space-y-3 lg:col-span-3">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-950">
                PHÁT TRIỂN HỆ THỐNG
              </div>

              <ul className="space-y-2.5 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/#services-section"
                    className="transition-colors hover:text-brand-600"
                  >
                    Phát triển Web App doanh nghiệp
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services-section"
                    className="transition-colors hover:text-brand-600"
                  >
                    Kiến trúc .NET 8 &amp; React/Next.js
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#process-section"
                    className="transition-colors hover:text-brand-600"
                  >
                    Quy trình triển khai &amp; Vận hành
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/web-development"
                    className="transition-colors hover:text-brand-600"
                  >
                    Thiết kế Website &amp; Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* HỆ SINH THÁI */}
            <div className="space-y-3 lg:col-span-2">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-950">
                HỆ SINH THÁI
              </div>

              <ul className="space-y-2.5 text-[13.5px] text-slate-600">
                <li>
                  <a
                    href="https://nhatdev.top"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium transition-colors hover:text-brand-600"
                  >
                    <span>Blog NhatDev</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://nhatdev.top/bai-viet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-brand-600"
                  >
                    Bài viết Kiến trúc
                  </a>
                </li>
                <li>
                  <Link
                    href="/#contact-section"
                    className="transition-colors hover:text-brand-600"
                  >
                    Liên hệ tư vấn
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="cursor-pointer text-left transition-colors hover:text-brand-600"
                  >
                    Điều khoản &amp; Bảo mật
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="flex flex-col items-center justify-between gap-4 pt-8 font-mono text-xs text-slate-500 sm:flex-row">
            <div className="text-center sm:text-left">
              © {new Date().getFullYear()} NhatSoft. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                NhatSoft Ecosystem
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span>POS F&amp;B • Kho Offline/Cloud • SaaS</span>
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL - ĐIỀU KHOẢN & BẢO MẬT */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                  <ShieldCheck className="h-5 w-5 text-brand-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">
                    Điều khoản &amp; Chính sách Bảo mật
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-slate-500">
                    Hệ sinh thái phần mềm NhatSoft
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto p-6 text-[14px] leading-relaxed text-slate-600">
              <section>
                <h4 className="mb-2 flex items-center gap-2 text-[15px] font-bold text-slate-950">
                  <FileText className="h-4 w-4 text-brand-600" />
                  1. Mục đích tiếp nhận thông tin
                </h4>
                <p>
                  Thông tin bạn cung cấp qua biểu mẫu đăng ký Demo hoặc kênh
                  Zalo/Hotline chỉ được sử dụng duy nhất để cấp tài khoản trải
                  nghiệm phần mềm, tư vấn kỹ thuật và hỗ trợ triển khai theo
                  đúng yêu cầu của bạn.
                </p>
              </section>

              <section>
                <h4 className="mb-2 flex items-center gap-2 text-[15px] font-bold text-slate-950">
                  <ShieldCheck className="h-4 w-4 text-brand-600" />
                  2. Bảo mật dữ liệu khách hàng
                </h4>
                <p>
                  NhatSoft cam kết không chia sẻ thông tin liên hệ hay dữ liệu
                  vận hành của cửa hàng/doanh nghiệp cho bất kỳ bên thứ ba nào.
                  Mỗi đơn vị sử dụng trên nền tảng SaaS được cô lập dữ liệu độc
                  lập và sao lưu định kỳ.
                </p>
              </section>
            </div>

            <div className="flex justify-end rounded-b-2xl border-t border-slate-100 bg-slate-50 p-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="cursor-pointer rounded-xl bg-brand-600 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}