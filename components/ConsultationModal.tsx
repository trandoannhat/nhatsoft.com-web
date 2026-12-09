"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Send,
  PhoneCall,
  CheckCircle2,
  Loader2,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/company";
import {
  UTM_STORAGE_KEY,
  type StoredUtmAttribution,
} from "./UtmCaptureTracker";

export type LeadProductCode = "POS" | "KHO" | "CORE" | "DANCU" | "CUSTOM";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  defaultProductCode?: LeadProductCode;
}

const PRODUCT_OPTIONS: { code: LeadProductCode; label: string }[] = [
  {
    code: "POS",
    label: "NhatSoft POS – Phần mềm bán hàng Cà phê, Trà sữa, Quán ăn",
  },
  {
    code: "KHO",
    label: "NhatSoft Kho – Quản lý Nhập Xuất Tồn (Offline / Cloud)",
  },
  {
    code: "CORE",
    label: "Nền tảng Multi-Tenant SaaS / Phát triển phần mềm theo yêu cầu",
  },
  {
    code: "DANCU",
    label: "Hệ thống Quản lý Dân cư & Nghiệp vụ địa bàn",
  },
  {
    code: "CUSTOM",
    label: "Tư vấn xây dựng Website / Web App doanh nghiệp riêng",
  },
];

const emptySubscribe = () => () => {};

function resolveInitialProductCode(
  explicit?: LeadProductCode,
  productName?: string,
): LeadProductCode {
  if (explicit) return explicit;
  const lower = (productName || "").toLowerCase();
  if (lower.includes("pos")) return "POS";
  if (lower.includes("resource") || lower.includes("kho") || lower.includes("inventory")) {
    return "KHO";
  }
  if (lower.includes("multi-tenant") || lower.includes("platform") || lower.includes("saas")) {
    return "CORE";
  }
  if (lower.includes("dân cư") || lower.includes("dancu")) return "DANCU";
  return "CUSTOM";
}

function normalizeVietnamPhone(raw: string): string {
  return raw.replace(/[\s.\-()]/g, "").trim();
}

function isValidVietnamPhone(normalized: string): boolean {
  return /^(?:\+?84|0)(?:3|5|7|8|9)\d{8}$/.test(normalized);
}

function resolveLeadCaptureEndpoint(configuredBaseUrl?: string): string {
  const raw = (configuredBaseUrl || process.env.NEXT_PUBLIC_API_URL || "")
    .trim()
    .replace(/\/+$/, "");
  const isProdBrowser =
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1";

  let base = raw;
  if (
    !base ||
    !/^https?:\/\//i.test(base) ||
    (isProdBrowser && /localhost|127\.0\.0\.1/i.test(base))
  ) {
    base = isProdBrowser
      ? "https://api.nhatsoft.com/api/v1"
      : "https://localhost:7140/api/v1";
  } else if (/\/api$/i.test(base)) {
    base = `${base}/v1`;
  } else if (!/\/api\/v\d+$/i.test(base)) {
    base = `${base}/api/v1`;
  }

  return `${base}/public/leads/capture`;
}

function ConsultationDialogBody({
  onClose,
  productName,
  defaultProductCode,
}: Omit<ModalProps, "isOpen">) {
  const initialCode = resolveInitialProductCode(defaultProductCode, productName);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [productCode, setProductCode] = useState<LeadProductCode>(initialCode);
  const [message, setMessage] = useState(
    productName ? `Tôi muốn nhận tư vấn / tài khoản dùng thử cho ${productName}.` : "",
  );
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = fullName.trim();
    const cleanPhone = normalizeVietnamPhone(phone);

    if (cleanName.length < 2) {
      setErrorMsg("Vui lòng nhập họ tên hoặc tên quán/đơn vị (tối thiểu 2 ký tự).");
      return;
    }

    if (!isValidVietnamPhone(cleanPhone)) {
      setErrorMsg(
        "Số điện thoại chưa đúng định dạng di động Việt Nam (VD: 0937120121).",
      );
      return;
    }

    let utm: StoredUtmAttribution = {};
    try {
      const rawUtm = sessionStorage.getItem(UTM_STORAGE_KEY);
      if (rawUtm) {
        utm = JSON.parse(rawUtm) as StoredUtmAttribution;
      }
    } catch {
      // ignore
    }

    const selectedOption = PRODUCT_OPTIONS.find((x) => x.code === productCode);
    const payload = {
      fullName: cleanName,
      phone: cleanPhone,
      email: email.trim() || null,
      companyName: companyName.trim() || null,
      productCode,
      productName: productName || selectedOption?.label || productCode,
      message: message.trim() || null,
      sourcePage:
        typeof window !== "undefined" ? window.location.href : "https://nhatsoft.com",
      utmSource: utm.utmSource || (utm.referrer ? utm.referrer : null),
      utmMedium: utm.utmMedium || null,
      utmCampaign: utm.utmCampaign || null,
      utmContent: utm.utmContent || null,
      website: websiteHoneypot,
    };

    setIsSubmitting(true);
    const captureUrl = resolveLeadCaptureEndpoint(CONTACT_INFO.apiBaseUrl);
    const requestInit: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Tenant-Host": CONTACT_INFO.tenantHost || "nhatsoft.com",
      },
      body: JSON.stringify(payload),
    };

    try {
      let res = await fetch(captureUrl, requestInit);
      if (res.status === 502 || res.status === 503 || res.status === 504) {
        await new Promise((r) => setTimeout(r, 1500));
        res = await fetch(captureUrl, requestInit);
      }

      if (!res.ok) {
        let serverMessage =
          res.status === 429
            ? "Bạn vừa gửi yêu cầu liên tiếp. Vui lòng đợi khoảng 30 giây rồi thử lại hoặc nhắn trực tiếp qua Zalo bên dưới."
            : "Hệ thống đang bận tạm thời. Bạn vui lòng bấm nút Zalo bên dưới để nhận tài khoản Demo ngay lập tức.";
        try {
          const errJson = (await res.json()) as {
            message?: string;
            Message?: string;
          };
          if (errJson?.message || errJson?.Message) {
            serverMessage = (errJson.message || errJson.Message)!;
          }
        } catch {
          // giữ thông báo mặc định
        }
        setErrorMsg(serverMessage);
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setIsSuccess(true);
    } catch {
      setIsSubmitting(false);
      setErrorMsg(
        "Không thể kết nối tới máy chủ tiếp nhận lúc này. Bạn có thể bấm Nhắn Zalo bên dưới để được hỗ trợ ngay!",
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200 border border-slate-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors z-10 border border-transparent hover:border-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="p-8 sm:p-10 text-center flex flex-col items-center">
            <div className="w-14 h-14 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>

            <h3
              id="consultation-modal-title"
              className="text-xl font-bold text-slate-900 mb-2"
            >
              Đã gửi yêu cầu thành công!
            </h3>

            <p className="text-[14px] text-slate-600 leading-relaxed max-w-sm mb-6">
              Thông tin của <strong>{fullName}</strong> đã được chuyển thẳng tới
              kỹ sư phụ trách NhatSoft. Chúng tôi sẽ liên hệ qua số{" "}
              <strong className="font-mono">{phone}</strong> trong thời gian sớm
              nhất.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Nhắn Zalo nhận Demo ngay
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="font-mono text-[11px] font-bold text-brand-600 uppercase mb-1.5">
              Đăng ký tư vấn &amp; Dùng thử miễn phí
            </div>

            <h3
              id="consultation-modal-title"
              className="text-xl font-bold text-slate-900 mb-1.5 pr-8"
            >
              {productName
                ? `Trải nghiệm ${productName}`
                : "Trao đổi nhu cầu & Nhận tài khoản Demo"}
            </h3>

            <p className="text-[13.5px] text-slate-500 mb-5 leading-relaxed">
              Điền thông tin liên hệ để nhận tài khoản trải nghiệm thực tế và tư
              vấn trực tiếp 1-1 từ đội ngũ phát triển NhatSoft.
            </p>

            {errorMsg && (
              <div className="mb-4 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div className="space-y-1.5">
                  <p className="font-medium leading-relaxed">{errorMsg}</p>
                  <a
                    href={CONTACT_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-brand-700 underline"
                  >
                    Mở Zalo ({CONTACT_INFO.hotlineDisplay}) hỗ trợ ngay &rarr;
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
              {/* Honeypot ẩn chống bot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900"
                    placeholder="VD: Anh Minh"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900 font-mono"
                    placeholder="09xx xxx xxx"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                    Tên quán / Đơn vị
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    autoComplete="organization"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900"
                    placeholder="VD: Cà phê Mộc / Kho VLXD..."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                    Email (nếu có)
                  </label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900 font-mono"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                  Giải pháp quan tâm
                </label>
                <select
                  name="productCode"
                  value={productCode}
                  onChange={(e) =>
                    setProductCode(e.target.value as LeadProductCode)
                  }
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900"
                >
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-bold text-slate-700 uppercase mb-1">
                  Ghi chú nhu cầu
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-brand-600 focus:border-brand-600 transition-all outline-none text-sm text-slate-900 resize-none"
                  placeholder="VD: Quán 15 bàn cần in bill K80 & quét VietQR tự động..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-600 text-white font-semibold text-sm py-3 rounded-lg hover:bg-brand-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1 shadow-sm cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang gửi yêu cầu...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Gửi yêu cầu nhận Demo &amp; Tư vấn
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Zalo trực tiếp
              </a>

              <a
                href={`tel:${CONTACT_INFO.hotlineRaw}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-colors font-mono"
              >
                <PhoneCall className="w-4 h-4" />
                {CONTACT_INFO.hotlineDisplay}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ConsultationModal({
  isOpen,
  onClose,
  productName,
  defaultProductCode,
}: ModalProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) {
    return null;
  }

  return createPortal(
    <ConsultationDialogBody
      onClose={onClose}
      productName={productName}
      defaultProductCode={defaultProductCode}
    />,
    document.body,
  );
}