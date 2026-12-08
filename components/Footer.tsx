"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Zap, X, ShieldCheck, FileText } from "lucide-react";
import { CONTACT_INFO } from "@/data/company";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <footer className="w-full bg-slate-50 border-t border-slate-200/90 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            {/* =====================================================
                BRAND
            ===================================================== */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                  <Zap className="text-white w-4 h-4" />
                </div>

                <span className="text-xl font-bold text-slate-900 tracking-tight">
                  Nhat<span className="text-indigo-600">Soft</span>
                </span>
              </Link>

              <p className="text-[13.5px] text-slate-600 leading-relaxed max-w-sm">
                NhatSoft giới thiệu năng lực phát triển phần mềm, hệ thống Web
                và các giải pháp công nghệ được xây dựng theo nhu cầu thực tế.
              </p>

              <div className="space-y-2 pt-2 text-[13px] text-slate-700">
                <div className="flex items-start gap-2">
                  <span className="font-mono text-slate-400 text-xs uppercase w-20 shrink-0">
                    LIÊN HỆ:
                  </span>

                  <span>(+84) {CONTACT_INFO.hotlineDisplay}</span>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-mono text-slate-400 text-xs uppercase w-20 shrink-0">
                    EMAIL:
                  </span>

                  <span>doannhatit@gmail.com</span>
                </div>
              </div>
            </div>

            {/* =====================================================
                GIẢI PHÁP
            ===================================================== */}
            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                GIẢI PHÁP
              </div>

              <ul className="space-y-2 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/#services-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Phát triển phần mềm
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#services-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Hệ thống Web
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#services-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Phát triển theo yêu cầu
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#services-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Tích hợp hệ thống & API
                  </Link>
                </li>
              </ul>
            </div>

            {/* =====================================================
                DỰ ÁN
            ===================================================== */}
            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                DỰ ÁN
              </div>

              <ul className="space-y-2 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/#case-studies-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Technical Showcase
                  </Link>
                </li>

                <li>
                  <Link
                    href="/products/budget-management"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Business Data Management
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#case-studies-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Web Applications
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#case-studies-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Application Platform
                  </Link>
                </li>
              </ul>
            </div>

            {/* =====================================================
                CÔNG NGHỆ
            ===================================================== */}
            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                CÔNG NGHỆ
              </div>

              <ul className="space-y-2 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/#technology-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    .NET & Web API
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#technology-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    React & Next.js
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#technology-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    PostgreSQL & SQL Server
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#technology-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Cloud & Deployment
                  </Link>
                </li>
              </ul>
            </div>

            {/* =====================================================
                NHATSOFT
            ===================================================== */}
            <div className="lg:col-span-2 space-y-3">
              <div className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                NHATSOFT
              </div>

              <ul className="space-y-2 text-[13.5px] text-slate-600">
                <li>
                  <Link
                    href="/"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Giới thiệu
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#case-studies-section"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Dự án tiêu biểu
                  </Link>
                </li>

                <li>
                  <a
                    href="https://nhatdev.top"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    Tech Blog
                  </a>
                </li>

                <li>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="hover:text-indigo-600 transition-colors text-left"
                  >
                    Điều khoản & Bảo mật
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* =====================================================
              BOTTOM
          ===================================================== */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
            <div className="text-center sm:text-left">
              © {new Date().getFullYear()} NhatSoft. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Software Development
              </span>

              <span className="hidden sm:inline text-slate-300">|</span>

              <span>Web • API • SaaS</span>
            </div>
          </div>
        </div>
      </footer>

      {/* =========================================================
          MODAL - ĐIỀU KHOẢN & BẢO MẬT
      ========================================================= */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Điều khoản & Bảo mật
                  </h3>

                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    Thông tin tham khảo
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <div className="space-y-8 text-[14px] leading-relaxed text-slate-600">
                <section>
                  <h4 className="flex items-center gap-2 text-[15px] font-bold text-slate-900 mb-3">
                    <FileText className="w-4 h-4 text-indigo-500" />
                    Thông tin liên hệ
                  </h4>

                  <p>
                    Website NhatSoft được sử dụng để giới thiệu năng lực phát
                    triển phần mềm, công nghệ và các dự án tiêu biểu. Thông tin
                    liên hệ được sử dụng nhằm phục vụ việc trao đổi về nhu cầu
                    phát triển và triển khai hệ thống.
                  </p>
                </section>

                <section>
                  <h4 className="flex items-center gap-2 text-[15px] font-bold text-slate-900 mb-3">
                    <ShieldCheck className="w-4 h-4 text-indigo-500" />
                    Quyền riêng tư
                  </h4>

                  <p>
                    NhatSoft tôn trọng quyền riêng tư của người truy cập. Thông
                    tin được cung cấp qua các kênh liên hệ chỉ nên được sử dụng
                    cho mục đích trao đổi công việc và hỗ trợ theo nhu cầu.
                  </p>
                </section>

                <section>
                  <h4 className="flex items-center gap-2 text-[15px] font-bold text-slate-900 mb-3">
                    <Zap className="w-4 h-4 text-indigo-500" />
                    Thông tin dự án
                  </h4>

                  <p>
                    Các hình ảnh, mô tả và thông tin kỹ thuật trên website mang
                    tính giới thiệu năng lực và technical showcase. Phạm vi chức
                    năng, kiến trúc và công nghệ thực tế có thể được điều chỉnh
                    theo từng dự án.
                  </p>
                </section>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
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
