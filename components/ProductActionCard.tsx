"use client";

import React, { useState } from "react";
import { MessageSquare, PhoneCall, ArrowRight } from "lucide-react";
import ConsultationModal from "./ConsultationModal";

interface Props {
  productName: string;
  price?: string;
  lastUpdate: string;
}

export default function ProductActionCard({ productName, lastUpdate }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="sticky top-24 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 md:p-7 space-y-6">
        {/* Header */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />

            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
              Project Information
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900">
            Trao đổi về dự án
          </h3>

          <p className="mt-2 text-[13px] text-slate-500 leading-relaxed">
            Có nhu cầu phát triển hệ thống tương tự hoặc một bài toán riêng? Hãy
            trao đổi để cùng xác định hướng triển khai phù hợp.
          </p>
        </div>

        {/* Project info */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[12.5px] text-slate-500">Dự án</span>

            <span className="text-[12.5px] font-semibold text-slate-800 text-right">
              {productName}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[12.5px] text-slate-500">Cập nhật</span>

            <span className="text-[12.5px] font-mono text-slate-700">
              {lastUpdate}
            </span>
          </div>
        </div>

        {/* Capabilities */}
        <div className="border-t border-slate-100 pt-5">
          <ul className="space-y-3 text-[13px] text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span>Phân tích yêu cầu và bài toán nghiệp vụ</span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span>Thiết kế kiến trúc và cơ sở dữ liệu</span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span>Phát triển Web, API và tích hợp hệ thống</span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span>Triển khai và hỗ trợ kỹ thuật theo nhu cầu</span>
            </li>
          </ul>
        </div>

        {/* Main action */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-slate-900 text-white font-semibold text-[14px] py-3.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <MessageSquare className="w-4 h-4" />
          Trao đổi về dự án
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Phone */}
        <div className="pt-1 text-center">
          <a
            href="tel:0937120121"
            className="flex items-center justify-center gap-2 text-[13px] font-mono text-slate-600 font-medium hover:text-brand-600 transition-colors py-2 rounded-md hover:bg-slate-50 border border-transparent hover:border-slate-200"
          >
            <PhoneCall className="w-4 h-4 text-slate-400" />
            (+84) 0937 120 121
          </a>
        </div>
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={productName}
      />
    </div>
  );
}
