import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export const Logo = () => {
  const t = useTranslations('Navbar');

  return (
    <Link href="/" className="group relative flex items-center gap-x-3 pointer-events-auto">
      {/* The Visual Icon */}
      <div className="relative w-[var(--logo-size)] h-[var(--logo-size)] flex items-center justify-center">
        
        {/* Background Layer: Rotating Square */}
        <div className="absolute inset-0 border-2 border-[var(--brand-primary)]/30 rounded-xl rotate-45 group-hover:rotate-90 group-hover:border-[var(--brand-primary)] transition-all duration-700 ease-out" />
        
        {/* Middle Layer: The Glass Shield */}
        <div className="absolute inset-1 bg-[var(--bg-card)]/80 backdrop-blur-sm rounded-lg border border-[var(--border-color)] z-10" />

        {/* Top Layer: The Initial */}
        <span className="relative z-20 text-[var(--text-main)] font-black text-xl tracking-tighter group-hover:scale-110 transition-transform duration-500">
          {t('logo')}
        </span>

        {/* Breathing Glow Effect */}
        <div className="absolute inset-0 bg-[var(--brand-primary)] blur-xl opacity-20 group-hover:opacity-40 animate-pulse transition-opacity" />
      </div>

      {/* Brand Text - Revealed on Hover or always visible */}
      <div className="flex flex-col leading-none">
        <span className="text-[var(--text-main)] font-bold text-lg tracking-widest uppercase">
           {t('brandName')}
        </span>
      </div>
    </Link>
  );
};