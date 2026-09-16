import Image from "next/image";
import { Product } from "@/data/products";
import * as Icons from "lucide-react";

interface ProductVisualShowcaseProps {
  product: Product;
}

export default function ProductVisualShowcase({
  product,
}: ProductVisualShowcaseProps) {
  const showcases = product.visualShowcases;

  if (!showcases || showcases.length === 0) return null;

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 mt-12 border-t border-slate-200/90">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-600 font-semibold mb-2">
            PROJECT SHOWCASE // HÌNH ẢNH DỰ ÁN
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Giao diện & chức năng tiêu biểu
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-base text-slate-600 leading-relaxed">
            Một số màn hình và chức năng được xây dựng trong quá trình phát
            triển hệ thống, thể hiện cách tổ chức giao diện và xử lý nghiệp vụ.
          </p>
        </div>

        {/* =====================================================
            SHOWCASE ITEMS
        ===================================================== */}
        {showcases.map((showcase, index) => {
          const isEven = index % 2 === 0;

          const LucideIcon =
            (Icons[showcase.icon as keyof typeof Icons] as React.ElementType) ||
            Icons.CheckCircle;

          return (
            <div
              key={`${product.id}-${index}`}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center group"
            >
              {/* =================================================
                  IMAGE
              ================================================= */}
              <div
                className={`relative ${isEven ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="relative rounded-xl shadow-sm border border-slate-200 overflow-hidden bg-slate-50 aspect-[16/10]">
                  <Image
                    src={showcase.imagePath}
                    alt={`${showcase.title} - ${product.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                    priority={index === 0}
                  />

                  {/* Khung viền nhẹ */}
                  <div className="absolute inset-0 border border-slate-900/5 rounded-xl pointer-events-none" />

                  {/* Project index */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-1.5 rounded-md bg-slate-900/75 backdrop-blur-sm text-white font-mono text-[10px] tracking-wider">
                    SCREEN {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}
              <div
                className={`space-y-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 shadow-xs shrink-0">
                    <LucideIcon className="w-6 h-6 text-brand-600" />
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                      FEATURE / MODULE
                    </div>

                    <h3 className="text-[22px] font-bold text-slate-900 tracking-tight">
                      {showcase.title}
                    </h3>
                  </div>
                </div>

                <p className="text-[15px] text-slate-600 leading-relaxed max-w-xl">
                  {showcase.desc}
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />

                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Technical showcase
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
