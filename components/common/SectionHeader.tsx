import { useTranslations } from "next-intl";

const SectionHeader = ({text} : {text: string}) => {
     const t = useTranslations();
  return (
    <div className="mb-6 flex items-center justify-center gap-x-4 animate-fade-in">
        <div className="w-8 h-[1px] bg-[var(--brand-primary)]" />
        <span className="text-xl font-black uppercase tracking-[0.4em] text-[var(--brand-primary)]">
          {t(`${text}`)}
        </span>
      </div>
  )
}

export default SectionHeader