"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, PhoneCall } from "lucide-react";
import { CONTACT_INFO } from "@/data/company";

export default function FloatingZaloCta() {
  const pathname = usePathname();
  const isPosPage = pathname === "/pos" || pathname?.startsWith("/pos/");

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
      aria-label="Kênh hỗ trợ nhanh Zalo và Hotline"
    >
      {/* Nút gọi nhanh gọn trên Mobile */}
      <a
        href={`tel:${CONTACT_INFO.hotlineRaw}`}
        aria-label={`Gọi hotline ${CONTACT_INFO.hotlineDisplay}`}
        title={`Gọi kỹ thuật: ${CONTACT_INFO.hotlineDisplay}`}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-emerald-600 shadow-md transition-transform hover:-translate-y-0.5 hover:border-emerald-300 sm:hidden"
      >
        <PhoneCall className="h-4 w-4" />
      </a>

      {/* Nút Chat Zalo nổi cố định */}
      <a
        href={CONTACT_INFO.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 rounded-full border border-brand-700/20 bg-brand-600 py-2.5 pr-4 pl-3 text-white shadow-lg shadow-brand-900/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
      >
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-600">
          <MessageCircle className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-brand-600 bg-emerald-400" />
        </span>

        <div className="flex flex-col text-left leading-tight">
          <span className="text-xs font-bold tracking-tight sm:text-[13px]">
            {isPosPage ? "Chat Zalo nhận Demo POS" : "Chat Zalo tư vấn ngay"}
          </span>
          <span className="hidden font-mono text-[11px] text-brand-100 sm:inline">
            {CONTACT_INFO.hotlineDisplay} • Hỗ trợ 1-1
          </span>
        </div>
      </a>
    </div>
  );
}