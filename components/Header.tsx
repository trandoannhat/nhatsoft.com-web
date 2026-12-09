"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  PhoneCall,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import ConsultationModal from "@/components/ConsultationModal";

export default function Header() {
  const pathname = usePathname();
  const isPosPage = pathname === "/pos" || pathname?.startsWith("/pos/");

  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isMobileMenuOpen = openMenuPath === pathname;
  const closeMobileMenu = () => setOpenMenuPath(null);
  const toggleMobileMenu = () =>
    setOpenMenuPath((prev) => (prev === pathname ? null : pathname));

  const mainNavLinks = [
    { name: "NhatSoft POS", href: "/pos", isHighlight: true },
    { name: "Năng lực", href: "/#services-section" },
    { name: "Dự án & Giải pháp", href: "/#case-studies-section" },
    { name: "Quy trình", href: "/#process-section" },
  ];

  const posNavLinks = [
    { name: "Tính năng", href: "#tinh-nang" },
    { name: "VietQR & Hóa đơn", href: "#vietqr-hoa-don" },
    { name: "Video Demo", href: "#video-demo" },
    { name: "Bảng giá", href: "#bang-gia" },
    { name: "Hỏi đáp", href: "#faq" },
    { name: "Về NhatSoft", href: "/" },
  ];

  const activeLinks = isPosPage ? posNavLinks : mainNavLinks;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
              onClick={closeMobileMenu}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 shadow-2xs transition-colors group-hover:bg-brand-700">
                <Zap className="h-4 w-4 text-white" />
              </div>

              <span className="text-xl font-extrabold tracking-tight text-slate-950">
                Nhat<span className="text-brand-600">Soft</span>
              </span>
            </Link>

            {isPosPage && (
              <span className="hidden items-center rounded-md border border-brand-200 bg-brand-50 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-700 sm:inline-flex">
                POS F&amp;B
              </span>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-5 text-[13.5px] font-medium tracking-tight text-slate-600 lg:flex xl:gap-7"
          >
            {activeLinks.map((link) => {
              const isHighlighted =
                "isHighlight" in link && Boolean(link.isHighlight);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isHighlighted
                      ? "inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1 font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                      : "whitespace-nowrap py-1 transition-colors hover:text-brand-600"
                  }
                >
                  {isHighlighted && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  )}
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {!isPosPage && (
              <a
                href="https://nhatdev.top"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap py-1 text-slate-600 transition-colors hover:text-brand-600"
              >
                <span>Tech Blog</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            )}
          </nav>

          {/* Desktop & Mobile Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={CONTACT_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-600 md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-brand-600" />
              <span>Zalo: {CONTACT_INFO.hotlineDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-brand-600 px-3.5 py-2 text-[13.5px] font-semibold text-white shadow-2xs transition-all hover:bg-brand-700 active:bg-brand-800 sm:px-4"
            >
              {isPosPage ? (
                <>
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">Dùng thử miễn phí</span>
                  <span className="sm:hidden">Dùng thử</span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">Nhận Demo &amp; Tư vấn</span>
                  <span className="sm:hidden">Liên hệ</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </>
              )}
            </button>

            {/* Mobile Toggle Button */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-600 lg:hidden"
              aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 w-full border-t border-slate-200 bg-white shadow-xl lg:hidden">
            <div className="max-h-[82vh] space-y-4 overflow-y-auto px-4 py-5">
              <nav className="flex flex-col gap-1.5" aria-label="Menu di động">
                {activeLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="rounded-lg px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-600"
                  >
                    {link.name}
                  </Link>
                ))}
                {!isPosPage && (
                  <a
                    href="https://nhatdev.top"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center justify-between rounded-lg px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-600"
                  >
                    <span>Tech Blog (nhatdev.top)</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                )}
              </nav>

              <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    setIsModalOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {isPosPage
                      ? "Đăng ký dùng thử NhatSoft POS"
                      : "Đăng ký nhận Demo & Tư vấn"}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={CONTACT_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 py-2.5 text-xs font-semibold text-brand-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat Zalo</span>
                  </a>

                  <a
                    href={`tel:${CONTACT_INFO.hotlineRaw}`}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2.5 font-mono text-xs font-semibold text-slate-800"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{CONTACT_INFO.hotlineDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultProductCode={isPosPage ? "POS" : undefined}
        productName={isPosPage ? "NhatSoft POS F&B" : undefined}
      />
    </>
  );
}