export type Locale = "en" | "ru";

export const LOCALE_OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: "en", label: "EN" },
  { value: "ru", label: "RU" },
];

export const LOCALE_COPY = {
  en: {
    nav: {
      about: "About",
      apps: "Experience",
      personalProjects: "Personal Projects",
      contact: "Contact",
    },
    common: {
      expand: "Expand",
      collapse: "Collapse",
      techStack: "Tech Stack",
      or: "or",
      highlights: "What it does",
      flavorTags: "Tags",
      liveAt: "Live at",
    },
    about: {
      title: "Bazhena Dementyeva",
      subtitle: 'Pronounced with "zh" as in "genre";\nMaria also works.',
      role: "Senior Software Engineer",
      roleSwaps: [
        "Senior Software Engineer",
        "Full-Stack Developer",
        "Open to select web projects",
      ],
      location: "Sydney, Australia • She/Her",
      professionalIdentity:
        "At work I go by Bazhena Dementyeva. I also answer to Maria Dementyeva or Maria Demy, and online I'm bashdemy.",
      cardTitle: "About",
      skillsTitle: "Skills & Technologies",
      professionalIdentityLabel: "Names",
      strengthsTitle: "How I work",
      ctaContact: "Contact me",
      ctaContactHover: "Say hello",
      ctaExperience: "View experience",
      ctaExperienceHover: "Explore work",
      strengths: undefined,
      intro: [
        "I’m Bazhena Dementyeva, a Sydney-based senior software engineer working across web, backend, and mobile. Most of my career has been in startups and product teams—figuring out what actually needs to be built and getting it into production cleanly.",
        "Day to day I work mostly with TypeScript, Node.js, GraphQL, React Native, Go, and PostgreSQL, alongside React, Next.js, Spring Boot, AWS, and GCP.",
        "Outside my day job, I also design and build websites for small businesses, studios, and founders. I care about reliable code, readable systems, and team cultures where people can do good work without performing confidence all day.",
      ],
    },
    apps: {
      section: {
        title: "Experience & Projects",
        subtitle:
          "Engineering roles, client websites, and university projects.",
      },
      categories: {
        all: "All",
        work: "Engineering Roles",
        client: "Client Work",
        education: "Education & Capstone",
      },
      filterBy: "Filtered by",
      clearFilter: "Clear",
      searchPlaceholder: "Search projects, roles, or tech...",
      clearSearch: "Clear search",
      views: {
        orbit: "Orbit Spiral",
        accordion: "Image Accordion",
      },
      orbitHint: "Drag or click any card to orbit forward",
      accordionHint: "Hover or tap a panel to expand",
      pauseOrbit: "Pause orbit",
      resumeOrbit: "Resume orbit",
      prevProject: "Previous project",
      nextProject: "Next project",
      noResults: "No projects match that filter.",
      resetFilters: "Show all projects",
      projectInviteLead:
        "Have a website or product idea? I take on select client projects on the side.",
      projectInviteCta: "Get in touch",
      statuses: {
        Production: "Production",
        Completed: "Completed",
        "In Development": "In Development",
        Planning: "Planning",
        "Current Role": "Current Role",
        "Currently in Progress": "Currently in Progress",
      },
    },
    personalProjects: {
      section: { title: "Personal Projects", subtitle: "Just for fun." },
    },
    contact: {
      section: {
        title: "Contact",
        subtitle:
          "Always happy to chat about client websites, side projects, engineering collaborations, or women-in-tech events.",
      },
      cards: {
        linkedin: {
          title: "LinkedIn",
          subtitle: "work, projects, and DMs",
        },
        github: {
          title: "GitHub",
          subtitle: "code and side projects",
        },
        substack: {
          title: "Substack",
          subtitle: "essays and notes",
        },
        instagram: {
          title: "Instagram",
          subtitle: "photos, bread, and Brazilian jiu-jitsu",
        },
        herTechCircle: {
          title: "Her Tech Circle",
          subtitle: "you can usually find me at the Sydney events",
        },
      },
    },
    footer: {
      builtBy: "Built by bashdemy ♡",
      role: "Senior Software Engineer • Sydney, Australia",
      home: "Home",
      privacy: "Privacy",
      terms: "Terms",
    },
    humanTouch: {
      title: "Outside Work",
      body: [
        "Outside engineering, I train Brazilian jiu-jitsu, bake bread, and help organise women-led community events.",
        "I also live with Sushi, a cat with strong opinions about desk space.",
      ],
      images: [
        {
          src: "/bread.jpg",
          alt: "Freshly baked bread",
          caption: "Freshly baked sourdough",
        },
        {
          src: "/jits.jpg",
          alt: "Brazilian jiu-jitsu training",
          caption: "Brazilian jiu-jitsu on the mats",
        },
        {
          src: "/cat-picture.jpg",
          alt: "Cat picture",
          caption: "Sushi, supervising desk space",
        },
      ],
      stackHint: "Hover to fan · Click to shuffle",
      prev: "Previous image",
      next: "Next image",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      apps: "Опыт",
      personalProjects: "Проекты",
      contact: "Контакты",
    },
    common: {
      expand: "Развернуть",
      collapse: "Свернуть",
      techStack: "Технологии",
      or: "или",
      highlights: "Что внутри",
      flavorTags: "Теги",
      liveAt: "Ссылка",
    },
    about: {
      title: "Бажена Дементьева",
      subtitle: 'Звук "ж" как в "жанр".\nМожно просто Мария.',
      role: "Старший инженер-программист",
      roleSwaps: [
        "Старший инженер-программист",
        "Full-Stack разработчик",
        "Открыта к веб-проектам",
      ],
      location: "Сидней, Австралия • she/her",
      professionalIdentity:
        "По работе я Бажена Дементьева. Отзываюсь на Марию Дементьеву и Maria Demy, а онлайн я — bashdemy.",
      cardTitle: "Обо мне",
      skillsTitle: "Навыки и технологии",
      professionalIdentityLabel: "Имена",
      strengthsTitle: "Как я работаю",
      ctaContact: "Связаться",
      ctaContactHover: "Написать",
      ctaExperience: "Посмотреть опыт",
      ctaExperienceHover: "Смотреть работы",
      strengths: [
        "Довожу задачи от идеи до продакшна без лишней сложности.",
        "Люблю автоматизировать рутину и делать процессы проще.",
        "Спокойно разбираюсь в нечётких требованиях и напрямую общаюсь с пользователями.",
        "Участвую в комьюнити и помогаю организовывать ивенты для женщин в ИТ.",
      ],
      intro: [
        "Я Бажена Дементьева, старший разработчик в Сиднее. Работаю с вебом, бэкендом и мобильными приложениями — в основном в стартапах и продуктовых командах.",
        "В последние годы чаще всего пишу на TypeScript, Node.js, GraphQL, React Native, Go и PostgreSQL; также работала с React, Next.js, Java Spring Boot, AWS и GCP.",
        "Помимо основной работы, делаю сайты на заказ для небольших студий, проектов и фаундеров. Ценю надежный код, понятные системы и команды, где не нужно постоянно изображать уверенность, чтобы хорошо работать.",
      ],
    },
    apps: {
      section: {
        title: "Опыт и проекты",
        subtitle: "Работа, клиентские сайты и учебные проекты.",
      },
      categories: {
        all: "Все",
        work: "Инженерия и роли",
        client: "Клиентские проекты",
        education: "Образование",
      },
      filterBy: "Фильтр по",
      clearFilter: "Сбросить",
      searchPlaceholder: "Поиск проектов, ролей или технологий...",
      clearSearch: "Очистить поиск",
      views: {
        orbit: "Спираль-орбита",
        accordion: "Аккордеон",
      },
      orbitHint: "Перетащите или нажмите карточку для вращения",
      accordionHint: "Наведите или нажмите на панель",
      pauseOrbit: "Пауза орбиты",
      resumeOrbit: "Запустить орбиту",
      prevProject: "Предыдущий проект",
      nextProject: "Следующий проект",
      noResults: "Нет проектов по выбранному фильтру.",
      resetFilters: "Показать все",
      projectInviteLead:
        "Нужен сайт или есть идея проекта? Периодически беру интересные клиентские заказы.",
      projectInviteCta: "Написать мне",
      statuses: {
        Production: "Продакшн",
        Completed: "Завершено",
        "In Development": "В разработке",
        Planning: "Планирование",
        "Current Role": "Текущая роль",
        "Currently in Progress": "В процессе",
      },
    },
    personalProjects: {
      section: {
        title: "Личные проекты",
        subtitle: "Для души.",
      },
    },
    contact: {
      section: {
        title: "Связаться",
        subtitle:
          "Пишите, если нужен сайт, есть идея совместного проекта или повод увидеться на ивентах для женщин в ИТ.",
      },
      cards: {
        linkedin: {
          title: "LinkedIn",
          subtitle: "работа, проекты и сообщения",
        },
        github: { title: "GitHub", subtitle: "код и пет-проекты" },
        substack: { title: "Substack", subtitle: "эссе и заметки" },
        instagram: {
          title: "Instagram",
          subtitle: "фото, хлеб и бразильское джиу-джитсу",
        },
        herTechCircle: {
          title: "Her Tech Circle",
          subtitle: "я на ивентах в Сиднее",
        },
      },
    },
    footer: {
      builtBy: "Сделано bashdemy ♡",
      role: "Старший инженер-программист • Сидней, Австралия",
      home: "Главная",
      privacy: "Приватность",
      terms: "Условия",
    },
    humanTouch: {
      title: "Вне работы",
      body: [
        "Вне разработки я занимаюсь бразильским джиу-джитсу, пеку хлеб и помогаю организовывать женские комьюнити.",
        "Еще со мной живет кошка Суши, у которой сильное мнение о том, кому принадлежит рабочий стол.",
      ],
      images: [
        {
          src: "/bread.jpg",
          alt: "Свежий домашний хлеб",
          caption: "Свежий домашний хлеб",
        },
        {
          src: "/jits.jpg",
          alt: "Тренировка по бразильскому джиу-джитсу",
          caption: "Тренировки по джиу-джитсу",
        },
        {
          src: "/cat-picture.jpg",
          alt: "Кошка Суши",
          caption: "Суши следит за рабочим столом",
        },
      ],
      stackHint: "Наведите для веера · Клик для смены",
      prev: "Предыдущее фото",
      next: "Следующее фото",
    },
  },
};
