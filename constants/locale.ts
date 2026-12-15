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
      highlights: "Highlights",
      flavorTags: "Flavor Tags",
      liveAt: "Live at",
    },
    about: {
      title: "Bazhena Dementyeva",
      subtitle: 'Pronounced with "zh" as in "genre";\nMaria also works.',
      role: "Senior Software Engineer",
      roleSwaps: [
        "Senior Software Engineer",
        "Full-Stack Product Builder",
        "Web, Backend & Mobile Systems",
      ],
      location: "Sydney, Australia • She/Her",
      professionalIdentity:
        "Professionally, I go by Bazhena Dementyeva. I also respond to Maria Dementyeva or Maria Demy, and online I'm bashdemy.",
      cardTitle: "About",
      skillsTitle: "Skills & Technologies",
      professionalIdentityLabel: "Professional Identity",
      strengthsTitle: "Key Strengths",
      ctaContact: "Contact me",
      ctaContactHover: "Say hello",
      ctaExperience: "View experience",
      ctaExperienceHover: "Explore work",
      strengths: undefined,
      intro: [
        "I’m Bazhena Dementyeva, a senior software engineer in Sydney building web, backend and mobile products. I bring full-stack experience across product teams, startup environments and production systems, taking user problems from discovery to shipped implementation.",
        "My recent work spans TypeScript, Node.js, GraphQL, React Native, Go, PostgreSQL, and microservices. I also bring experience in React, Next.js, Java Spring Boot, AWS, CI/CD, and workflow automation.",
        "I care about reliable delivery, readable systems, and the kind of team culture where people can do good work without needing to perform confidence all day.",
      ],
    },
    apps: {
      section: {
        title: "Experience & Projects",
        subtitle:
          "Selected roles, client work, education, and technical projects.",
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
      noResults: "No projects match the selected filter.",
      resetFilters: "Show all projects",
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
          "Open to engineering roles, technical collaborations, and women-in-tech community work.",
      },
      cards: {
        linkedin: {
          title: "LinkedIn",
          subtitle: "work and professional updates",
        },
        github: {
          title: "GitHub",
          subtitle: "code, experiments, and projects",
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
          subtitle: "you can always find me at one of the Sydney events",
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
      highlights: "Главное",
      flavorTags: "Теги",
      liveAt: "Доступно на",
    },
    about: {
      title: "Бажена Дементьева",
      subtitle: 'Звук "ж" как в "жанр".\nМожно просто Мария.',
      role: "Старший инженер-программист",
      roleSwaps: [
        "Старший инженер-программист",
        "Full-Stack продуктовый инженер",
        "Веб, backend и мобильные системы",
      ],
      location: "Сидней, Австралия • she/her",
      professionalIdentity:
        "По работе я Бажена Дементьева. Отзываюсь на Марию Дементьеву и Maria Demy, а онлайн я — bashdemy.",
      cardTitle: "Обо мне",
      skillsTitle: "Навыки и технологии",
      professionalIdentityLabel: "Профессиональное имя",
      strengthsTitle: "Сильные стороны",
      ctaContact: "Связаться",
      ctaContactHover: "Написать",
      ctaExperience: "Посмотреть опыт",
      ctaExperienceHover: "Смотреть работы",
      strengths: [
        "Думаю системно и руками довожу архитектуру до простых решений.",
        "Люблю автоматизировать рутину и упрощать процессы для команд.",
        "Умею общаться с пользователями и переводить боль в задачи.",
        "Веду инициативы по инклюзивности и поддержке женщин в ИТ.",
      ],
      intro: [
        "Инженер-программист с full-stack опытом в продуктовых командах, стартапах и продакшн-системах. Мне интересны задачи, где понятная пользовательская проблема встречается с аккуратной инженерией.",
        "Последний опыт включает TypeScript, Node.js, GraphQL, React Native, Go, PostgreSQL и микросервисы. Также работаю с React, Next.js, Java Spring Boot, AWS, CI/CD и автоматизацией процессов.",
        "Ценю надежную поставку, читаемые системы и командную культуру, где людям не нужно постоянно изображать уверенность, чтобы хорошо работать.",
      ],
    },
    apps: {
      section: {
        title: "Опыт и проекты",
        subtitle: "Роли, клиентские проекты, образование и технические работы.",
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
          "Открыта к инженерным ролям, техническим коллаборациям и инициативам для женщин в ИТ.",
      },
      cards: {
        linkedin: { title: "LinkedIn", subtitle: "по работе" },
        github: { title: "GitHub", subtitle: "код и проекты" },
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
