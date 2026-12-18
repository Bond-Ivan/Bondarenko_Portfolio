export type Language = 'ru' | 'en' | 'zh';
export type Localized = Record<Language, string>;
export const l = (value: Localized, language: Language) => value[language];
export const content = {
  name: { ru: 'Иван Бондаренко', en: 'Ivan Bondarenko', zh: '伊万·邦达连科' },
  role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师' },
  nav: [
    { id: 'works', label: { ru: 'Работы', en: 'Projects', zh: '作品' } },
    { id: 'about', label: { ru: 'Обо мне', en: 'About', zh: '关于我' } },
    { id: 'experience', label: { ru: 'Опыт', en: 'Experience', zh: '工作经历' } },
    { id: 'stack', label: { ru: 'Стек', en: 'Stack', zh: '技术栈' } },
    { id: 'contacts', label: { ru: 'Контакты', en: 'Contact', zh: '联系我' } },
  ],
  hero: {
    eyebrow: { ru: 'Фронтенд-разработчик  /  React + TypeScript', en: 'Frontend developer  /  React + TypeScript', zh: '前端开发工程师  /  React + TypeScript' },
    title: { ru: 'Разрабатываю сайты и цифровые продукты.', en: 'Building websites and digital products.', zh: '我开发网站与数字产品' },
    description: { ru: 'От вёрстки по Figma до интернет-магазина и веб-сервиса.', en: 'From Figma layouts to online stores and web services.', zh: '从还原 Figma 设计稿到开发在线商城和 Web 应用。' },
    location: { ru: 'Москва  /  В веб-разработке с 2022 года', en: 'Moscow  /  Building for the web since 2022', zh: '莫斯科  /  2022 年起从事 Web 开发' },
  },
  about: {
    eyebrow: { ru: 'ОБО МНЕ  /  В ВЕБ-РАЗРАБОТКЕ С 2022 ГОДА', en: 'ABOUT ME  /  BUILDING FOR THE WEB SINCE 2022', zh: '关于我  /  2022 年起从事 Web 开发' },
    first: { ru: 'Я Иван, фронтенд-разработчик из Москвы. На фрилансе делаю сайты с нуля и верстаю по готовым макетам. В компании «Райффайзенбанк» разрабатываю внутренние инструменты для маркетинговой команды.', en: 'I’m Ivan, a frontend developer based in Moscow. As a freelancer, I turn ideas and finished designs into responsive websites. At Raiffeisenbank, I develop internal tools for the marketing team.', zh: '我是伊万，常驻莫斯科的前端开发工程师。我在 Raiffeisenbank 为市场营销团队开发内部工具，也承接自由职业项目，既能从零搭建网站，也能将现有设计稿实现为响应式网页。' },
    second: { ru: 'Мне интересна работа от первого макета до деталей, которые человек замечает уже в браузере: как форма сообщает об ошибке, что происходит после нажатия и удобно ли пользоваться страницей с телефона.', en: 'I care about the details from the first design to the finished browser experience: clear form errors, useful feedback after a click, and comfortable mobile navigation.', zh: '从初稿到浏览器里的实际体验，我尤其在意细节。比如表单能否清楚地提示错误，点击后能否及时看到反馈，以及单手操作手机时能否轻松找到想去的页面。' },
  },
  experience: [
    { date: { ru: '04.2024 — сейчас', en: '04.2024 — present', zh: '2024 年 4 月至今' }, company: { ru: 'Райффайзенбанк', en: 'Raiffeisenbank', zh: 'Raiffeisenbank' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师' }, text: { ru: 'Разрабатываю формы и интерфейсы для управления контентом, кампаниями и вебинарами. Подключаю API и поддерживаю компоненты UI-кита. Пишу тесты, провожу ревью кода и помогал стажёру освоиться в проекте.', en: 'I develop forms and interfaces for managing content, campaigns and webinars. I integrate APIs and maintain UI kit components. I write tests, review code and helped a junior developer get started.', zh: '为营销团队开发管理活动、内容和网络研讨会的界面。我负责对接 API、维护组件库、编写测试和审查代码，也曾指导实习生熟悉项目。' } },
    { date: { ru: '02.2024 — 03.2024', en: '02.2024 — 03.2024', zh: '2024 年 2 月至 3 月' }, company: { ru: 'Банк ДОМ.РФ', en: 'DOM.RF Bank', zh: 'DOM.RF 银行' }, role: { ru: 'QA-инженер', en: 'QA engineer', zh: '软件测试工程师' }, text: { ru: 'Тестировал веб-продукт вручную, составлял тест-кейсы и чек-листы, фиксировал баги. Проверял регрессии перед релизами.', en: 'I manually tested a web product, prepared test cases and checklists, logged bugs and checked regressions before releases.', zh: '负责 Web 产品的手动测试，编写测试用例和检查清单，记录缺陷，并在发布前进行回归测试。' } },
    { date: { ru: '05.2022 — 09.2023', en: '05.2022 — 09.2023', zh: '2022 年 5 月至 2023 年 9 月' }, company: { ru: 'Веб-проекты', en: 'Web projects', zh: '网站开发项目' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师' }, text: { ru: 'Верстал адаптивные страницы по Figma на HTML и SCSS. Использовал Grid и Flexbox, проверял вёрстку в разных браузерах.', en: 'I built responsive Figma designs with HTML and SCSS, using Grid and Flexbox and checking layouts across browsers.', zh: '根据 Figma 设计稿开发响应式网页，使用 CSS 网格布局和弹性盒布局，并进行跨浏览器兼容性测试。' } },
  ],
  stack: [
    { label: { ru: 'Интерфейсы', en: 'Interfaces', zh: '界面开发' }, value: 'React, TypeScript, JavaScript, Redux' },
    { label: { ru: 'Вёрстка', en: 'Layout', zh: '页面布局' }, value: 'HTML5, CSS3, SCSS, CSS Modules, Grid, Flexbox' },
    { label: { ru: 'Сборка и инструменты', en: 'Build and tools', zh: '构建与开发工具' }, value: 'Vite, Webpack, Gulp, Git, Figma' },
    { label: { ru: 'Качество', en: 'Quality', zh: '质量保障' }, value: 'Jest, unit- и E2E-тесты, DevTools, Postman', valueZh: 'Jest、单元测试和端到端测试、DevTools、Postman', valueEn: 'Jest, unit and E2E tests, DevTools, Postman' },
  ],
};

export type Project = {
  slug: string; title: string; category: Localized; description: Localized; summary: Localized;
  cover: string; image: string; accent: string; url: string;
  task: Localized; work: Localized; result: Localized;
  subtitle?: Localized; status?: Localized; overview?: Localized[]; features?: Localized[]; technologies?: string[];
};
export const projects: Project[] = [
  { slug: 'advolatum', title: 'Advolatum', category: { ru: 'ИНТЕРНЕТ-МАГАЗИН ОДЕЖДЫ', en: 'ONLINE CLOTHING STORE', zh: '服装电商' }, description: { ru: 'Магазин одежды с коллекциями, каталогом и корзиной.', en: 'Clothing store with collections, catalogue and cart.', zh: '在线服装商城，提供系列展示、商品目录和购物车。' }, summary: { ru: 'Интернет-магазин одежды', en: 'Online clothing store', zh: '在线服装商城' }, cover: '/design/01-02.jpeg', image: '/design/04-01.jpeg', accent: '#193ec1', url: 'https://bond-ivan.github.io/Advolatum/', task: { ru: 'Показать коллекции одежды и дать покупателю понятный путь к каталогу и корзине.', en: 'Show clothing collections and give shoppers a clear path to the catalogue and cart.', zh: '展示不同服装系列，让顾客能从系列页面顺畅地进入商品目录和购物车。' }, work: { ru: 'Фронтенд магазина на React и TypeScript. Для переходов между страницами используется React Router, для оформления компонентов — styled-components.', en: 'Built the store frontend with React and TypeScript. React Router handles navigation, and styled-components styles the interface.', zh: '使用 React 和 TypeScript 开发商城前端，用 React Router 管理路由，用 styled-components 编写界面样式。' }, result: { ru: 'Опубликованный магазин можно открыть в браузере и пройти путь от главной страницы до каталога. В меню вынесены коллекции, контакты и корзина.', en: 'The published store lets visitors move from the home page to the catalogue. Collections, contacts and cart are available from the menu.', zh: '商城已上线。访客可从首页进入商品目录，也可通过菜单查看服装系列、联系方式和购物车。' } },
  { slug: 'bm-pravo', title: 'BM Pravo', category: { ru: 'САЙТ ЮРИДИЧЕСКОЙ КОМПАНИИ', en: 'LAW FIRM WEBSITE', zh: '律师事务所网站' }, description: { ru: 'Юридические и консалтинговые услуги', en: 'Legal and consulting services', zh: '法律与咨询服务' }, summary: { ru: 'Сайт юридической компании', en: 'Law firm website', zh: '律师事务所官网' }, cover: '/img/bm-pravo-2026.png', image: '/img/bm-pravo-2026.png', accent: '#0c1830', url: 'http://bmpravo.com/', task: { ru: 'Представить юридические и консалтинговые услуги компании в понятной структуре.', en: 'Present the firm’s legal and consulting services clearly.', zh: '清晰地介绍事务所提供的法律与咨询服务。' }, work: { ru: 'Адаптивная вёрстка страниц с акцентом на читаемость и навигацию по услугам.', en: 'Built responsive pages with readable content and clear service navigation.', zh: '开发响应式页面，梳理服务导航和内容层级，方便访客阅读和查找信息。' }, result: { ru: 'Опубликованный сайт знакомит посетителей с услугами юридической компании.', en: 'The published website introduces visitors to the firm’s legal services.', zh: '网站已上线，访客可以按服务类别了解事务所的业务。' } },
  {"slug": "ink-wok", "title": "INK & WOK", "category": {"ru": "Ресторан и электронная коммерция", "en": "Restaurant & E-commerce", zh: '餐饮与电商'}, "description": {"ru": "Многоязычный сайт ресторана, сочетающий современную китайскую эстетику, интерактивное меню, корзину, пошаговое оформление заказа и бронирование столиков.", "en": "A multilingual restaurant website combining modern Chinese aesthetics with an interactive menu, shopping cart, multi-step checkout, and table reservation flows.", zh: '融合现代中式美学的多语言餐厅网站，支持互动菜单、购物车、分步结算和在线订座。'}, "summary": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website", zh: '高端餐厅网站'}, "subtitle": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website", zh: '高端餐厅网站'}, "status": {"ru": "Завершён", "en": "Completed", zh: '已完成'}, "cover": "/img/ink-wok-zh.webp", "image": "/img/ink-wok-zh.webp", "accent": "#100c0c", "url": "https://ink-wok-eta.vercel.app", "task": {"ru": "Создать многоязычный ресторанный интерфейс с выразительной айдентикой и удобными сценариями выбора блюд, заказа и бронирования.", "en": "Create a multilingual restaurant experience with a distinctive identity and clear menu, checkout, and reservation journeys.", zh: '为餐厅设计具有鲜明品牌特色的多语言网站，让顾客能轻松浏览菜单、结算和订座。'}, "work": {"ru": "Разработал каталог, фильтры, корзину, оформление заказа и бронирование с серверной валидацией. Подготовил локализацию, адаптивную вёрстку, анимации и автоматизированные проверки.", "en": "Built the catalog, filters, cart, checkout, and reservation flows with server-side validation, localization, responsive layouts, animations, and automated checks.", zh: '开发菜单、筛选、购物车、结算和订座功能，并完成服务端校验、本地化、响应式布局、动画和自动化测试。'}, "result": {"ru": "Опубликован сайт на трёх языках. Заказы и бронирования показывают честный статус недоступности после отправки; рабочие ресторанные сервисы не подключены.", "en": "Published a three-language website. Ordering and booking flows clearly report unavailable services after submission; operational restaurant services are not connected.", zh: '网站已上线，支持三种语言。由于尚未接入餐厅的实际业务系统，用户提交订单或订座申请后，会看到服务暂不可用的提示。'}, "overview": [{"en": "INK & WOK is a premium restaurant website featuring a distinctive Chinese-inspired visual identity, rich imagery, and refined user interactions. The project includes an interactive catalog of 42 dishes and beverages, advanced filtering, a persistent shopping cart, multi-step checkout, table reservation flows, server-side validation, and multilingual support across Chinese, English, and Russian.", zh: 'INK & WOK 将中式视觉元素融入高端餐厅网站。顾客可以浏览 42 款菜品和饮品，按条件筛选，将商品保留在购物车中，再分步结算或预订座位。网站支持中文、英文和俄文，提交的数据会在服务端进行校验。', "ru": "INK & WOK — сайт премиального ресторана с выразительной китайской эстетикой, качественной графикой и продуманными интерактивными элементами. В проекте реализованы каталог из 42 блюд и напитков, расширенная фильтрация, сохраняемая корзина, пошаговое оформление заказа, бронирование столиков, серверная валидация и поддержка китайского, английского и русского языков."}, {"en": "The website emphasizes responsive design, accessibility, performance, reusable components, and automated testing. Restaurant workflows are implemented as a portfolio concept without operational ordering and booking services.", zh: '开发中重点关注响应式设计、无障碍访问、性能、组件复用和自动化测试。这是一个作品集演示项目，餐厅不会收到实际订单或订座申请。', "ru": "Особое внимание уделено адаптивности, доступности, производительности, переиспользуемым компонентам и автоматизированным проверкам. Ресторанные сценарии реализованы как портфолио-концепт: сервисы приёма заказов и подтверждения бронирований не подключены."}], "features": [{"ru": "Интерактивный каталог из 42 блюд и напитков", "en": "Interactive catalog with 42 dishes and beverages", zh: '互动菜单，含 42 款菜品和饮品'}, {"ru": "Расширенный поиск и фильтрация", "en": "Advanced search and filtering", zh: '高级搜索与筛选'}, {"ru": "Корзина с сохранением выбранных блюд", "en": "Persistent shopping cart", zh: '购物车内容自动保存'}, {"ru": "Оформление заказа в четыре шага", "en": "Four-step checkout flow", zh: '四步结算流程'}, {"ru": "Бронирование с учётом часового пояса", "en": "Timezone-aware reservation form", zh: '支持时区转换的订座表单'}, {"ru": "Три языка: ZH / EN / RU", "en": "Multilingual support (ZH / EN / RU)", zh: '中文、英文和俄文三种语言'}, {"ru": "Авторские анимации и переходы между страницами", "en": "Custom animations and page transitions", zh: '自定义动画和页面过渡'}, {"ru": "Адаптивный интерфейс для всех устройств", "en": "Fully responsive design", zh: '适配手机、平板和桌面设备'}, {"ru": "Серверная валидация API", "en": "Server-side API validation", zh: '服务端 API 数据校验'}, {"ru": "SEO-оптимизация", "en": "SEO optimization", zh: '搜索引擎优化（SEO）'}, {"ru": "Доступность интерфейса", "en": "Accessibility", zh: '无障碍访问'}, {"ru": "Автоматизированные модульные и E2E-тесты", "en": "Automated unit and E2E testing", zh: '自动化单元测试和端到端测试'}], "technologies": ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "next-intl", "Zod", "Vitest", "Playwright"]},
  {
    slug: 'peakman',
    title: 'PeakMan',
    category: { ru: 'МИНИ-ПРИЛОЖЕНИЕ В TELEGRAM', en: 'TELEGRAM MINI APP', zh: 'Telegram 小程序' },
    summary: { ru: 'Telegram Mini App для мужчин', en: 'Telegram Mini App for men', zh: '面向男性用户的 Telegram 小程序' },
    description: {
      ru: '30 дней тренировок, привычек и наблюдений за самочувствием. Каждый день в Telegram открывается новая миссия.',
      en: 'A 30-day program of workouts, habits and daily check-ins. A new mission opens in Telegram each day.', zh: '为期 30 天的训练与习惯养成计划。每天打开 Telegram，查看新任务并记录自己的状态。',
    },
    cover: '/img/peakman.webp',
    image: '/img/peakman.webp',
    accent: '#080a09',
    url: 'https://peakman.deploya.ru/',
    overview: [{
      ru: 'Утром можно открыть план на день, выбрать тренировку и отметить первые задачи. Вечером — записать, как спалось и хватало ли энергии. В профиле видно, как менялись оценки за месяц.',
      en: 'In the morning, users can check the day’s plan, choose a workout and tick off their first tasks. In the evening, they can log sleep and energy levels. Their profile shows how those scores change over the month.', zh: '早上可以查看当天的计划，选择训练项目，勾选已完成的任务。晚上可以记录睡眠和精力状况。在个人主页上，一整个月的评分变化一目了然。',
    }],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'Telegram Mini Apps', 'Supabase'],
    task: {
      ru: 'Собрать тренировки, привычки и дневник в одном приложении, чтобы человек мог вернуться к своему плану прямо из Telegram.',
      en: 'Bring workouts, habits and a journal together so users can return to their plan directly from Telegram.', zh: '将训练、习惯打卡和日记集中在一个小程序中，让用户随时从 Telegram 回到自己的计划。',
    },
    work: {
      ru: 'Разработал интерфейс программы, календарь и графики самочувствия. Подключил вход через Telegram и синхронизацию прогресса. Для сайта собрал интерактивное демо из 15 экранов на русском и английском языках.',
      en: 'I built the daily plan, calendar and well-being charts, integrated Telegram sign-in and synced progress across devices. For the website, I created a 15-screen interactive demo in Russian and English.', zh: '我开发了每日计划、日历和状态趋势图，接入 Telegram 登录并实现跨设备进度同步。还为项目网站制作了包含 15 个界面的俄英双语交互演示。',
    },
    result: {
      ru: 'Все 30 дней программы доступны бесплатно. На сайте можно изучить шесть разделов приложения и сразу перейти к первой миссии в Telegram.',
      en: 'The full 30-day program is free. Visitors can explore six sections on the website and open the app in Telegram to get started.', zh: '完整的 30 天计划免费开放。访客可先在网站上体验六个功能模块，再前往 Telegram 开始第一项任务。',
    },
  },
  {
    slug: 'primal',
    title: 'PRIMAL',
    subtitle: { ru: 'Before Humanity', en: 'Before Humanity', zh: '人类出现之前' },
    category: { ru: 'ИНТЕРАКТИВНАЯ ЭКСПЕДИЦИЯ', en: 'INTERACTIVE EXPEDITION', zh: '互动探险' },
    summary: { ru: 'Путешествие в доисторический мир', en: 'A journey into prehistory', zh: '史前世界之旅' },
    description: {
      ru: 'На листе дрожит капля воды. Вы прокручиваете страницу, листва расступается, и в долине появляются гиганты. Впереди шесть глав экспедиции — от лесов юрского периода до встречи с тираннозавром.',
      en: 'A drop of water trembles on a leaf. Scroll once and the canopy parts to reveal a valley of giants. Six chapters take you from Jurassic forests to a close encounter with T. rex.', zh: '一滴水在叶尖轻颤。轻轻滚动页面，枝叶向两侧散开，山谷里的庞然大物逐渐显现。六章旅程从侏罗纪森林开始，最后与霸王龙近距离相遇。',
    },
    cover: '/img/primal.webp',
    image: '/img/primal.webp',
    accent: '#091a18',
    url: 'https://bond-ivan.github.io/PRIMAL/',
    overview: [
      {
        ru: 'Двенадцать метров от носа до кончика хвоста. Чтобы представить размеры тираннозавра, включите сравнение с человеком. Рядом с хищником появится силуэт ростом 1,75 метра. А если нажать на метку у глаза, можно узнать, почему учёные сомневаются, что тираннозавр видел только движущуюся добычу.',
        en: 'What does a twelve-metre T. rex look like up close? PRIMAL puts its silhouette beside a 1.75-metre human figure to bring that number to life. Tap the marker by its eye to find out why scientists doubt the familiar claim that T. rex could only see moving prey.', zh: '一头身长 12 米的霸王龙站在面前是什么感觉？开启体型对比，在它身旁放上一个身高 1.75 米的人形剪影。点击眼睛旁的标记，还能了解科学家为何质疑“霸王龙只能看见移动的猎物”这一说法。',
      },
      {
        ru: 'Из сцены можно перейти к полевым заметкам, свериться с источниками и сохранить находку в журнале экспедиции. В архиве собраны портреты животных с пояснениями, что известно по окаменелостям и где начинается художественная реконструкция.',
        en: 'Open field notes from a scene, follow the sources and save a discovery to your expedition journal. The archive brings the animals together and explains where fossil evidence ends and artistic interpretation begins.', zh: '你可以在场景里翻阅野外笔记、查阅资料来源，把发现记入探险日志。动物档案中还标明了哪些细节有化石证据支持，哪些属于艺术想象。',
      },
    ],
    technologies: ['React', 'TypeScript', 'GSAP', 'Lenis', 'SCSS', 'i18next', 'Vite', 'Playwright'],
    task: {
      ru: 'Дать зрителю управление камерой и темпом рассказа. На любом экране он должен видеть и весь пейзаж, и мелкие детали, которые помогают понять, как жили эти животные.',
      en: 'Give visitors control of the camera and the pace of the story. Keep both the landscape and the small clues to animal life visible on any screen.', zh: '让访客自己控制镜头和叙事节奏。无论屏幕大小，既能看清全景，也能发现反映动物生活习性的细节。',
    },
    work: {
      ru: 'Связал движение камеры и слоёв пейзажа с прокруткой. Привязал интерактивные метки к иллюстрациям, настроил звук для каждой главы и подготовил облегчённую графику для телефонов.',
      en: 'I tied camera movement and parallax layers to scrolling, anchored interactive markers to the illustrations, mixed sound for each chapter and prepared lighter artwork for phones.', zh: '我让镜头和多层景观随页面滚动产生视差，将互动标记定位在插画上，为每一章混音，并为手机制作了更轻量的图像资源。',
    },
    result: {
      ru: 'Экспедиция доступна на русском, английском и китайском языках. Журнал хранит открытия в браузере, поэтому к ним можно вернуться после закрытия вкладки.',
      en: 'The expedition is available in Russian, English and Chinese. The journal saves discoveries in the browser so visitors can return to them even after closing the tab.', zh: '探险支持俄文、英文和中文。日志保存在浏览器中，关闭标签页后再回来，仍能查看之前的发现。',
    },
  },
];
