import { ArrowUpRight } from "lucide-react";
import Card from "@/components/ui/Card";
import MagneticButton from "@/components/ui/MagneticButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionIntro from "@/components/ui/SectionIntro";
import Tag from "@/components/ui/Tag";
import { LOCALE_COPY, Locale } from "@/constants/locale";

interface PersonalProjectsProps {
  id: string;
  locale: Locale;
}

interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  linkLabel: string;
  domain: string;
  highlights: string[];
  tags: string[];
  eyebrow: string;
  translations?: Partial<
    Record<
      Locale,
      {
        title?: string;
        description?: string;
        linkLabel?: string;
        domain?: string;
        highlights?: string[];
        tags?: string[];
        eyebrow?: string;
      }
    >
  >;
}

const PERSONAL_PROJECTS: Project[] = [
  {
    id: "bookshelf",
    title: "Bookshelf",
    description:
      "A simple reading log for books and essays, with short notes and automatic covers so I can actually find what I liked later.",
    link: "https://bookshelf.bashdemy.com",
    linkLabel: "Visit Bookshelf",
    domain: "bookshelf.bashdemy.com",
    highlights: [
      "Fetches book covers, authors, and summaries automatically.",
      "Built for quick notes first, easy sharing second.",
      "A small playground for trying out search and metadata ideas.",
    ],
    tags: ["Reading log", "Book notes", "Side project"],
    eyebrow: "Reading log",
    translations: {
      ru: {
        description:
          "Читательский дневник для книг и эссе с короткими заметками и автоматическими обложками, чтобы легко возвращаться к прочитанному.",
        highlights: [
          "Сам подтягивает обложки, авторов и описания книг.",
          "Сделан для быстрых заметок, которыми удобно делиться.",
          "Небольшая песочница для экспериментов с поиском и метаданными.",
        ],
        tags: ["Книги", "Заметки", "Пет-проект"],
        linkLabel: "Открыть Bookshelf",
        eyebrow: "Читательский лог",
      },
    },
  },
  {
    id: "writing-thoughts",
    title: "Writing & Thoughts",
    description:
      "Essays and loose notes on software engineering, learning, and community.",
    link: "https://bashdemy.substack.com",
    linkLabel: "Visit the Substack",
    domain: "bashdemy.substack.com",
    highlights: [
      "Longer pieces on engineering work and things I'm figuring out.",
      "Notes from talks, interviews, and good conversations.",
      "Drafts and ideas that felt worth putting online.",
    ],
    tags: ["Substack", "Essays", "Notes"],
    eyebrow: "Essays & notes",
    translations: {
      ru: {
        description: "Эссе и заметки про разработку, обучение и сообщества.",
        highlights: [
          "Тексты про инженерную работу и вещи, в которых сама разбираюсь.",
          "Заметки с выступлений, интервью и интересных разговоров.",
          "Черновики и мысли, которыми захотелось поделиться.",
        ],
        tags: ["Substack", "Эссе", "Заметки"],
        linkLabel: "Перейти в Substack",
        eyebrow: "Эссе и заметки",
      },
    },
  },
];

function localizeProject(project: Project, locale: Locale): Project {
  const translation = project.translations?.[locale];
  if (!translation) return project;
  return {
    ...project,
    title: translation.title ?? project.title,
    description: translation.description ?? project.description,
    linkLabel: translation.linkLabel ?? project.linkLabel,
    domain: translation.domain ?? project.domain,
    highlights: translation.highlights ?? project.highlights,
    tags: translation.tags ?? project.tags,
    eyebrow: translation.eyebrow ?? project.eyebrow,
  };
}

const PersonalProjects = ({ id, locale }: PersonalProjectsProps) => {
  const copy = LOCALE_COPY[locale];
  const projects = PERSONAL_PROJECTS.map(project =>
    localizeProject(project, locale)
  );

  return (
    <section id={id} className="section-padding bg-theme-background-alt">
      <div className="container-custom">
        <SectionIntro
          title={copy.personalProjects.section.title}
          subtitle={copy.personalProjects.section.subtitle}
          subtitleClassName="text-base md:text-lg"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delayMs={idx * 120}
              className="h-full"
            >
              <Card
                className={`organic-shimmer organic-shimmer-subtle ${
                  idx % 2 === 0 ? "organic-phase-2" : "organic-phase-3"
                } h-full p-8 shadow-lg shadow-theme-border/40 border border-theme-border/80 bg-theme-background/80 backdrop-blur`}
              >
                <div className="flex flex-col gap-6 h-full">
                  <div>
                    <p
                      className={`text-sm uppercase tracking-wide font-semibold font-heading shimmer-text-accent ${
                        idx % 2 === 0 ? "shimmer-phase-b" : "shimmer-phase-c"
                      } inline-block`}
                    >
                      {project.eyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-theme-primary font-heading">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-theme-secondary font-body description">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-theme-primary font-heading uppercase tracking-wide mb-3">
                      {copy.common.highlights}
                    </p>
                    <ul className="space-y-3 text-theme-secondary font-body">
                      {project.highlights.map(highlight => (
                        <li key={highlight} className="flex gap-2">
                          <span className="text-theme-accent">✦</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-theme-primary font-heading uppercase tracking-wide mb-3">
                      {copy.common.flavorTags}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Tag
                          key={tag}
                          tone="accent"
                          variant="soft"
                          className="px-4 py-1 rounded-full text-sm"
                        >
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-3 border-t border-theme-border/60 pt-4">
                    <span className="text-xs uppercase tracking-widest text-theme-muted font-heading">
                      {copy.common.liveAt}
                    </span>
                    <span className="text-lg font-semibold text-theme-primary font-heading">
                      {project.domain}
                    </span>
                    <MagneticButton
                      as="a"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sheen
                      className="group inline-flex items-center justify-center gap-2 rounded-md bg-theme-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50"
                      aria-label={project.linkLabel}
                    >
                      {project.linkLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </MagneticButton>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalProjects;
