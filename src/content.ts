export type Language = 'ru' | 'en';
export type Localized = { ru: string; en: string };
export const l = (value: Localized, language: Language) => value[language];
export const content = {
  name: { ru: 'Иван Бондаренко', en: 'Ivan Bondarenko' },
  role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer' },
  nav: [
    { id: 'works', label: { ru: 'Работы', en: 'Work' } },
    { id: 'about', label: { ru: 'Обо мне', en: 'About' } },
    { id: 'experience', label: { ru: 'Опыт', en: 'Experience' } },
    { id: 'stack', label: { ru: 'Стек', en: 'Stack' } },
    { id: 'contacts', label: { ru: 'Контакты', en: 'Contact' } },
  ],
  hero: {
    eyebrow: { ru: 'Фронтенд-разработчик  /  React + TypeScript', en: 'Frontend developer  /  React + TypeScript' },
    title: { ru: 'Разрабатываю сайты и цифровые продукты.', en: 'I build websites and digital products.' },
    description: { ru: 'От вёрстки по Figma до интернет-магазина и веб-сервиса.', en: 'From Figma layouts to online stores and web services.' },
    location: { ru: 'Москва  /  В веб-разработке с 2022 года', en: 'Moscow  /  Building for the web since 2022' },
  },
  about: {
    eyebrow: { ru: 'ОБО МНЕ  /  В ВЕБ-РАЗРАБОТКЕ С 2022 ГОДА', en: 'ABOUT ME  /  BUILDING FOR THE WEB SINCE 2022' },
    first: { ru: 'Я Иван, фронтенд-разработчик из Москвы. На фрилансе делаю сайты с нуля и верстаю по готовым макетам. В Райффайзенбанке разрабатываю внутренние инструменты для маркетинговой команды.', en: 'I’m Ivan, a frontend developer from Moscow. I build freelance websites from scratch and develop from finished designs. At Raiffeisenbank I create internal tools for the marketing team.' },
    second: { ru: 'Мне интересна работа от первого макета до деталей, которые человек замечает уже в браузере: как форма сообщает об ошибке, что происходит после нажатия и удобно ли пользоваться страницей с телефона.', en: 'I care about the details from the first design to the finished browser experience: clear form errors, useful feedback after a click, and comfortable mobile navigation.' },
  },
  experience: [
    { date: { ru: '04.2024 — сейчас', en: '04.2024 — present' }, company: { ru: 'Райффайзенбанк', en: 'Raiffeisenbank' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer' }, text: { ru: 'Разрабатываю формы и интерфейсы для управления контентом, кампаниями и вебинарами. Подключаю API и поддерживаю компоненты UI-кита. Пишу тесты, провожу ревью кода и помогал стажёру освоиться в проекте.', en: 'I build forms and interfaces for managing content, campaigns and webinars. I integrate APIs and maintain UI kit components. I write tests, review code and helped a junior developer get started.' } },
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
};
export const projects: Project[] = [
  { slug: 'advolatum', title: 'Advolatum', category: { ru: 'ИНТЕРНЕТ-МАГАЗИН ОДЕЖДЫ', en: 'ONLINE CLOTHING STORE' }, description: { ru: 'Магазин одежды с коллекциями, каталогом и корзиной.', en: 'Clothing store with collections, catalogue and cart.' }, summary: { ru: 'Интернет-магазин одежды', en: 'Online clothing store' }, cover: '/design/01-02.jpeg', image: '/design/04-01.jpeg', accent: '#193ec1', url: 'https://bond-ivan.github.io/Advolatum/', task: { ru: 'Показать коллекции одежды и дать покупателю понятный путь к каталогу и корзине.', en: 'Show clothing collections and give shoppers a clear path to the catalogue and cart.' }, work: { ru: 'Фронтенд магазина на React и TypeScript. Для переходов между страницами используется React Router, для оформления компонентов — styled-components.', en: 'Built the store frontend with React and TypeScript. React Router handles navigation, and styled-components styles the interface.' }, result: { ru: 'Опубликованный магазин можно открыть в браузере и пройти путь от главной страницы до каталога. В меню вынесены коллекции, контакты и корзина.', en: 'The published store lets visitors move from the home page to the catalogue. Collections, contacts and cart are available from the menu.' } },
  { slug: 'bm-pravo', title: 'BM Pravo', category: { ru: 'САЙТ ЮРИДИЧЕСКОЙ КОМПАНИИ', en: 'LEGAL COMPANY WEBSITE' }, description: { ru: 'Юридические и консалтинговые услуги', en: 'Legal and consulting services' }, summary: { ru: 'Сайт юридической компании', en: 'Legal company website' }, cover: '/img/bm-pravo-2026.png', image: '/img/bm-pravo-2026.png', accent: '#0c1830', url: 'https://bond-ivan.github.io/bm-pravo/', task: { ru: 'Представить юридические и консалтинговые услуги компании в понятной структуре.', en: 'Present the company’s legal and consulting services clearly.' }, work: { ru: 'Адаптивная вёрстка страниц с акцентом на читаемость и навигацию по услугам.', en: 'Built responsive pages with readable content and clear service navigation.' }, result: { ru: 'Опубликованный сайт знакомит посетителей с услугами юридической компании.', en: 'The published website introduces visitors to the legal services.' } },
  { slug: 'capico', title: 'Capico', category: { ru: 'ТРЕЙДИНГОВАЯ ПЛАТФОРМА', en: 'TRADING PLATFORM' }, description: { ru: 'Страница продукта с каруселями', en: 'Product page with carousels' }, summary: { ru: 'Сайт трейдинговой платформы', en: 'Trading platform website' }, cover: '/design/01-04.jpeg', image: '/img/Capico.jpg', accent: '#da8853', url: 'https://bond-ivan.github.io/Capico/', task: { ru: 'Показать возможности платформы для криптотрейдинга и торговых ботов.', en: 'Present the platform for crypto trading and trading bots.' }, work: { ru: 'Сверстал адаптивную промостраницу и интерактивные карусели с помощью HTML, SCSS, JavaScript и Gulp.', en: 'Built a responsive product page and interactive carousels with HTML, SCSS, JavaScript and Gulp.' }, result: { ru: 'Страница знакомит с продуктом и помогает перейти к возможностям платформы.', en: 'The page introduces the product and guides visitors through its features.' } },
  { slug: 'foil-network', title: 'Foil Network', category: { ru: 'БЛОКЧЕЙН-ПРОЕКТ', en: 'BLOCKCHAIN PROJECT' }, description: { ru: 'Промостраница экосистемы FOIL', en: 'FOIL ecosystem landing page' }, summary: { ru: 'Сайт блокчейн-проекта', en: 'Blockchain project website' }, cover: '/design/01-05.jpeg', image: '/img/Cripto-Project.jpg', accent: '#afc1d3', url: 'https://bond-ivan.github.io/Cripto-Project/', task: { ru: 'Рассказать об экосистеме блокчейн-проекта через выразительную промостраницу.', en: 'Introduce the blockchain ecosystem through an expressive landing page.' }, work: { ru: 'Сверстал адаптивные разделы с HTML, SCSS, JavaScript и Gulp.', en: 'Built responsive sections with HTML, SCSS, JavaScript and Gulp.' }, result: { ru: 'Опубликованная промостраница представляет продукты и идеи FOIL Network.', en: 'The published landing page presents FOIL Network’s products and ideas.' } },
  { slug: 'prepare-a-sleigh', title: 'Prepare-a-sleigh', category: { ru: 'САЙТ-ПРИГЛАШЕНИЕ', en: 'INVITATION WEBSITE' }, description: { ru: 'Страницы вечеринки в формате карусели', en: 'Party pages in a carousel format' }, summary: { ru: 'Сайт-приглашение', en: 'Invitation website' }, cover: '/design/01-06.jpeg', image: '/img/Prepare-a-sleigh.jpg', accent: '#9cb6a4', url: 'https://bond-ivan.github.io/Prepare-a-sleigh/', task: { ru: 'Создать необычное приглашение на праздничную вечеринку.', en: 'Create a memorable invitation to a holiday party.' }, work: { ru: 'Реализовал адаптивные страницы в формате карусели на HTML, SCSS, JavaScript и Gulp.', en: 'Built responsive carousel-style pages with HTML, SCSS, JavaScript and Gulp.' }, result: { ru: 'Гости могут изучить детали события в интерактивном формате.', en: 'Guests can explore the event details in an interactive format.' } },
];
