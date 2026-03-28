import { useTranslations } from "next-intl";
import ProjectCard from "./ProjectCard";
import SectionHeader from "../common/SectionHeader";

export default function Projects() {
  const t = useTranslations('Projects');

  return (
    <section className="main-section ">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        
        <SectionHeader text="Projects.label" />

        {/* Responsive Grid */}
        <div className="flex items-center gap-10 flex-1 h-full flex-nowrap overflow-hidden">
          <ProjectCard 
            title={t('items.food.title')} 
            githubUrl=""
            imageSrc="/projec-img.webp"
            liveUrl=""
            skills={["CSS", "JS", "ReactJS"]}
          />
          <ProjectCard 
             title={t('items.food.title')} 
            githubUrl=""
            imageSrc="/projec-img.webp"
            liveUrl=""
           skills={["CSS", "JS", "ReactJS"]}
          />
           
        </div>
      </div>
    </section>
  );
}