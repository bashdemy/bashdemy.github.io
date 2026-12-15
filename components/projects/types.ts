import { Locale } from "@/constants/locale";

export type AppCategory = "work" | "client" | "education";

export interface LocalizedFields {
  title?: string;
  description?: string;
  stack?: string[];
  chipsLabel?: string;
  extraLinks?: Array<{
    label: string;
    href: string;
  }>;
  imageAlt?: string;
}

export interface AppData {
  id: number;
  title: string;
  description: string;
  stack: string[];
  status: string;
  statuses?: string[];
  category?: AppCategory;
  categories?: AppCategory[];
  isSubheading?: boolean;
  href?: string;
  imageSrc?: string;
  imageSrcs?: string[];
  imageAlt?: string;
  imageClassName?: string;
  chipsLabel?: string;
  yc?: {
    label: string;
    href: string;
  };
  extraLinks?: Array<{
    label: string;
    href: string;
  }>;
  extraLinksStyle?: string;
  translations?: Partial<Record<Locale, LocalizedFields>>;
}

export const APPS_DATA: AppData[] = [
  {
    id: 5,
    title: "Eucalyptus",
    description:
      "Engineering work on digital healthcare products across web, backend, and mobile systems, with a focus on dependable patient and clinician experiences.",
    stack: [
      "TypeScript",
      "Node.js",
      "GraphQL",
      "React Native",
      "PostgreSQL",
      "Go",
      "Microservices",
      "GCP",
    ],
    status: "Production",
    statuses: ["Current Role", "Production"],
    category: "work",
    href: "https://www.eucalyptus.vc/",
    imageSrc: "/euc.jpg",
    imageAlt: "Eucalyptus logo",
    extraLinks: [
      { label: "Meet Eucalyptus", href: "https://www.eucalyptus.vc/" },
    ],
    translations: {
      ru: {
        description:
          "Инженерная работа над цифровыми медицинскими продуктами: веб, backend и мобильные системы с фокусом на надежный опыт для пациентов и клиницистов.",
        stack: [
          "TypeScript",
          "Node.js",
          "GraphQL",
          "React Native",
          "PostgreSQL",
          "Go",
          "Микросервисы",
          "GCP",
        ],
        extraLinks: [
          {
            label: "О компании Eucalyptus",
            href: "https://www.eucalyptus.vc/",
          },
        ],
        imageAlt: "Логотип Eucalyptus",
      },
    },
  },
  {
    id: 9,
    title: "COSHA:ENERGY",
    description:
      "Designed and built an editorial website for COSHA:ENERGY, a bespoke massage and bodywork studio, featuring smooth scroll motion, interactive service duration toggles, a digital guest loyalty card, gift certificates, and a guided booking flow.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Cloudflare",
    ],
    status: "Production",
    statuses: ["Completed", "Production"],
    categories: ["client", "work"],
    href: "https://coshaenergy.com/",
    imageSrc: "/cosha-energy.jpg",
    imageAlt: "COSHA:ENERGY bespoke massage studio website preview",
    extraLinks: [{ label: "View site", href: "https://coshaenergy.com/" }],
    translations: {
      ru: {
        description:
          "Дизайн и разработка editorial-сайта для студии авторского массажа COSHA:ENERGY: плавная прокрутка и параллакс, интерактивный каталог услуг с переключением длительности, карта гостя, подарочные сертификаты и удобная запись.",
        stack: [
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Framer Motion",
          "Cloudflare",
        ],
        extraLinks: [
          { label: "Открыть сайт", href: "https://coshaenergy.com/" },
        ],
        imageAlt: "Превью сайта студии авторского массажа COSHA:ENERGY",
      },
    },
  },
  {
    id: 6,
    title: "UNSW",
    description:
      "Currently completing a Master of Information Technology at UNSW, specialising in Artificial Intelligence.",
    stack: ["M.IT (Artificial Intelligence)"],
    chipsLabel: "Credentials",
    status: "Currently in Progress",
    statuses: ["Currently in Progress"],
    category: "education",
    isSubheading: true,
    href: "https://www.unsw.edu.au/",
    imageSrc: "/unsw_0.png",
    imageAlt: "UNSW logo",
    extraLinks: [{ label: "UNSW", href: "https://www.unsw.edu.au/" }],
    translations: {
      ru: {
        description:
          "Учусь на Master of Information Technology в UNSW со специализацией в области искусственного интеллекта.",
        stack: ["Магистр ИТ (Искусственный интеллект)"],
        extraLinks: [{ label: "UNSW", href: "https://www.unsw.edu.au/" }],
        imageAlt: "Логотип UNSW",
      },
    },
  },
  {
    id: 7,
    title: "Sonia Kania Photography",
    description:
      "Designed and built a photography portfolio and booking website for Sonia Kania, shaping the visual system, image-led gallery experience, service pages, and contact flow for a small creative business.",
    stack: [
      "Next.js",
      "TypeScript",
      "Responsive Design",
      "Image Optimisation",
      "SEO",
      "Cloudflare",
    ],
    status: "Production",
    statuses: ["Completed", "Production"],
    categories: ["client", "work"],
    href: "https://soniakania.com",
    imageSrc: "/sonia-kania-preview.jpg",
    imageAlt: "Sonia Kania photography portfolio website",
    extraLinks: [{ label: "View site", href: "https://soniakania.com" }],
    translations: {
      ru: {
        description:
          "Дизайн и разработка портфолио и сайта для бронирования съемок Sonia Kania: визуальная система, галереи, страницы услуг и контактный сценарий для небольшого творческого бизнеса.",
        stack: [
          "Next.js",
          "TypeScript",
          "Адаптивный дизайн",
          "Оптимизация изображений",
          "SEO",
          "Cloudflare",
        ],
        extraLinks: [{ label: "Открыть сайт", href: "https://soniakania.com" }],
        imageAlt: "Фотопортфолио Sonia Kania",
      },
    },
  },
  {
    id: 8,
    title: "Elm & Stone Consulting",
    description:
      "Designing and building a website for Elm & Stone Consulting, a technical R&D consultancy supporting validation planning, R&D Tax Incentive evidence, protocol review, and technical documentation for science-driven businesses.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Cloudflare Pages",
      "Cloudflare Functions",
      "SEO",
    ],
    status: "In Development",
    statuses: ["In Development"],
    categories: ["client", "work"],
    href: "https://elmandstone.com.au/",
    imageSrc: "/elm-and-stone-logo.png",
    imageAlt: "Elm & Stone Consulting logo",
    extraLinks: [{ label: "View site", href: "https://elmandstone.com.au/" }],
    translations: {
      ru: {
        description:
          "Дизайн и разработка сайта для Elm & Stone Consulting, технической R&D-консалтинговой компании в области validation planning, R&D Tax Incentive evidence, protocol review и технической документации для science-driven бизнеса.",
        stack: [
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Cloudflare Pages",
          "Cloudflare Functions",
          "SEO",
        ],
        extraLinks: [
          { label: "Открыть сайт", href: "https://elmandstone.com.au/" },
        ],
        imageAlt: "Превью сайта Elm & Stone Consulting",
      },
    },
  },
  {
    id: 2,
    title: "Workflow86 (YC W22)",
    description:
      "Built product features for a workflow automation platform used by operations teams to replace manual business processes with reliable, auditable workflows.",
    stack: ["React", "Java (Spring Boot)", "AWS", "LangChain", "Microservices"],
    status: "Production",
    statuses: ["Completed", "Production"],
    category: "work",
    yc: {
      label: "YC W22",
      href: "https://www.ycombinator.com/companies/workflow86",
    },
    href: "https://www.workflow86.com",
    imageSrc: "/workflow86-icon.png",
    imageAlt: "Workflow86 logo",
    extraLinks: [
      { label: "Open app", href: "https://app.workflow86.com" },
      { label: "Learn more", href: "https://www.workflow86.com" },
    ],
    translations: {
      ru: {
        description:
          "Разрабатывала продуктовые функции для платформы автоматизации рабочих процессов, которая помогает операционным командам заменять ручные процессы надежными workflow.",
        stack: [
          "React",
          "Java (Spring Boot)",
          "AWS",
          "LangChain",
          "Микросервисы",
        ],
        extraLinks: [
          {
            label: "Открыть приложение",
            href: "https://app.workflow86.com",
          },
          { label: "Подробнее", href: "https://www.workflow86.com" },
        ],
        imageAlt: "Логотип Workflow86",
      },
    },
  },
  {
    id: 1,
    title: "Yes Help Network",
    description:
      "Built a youth-led platform focused on early intervention for Domestic & Family Violence, creating a safe digital home for programs, mentorship, resources, and community support.",
    stack: [
      "Next.js",
      "TypeScript",
      "MUI",
      "Tailwind CSS",
      "GitHub Actions",
      "GitHub Pages",
    ],
    status: "Production",
    statuses: ["Completed", "Production"],
    categories: ["work", "client"],
    isSubheading: true,
    href: "https://yeshelpnetwork.github.io/",
    imageSrc: "/yeshelp-brand-lockup.png",
    imageAlt: "Yes Help Network brand lockup",
    extraLinks: [
      {
        label: "View site",
        href: "https://yeshelpnetwork.github.io/",
      },
    ],
    translations: {
      ru: {
        description:
          "Разработала молодежную платформу раннего реагирования на домашнее и семейное насилие: безопасное цифровое пространство для программ, наставничества, ресурсов и поддержки сообщества.",
        stack: [
          "Next.js",
          "TypeScript",
          "MUI",
          "Tailwind CSS",
          "GitHub Actions",
          "GitHub Pages",
        ],
        extraLinks: [
          {
            label: "Открыть сайт",
            href: "https://yeshelpnetwork.github.io/",
          },
        ],
        imageAlt: "Бренд Yes Help Network",
      },
    },
  },
  {
    id: 3,
    title: "Sydney Trains",
    description:
      "Data visualisation software built as a university capstone: processed live GTFS feeds and presented insights across maps, charts, and dashboards. Recognised as runner-up for Best Project at the EIS Projects Trade Show.",
    stack: [
      "Node.js",
      "JavaScript",
      "MySQL",
      "HTML",
      "CSS",
      "GTFS",
      "Data Viz",
    ],
    status: "Completed",
    category: "education",
    href: "https://transportnsw.info/",
    imageSrcs: ["/group.JPG", "/runner-up-project.jpg"],
    imageAlt: "Sydney Trains data visualisation project",
    isSubheading: true,
    extraLinks: [
      {
        label: "Sydney Trains",
        href: "https://transportnsw.info/",
      },
      {
        label: "UOW",
        href: "https://www.uow.edu.au/",
      },
    ],
    translations: {
      ru: {
        description:
          "Софт для визуализации данных (капстон-проект): обрабатывал live GTFS-потоки и показывал инсайты на картах, графиках и дашбордах. Проект занял второе место на ярмарке EIS Projects.",
        extraLinks: [
          {
            label: "Sydney Trains",
            href: "https://transportnsw.info/",
          },
          {
            label: "UOW",
            href: "https://www.uow.edu.au/",
          },
        ],
        imageAlt: "Проект визуализации данных Sydney Trains",
      },
    },
  },
  {
    id: 4,
    title: "UOW",
    description:
      "Bachelor of Computer Science (Software Engineering) at the University of Wollongong, and Certificate IV in Business (BSB40215) at Navitas Professional.",
    stack: [
      "B.CompSci (Software Engineering)",
      "Cert IV in Business (BSB40215)",
    ],
    chipsLabel: "Credentials",
    status: "Completed",
    category: "education",
    isSubheading: true,
    href: "https://www.uow.edu.au/",
    imageSrc: "/grad.jpg",
    imageAlt: "Graduation photo",
    extraLinks: [
      { label: "UOW", href: "https://www.uow.edu.au/" },
      { label: "Navitas", href: "https://www.navitas.com/" },
    ],
    translations: {
      ru: {
        title: "UOW",
        description:
          "Бакалавр компьютерных наук (Software Engineering) в University of Wollongong и Certificate IV in Business (BSB40215) в Navitas Professional.",
        chipsLabel: "Образование",
        extraLinks: [
          { label: "UOW", href: "https://www.uow.edu.au/" },
          { label: "Navitas", href: "https://www.navitas.com/" },
        ],
        imageAlt: "Фото с выпуска",
      },
    },
  },
];

export function getAppCategories(app: AppData): AppCategory[] {
  if (app.categories && app.categories.length > 0) return app.categories;
  if (app.category) return [app.category];
  return ["work"];
}

export function localizeApp(app: AppData, locale: Locale): AppData {
  const translation = app.translations?.[locale];
  if (!translation) return app;

  return {
    ...app,
    title: translation.title ?? app.title,
    description: translation.description ?? app.description,
    stack: translation.stack ?? app.stack,
    chipsLabel: translation.chipsLabel ?? app.chipsLabel,
    extraLinks: translation.extraLinks ?? app.extraLinks,
    imageAlt: translation.imageAlt ?? app.imageAlt,
  };
}

export function isLogoImage(src?: string): boolean {
  if (!src) return false;
  return (
    src.includes("unsw") ||
    src.includes("workflow86") ||
    src.includes("yeshelp") ||
    src.includes("euc") ||
    src.includes("elm-and-stone-logo")
  );
}

export function getPrimaryImage(app: AppData): string {
  if (app.imageSrcs && app.imageSrcs.length > 0) return app.imageSrcs[0];
  return app.imageSrc || "/profile-picture.JPG";
}
