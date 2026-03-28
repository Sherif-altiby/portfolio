// src/components/layout/Navbar.tsx
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Logo } from './Logo';

export default function Navbar() {
  const t = useTranslations('Navbar');
  const locale = useLocale();

  return (
    <header className=" z-50 flex justify-center px-6 pointer-events-none h-[80px]">
      <nav className="w-full max-w-6xl flex items-center justify-between">
        
        {/* New Architectural Logo */}
        <Logo />

        {/* Minimalist Action Pill */}
        <div className="flex items-center gap-x-2 p-1.5 bg-[var(--bg-card)]/40 backdrop-blur-2xl border border-[var(--border-color)] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] pointer-events-auto">
          
          <Link 
            href="/" 
            locale={locale === 'en' ? 'ar' : 'en'}
            className="flex items-center justify-center px-5 h-10 text-[10px] font-black tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors border-e border-[var(--border-color)]"
          >
            {t('lang')}
          </Link>

          <a 
            href="/resume.pdf" 
            target="_blank"
            className="px-6 h-10 flex items-center bg-[var(--brand-primary)] text-[var(--text-inverse)] rounded-xl text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_var(--glow-color)] transition-all active:scale-95"
          >
            {t('cv')}
          </a>
        </div>
      </nav>
    </header>
  );
}