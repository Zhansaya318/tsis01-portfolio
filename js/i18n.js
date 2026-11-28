// i18n.js — all site texts in one file.
// Languages: en (default), kk (Kazakh), ru (Russian).
// Identical keys across languages. HTML elements carry data-i18n="dotted.key";
// main.js reads the current language and fills them in.

window.I18N = {
  en: {
    langName: "ENG",
    owner: {
      name: "Amanbay Zhansaya",
      tagline: "Backend developer · game maker · student"
    },
    nav: {
      home: "Home",
      projects: "Projects",
      contact: "Contact",
      ariaLang: "Choose language",
      ariaTheme: "Switch color theme",
      ariaMenu: "Open navigation menu",
      ariaClose: "Close navigation menu",
      skip: "Skip to content"
    },
    theme: { light: "Light theme", dark: "Dark theme" },
    footer: {
      rights: "Amanbay Zhansaya. No personal data collected."
    },
    page: {
      home: {
        title: "Amanbay Zhansaya — Backend developer",
        desc: "Personal portfolio of Amanbay Zhansaya, 3rd-year Computer Engineering and Software student at KBTU. Backend services in Go, web applications and games."
      },
      projects: {
        title: "Amanbay Zhansaya — Projects",
        desc: "Projects and learning path of Amanbay Zhansaya: Go backend, Unity games, web platforms and 3D modeling."
      },
      contact: {
        title: "Amanbay Zhansaya — Contact",
        desc: "Contact Amanbay Zhansaya: email, GitHub and a contact form. The site collects no personal data."
      },
      notFound: {
        title: "Amanbay Zhansaya — Page not found",
        desc: "The requested page could not be found."
      }
    },
    hero: {
      greeting1: "Hello!",
      greeting2: "Сәлем!",
      greeting3: "Привет!",
      intro: "3rd-year Computer Engineering and Software student at KBTU. I build backend services in Go, web applications and games."
    },
    education: {
      heading: "Education",
      uni: "Kazakh-British Technical University (KBTU)",
      faculty: "School of Information Technology and Engineering (SITE)",
      major: "Major: Computer Engineering and Software",
      year: "3rd year · Almaty",
      prev: "Previous school",
      prevSchool: "School No. 4, Kyzylorda"
    },
    portfolio: {
      heading: "Learning portfolio",
      item1: "Object-Oriented Programming — university platform (JavaScript)",
      item2: "Web Development — movie recommendation platform (Django, TypeScript)",
      item3: "Programming Principles 2 — 2D games (Python)",
      item4: "Programming in Go — expense-analyzer"
    },
    achievements: {
      heading: "Achievements",
      item1: "2nd place (cash prize) at a hackathon with an EdTech platform.",
      item2: "3rd place at a hackathon with an educational project.",
      item3: "Komektez — a healthcare project for elderly people that received a grant from the Presidential Foundation."
    },
    extracurricular: {
      heading: "Extracurricular",
      text: "During my first semester at university I worked as a curator and mathematics teacher for school students."
    },
    hobbies: {
      heading: "Hobbies",
      item1: "Playing guitar",
      item2: "Reading books",
      item3: "Music — analyzing beats and lyrics",
      item4: "Making games in Unity",
      item5: "3D modeling",
      item6: "Learning languages"
    },
    future: {
      heading: "Future plans",
      item1: "Focus on Go backend development.",
      item2: "Looking for a backend internship in summer 2027.",
      item3: "Building REST API services with PostgreSQL and Docker, and a Go game server for Unity multiplayer.",
      item4: "Learning new programming languages."
    },
    timeline: {
      heading: "My path",
      item1: "Python and first games",
      item2: "Web development, JavaScript",
      item3: "Unity (C#) 2D/3D games and 3D modeling in 3ds Max",
      item4: "Started KBTU",
      item5: "Go backend"
    },
    projects: {
      heading: "Projects",
      card1: {
        title: "expense-analyzer",
        desc: "A Go CLI tool that analyzes expenses concurrently using a worker pool built on goroutines and channels."
      },
      card2: {
        title: "Movie recommendation platform",
        desc: "A web platform that recommends films based on user preferences."
      },
      card3: {
        title: "Unity games",
        desc: "A shooter, a maze, an endless runner, an open-world action game, board games, multiplayer games and games with unusual logic and virtual worlds."
      },
      card4: {
        title: "3D modeling",
        desc: "A house interior inspired by the Gorillaz universe, a traditional Japanese house exterior, and an animated subway station and train car."
      }
    },
    contact: {
      heading: "Contact",
      emailLabel: "Email",
      githubLabel: "GitHub",
      githubText: "github.com/Zhansaya318"
    },
    form: {
      heading: "Send a message",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Write your message...",
      submit: "Send",
      ariaName: "Enter your name",
      ariaEmail: "Enter your email address",
      ariaMessage: "Enter your message",
      errName: "Please enter your name.",
      errEmail: "Please enter your email.",
      errEmailInvalid: "Please enter a valid email address.",
      errMessage: "Please enter a message.",
      success: "Opening your email app..."
    },
    privacy: {
      heading: "Privacy",
      text: "This site collects no personal data. Only your language and theme preferences are saved in your browser's localStorage."
    },
    notFound: {
      heading: "Page not found",
      text: "The page you are looking for does not exist or was moved.",
      home: "Back to home"
    }
  },

  kk: {
    langName: "ҚАЗ",
    owner: {
      name: "Аманбай Жансая",
      tagline: "Бэкенд әзірлеуші · ойын жасаушы · студент"
    },
    nav: {
      home: "Басты бет",
      projects: "Жобалар",
      contact: "Байланыс",
      ariaLang: "Тілді таңдау",
      ariaTheme: "Түсті тақырыпты ауыстыру",
      ariaMenu: "Навигация мәзірін ашу",
      ariaClose: "Навигация мәзірін жабу",
      skip: "Мазмұнға өту"
    },
    theme: { light: "Ашық тақырып", dark: "Қараңғы тақырып" },
    footer: {
      rights: "Аманбай Жансая. Жеке деректер жиналмайды."
    },
    page: {
      home: {
        title: "Аманбай Жансая — Бэкенд әзірлеуші",
        desc: "Аманбай Жансаяның жеке портфолиосы, KBTU Computer Engineering and Software мамандығының 3-курс студенті. Go тілінде бэкенд қызметтері, веб-қосымшалар мен ойындар."
      },
      projects: {
        title: "Аманбай Жансая — Жобалар",
        desc: "Аманбай Жансаяның жобалары мен оқу жолы: Go бэкенді, Unity ойындары, веб-платформалар және 3D модельдеу."
      },
      contact: {
        title: "Аманбай Жансая — Байланыс",
        desc: "Аманбай Жансаямен байланыс: эл. пошта, GitHub және байланыс формасы. Сайт жеке деректер жинамайды."
      },
      notFound: {
        title: "Аманбай Жансая — Бет табылмады",
        desc: "Сұралған бет табылмады."
      }
    },
    hero: {
      greeting1: "Hello!",
      greeting2: "Сәлем!",
      greeting3: "Привет!",
      intro: "KBTU-да Computer Engineering and Software мамандығының 3-курс студентімін. Мен Go тілінде бэкенд қызметтерін, веб-қосымшалар мен ойындар жасаймын."
    },
    education: {
      heading: "Білім",
      uni: "Қазақ-Британ техникалық университеті (KBTU)",
      faculty: "Ақпараттық технологиялар және инженерия мектебі (SITE)",
      major: "Мамандық: Computer Engineering and Software",
      year: "3-курс · Алматы",
      prev: "Алдыңғы мектеп",
      prevSchool: "№4 мектеп, Қызылорда"
    },
    portfolio: {
      heading: "Оқу портфолиосы",
      item1: "Объектіге бағытталған бағдарламалау — университет платформасы (JavaScript)",
      item2: "Веб-әзірлеу — фильм ұсыну платформасы (Django, TypeScript)",
      item3: "Бағдарламалау принциптері 2 — 2D ойындар (Python)",
      item4: "Go тілінде бағдарламалау — expense-analyzer"
    },
    achievements: {
      heading: "Жетістіктер",
      item1: "Хакатонда EdTech платформасымен 2-орын (ақшалай сыйлық).",
      item2: "Хакатонда білім беру жобасымен 3-орын.",
      item3: "Komektez — қартарға арналған денсаулық сақтау жобасы, Президенттік қордан грант алды."
    },
    extracurricular: {
      heading: "Үйірмеден тыс",
      text: "Университеттегі алғашқы семестрде мен мектеп оқушыларына куратор және математика пәнінің мұғалімі болып жұмыс істедім."
    },
    hobbies: {
      heading: "Хобби",
      item1: "Гитарада ойнау",
      item2: "Кітап оқу",
      item3: "Музыка — бит пен мәтінді талдау",
      item4: "Unity-да ойын жасау",
      item5: "3D модельдеу",
      item6: "Тіл үйрену"
    },
    future: {
      heading: "Болашақ жоспарлар",
      item1: "Go бэкенд әзірлеуге назар аудару.",
      item2: "2027 жылғы жазда бэкенд стажировкасын іздеу.",
      item3: "PostgreSQL және Dockerмен REST API қызметтерін, сондай-ақ Unity мультиплейеріне арналған Go ойын серверін құру.",
      item4: "Жаңа бағдарламалау тілдерін үйрену."
    },
    timeline: {
      heading: "Менің жолым",
      item1: "Python және алғашқы ойындар",
      item2: "Веб-әзірлеу, JavaScript",
      item3: "Unity (C#) 2D/3D ойындар және 3ds Max-та 3D модельдеу",
      item4: "KBTU-ға түстім",
      item5: "Go бэкенді"
    },
    projects: {
      heading: "Жобалар",
      card1: {
        title: "expense-analyzer",
        desc: "Шығыстарды горутиндер мен арналарға негізделген жұмысшылар бассейні арқылы бір мезгілде талдайтын Go CLI құралы."
      },
      card2: {
        title: "Фильм ұсыну платформасы",
        desc: "Пайдаланушы таңдауларына негізделген фильм ұсынатын веб-платформа."
      },
      card3: {
        title: "Unity ойындары",
        desc: "Шутер, лабиринт, шексіз жүгіретін ойын, ашық әлемді экшн ойыны, тақта ойындары, мультиплейер ойындары және ерекше логика мен виртуалды әлемдерді қамтитын ойындар."
      },
      card4: {
        title: "3D модельдеу",
        desc: "Gorillaz әлемінен шабыттанған үйдің интерьері, дәстүрлі жапон үйінің сырты, сондай-ақ анимациялық метро станциясы мен вагон."
      }
    },
    contact: {
      heading: "Байланыс",
      emailLabel: "Эл. пошта",
      githubLabel: "GitHub",
      githubText: "github.com/Zhansaya318"
    },
    form: {
      heading: "Хабарлама жіберіңіз",
      name: "Атыңыз",
      namePlaceholder: "Атыңызды жазыңыз",
      email: "Эл. пошта",
      emailPlaceholder: "you@example.com",
      message: "Хабарлама",
      messagePlaceholder: "Хабарламаңызды жазыңыз...",
      submit: "Жіберу",
      ariaName: "Атыңызды енгізіңіз",
      ariaEmail: "Эл. пошта мекенжайыңызды енгізіңіз",
      ariaMessage: "Хабарламаңызды енгізіңіз",
      errName: "Атыңызды енгізіңіз.",
      errEmail: "Эл. поштаңызды енгізіңіз.",
      errEmailInvalid: "Дұрыс эл. пошта мекенжайын енгізіңіз.",
      errMessage: "Хабарламаны енгізіңіз.",
      success: "Эл. пошта қолданбасы ашылып жатыр..."
    },
    privacy: {
      heading: "Құпиялылық",
      text: "Бұл сайт жеке деректер жинамайды. Тек тіл мен тақырып таңдауларыңыз браузеріңіздің localStorage-да сақталады."
    },
    notFound: {
      heading: "Бет табылмады",
      text: "Іздеген бетіңіз жоқ немесе жылжытылған.",
      home: "Басты бетке оралу"
    }
  },

  ru: {
    langName: "РУС",
    owner: {
      name: "Аманбай Жансая",
      tagline: "Backend-разработчик · создатель игр · студент"
    },
    nav: {
      home: "Главная",
      projects: "Проекты",
      contact: "Контакты",
      ariaLang: "Выбрать язык",
      ariaTheme: "Сменить цветовую тему",
      ariaMenu: "Открыть меню навигации",
      ariaClose: "Закрыть меню навигации",
      skip: "Перейти к содержанию"
    },
    theme: { light: "Светлая тема", dark: "Тёмная тема" },
    footer: {
      rights: "Аманбай Жансая. Личные данные не собираются."
    },
    page: {
      home: {
        title: "Аманбай Жансая — Backend-разработчик",
        desc: "Личное портфолио Аманбай Жансая, студентки 3-го курса Computer Engineering and Software в KBTU. Backend-сервисы на Go, веб-приложения и игры."
      },
      projects: {
        title: "Аманбай Жансая — Проекты",
        desc: "Проекты и путь обучения Аманбай Жансая: backend на Go, игры на Unity, веб-платформы и 3D-моделирование."
      },
      contact: {
        title: "Аманбай Жансая — Контакты",
        desc: "Связаться с Аманбай Жансая: email, GitHub и форма обратной связи. Сайт не собирает личные данные."
      },
      notFound: {
        title: "Аманбай Жансая — Страница не найдена",
        desc: "Запрошенная страница не найдена."
      }
    },
    hero: {
      greeting1: "Hello!",
      greeting2: "Сәлем!",
      greeting3: "Привет!",
      intro: "Студентка 3-го курса Computer Engineering and Software в KBTU. Я разрабатываю backend-сервисы на Go, веб-приложения и игры."
    },
    education: {
      heading: "Образование",
      uni: "Казахско-Британский технический университет (KBTU)",
      faculty: "Школа информационных технологий и инженерии (SITE)",
      major: "Специальность: Computer Engineering and Software",
      year: "3-й курс · Алматы",
      prev: "Предыдущая школа",
      prevSchool: "Школа № 4, Кызылорда"
    },
    portfolio: {
      heading: "Учебное портфолио",
      item1: "Объектно-ориентированное программирование — платформа университета (JavaScript)",
      item2: "Веб-разработка — платформа рекомендаций фильмов (Django, TypeScript)",
      item3: "Принципы программирования 2 — 2D-игры (Python)",
      item4: "Программирование на Go — expense-analyzer"
    },
    achievements: {
      heading: "Достижения",
      item1: "2-е место (денежный приз) на хакатоне с EdTech-платформой.",
      item2: "3-е место на хакатоне с образовательным проектом.",
      item3: "Komektez — проект в сфере здравоохранения для пожилых людей, получивший грант от Президентского фонда."
    },
    extracurricular: {
      heading: "Внеучебная деятельность",
      text: "В течение первого семестра в университете я работала куратором и преподавателем математики для школьников."
    },
    hobbies: {
      heading: "Хобби",
      item1: "Игра на гитаре",
      item2: "Чтение книг",
      item3: "Музыка — анализ битов и текстов",
      item4: "Создание игр в Unity",
      item5: "3D-моделирование",
      item6: "Изучение языков"
    },
    future: {
      heading: "Планы на будущее",
      item1: "Сосредоточиться на backend-разработке на Go.",
      item2: "Найти backend-стажировку летом 2027 года.",
      item3: "Создавать REST API-сервисы с PostgreSQL и Docker, а также игровой сервер на Go для мультиплеера Unity.",
      item4: "Изучать новые языки программирования."
    },
    timeline: {
      heading: "Мой путь",
      item1: "Python и первые игры",
      item2: "Веб-разработка, JavaScript",
      item3: "Unity (C#) 2D/3D-игры и 3D-моделирование в 3ds Max",
      item4: "Поступление в KBTU",
      item5: "Backend на Go"
    },
    projects: {
      heading: "Проекты",
      card1: {
        title: "expense-analyzer",
        desc: "CLI-утилита на Go, которая анализирует расходы параллельно с помощью пула воркеров на горутинах и каналах."
      },
      card2: {
        title: "Платформа рекомендаций фильмов",
        desc: "Веб-платформа, рекомендующая фильмы на основе предпочтений пользователя."
      },
      card3: {
        title: "Игры на Unity",
        desc: "Шутер, лабиринт, бесконечный раннер, экшн с открытым миром, настольные игры, мультиплеерные игры и игры с необычной логикой и виртуальными мирами."
      },
      card4: {
        title: "3D-моделирование",
        desc: "Интерьер дома по мотивам вселенной Gorillaz, экстерьер традиционного японского дома, а также анимированные станция метро и вагон."
      }
    },
    contact: {
      heading: "Контакты",
      emailLabel: "Email",
      githubLabel: "GitHub",
      githubText: "github.com/Zhansaya318"
    },
    form: {
      heading: "Отправить сообщение",
      name: "Имя",
      namePlaceholder: "Ваше имя",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "Сообщение",
      messagePlaceholder: "Напишите ваше сообщение...",
      submit: "Отправить",
      ariaName: "Введите ваше имя",
      ariaEmail: "Введите ваш email",
      ariaMessage: "Введите ваше сообщение",
      errName: "Пожалуйста, введите ваше имя.",
      errEmail: "Пожалуйста, введите ваш email.",
      errEmailInvalid: "Пожалуйста, введите корректный email.",
      errMessage: "Пожалуйста, введите сообщение.",
      success: "Открываем ваше почтовое приложение..."
    },
    privacy: {
      heading: "Конфиденциальность",
      text: "Этот сайт не собирает личные данные. Только языковые и тематические предпочтения сохраняются в localStorage вашего браузера."
    },
    notFound: {
      heading: "Страница не найдена",
      text: "Страница, которую вы ищете, не существует или была перемещена.",
      home: "Вернуться на главную"
    }
  }
};
