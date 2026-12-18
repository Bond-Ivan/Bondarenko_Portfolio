export type Language = 'ru' | 'en';
export type Localized = { ru: string; en: string };
export const l = (value: Localized, language: Language) => value[language];
export const content = {
  name: { ru: 'Иван Бондаренко', en: 'Ivan Bondarenko' },
  role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer' },
  nav: [
    { id: 'works', label: { ru: 'Работы', en: 'Projects' } },
    { id: 'about', label: { ru: 'Обо мне', en: 'About' } },
    { id: 'experience', label: { ru: 'Опыт', en: 'Experience' } },
    { id: 'stack', label: { ru: 'Стек', en: 'Stack' } },
    { id: 'contacts', label: { ru: 'Контакты', en: 'Contact' } },
  ],
  hero: {
    eyebrow: { ru: 'Фронтенд-разработчик  /  React + TypeScript', en: 'Frontend developer  /  React + TypeScript' },
    title: { ru: 'Разрабатываю сайты и цифровые продукты.', en: 'Building websites and digital products.' },
    description: { ru: 'От вёрстки по Figma до интернет-магазина и веб-сервиса.', en: 'From Figma layouts to online stores and web services.' },
    location: { ru: 'Москва  /  В веб-разработке с 2022 года', en: 'Moscow  /  Building for the web since 2022' },
  },
  about: {
    eyebrow: { ru: 'ОБО МНЕ  /  В ВЕБ-РАЗРАБОТКЕ С 2022 ГОДА', en: 'ABOUT ME  /  BUILDING FOR THE WEB SINCE 2022' },
    first: { ru: 'Я Иван, фронтенд-разработчик из Москвы. На фрилансе делаю сайты с нуля и верстаю по готовым макетам. В компании «Райффайзенбанк» разрабатываю внутренние инструменты для маркетинговой команды.', en: 'I’m Ivan, a frontend developer based in Moscow. As a freelancer, I turn ideas and finished designs into responsive websites. At Raiffeisenbank, I develop internal tools for the marketing team.' },
    second: { ru: 'Мне интересна работа от первого макета до деталей, которые человек замечает уже в браузере: как форма сообщает об ошибке, что происходит после нажатия и удобно ли пользоваться страницей с телефона.', en: 'I care about the details from the first design to the finished browser experience: clear form errors, useful feedback after a click, and comfortable mobile navigation.' },
  },
  experience: [
    { date: { ru: '04.2024 — сейчас', en: '04.2024 — present' }, company: { ru: 'Райффайзенбанк', en: 'Raiffeisenbank' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer' }, text: { ru: 'Разрабатываю формы и интерфейсы для управления контентом, кампаниями и вебинарами. Подключаю API и поддерживаю компоненты UI-кита. Пишу тесты, провожу ревью кода и помогал стажёру освоиться в проекте.', en: 'I develop forms and interfaces for managing content, campaigns and webinars. I integrate APIs and maintain UI kit components. I write tests, review code and helped a junior developer get started.' } },
    { date: { ru: '02.2024 — 03.2024', en: '02.2024 — 03.2024' }, company: { ru: 'Банк ДОМ.РФ', en: 'DOM.RF Bank' }, role: { ru: 'QA-инженер', en: 'QA engineer' }, text: { ru: 'Тестировал веб-продукт вручную, составлял тест-кейсы и чек-листы, фиксировал баги. Проверял регрессии перед релизами.', en: 'I manually tested a web product, prepared test cases and checklists, logged bugs and checked regressions before releases.' } },
    { date: { ru: '05.2022 — 09.2023', en: '05.2022 — 09.2023' }, company: { ru: 'Веб-проекты', en: 'Web projects' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer' }, text: { ru: 'Верстал адаптивные страницы по Figma на HTML и SCSS. Использовал Grid и Flexbox, проверял вёрстку в разных браузерах.', en: 'I built responsive Figma designs with HTML and SCSS, using Grid and Flexbox and checking layouts across browsers.' } },
  ],
  stack: [
    { label: { ru: 'Интерфейсы', en: 'Interfaces' }, value: 'React, TypeScript, JavaScript, Redux' },
    { label: { ru: 'Вёрстка', en: 'Layout' }, value: 'HTML5, CSS3, SCSS, CSS Modules, Grid, Flexbox' },
    { label: { ru: 'Сборка и инструменты', en: 'Build and tools' }, value: 'Vite, Webpack, Gulp, Git, Figma' },
    { label: { ru: 'Качество', en: 'Quality' }, value: 'Jest, unit- и E2E-тесты, DevTools, Postman', valueEn: 'Jest, unit and E2E tests, DevTools, Postman' },
  ],
};

export type Project = {
  slug: string; title: string; category: Localized; description: Localized; summary: Localized;
  cover: string; image: string; accent: string; url: string;
  task: Localized; work: Localized; result: Localized;
  subtitle?: Localized; status?: Localized; overview?: Localized[]; features?: Localized[]; technologies?: string[];
};
export const projects: Project[] = [
  { slug: 'advolatum', title: 'Advolatum', category: { ru: 'ИНТЕРНЕТ-МАГАЗИН ОДЕЖДЫ', en: 'ONLINE CLOTHING STORE' }, description: { ru: 'Магазин одежды с коллекциями, каталогом и корзиной.', en: 'Clothing store with collections, catalogue and cart.' }, summary: { ru: 'Интернет-магазин одежды', en: 'Online clothing store' }, cover: '/design/01-02.jpeg', image: '/design/04-01.jpeg', accent: '#193ec1', url: 'https://bond-ivan.github.io/Advolatum/', task: { ru: 'Показать коллекции одежды и дать покупателю понятный путь к каталогу и корзине.', en: 'Show clothing collections and give shoppers a clear path to the catalogue and cart.' }, work: { ru: 'Фронтенд магазина на React и TypeScript. Для переходов между страницами используется React Router, для оформления компонентов — styled-components.', en: 'Built the store frontend with React and TypeScript. React Router handles navigation, and styled-components styles the interface.' }, result: { ru: 'Опубликованный магазин можно открыть в браузере и пройти путь от главной страницы до каталога. В меню вынесены коллекции, контакты и корзина.', en: 'The published store lets visitors move from the home page to the catalogue. Collections, contacts and cart are available from the menu.' } },
  { slug: 'bm-pravo', title: 'BM Pravo', category: { ru: 'САЙТ ЮРИДИЧЕСКОЙ КОМПАНИИ', en: 'LAW FIRM WEBSITE' }, description: { ru: 'Юридические и консалтинговые услуги', en: 'Legal and consulting services' }, summary: { ru: 'Сайт юридической компании', en: 'Law firm website' }, cover: '/img/bm-pravo-2026.png', image: '/img/bm-pravo-2026.png', accent: '#0c1830', url: 'http://bmpravo.com/', task: { ru: 'Представить юридические и консалтинговые услуги компании в понятной структуре.', en: 'Present the firm’s legal and consulting services clearly.' }, work: { ru: 'Адаптивная вёрстка страниц с акцентом на читаемость и навигацию по услугам.', en: 'Built responsive pages with readable content and clear service navigation.' }, result: { ru: 'Опубликованный сайт знакомит посетителей с услугами юридической компании.', en: 'The published website introduces visitors to the firm’s legal services.' } },
  {"slug": "ink-wok", "title": "INK & WOK", "category": {"ru": "Ресторан и электронная коммерция", "en": "Restaurant & E-commerce"}, "description": {"ru": "Многоязычный сайт ресторана, сочетающий современную китайскую эстетику, интерактивное меню, корзину, пошаговое оформление заказа и бронирование столиков.", "en": "A multilingual restaurant website combining modern Chinese aesthetics with an interactive menu, shopping cart, multi-step checkout, and table reservation flows."}, "summary": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website"}, "subtitle": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website"}, "status": {"ru": "Завершён", "en": "Completed"}, "cover": "/img/ink-wok-zh.webp", "image": "/img/ink-wok-zh.webp", "accent": "#100c0c", "url": "https://ink-wok-eta.vercel.app", "task": {"ru": "Создать многоязычный ресторанный интерфейс с выразительной айдентикой и удобными сценариями выбора блюд, заказа и бронирования.", "en": "Create a multilingual restaurant experience with a distinctive identity and clear menu, checkout, and reservation journeys."}, "work": {"ru": "Разработал каталог, фильтры, корзину, оформление заказа и бронирование с серверной валидацией. Подготовил локализацию, адаптивную вёрстку, анимации и автоматизированные проверки.", "en": "Built the catalog, filters, cart, checkout, and reservation flows with server-side validation, localization, responsive layouts, animations, and automated checks."}, "result": {"ru": "Опубликован сайт на трёх языках. Заказы и бронирования показывают честный статус недоступности после отправки; рабочие ресторанные сервисы не подключены.", "en": "Published a three-language website. Ordering and booking flows clearly report unavailable services after submission; operational restaurant services are not connected."}, "overview": [{"en": "INK & WOK is a premium restaurant website featuring a distinctive Chinese-inspired visual identity, rich imagery, and refined user interactions. The project includes an interactive catalog of 42 dishes and beverages, advanced filtering, a persistent shopping cart, multi-step checkout, table reservation flows, server-side validation, and multilingual support across Chinese, English, and Russian.", "ru": "INK & WOK — сайт премиального ресторана с выразительной китайской эстетикой, качественной графикой и продуманными интерактивными элементами. В проекте реализованы каталог из 42 блюд и напитков, расширенная фильтрация, сохраняемая корзина, пошаговое оформление заказа, бронирование столиков, серверная валидация и поддержка китайского, английского и русского языков."}, {"en": "The website emphasizes responsive design, accessibility, performance, reusable components, and automated testing. Restaurant workflows are implemented as a portfolio concept without operational ordering and booking services.", "ru": "Особое внимание уделено адаптивности, доступности, производительности, переиспользуемым компонентам и автоматизированным проверкам. Ресторанные сценарии реализованы как портфолио-концепт: сервисы приёма заказов и подтверждения бронирований не подключены."}], "features": [{"ru": "Интерактивный каталог из 42 блюд и напитков", "en": "Interactive catalog with 42 dishes and beverages"}, {"ru": "Расширенный поиск и фильтрация", "en": "Advanced search and filtering"}, {"ru": "Корзина с сохранением выбранных блюд", "en": "Persistent shopping cart"}, {"ru": "Оформление заказа в четыре шага", "en": "Four-step checkout flow"}, {"ru": "Бронирование с учётом часового пояса", "en": "Timezone-aware reservation form"}, {"ru": "Три языка: ZH / EN / RU", "en": "Multilingual support (ZH / EN / RU)"}, {"ru": "Авторские анимации и переходы между страницами", "en": "Custom animations and page transitions"}, {"ru": "Адаптивный интерфейс для всех устройств", "en": "Fully responsive design"}, {"ru": "Серверная валидация API", "en": "Server-side API validation"}, {"ru": "SEO-оптимизация", "en": "SEO optimization"}, {"ru": "Доступность интерфейса", "en": "Accessibility"}, {"ru": "Автоматизированные модульные и E2E-тесты", "en": "Automated unit and E2E testing"}], "technologies": ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "next-intl", "Zod", "Vitest", "Playwright"]},
  {
    slug: 'peakman',
    title: 'PeakMan',
    category: { ru: 'МИНИ-ПРИЛОЖЕНИЕ В TELEGRAM', en: 'TELEGRAM MINI APP' },
    summary: { ru: 'Telegram Mini App для мужчин', en: 'Telegram Mini App for men' },
    description: {
      ru: '30 дней тренировок, привычек и наблюдений за самочувствием. Каждый день в Telegram открывается новая миссия.',
      en: 'A 30-day program of workouts, habits and daily check-ins. A new mission opens in Telegram each day.',
    },
    cover: '/img/peakman.webp',
    image: '/img/peakman.webp',
    accent: '#080a09',
    url: 'https://peakman.deploya.ru/',
    overview: [{
      ru: 'Утром можно открыть план на день, выбрать тренировку и отметить первые задачи. Вечером — записать, как спалось и хватало ли энергии. В профиле видно, как менялись оценки за месяц.',
      en: 'In the morning, users can check the day’s plan, choose a workout and tick off their first tasks. In the evening, they can log sleep and energy levels. Their profile shows how those scores change over the month.',
    }],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'Telegram Mini Apps', 'Supabase'],
    task: {
      ru: 'Собрать тренировки, привычки и дневник в одном приложении, чтобы человек мог вернуться к своему плану прямо из Telegram.',
      en: 'Bring workouts, habits and a journal together so users can return to their plan directly from Telegram.',
    },
    work: {
      ru: 'Разработал интерфейс программы, календарь и графики самочувствия. Подключил вход через Telegram и синхронизацию прогресса. Для сайта собрал интерактивное демо из 15 экранов на русском и английском языках.',
      en: 'I built the daily plan, calendar and well-being charts, integrated Telegram sign-in and synced progress across devices. For the website, I created a 15-screen interactive demo in Russian and English.',
    },
    result: {
      ru: 'Все 30 дней программы доступны бесплатно. На сайте можно изучить шесть разделов приложения и сразу перейти к первой миссии в Telegram.',
      en: 'The full 30-day program is free. Visitors can explore six sections on the website and open the app in Telegram to get started.',
    },
  },
  {
    slug: 'primal',
    title: 'PRIMAL',
    subtitle: { ru: 'Before Humanity', en: 'Before Humanity' },
    category: { ru: 'ИНТЕРАКТИВНАЯ ЭКСПЕДИЦИЯ', en: 'INTERACTIVE EXPEDITION' },
    summary: { ru: 'Путешествие в доисторический мир', en: 'A journey into prehistory' },
    description: {
      ru: 'На листе дрожит капля воды. Вы прокручиваете страницу, листва расступается, и в долине появляются гиганты. Впереди шесть глав экспедиции — от лесов юрского периода до встречи с тираннозавром.',
      en: 'A drop of water trembles on a leaf. Scroll once and the canopy parts to reveal a valley of giants. Six chapters take you from Jurassic forests to a close encounter with T. rex.',
    },
    cover: '/img/primal.webp',
    image: '/img/primal.webp',
    accent: '#091a18',
    url: 'https://bond-ivan.github.io/PRIMAL/',
    overview: [
      {
        ru: 'Двенадцать метров от носа до кончика хвоста. Чтобы представить размеры тираннозавра, включите сравнение с человеком. Рядом с хищником появится силуэт ростом 1,75 метра. А если нажать на метку у глаза, можно узнать, почему учёные сомневаются, что тираннозавр видел только движущуюся добычу.',
        en: 'What does a twelve-metre T. rex look like up close? PRIMAL puts its silhouette beside a 1.75-metre human figure to bring that number to life. Tap the marker by its eye to find out why scientists doubt the familiar claim that T. rex could only see moving prey.',
      },
      {
        ru: 'Из сцены можно перейти к полевым заметкам, свериться с источниками и сохранить находку в журнале экспедиции. В архиве собраны портреты животных с пояснениями, что известно по окаменелостям и где начинается художественная реконструкция.',
        en: 'Open field notes from a scene, follow the sources and save a discovery to your expedition journal. The archive brings the animals together and explains where fossil evidence ends and artistic interpretation begins.',
      },
    ],
    technologies: ['React', 'TypeScript', 'GSAP', 'Lenis', 'SCSS', 'i18next', 'Vite', 'Playwright'],
    task: {
      ru: 'Дать зрителю управление камерой и темпом рассказа. На любом экране он должен видеть и весь пейзаж, и мелкие детали, которые помогают понять, как жили эти животные.',
      en: 'Give visitors control of the camera and the pace of the story. Keep both the landscape and the small clues to animal life visible on any screen.',
    },
    work: {
      ru: 'Связал движение камеры и слоёв пейзажа с прокруткой. Привязал интерактивные метки к иллюстрациям, настроил звук для каждой главы и подготовил облегчённую графику для телефонов.',
      en: 'I tied camera movement and parallax layers to scrolling, anchored interactive markers to the illustrations, mixed sound for each chapter and prepared lighter artwork for phones.',
    },
    result: {
      ru: 'Экспедиция доступна на русском, английском и китайском языках. Журнал хранит открытия в браузере, поэтому к ним можно вернуться после закрытия вкладки.',
      en: 'The expedition is available in Russian, English and Chinese. The journal saves discoveries in the browser so visitors can return to them even after closing the tab.',
    },
  },
];
