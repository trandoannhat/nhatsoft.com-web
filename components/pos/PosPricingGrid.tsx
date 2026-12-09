"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  POS_PRICING_PLANS,
  POS_TRANSPARENCY_COMMITMENTS,
} from "@/data/pos";
import ConsultationModal from "@/components/ConsultationModal";

export default function PosPricingGrid() {
  const [selectedPlanLabel, setSelectedPlanLabel] = useState<string | null>(
    null,
  );

  return (
    <section
      id="bang-gia"
      className="scroll-mt-20 border-b border-slate-200/80 bg-slate-50/70 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-brand-700">
            Chi phí triển khai minh bạch
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Chọn đúng gói theo quy mô quán — Không phí ẩn, không ép mua máy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Dùng thử miễn phí thực tế tại quầy trước khi đăng ký. Hỗ trợ nạp sẵn
            menu và kết nối máy in K80 ngay từ ngày đầu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {POS_PRICING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.isPopular);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 ${
                  isPopular
                    ? "border-2 border-brand-600 shadow-xl shadow-brand-900/10"
                    : "border border-slate-200 shadow-xs"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-6 rounded-full bg-brand-600 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                    Khuyên dùng cho quán F&amp;B
                  </div>
                )}

                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-slate-950">
                      {plan.name}
                    </h3>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                      {plan.badge}
                    </span>
                  </div>

                  <p className="min-h-[42px] text-sm leading-relaxed text-slate-600">
                    {plan.description}
                  </p>

                  <div className="my-5 border-y border-slate-100 py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                        {plan.priceDisplay}
                      </span>
                      {plan.periodDisplay && (
                        <span className="text-sm font-medium text-slate-500">
                          {plan.periodDisplay}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-emerald-700">
                      {plan.billingNote}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPlanLabel(plan.productLabelForLead)
                    }
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                      isPopular
                        ? "bg-brand-600 text-white shadow-sm hover:bg-brand-700"
                        : "border border-slate-300 bg-white text-slate-900 hover:border-brand-600 hover:text-brand-600"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dải cam kết 3 KHÔNG */}
        <div className="mt-8 rounded-2xl border border-brand-200/80 bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {POS_TRANSPARENCY_COMMITMENTS.map((commitment) => (
              <div key={commitment} className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
                  {commitment}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ConsultationModal
        isOpen={Boolean(selectedPlanLabel)}
        onClose={() => setSelectedPlanLabel(null)}
        defaultProductCode="POS"
        productName={selectedPlanLabel || "NhatSoft POS F&B"}
      />
    </section>
  );
}