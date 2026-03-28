"use client"
import { useTranslations } from 'next-intl';
import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

const BrandIcons = {
  GitHub: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
};

export default function Footer() {
  const t = useTranslations('Footer');
  const [time, setTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="w-full bg-[var(--bg-main)] px-6 md:px-12 py-12 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Bar: Large Action + Status */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-y-10 mb-20">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-black text-[var(--text-main)] uppercase tracking-tighter italic">
              Say <span className="text-[var(--brand-primary)]">Hello.</span>
            </h2>
            <div className="flex items-center gap-x-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-muted)]">
                {t('availability')}
              </span>
            </div>
          </div>
          
          <a 
            href="mailto:hello@altiby.com" 
            className="group flex items-center gap-x-3 text-sm md:text-base font-bold text-[var(--text-main)] hover:text-[var(--brand-primary)] transition-all"
          >
            hello@altiby.com
            <div className="p-2 border border-[var(--border-color)] rounded-full group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-all">
              <ArrowUpRight size={14} />
            </div>
          </a>
        </div>

        {/* Bottom Bar: System Info & Socials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 pt-10 border-t border-[var(--border-color)]/30">
          
          {/* Copyright & Location */}
          <div className="flex items-center gap-x-4 text-[9px] font-black uppercase tracking-widest text-[var(--text-muted)]">
            <span>{t('copy')}</span>
            <span className="opacity-20">/</span>
            <span className="flex items-center gap-x-1.5">
              <Globe size={10} /> {t('location')}
            </span>
          </div>

          {/* Social Links (Center) */}
          <div className="flex items-center md:justify-center gap-x-8">
            <a href="#" className="flex items-center gap-x-2 text-[10px] font-black uppercase tracking-widest text-[var(--text-main)] hover:text-[var(--brand-primary)] transition-all">
              <BrandIcons.LinkedIn />
              <span>LinkedIn</span>
            </a>
            <a href="#" className="flex items-center gap-x-2 text-[10px] font-black uppercase tracking-widest text-[var(--text-main)] hover:text-[var(--brand-primary)] transition-all">
              <BrandIcons.GitHub />
              <span>GitHub</span>
            </a>
          </div>

          {/* Live System Time (Right) */}
          <div className="flex items-center md:justify-end gap-x-4 text-[9px] font-mono font-black text-[var(--text-muted)]">
            <span className="px-2 py-0.5 border border-[var(--border-color)] rounded uppercase tracking-tighter">
              Status: 200 OK
            </span>
            <span className="tabular-nums opacity-60">[{time}]</span>
          </div>

        </div>

      </div>
    </footer>
  );
}