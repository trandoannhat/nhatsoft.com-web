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
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-brand-600 hover:bg-blue-50 font-bold text-sm sm:text-base transition-all cursor-pointer"
          >
            Đăng ký nhận tài khoản Demo
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm sm:text-base border border-white/20 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Chat Zalo: {CONTACT_INFO.hotlineDisplay}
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
      <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
          Đăng ký dùng thử miễn phí
        </button>

        <a
          href={CONTACT_INFO.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-300 transition-all"
        >
          <MessageCircle className="w-5 h-5 text-brand-600" />
          Nhắn Zalo nhận Demo
        </a>

        <a
          href={`tel:${CONTACT_INFO.hotlineRaw}`}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-300 transition-all"
        >
          <PhoneCall className="w-5 h-5 text-emerald-600" />
          {CONTACT_INFO.hotlineDisplay}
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