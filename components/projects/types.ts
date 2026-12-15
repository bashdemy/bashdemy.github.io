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
      "Building web, backend, and mobile features for digital healthcare products used by patients and clinicians.",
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
          "Разрабатываю веб-, бэкенд- и мобильные функции для цифровых медицинских продуктов, которыми пользуются пациенты и врачи.",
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
      "Website for COSHA:ENERGY, a massage studio. Built the services menu with 60/90-minute toggles, gift certificates, a digital loyalty card, and booking via Telegram and Instagram.",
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
          "Сайт для студии авторского массажа COSHA:ENERGY: каталог услуг с переключением 60/90 минут, подарочные сертификаты, карта гостя и запись через Telegram и Instagram.",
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
      "Portfolio and booking website for Sydney photographer Sonia Kania—photo galleries, service pages, and an enquiry flow.",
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
          "Портфолио и сайт для записи к сиднейскому фотографу Sonia Kania: фотогалереи, страницы услуг и форма заявки.",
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
      "Website for Elm & Stone Consulting, a technical R&D consultancy helping science-focused teams with validation planning and R&D documentation.",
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
          "Сайт для Elm & Stone Consulting — технического R&D-консалтинга, который помогает научным и продуктовым командам с валидацией и документацией.",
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
      "Product engineering on a workflow automation platform that helps ops teams automate repetitive manual processes.",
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
          "Разрабатывала фичи для платформы автоматизации процессов, которая помогает операционным командам избавляться от ручной рутины.",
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
      "Website for a youth-led non-profit focused on early intervention for Domestic & Family Violence, housing their programs, mentorship info, and support resources.",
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
          "Сайт для молодёжной некоммерческой организации по раннему предотвращению домашнего насилия: программы, наставничество и ресурсы поддержки.",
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
      "University capstone project that turned live Sydney Trains GTFS feeds into maps, charts, and dashboards. Runner-up for Best Project at the EIS Projects Trade Show.",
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
          "Дипломный проект в университете: обрабатывал live GTFS-данные Sydney Trains и показывал их на картах, графиках и дашбордах. Второе место на выставке EIS Projects.",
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
