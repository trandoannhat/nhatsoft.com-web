"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  PhoneCall,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import ConsultationModal, {
  type LeadProductCode,
} from "./ConsultationModal";

interface Props {
  productId?: string;
  productName: string;
  categoryName?: string;
  version?: string;
  price?: string;
  lastUpdate: string;
  techStack?: string[];
}

function mapProductIdToCode(
  productId?: string,
  productName?: string,
): LeadProductCode {
  const combined = `${productId || ""} ${productName || ""}`.toLowerCase();
  if (
    combined.includes("pos") ||
    combined.includes("f&b") ||
    combined.includes("bán hàng")
  ) {
    return "POS";
  }
  if (
    productId === "inventory-management" ||
    combined.includes("kho") ||
    combined.includes("inventory") ||
    combined.includes("vật tư")
  ) {
    return "KHO";
  }
  if (
    combined.includes("dân cư") ||
    combined.includes("dancu") ||
    combined.includes("resident")
  ) {
    return "DANCU";
  }
  if (
    productId === "saas-core-engine" ||
    combined.includes("multi-tenant") ||
    combined.includes("saas") ||
    combined.includes("rbac") ||
    combined.includes("platform")
  ) {
    return "CORE";
  }
  return "CUSTOM";
}

export default function ProductActionCard({
  productId,
  productName,
  categoryName,
  version,
  lastUpdate,
  techStack,
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="sticky top-24 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
            Technical Showcase &amp; Demo
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          Nhận Demo &amp; Tư vấn dự án
        </h3>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <span className="text-[13px] text-slate-500">Hệ thống</span>
          <span className="text-[13px] font-semibold text-slate-800 text-right">
            {productName}
          </span>
        </div>

        {categoryName && (
          <>
            <div className="h-px bg-slate-100" />
            <div className="flex items-start justify-between gap-4">
              <span className="text-[13px] text-slate-500">Lĩnh vực</span>
              <span className="text-[13px] font-semibold text-slate-800 text-right">
                {categoryName}
              </span>
            </div>
          </>
        )}

        {version && (
          <>
            <div className="h-px bg-slate-100" />
            <div className="flex items-start justify-between gap-4">
              <span className="text-[13px] text-slate-500">Phiên bản</span>
              <span className="text-[13px] font-semibold text-slate-800 font-mono">
                {version}
              </span>
            </div>
          </>
        )}

        <div className="h-px bg-slate-100" />
        <div className="flex items-start justify-between gap-4">
          <span className="text-[13px] text-slate-500">Cập nhật</span>
          <span className="text-[13px] font-mono font-semibold text-slate-800">
            {lastUpdate}
          </span>
        </div>

        {techStack && techStack.length > 0 && (
          <>
            <div className="h-px bg-slate-100" />
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                Technologies
              </div>
              <div className="flex flex-wrap gap-1.5">
                {techStack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="pt-2 space-y-2.5">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-brand-600 text-white font-semibold text-[14px] py-3 rounded-lg hover:bg-brand-700 transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Đăng ký nhận Demo / Báo giá
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-900 text-white font-semibold text-[13.5px] py-2.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Chat Zalo trực tiếp
          </a>

          <a
            href={`tel:${CONTACT_INFO.hotlineRaw}`}
            className="flex items-center justify-center gap-2 text-[13px] font-mono text-slate-600 font-semibold hover:text-brand-600 transition-colors py-2 rounded-md hover:bg-slate-50 border border-slate-200"
          >
            <PhoneCall className="w-4 h-4 text-slate-400" />
            (+84) {CONTACT_INFO.hotlineDisplay}
          </a>
        </div>
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={productName}
        defaultProductCode={mapProductIdToCode(productId, productName)}
      />
    </div>
  );
}