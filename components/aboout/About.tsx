// src/components/sections/About.tsx
import { useTranslations } from 'next-intl';
import SectionHeader from '../common/SectionHeader';

export default function About() {
  const t = useTranslations('About');

  return (
    <section className=" main-section ">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Section Label */}
        <SectionHeader text='About.title' />

        {/* 2. Massive Manifesto Text */}
        <h2 className="text-3xl md:text-6xl font-black text-[var(--text-main)] leading-[1.1] tracking-tighter mb-24">
          {t('mainText')}
        </h2>

        {/* 3. The 3-Column Strength Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          {/* Strength 01 */}
          <div className="group border-s-2 border-[var(--border-color)] ps-8 hover:border-[var(--brand-primary)] transition-colors duration-500">
            <span className="text-[10px] font-black text-[var(--text-muted)] uppercase mb-4 block tracking-widest">01</span>
            <h3 className="text-xl font-bold text-[var(--text-main)] mb-4 uppercase italic tracking-tighter">
              {t('stats.clean')}
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {t('desc.clean')}
            </p>
          </div>

          {/* Strength 02 */}
          <div className="group border-s-2 border-[var(--border-color)] ps-8 hover:border-[var(--brand-primary)] transition-colors duration-500">
            <span className="text-[10px] font-black text-[var(--text-muted)] uppercase mb-4 block tracking-widest">02</span>
            <h3 className="text-xl font-bold text-[var(--text-main)] mb-4 uppercase italic tracking-tighter">
              {t('stats.performance')}
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {t('desc.performance')}
            </p>
          </div>

          {/* Strength 03 */}
          <div className="group border-s-2 border-[var(--border-color)] ps-8 hover:border-[var(--brand-primary)] transition-colors duration-500">
            <span className="text-[10px] font-black text-[var(--text-muted)] uppercase mb-4 block tracking-widest">03</span>
            <h3 className="text-xl font-bold text-[var(--text-main)] mb-4 uppercase italic tracking-tighter">
              {t('stats.motion')}
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {t('desc.motion')}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}