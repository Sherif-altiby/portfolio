// src/components/sections/Skills.tsx
import { useTranslations } from 'next-intl';
import { 
  Code2, Layout, Database, Globe, Wrench, Zap 
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const SkillCard = ({ id, title, items, icon: Icon }: { id: string, title: string, items: string[], icon: any }) => (
  <div className="group relative p-10 bg-[var(--bg-card)]/10 border border-[var(--border-color)] rounded-3xl overflow-hidden transition-all duration-500 hover:border-[var(--brand-primary)]/40">
    
    {/* 1. Animated Background Glow */}
    <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--brand-primary)] opacity-0 group-hover:opacity-10 blur-[80px] transition-opacity duration-700" />

    {/* 2. Top Bar: Icon & ID */}
    <div className="flex justify-between items-center mb-12">
      <div className="relative">
        {/* Pulsing ring behind icon */}
        <div className="absolute inset-0 bg-[var(--brand-primary)] scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-20 rounded-full transition-all duration-700" />
        <div className="relative p-4 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-2xl text-[var(--text-muted)] group-hover:text-[var(--brand-primary)] group-hover:border-[var(--brand-primary)]/40 transition-all duration-500">
          <Icon size={24} strokeWidth={1.5} />
        </div>
      </div>
      <span className="text-[10px] font-black font-mono text-[var(--text-muted)] opacity-30 group-hover:opacity-100 group-hover:text-[var(--brand-primary)] transition-all tracking-tighter">
        CODE_SPEC // {id}
      </span>
    </div>

    {/* 3. Title & Description Reveal */}
    <div className="space-y-6">
      <h3 className="text-3xl font-black text-[var(--text-main)] uppercase tracking-tighter group-hover:translate-x-2 transition-transform duration-500">
        {title}
      </h3>

      {/* 4. The Skill Matrix (Staggered Reveal) */}
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span 
            key={item} 
            style={{ transitionDelay: `${index * 50}ms` }}
            className="px-3 py-1.5 text-[10px] font-bold text-[var(--text-muted)] bg-[var(--bg-main)]/50 border border-[var(--border-color)] rounded-lg uppercase tracking-widest group-hover:text-white group-hover:border-[var(--brand-primary)]/30 group-hover:bg-[var(--brand-primary)]/10 transition-all duration-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>

    {/* 5. Bottom Status Line */}
    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--brand-primary)] group-hover:w-full transition-all duration-700 ease-out" />
  </div>
);

export default function Skills() {
  const t = useTranslations('Skills');

  const stack = [
    { id: "01", icon: Code2, title: "Languages", items: ["HTML5", "CSS3", "JavaScript", "TypeScript"] },
    { id: "02", icon: Layout, title: "Frameworks", items: ["React 19", "Next JS 15", "Tailwind", "SASS"] },
    { id: "03", icon: Database, title: "State Management", items: ["Redux Toolkit", "Zustand", "React Query"] },
    { id: "04", icon: Globe, title: "Architecture", items: ["REST API", "GraphQL", "Next Auth"] },
    { id: "05", icon: Wrench, title: "Tools & Git", items: ["Git", "GitHub", "Vercel", "Postman"] },
    { id: "06", icon: Zap, title: "Animation", items: ["GSAP", "Framer Motion", "Keyframes"] }
  ];

  return (
    <section className="main-section">
      <div className="max-w-7xl mx-auto">

        <SectionHeader text='Skills.label' />

        {/* The Interaction Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stack.map((group) => (
            <SkillCard 
              key={group.id} 
              id={group.id} 
              title={group.title} 
              items={group.items} 
              icon={group.icon} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}