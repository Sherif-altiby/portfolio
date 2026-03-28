// src/components/sections/Hero.tsx
import { useTranslations } from "next-intl";
import { ArrowDownRight, Plus, MoveDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative w-full h-[calc(100vh-80px)] bg-(--bg-main)  px-6 md:px-16 overflow-hidden">
      {/*  Top Meta Data (The "Engineer's Header") */}
      <div className="absolute top-12 left-6 md:left-16 right-6 md:right-16 flex justify-between items-start z-20">
        <div className="flex gap-x-12">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-(--brand-primary)">
              {t("role") || "Frontend Architect"}
            </p>
            <p className="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest opacity-40">
              V.2.06 // 2026
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-x-4 opacity-40 border-l border-(--border-color) pl-12">
            <Plus size={14} strokeWidth={1} />
            <span className="text-[9px] font-black uppercase tracking-[0.4em]">
              {t("location") || "Egypt"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-x-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)] animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-widest text-(--text-muted)">
            {t("availability") || "Available for projects"}
          </span>
        </div>
      </div>

      {/* Main Composition */}
      <div className="ctm-center  w-full h-full flex flex-col justify-center items-center inset-0 gap-5">
        <h1 className="text-[15vw]! md:text-[15rem] font-black leading-[0.7] text-blue-50 tracking-tighter uppercase  ">
          {t("firstName")}
        </h1>

        <h2 className="text-[10vw]! md:text-[15rem]   font-black uppercase tracking-tighter  text-blue-50 leading-[0.7]  italic">
          {t("lastName")}
        </h2>
      </div>

      {/* 5. Content Hub & CTA */}
      <div className=" absolute bottom-10 ">
        <div className="max-w-md space-y-8">
          <p className="text-sm md:text-xl text-(--text-muted) leading-relaxed font-medium">
            {t("description") ||
              "Building high-end digital experiences with motion and precision."}
          </p>
          <div className="flex gap-x-6 text-[9px] font-black uppercase tracking-[0.3em] opacity-30">
            <span> Frontend developer </span>
            <span> animations </span>
            <span> </span>
          </div>
        </div>
      </div>


      {/*  Static Progress Indicator (Bottom Center) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-y-4 opacity-20">
        <span className="text-[9px] font-black uppercase tracking-[1em] rotate-90 mb-4">
          Explore
        </span>
        <MoveDown size={20} strokeWidth={1.5} />
      </div>
    </section>
  );
}
