// src/components/project/ProjectCard.tsx
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
 
interface ProjectProps {
  title: string;
  skills: string[];
  githubUrl: string;
  liveUrl: string;
  imageSrc: string; 
}

const ProjectCard = ({ title, skills, githubUrl, liveUrl, imageSrc }: ProjectProps) => {
  const t = useTranslations('Projects');

  return (
    <div className={`group relative w-full   }`}>
      
      {/* 1. Image Container */}
      <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-(--bg-card) border border-(--border-color) transition-all duration-500 group-hover:border-(--brand-primary)">
        
        {/* Project Image */}
        <img 
          src={imageSrc} 
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 ease-out"
        />

        {/* Hover Overlay: Technical Details */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-md">
          
          {/* Top: Skills List (Floating Chips) */}
          <div className="flex flex-wrap gap-2 -translate-y-2.5] group-hover:translate-y-0 transition-transform duration-500">
            {skills.map((skill) => (
              <span key={skill} className="px-3 py-1 bg-white/10 border border-white/20 text-[9px] font-black uppercase tracking-widest text-white rounded-full">
                {skill}
              </span>
            ))}
          </div>

          {/* Bottom: Action Links */}
          <div className="flex gap-x-4 translate-y-2.5 group-hover:translate-y-0 transition-transform duration-500">
            {/* Live Demo Link */}
            <Link 
  href={liveUrl} 
  target="_blank" 
  className="group relative flex items-center gap-x-2 py-2 overflow-hidden"
>
  {/* 1. The Text: High-Contrast & Bold */}
  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white transition-colors duration-300 group-hover:text-(--brand-primary)">
    {t('view')}
  </span>

  {/* 2. The Icon: Animated Diagonal Shift */}
  <ArrowUpRight 
    size={16} 
    className="text-white transition-all duration-500 ease-out group-hover:text-(--brand-primary) group-hover:translate-x-1 group-hover:-translate-y-1" 
  />

  {/* 3. The "Great" Underline: Grows from Start to End */}
  <span className="absolute bottom-0 inset-s-0h-0.5 w-0 bg-(--brand-primary) transition-all duration-500 ease-expo group-hover:w-full" />
</Link>

            {/* Custom GitHub SVG Link */}
            <Link 
              href={githubUrl} 
              target="_blank" 
              className="flex items-center justify-center w-12 h-12 bg-black/40 border border-white/20 text-white hover:bg-white hover:text-black transition-all rounded-full"
              aria-label="GitHub Repository"
            >
              <svg 
                role="img" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Permanent Metadata */}
      <div className="mt-8 flex justify-between items-start">
        <div className="space-y-2">
          <h3 className="text-3xl font-black text-(--text-main) uppercase tracking-tighter leading-none group-hover:text-(--brand-primary) transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-x-3">
             <div className="h-px w-6 bg-(--brand-primary)" />
             <p className="text-[10px] font-bold text-(--text-muted) uppercase tracking-[0.2em]">
               {skills.slice(0, 3).join(' • ')}
             </p>
          </div>
        </div>
        
      </div>

    </div>
  );
};

export default ProjectCard;