import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, ChevronRight, Code2, ExternalLink, Network, Phone, Server, Globe, Cpu } from "lucide-react";
import { GithubMark, PortfolioHeader, ResumeDownloadMenu } from "@/components/portfolio-interactive";
import { ProjectGallery } from "@/components/project-gallery";
import { engagementLabel, formatProjectDateRange, getDictionary, getLocale, getLocalizedProject, locales, type Locale } from "@/lib/i18n";
import { getProjectSlug, projects, technologies, type PortfolioProject } from "@/lib/portfolio-data";

function AndroidLogo({ className, size = 20 }: { className?: string, size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5556 8.2323 13.8436 7.825 12 7.825c-1.8436 0-3.5552.4073-5.1368 1.1254L4.8409 5.4473a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6893-7.5743-6.1185-9.4396"/>
    </svg>
  );
}

function TelegramIcon({ className, size = 20 }: { className?: string, size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
      <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z"/>
    </svg>
  );
}

function RichText({ value }: { value: string }) {
  const [before, highlight, after] = value.split(/<highlight>|<\/highlight>/);
  return <>{before}<span>{highlight}</span>{after}</>;
}

const techIcons: Record<string, string> = {
  "Next.js": "nextdotjs/white",
  "Next.js 16": "nextdotjs/white",
  "TypeScript": "typescript",
  "React Three Fiber": "threedotjs/white",
  "Three.js": "threedotjs/white",
  "Framer Motion": "framer/white",
  "Prisma": "prisma/white",
  "PostgreSQL": "postgresql",
  "Laravel": "laravel",
  "Laravel Reverb": "laravel",
  "PHP": "php",
  "Filament": "filament",
  "Flutter": "flutter",
  "Dart": "dart",
  "Vercel": "vercel/white",
  "Vercel Blob": "vercel/white",
  "Firebase": "firebase",
  "Windows Server": "windows",
  "Kotlin": "kotlin",
  "React Native": "react",
  "Expo": "expo/white",
  "C++": "cplusplus",
  "Arduino C++": "arduino",
  "MySQL": "mysql",
  "Tailwind CSS": "tailwindcss",
  "Tailwind CSS v4": "tailwindcss",
  "ESP32": "espressif",
  "JavaScript": "javascript",
  "Chart.js": "chartdotjs",
  "Android SDK": "android",
  "GSAP": "greensock",
  "Zod": "zod",
  "SQLite": "sqlite",
  "Drift / SQLite": "sqlite"
};

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = getLocale(rawLocale);
  const d = getDictionary(locale).home;
  const localizedProjects = projects.map((project) => getLocalizedProject(project, locale));

  return <main className="site-shell">
    <PortfolioHeader locale={locale} />
    <section id="top" className="hero-section section-frame">
      <div className="hero-grid-line" />
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> {d.eyebrow}</p>
        <p className="hero-founder-note">{d.founderNote}</p>
        <h1><RichText value={d.heroTitle} /></h1>
        <p className="hero-lead">{d.heroLead}</p>
        <div className="hero-actions"><a href="#contact" className="button button-primary">{d.contactCta} <ArrowUpRight size={16} /></a><a href="#work" className="button button-outline">{d.exploreWork} <ArrowDown size={16} /></a><ResumeDownloadMenu locale={locale} variant="hero" /></div>
        <div className="hero-proof"><div><strong>{projects.length}</strong><span>{d.proof[0]}</span></div><div><strong>{technologies.length}</strong><span>{d.proof[1]}</span></div><div><strong>{locales.length}</strong><span>{d.proof[2]}</span></div></div>
      </div>
      <div className="hero-portrait-wrap"><div className="portrait-card"><div className="portrait-meta"><span>BASSAM ALHAKIM</span><span>SYSTEMS ENGINEER</span></div><div className="portrait-image"><Image src="/developer-hero-576.webp" alt={d.portraitAlt} fill priority fetchPriority="high" unoptimized sizes="(max-width: 900px) 82vw, 420px" className="object-cover object-top" /></div><div className="portrait-footer"><span>{d.portraitLocation}</span><span>{d.portraitDiscipline}</span></div></div></div>
      <div className="hero-index"><span>{d.scrollToExplore}</span><ArrowDown size={16} /></div>
    </section>
    <section id="about" className="manifesto-section section-frame"><div className="section-kicker"><span>01</span><span>{d.aboutKicker}</span></div><div className="manifesto-layout"><h2><RichText value={d.aboutTitle} /></h2><div className="manifesto-copy">{d.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a href="#contact" className="text-link">{d.aboutLink} <ArrowUpRight size={15} /></a></div></div></section>
    <section id="approach" className="approach-section section-frame"><div className="section-kicker"><span>02</span><span>{d.approachKicker}</span></div><div className="section-heading-row"><div><p className="eyebrow">{d.approachEyebrow}</p><h2><RichText value={d.approachTitle} /></h2></div><p className="section-intro">{d.approachIntro}</p></div><div className="capability-grid">{[[Network, d.expertise[0]], [Code2, d.expertise[1]], [Server, d.expertise[2]]].map(([Icon, capability], index) => { const IconComponent = Icon as typeof Network; const [title, , description] = capability as readonly string[]; return <article key={title} className="capability-card"><span className="card-number">0{index + 1}</span><IconComponent size={23} strokeWidth={1.5} /><h3>{title}</h3><p>{description}</p><span className="card-arrow"><ChevronRight size={16} /></span></article>; })}</div><div className="expertise-panel"><div className="expertise-panel-heading"><span className="tech-label">{d.coreTechnologies}</span><span className="expertise-note">{d.expertiseNote}</span></div><div className="expertise-grid">{d.expertise.map(([label, stack, description]) => <div key={label}><span className="expertise-group-label">{label}</span><strong>{stack}</strong><small>{description}</small></div>)}</div></div><div className="tech-strip"><span className="tech-label">{d.workingToolkit}</span><div className="tech-list">{technologies.map((technology) => <span key={technology} className="tech-chip"><img src={`https://cdn.simpleicons.org/${techIcons[technology] || 'react'}`} alt="" width="14" height="14" className="tech-icon" loading="lazy" /> {technology}</span>)}</div></div></section>
    <section id="work" className="work-section section-frame"><div className="section-kicker"><span>03</span><span>{d.workKicker}</span></div><div className="section-heading-row work-heading"><div><p className="eyebrow">{d.workEyebrow}</p><h2><RichText value={d.workTitle} /></h2></div><p className="section-intro">{d.workIntro}</p></div><FeaturedSolutions locale={locale} /><div className="project-list">{localizedProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} locale={locale} />)}</div><div className="all-work-row"><span>{d.repositories}</span><a href="https://github.com/bassamdev711?tab=repositories" target="_blank" rel="noreferrer" className="text-link">{d.viewRepositories} <ExternalLink size={15} /></a></div></section>
    <OrasoftSection locale={locale} />
    <section id="contact" className="contact-section section-frame"><div className="contact-panel"><div className="contact-topline"><span>{d.contactLabel}</span><span>{d.contactAvailability}</span></div><div className="contact-content"><p className="eyebrow"><span className="eyebrow-line" /> {d.contactEyebrow}</p><h2><RichText value={d.contactTitle} /></h2><p>{d.contactDescription}</p><div className="contact-actions"><a href="mailto:bassam.alhakim.dev@gmail.com" className="button button-light">{d.contactEmailCta} <ArrowUpRight size={17} /></a><a href="https://wa.me/967780500363" target="_blank" rel="noreferrer" className="button button-outline">{d.whatsappCta} <ArrowUpRight size={17} /></a></div></div><div className="contact-links"><a href="https://t.me/bassam_alhakim" target="_blank" rel="noreferrer" title="Telegram @bassam_alhakim"><TelegramIcon size={17} /> @bassam_alhakim</a><a href="https://github.com/bassamdev711" target="_blank" rel="noreferrer"><GithubMark size={17} /> GitHub</a><a href="https://www.linkedin.com/in/bassam-al-hakim-b4007a40b" target="_blank" rel="noreferrer"><BriefcaseBusiness size={17} /> LinkedIn</a><a href="tel:+967780500363"><Phone size={17} /> +967 780 500 363</a></div></div></section>
    <footer className="site-footer section-frame"><div className="footer-brand"><span className="brand-symbol">BA</span><span>© 2026 Bassam Alhakim</span></div><span>{d.footerDesigned}</span><a href="#top" className="footer-top">{d.backToTop} <ArrowUpRight size={15} /></a></footer>
  </main>;
}

function FeaturedSolutions({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).home;
  const entries = [
    { href: `/${locale}/projects/restaurant-erp`, external: false },
    { href: `/${locale}/projects/maten`, external: false },
    { href: "https://github.com/bassamdev711/otil", external: true },
    { href: `/${locale}/projects/fadl-azzam`, external: false },
  ];
  return <section className="featured-solutions" aria-labelledby="featured-solutions-heading">
    <div className="featured-solutions-heading">
      <h3 id="featured-solutions-heading">{d.shortlistTitle}</h3>
      <p>{d.shortlistLead}</p>
    </div>
    <div className="featured-solutions-grid">
      {entries.map(({ href, external }, index) => {
        const [name, detail] = d.shortlistItems[index];
        const content = <><span className="featured-solutions-number">0{index + 1}</span><strong>{name}</strong><span className="featured-solutions-detail">{detail}</span><span className="featured-solutions-link">{external ? d.sourceCta : d.caseStudyCta} <ArrowUpRight size={14} aria-hidden="true" /></span></>;
        return external
          ? <a key={href} href={href} target="_blank" rel="noreferrer" className="featured-solution">{content}</a>
          : <Link key={href} href={href} className="featured-solution" prefetch={false}>{content}</Link>;
      })}
    </div>
  </section>;
}

function ProjectCard({ project, index, locale }: { project: PortfolioProject; index: number; locale: Locale }) {
  const dictionary = getDictionary(locale);
  const d = dictionary.gallery;
  const dateRange = formatProjectDateRange(project.startDate, project.endDate, locale);
  const isFeatured = index === 0;
  const isAndroid = project.stack.some(s => ['Android SDK', 'Flutter', 'Kotlin', 'React Native'].includes(s));
  const isIoT = project.stack.includes('ESP32');
  const isWeb = !isAndroid && !isIoT;
  
  const isTelegram = project.live.includes("t.me");
  
  return <article className={`project-card ${isFeatured ? "project-card-featured" : "project-card-standard"} project-${project.accent}`}><div className="project-details"><div className="project-topline"><span>{project.eyebrow}</span><span>{project.number}</span></div><div className="project-meta"><span className="project-meta-period">{dateRange ? <><CalendarDays size={13} aria-hidden="true" /> <span>{dateRange}</span></> : null}</span><span className="project-meta-type">{engagementLabel(project.engagement, locale)}</span></div><h3 style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>{project.name}{isAndroid && <span style={{ color: '#3DDC84', display: 'flex', opacity: 0.9 }} title="Android Application"><AndroidLogo size={24} /></span>}{isWeb && <span style={{ color: 'var(--blue)', display: 'flex', opacity: 0.7 }} title="Web Platform"><Globe size={20} strokeWidth={2} /></span>}{isIoT && <span style={{ color: 'var(--amber)', display: 'flex', opacity: 0.7 }} title="IoT System"><Cpu size={20} strokeWidth={2} /></span>}</h3><p className="project-title">{project.title}</p><p className="project-description">{project.description}</p><p className="project-impact"><Check size={15} /> {project.impact}</p><ProjectGallery project={project} featured={isFeatured} locale={locale} dictionary={d} /><div className="project-bottom"><div className="project-stack">{project.stack.map((item) => <span key={item} className="tech-chip" style={{ padding: '0.25rem 0.5rem', fontSize: '0.65rem' }}>{techIcons[item] && <img src={`https://cdn.simpleicons.org/${techIcons[item]}`} alt="" width="12" height="12" className="tech-icon" loading="lazy" />}{item}</span>)}</div><div className="project-links"><Link href={`/${locale}/projects/${getProjectSlug(project)}`} className="text-link">{dictionary.home.caseStudyCta} <ArrowUpRight size={15} /></Link><a href={project.live} target="_blank" rel="noreferrer" className="text-link">{isTelegram ? <>{locale === "ar" ? "اطلب عرضًا على تليجرام" : "Request a demo on Telegram"} <TelegramIcon size={16} /></> : <>{locale === "ar" ? "عرض المشروع" : "View project"} <ArrowUpRight size={15} /></>}</a>{project.external !== project.live && project.external.includes("github.com/") && <a href={project.external} target="_blank" rel="noreferrer" aria-label={`${locale === "ar" ? "عرض مصدر" : "View"} ${project.name} ${locale === "ar" ? "على GitHub" : "source on GitHub"}`}><GithubMark size={17} /></a>}</div></div></div></article>;
}

function OrasoftSection({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).home;
  const images = [
    { src: "/orasoft/website-importance-comparison.webp", alt: locale === "ar" ? "مقارنة مرئية لأهمية حضور Orasoft الرقمي" : "Orasoft website presence comparison visual" },
    { src: "/orasoft/brand-message.webp", alt: locale === "ar" ? "رسالة علامة Orasoft ومنتجها الرقمي" : "Orasoft brand message and digital product visual" },
    { src: "/orasoft/services-promo.webp", alt: locale === "ar" ? "خدمات Orasoft وتجارب الويب والهاتف" : "Orasoft services visual showing web and mobile experiences" },
    { src: "/orasoft/phone-promo.webp", alt: locale === "ar" ? "تجربة منتج Orasoft على الهاتف" : "Orasoft mobile product experience visual" },
    { src: "/orasoft/laptop-hero.webp", alt: locale === "ar" ? "موقع Orasoft معروض على حاسوب محمول" : "Orasoft website shown on a laptop" },
    { src: "/orasoft/future-business.webp", alt: locale === "ar" ? "تصور الأعمال الرقمية المستقبلية لدى Orasoft" : "Orasoft digital business visual" },
  ];
  return <section id="orasoft" className="orasoft-section section-frame"><div className="section-kicker"><span>04</span><span>{d.orasoftKicker}</span></div><div className="orasoft-intro"><div><p className="eyebrow"><span className="eyebrow-line" /> {d.orasoftEyebrow}</p><h2><RichText value={d.orasoftTitle} /></h2></div><div className="orasoft-copy"><p>{d.orasoftDescription}</p><p className="orasoft-services-line">{d.orasoftServices}</p><div className="orasoft-actions"><a href="https://orasoft.vercel.app/" target="_blank" rel="noreferrer" className="button button-primary">{d.visitOrasoft} <ExternalLink size={15} /></a><a href="https://orasoft.vercel.app/work" target="_blank" rel="noreferrer" className="button button-outline">{d.viewCompanyWork} <ArrowUpRight size={15} /></a></div></div></div><div className="orasoft-process">{d.orasoftProcess.map((step) => <span key={step}>{step}</span>)}</div><div className="orasoft-gallery" aria-label={locale === "ar" ? "معرض صور Orasoft" : "Orasoft visual gallery"}>{images.map((image, index) => <a key={image.src} href={image.src} target="_blank" rel="noreferrer" className={`orasoft-image orasoft-image-${index + 1}`} aria-label={`${locale === "ar" ? "فتح الصورة بالحجم الكامل" : "Open full-size image"}: ${image.alt}`}><Image src={image.src} alt={image.alt} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" /></a>)}</div></section>;
}
