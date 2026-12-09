/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Clock, MessageCircle, Play, Sparkles } from "lucide-react";
import { POS_VIDEO_CONFIG } from "@/data/pos";
import { CONTACT_INFO } from "@/data/company";
import ConsultationModal from "@/components/ConsultationModal";

function toYoutubeEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const shortMatch = /youtu\.be\/([a-zA-Z0-9_-]{11})/.exec(trimmed);
  if (shortMatch?.[1]) {
    return `https://www.youtube.com/embed/${shortMatch[1]}?rel=0`;
  }

  const watchMatch = /[?&]v=([a-zA-Z0-9_-]{11})/.exec(trimmed);
  if (watchMatch?.[1]) {
    return `https://www.youtube.com/embed/${watchMatch[1]}?rel=0`;
  }

  const shortsMatch = /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/.exec(trimmed);
  if (shortsMatch?.[1]) {
    return `https://www.youtube.com/embed/${shortsMatch[1]}?rel=0`;
  }

  if (trimmed.includes("youtube.com/embed/")) {
    return trimmed;
  }

  return null;
}

export default function PosVideoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const rawVideoUrl = POS_VIDEO_CONFIG.videoUrl.trim();
  const youtubeEmbed = toYoutubeEmbedUrl(rawVideoUrl);
  const hasVideo = Boolean(rawVideoUrl);
  const activeStep =
    POS_VIDEO_CONFIG.steps[activeIdx] || POS_VIDEO_CONFIG.steps[0];

  return (
    <section
      id="video-demo"
      className="scroll-mt-20 border-b border-slate-200/80 bg-slate-950 py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Trải nghiệm thao tác thực tế • 45 giây</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Quy trình từ lúc gọi món đến khi ra hóa đơn K80 chỉ mất vài chạm
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Mọi bước thừa đều được cắt bỏ để thu ngân xử lý nhanh hàng chục đơn
            liên tiếp trong khung giờ cao điểm sáng và trưa.
          </p>
        </div>

        {hasVideo ? (
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
            <div className="aspect-video w-full bg-black">
              {youtubeEmbed ? (
                <iframe
                  src={youtubeEmbed}
                  title="Video Demo NhatSoft POS thực tế 45 giây"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={rawVideoUrl}
                  poster={POS_VIDEO_CONFIG.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Cột trái: 3 phân cảnh bấm chuyển mượt */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-5">
              <div className="space-y-3">
                {POS_VIDEO_CONFIG.steps.map((step, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-blue-400 bg-slate-900 shadow-lg shadow-blue-950/40"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80"
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                            isSelected ? "text-blue-300" : "text-slate-400"
                          }`}
                        >
                          {step.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                          <Clock className="h-3 w-3 text-blue-400" />
                          {step.duration}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-white sm:text-base">
                        {step.title}
                      </h3>

                      {isSelected && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                          {step.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <p className="text-xs leading-relaxed text-slate-300">
                  Muốn xem trực tiếp tốc độ in bill K80 trên máy thật hoặc tự
                  tay bấm thử trên máy tính của quán?
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Nhận tài khoản tự test</span>
                  </button>
                  <a
                    href={CONTACT_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-slate-600 hover:bg-slate-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-blue-400" />
                    <span>Nhận Video qua Zalo</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Cột phải: Màn hình trình chiếu trực quan */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-4 py-2.5 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="ml-2 truncate text-[11px] font-semibold text-slate-300">
                    {activeStep.badge}
                  </span>
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  LIVE SCREEN
                </span>
              </div>

              <div className="flex flex-1 items-center justify-center bg-slate-950/70 p-4 sm:p-6">
                <img
                  src={activeStep.imageUrl}
                  alt={activeStep.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[420px] w-auto max-w-full rounded-xl border border-slate-800 object-contain shadow-lg"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultProductCode="POS"
        productName="NhatSoft POS F&B (Xem Demo 1-1)"
      />
    </section>
  );
}