"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, PhoneCall, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import ConsultationModal from "./ConsultationModal";

interface PosCtaButtonsProps {
  variant: "hero" | "footer";
}

export default function PosCtaButtons({ variant }: PosCtaButtonsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (variant === "footer") {
    return (
      <>
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-sm transition-all hover:bg-brand-50 sm:w-auto sm:text-base"
          >
            <span>Đăng ký nhận tài khoản Demo</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-brand-700/80 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-800 sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat Zalo: {CONTACT_INFO.hotlineDisplay}</span>
          </a>
        </div>

        <ConsultationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          defaultProductCode="POS"
          productName="NhatSoft POS F&B"
        />
      </>
    );
  }

  return (
    <>
      <div className="mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all hover:bg-brand-700 sm:w-auto sm:text-base"
        >
          <Sparkles className="h-4 w-4" />
          <span>Đăng ký dùng thử miễn phí</span>
        </button>

        <a
          href={CONTACT_INFO.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-brand-600 hover:text-brand-600 sm:w-auto sm:text-base"
        >
          <MessageCircle className="h-4 w-4 text-brand-600" />
          <span>Nhắn Zalo nhận Demo</span>
        </a>

        <a
          href={`tel:${CONTACT_INFO.hotlineRaw}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 font-mono text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 sm:w-auto"
        >
          <PhoneCall className="h-4 w-4 text-emerald-600" />
          <span>{CONTACT_INFO.hotlineDisplay}</span>
        </a>
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultProductCode="POS"
        productName="NhatSoft POS F&B"
      />
    </>
  );
}