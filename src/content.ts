export const languageNames = { ru: 'Русский', en: 'English', zh: '简体中文', de: 'Deutsch', es: 'Español' };
export type Language = keyof typeof languageNames;
export function isLanguage(value: string | null): value is Language {
  return value !== null && Object.prototype.hasOwnProperty.call(languageNames, value);
}
export type Localized = Record<Language, string>;
export const l = (value: Localized, language: Language) => value[language];
export const content = {
  name: { ru: 'Иван Бондаренко', en: 'Ivan Bondarenko', zh: '伊万·邦达连科', de: 'Ivan Bondarenko', es: 'Ivan Bondarenko' },
  role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师', de: 'Frontend-Entwickler', es: 'Desarrollador frontend' },
  nav: [
    { id: 'works', label: { ru: 'Работы', en: 'Projects', zh: '作品', de: 'Projekte', es: 'Proyectos' } },
    { id: 'about', label: { ru: 'Обо мне', en: 'About', zh: '关于我', de: 'Über mich', es: 'Sobre mí' } },
    { id: 'experience', label: { ru: 'Опыт', en: 'Experience', zh: '工作经历', de: 'Erfahrung', es: 'Experiencia' } },
    { id: 'stack', label: { ru: 'Стек', en: 'Stack', zh: '技术栈', de: 'Tech-Stack', es: 'Tecnologías' } },
    { id: 'contacts', label: { ru: 'Контакты', en: 'Contact', zh: '联系我', de: 'Kontakt', es: 'Contacto' } },
  ],
  hero: {
    eyebrow: { ru: 'Фронтенд-разработчик  /  React + TypeScript', en: 'Frontend developer  /  React + TypeScript', zh: '前端开发工程师  /  React + TypeScript', de: 'Frontend-Entwickler  /  React + TypeScript', es: 'Desarrollador frontend  /  React + TypeScript' },
    title: { ru: 'Разрабатываю сайты и цифровые продукты.', en: 'Building websites and digital products.', zh: '我开发网站与数字产品', de: 'Ich entwickle Websites und digitale Produkte.', es: 'Creo sitios web y productos digitales.' },
    description: { ru: 'От вёрстки по Figma до интернет-магазина и веб-сервиса.', en: 'From Figma layouts to online stores and web services.', zh: '从还原 Figma 设计稿到开发在线商城和 Web 应用。', de: 'Ich setze Figma-Entwürfe um und entwickle Onlineshops und Webanwendungen.', es: 'Convierto diseños de Figma en sitios web y desarrollo tiendas en línea y aplicaciones web.' },
    location: { ru: 'Москва  /  В веб-разработке с 2022 года', en: 'Moscow  /  Building for the web since 2022', zh: '莫斯科  /  2022 年起从事 Web 开发', de: 'Moskau  /  Webentwicklung seit 2022', es: 'Moscú  /  Desarrollo web desde 2022' },
  },
  about: {
    eyebrow: { ru: 'ОБО МНЕ  /  В ВЕБ-РАЗРАБОТКЕ С 2022 ГОДА', en: 'ABOUT ME  /  BUILDING FOR THE WEB SINCE 2022', zh: '关于我  /  2022 年起从事 Web 开发', de: 'ÜBER MICH  /  WEBENTWICKLUNG SEIT 2022', es: 'SOBRE MÍ  /  DESARROLLO WEB DESDE 2022' },
    first: { ru: 'Я Иван, фронтенд-разработчик из Москвы. На фрилансе делаю сайты с нуля и верстаю по готовым макетам. В компании «Райффайзенбанк» разрабатываю внутренние инструменты для маркетинговой команды.', en: 'I’m Ivan, a frontend developer based in Moscow. As a freelancer, I turn ideas and finished designs into responsive websites. At Raiffeisenbank, I develop internal tools for the marketing team.', zh: '我是伊万，常驻莫斯科的前端开发工程师。我在 Raiffeisenbank 为市场营销团队开发内部工具，也承接自由职业项目，既能从零搭建网站，也能将现有设计稿实现为响应式网页。', de: 'Ich bin Ivan, Frontend-Entwickler aus Moskau. Als Freelancer entwickle ich Websites von Grund auf oder setze vorhandene Entwürfe für verschiedene Bildschirmgrößen um. Bei der Raiffeisenbank entwickle ich interne Anwendungen für das Marketingteam.', es: 'Soy Ivan, desarrollador frontend en Moscú. Como profesional independiente, creo sitios web desde cero o a partir de diseños existentes y los adapto a distintos dispositivos. En Raiffeisenbank desarrollo herramientas internas para el equipo de marketing.' },
    second: { ru: 'Мне интересна работа от первого макета до деталей, которые человек замечает уже в браузере: как форма сообщает об ошибке, что происходит после нажатия и удобно ли пользоваться страницей с телефона.', en: 'I care about the details from the first design to the finished browser experience: clear form errors, useful feedback after a click, and comfortable mobile navigation.', zh: '从初稿到浏览器里的实际体验，我尤其在意细节。比如表单能否清楚地提示错误，点击后能否及时看到反馈，以及单手操作手机时能否轻松找到想去的页面。', de: 'Vom ersten Entwurf bis zur fertigen Website achte ich auf die Details. Versteht man, warum eine Eingabe ungültig ist? Sieht man sofort, was ein Klick bewirkt? Findet man sich auch auf dem Smartphone gut zurecht?', es: 'Desde el primer boceto hasta la versión final, cuido los detalles. ¿Se entiende cómo corregir un error en un formulario? ¿Queda claro qué ocurre al pulsar un botón? ¿Es fácil navegar desde el móvil?' },
  },
  experience: [
    { date: { ru: '04.2024 — сейчас', en: '04.2024 — present', zh: '2024 年 4 月至今', de: '04.2024 – heute', es: '04/2024 – actualidad' }, company: { ru: 'Райффайзенбанк', en: 'Raiffeisenbank', zh: 'Raiffeisenbank', de: 'Raiffeisenbank', es: 'Raiffeisenbank' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师', de: 'Frontend-Entwickler', es: 'Desarrollador frontend' }, text: { ru: 'Разрабатываю формы и интерфейсы для управления контентом, кампаниями и вебинарами. Подключаю API и поддерживаю компоненты UI-кита. Пишу тесты, провожу ревью кода и помогал стажёру освоиться в проекте.', en: 'I develop forms and interfaces for managing content, campaigns and webinars. I integrate APIs and maintain UI kit components. I write tests, review code and helped a junior developer get started.', zh: '为营销团队开发管理活动、内容和网络研讨会的界面。我负责对接 API、维护组件库、编写测试和审查代码，也曾指导实习生熟悉项目。', de: 'Ich entwickle Formulare und Oberflächen zur Verwaltung von Inhalten, Kampagnen und Webinaren. Ich binde APIs an, pflege die Komponenten unserer UI-Bibliothek, schreibe Tests und führe Code-Reviews durch. Außerdem habe ich einen Junior-Entwickler eingearbeitet.', es: 'Desarrollo formularios e interfaces para gestionar contenidos, campañas y seminarios web. Integro API, mantengo la biblioteca de componentes de interfaz, escribo pruebas y reviso código. También acompañé a un desarrollador júnior en su incorporación al equipo.' } },
    { date: { ru: '02.2024 — 03.2024', en: '02.2024 — 03.2024', zh: '2024 年 2 月至 3 月', de: '02.2024 – 03.2024', es: '02/2024 – 03/2024' }, company: { ru: 'Банк ДОМ.РФ', en: 'DOM.RF Bank', zh: 'DOM.RF 银行', de: 'Bank DOM.RF', es: 'Banco DOM.RF' }, role: { ru: 'QA-инженер', en: 'QA engineer', zh: '软件测试工程师', de: 'Softwaretester (QA)', es: 'Ingeniero de calidad de software' }, text: { ru: 'Тестировал веб-продукт вручную, составлял тест-кейсы и чек-листы, фиксировал баги. Проверял регрессии перед релизами.', en: 'I manually tested a web product, prepared test cases and checklists, logged bugs and checked regressions before releases.', zh: '负责 Web 产品的手动测试，编写测试用例和检查清单，记录缺陷，并在发布前进行回归测试。', de: 'Ich testete eine Webanwendung manuell, erstellte Testfälle und Checklisten, dokumentierte Fehler und führte vor Releases Regressionstests durch.', es: 'Realicé pruebas manuales de una aplicación web, preparé casos de prueba y listas de verificación, documenté errores e hice pruebas de regresión antes de cada lanzamiento.' } },
    { date: { ru: '05.2022 — 09.2023', en: '05.2022 — 09.2023', zh: '2022 年 5 月至 2023 年 9 月', de: '05.2022 – 09.2023', es: '05/2022 – 09/2023' }, company: { ru: 'Веб-проекты', en: 'Web projects', zh: '网站开发项目', de: 'Webprojekte', es: 'Proyectos web' }, role: { ru: 'Фронтенд-разработчик', en: 'Frontend developer', zh: '前端开发工程师', de: 'Frontend-Entwickler', es: 'Desarrollador frontend' }, text: { ru: 'Верстал адаптивные страницы по Figma на HTML и SCSS. Использовал Grid и Flexbox, проверял вёрстку в разных браузерах.', en: 'I built responsive Figma designs with HTML and SCSS, using Grid and Flexbox and checking layouts across browsers.', zh: '根据 Figma 设计稿开发响应式网页，使用 CSS 网格布局和弹性盒布局，并进行跨浏览器兼容性测试。', de: 'Ich setzte Figma-Entwürfe mit HTML und SCSS als responsive Webseiten um. Für das Layout nutzte ich CSS Grid und Flexbox und prüfte die Darstellung in verschiedenen Browsern.', es: 'Maqueté páginas web adaptables a partir de diseños de Figma con HTML, SCSS, CSS Grid y Flexbox. Comprobé el resultado en distintos navegadores.' } },
  ],
  stack: [
    { label: { ru: 'Интерфейсы', en: 'Interfaces', zh: '界面开发', de: 'Benutzeroberflächen', es: 'Interfaces' }, value: 'React, TypeScript, JavaScript, Redux' },
    { label: { ru: 'Вёрстка', en: 'Layout', zh: '页面布局', de: 'Layout', es: 'Maquetación' }, value: 'HTML5, CSS3, SCSS, CSS Modules, Grid, Flexbox' },
    { label: { ru: 'Сборка и инструменты', en: 'Build and tools', zh: '构建与开发工具', de: 'Build und Werkzeuge', es: 'Compilación y herramientas' }, value: 'Vite, Webpack, Gulp, Git, Figma' },
    { label: { ru: 'Качество', en: 'Quality', zh: '质量保障', de: 'Qualitätssicherung', es: 'Calidad' }, value: { ru: 'Jest, unit- и E2E-тесты, DevTools, Postman', zh: 'Jest、单元测试和端到端测试、DevTools、Postman', en: 'Jest, unit and E2E tests, DevTools, Postman', de: 'Jest, Unit- und End-to-End-Tests, DevTools, Postman', es: 'Jest, pruebas unitarias y de extremo a extremo (E2E), DevTools, Postman' } },
  ],
};

export type Project = {
  slug: string; title: string; category: Localized; description: Localized; summary: Localized;
  cover: string; image: string; accent: string; url: string;
  task: Localized; work: Localized; result: Localized;
  subtitle?: Localized; status?: Localized; overview?: Localized[]; features?: Localized[]; technologies?: string[];
};
export const projects: Project[] = [
  {"slug": "ink-wok", "title": "INK & WOK", "category": {"ru": "Ресторан и электронная коммерция", "en": "Restaurant & E-commerce", "zh": "餐饮与电商", de: 'Gastronomie und E-Commerce', es: 'Restauración y comercio electrónico'}, "description": {"ru": "Меню ресторана современной китайской кухни на трёх языках. Гости могут собрать заказ, выбрать доставку или самовывоз и заполнить заявку на бронирование столика.", "en": "A trilingual website for a contemporary Chinese restaurant, with a 42-item menu, delivery and pickup options at checkout, and a table reservation form.", "zh": "现代中餐厅的三语网站，菜单涵盖 42 款菜品和饮品。顾客可以在结算时选择外送或自取，也可以填写订座表单。", de: 'Dreisprachige Website für ein modernes chinesisches Restaurant. Die Speisekarte umfasst 42 Gerichte und Getränke. Gäste können zwischen Lieferung und Abholung wählen oder einen Tisch reservieren.', es: 'Sitio web en tres idiomas para un restaurante chino contemporáneo. Incluye una carta con 42 platos y bebidas, pedidos a domicilio o para recoger y un formulario de reserva de mesa.'}, "summary": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website", "zh": "高端餐厅网站", de: 'Website für ein gehobenes Restaurant', es: 'Sitio web para un restaurante de alta cocina'}, "subtitle": {"ru": "Сайт премиального ресторана", "en": "Premium Restaurant Website", "zh": "高端餐厅网站", de: 'Website für ein gehobenes Restaurant', es: 'Sitio web para un restaurante de alta cocina'}, "status": {"ru": "Завершён", "en": "Completed", "zh": "已完成", de: 'Abgeschlossen', es: 'Finalizado'}, "cover": "/img/ink-wok-zh.webp", "image": "/img/ink-wok-zh.webp", "accent": "#100c0c", "url": "https://inkwok.com", "task": {"ru": "Объединить меню, оформление заказа и бронирование столика на одном сайте. Дать гостям возможность переключать язык без потери выбранных блюд.", "en": "Bring the menu, checkout and table reservations together on one site and let guests switch languages without losing their cart.", "zh": "将菜单、结算和订座整合到同一个网站，确保顾客切换语言时保留购物车中的菜品。", de: 'Speisekarte, Bestellung und Tischreservierung auf einer Website zusammenführen. Beim Sprachwechsel sollte der Warenkorb erhalten bleiben.', es: 'Reunir la carta, los pedidos y las reservas de mesa en un solo sitio. Al cambiar de idioma, los clientes debían conservar el contenido del carrito.'}, "work": {"ru": "Разработал интерфейс на Next.js и React, настроил поиск и фильтры, собрал пошаговую форму заказа и календарь бронирования. Реализовал API и покрыл ключевые сценарии тестами в Vitest и Playwright.", "en": "I built the interface in Next.js and React, implemented menu search and filters, and developed the checkout steps and reservation calendar. I built the API and tested the main flows with Vitest and Playwright.", "zh": "我使用 Next.js 和 React 开发了界面，实现了菜单搜索与筛选、分步结算和订座日历，编写了 API，并使用 Vitest 和 Playwright 测试核心流程。", de: 'Ich entwickelte die Oberfläche mit Next.js und React, ergänzte die Speisekarte um Suche und Filter und setzte den Bestellablauf und den Reservierungskalender um. Außerdem entwickelte ich die API und testete die wichtigsten Abläufe mit Vitest und Playwright.', es: 'Desarrollé la interfaz con Next.js y React. Incorporé la búsqueda y los filtros de la carta, los pasos del pedido y el calendario de reservas. También desarrollé la API y probé los flujos principales con Vitest y Playwright.'}, "result": {"ru": "Запустил inkwok.com на китайском, английском и русском языках. От выбора доставки или самовывоза до проверки состава и суммы заказа — четыре шага. При смене языка сохраняются текущая страница и содержимое корзины.", "en": "I launched inkwok.com in Chinese, English and Russian. Checkout takes four steps, from choosing delivery or pickup to reviewing the items and total. Switching languages keeps guests on the same page with their cart intact.", "zh": "inkwok.com 已上线，支持中文、英文和俄文。结算分为四步，从选择外送或自取到核对菜品和金额。切换语言时，顾客仍停留在当前页面，购物车内容也会保留。", de: 'Ich veröffentlichte inkwok.com auf Chinesisch, Englisch und Russisch. Die Bestellung umfasst vier Schritte, von der Wahl zwischen Lieferung und Abholung bis zur Prüfung der Gerichte und des Gesamtbetrags. Beim Sprachwechsel bleiben die aktuelle Seite und der Warenkorb erhalten.', es: 'Publiqué inkwok.com en chino, inglés y ruso. El pedido consta de cuatro pasos, desde elegir entre entrega y recogida hasta revisar los platos y el importe total. Al cambiar de idioma se conservan la página actual y el carrito.'}, "overview": [{"ru": "INK & WOK — сайт ресторана современной китайской кухни. Гость может собрать заказ с доставкой или самовывозом либо выбрать дату, время и количество гостей для бронирования столика.", "en": "INK & WOK is a website for a contemporary Chinese restaurant. Guests can build a delivery or pickup order, or choose a date, time and party size for a table reservation.", "zh": "INK & WOK 是一个现代中餐厅网站。顾客可以挑选菜品并选择外送或自取，也可以在订座时选择日期、时间和用餐人数。", de: 'INK & WOK ist die Website eines modernen chinesischen Restaurants. Gäste stellen eine Bestellung zur Lieferung oder Abholung zusammen. Für eine Tischreservierung wählen sie Datum, Uhrzeit und Personenzahl.', es: 'INK & WOK es el sitio web de un restaurante chino contemporáneo. Los clientes pueden hacer un pedido a domicilio o para recoger. Para reservar una mesa, eligen la fecha, la hora y el número de comensales.'}, {"ru": "В меню 42 позиции. Фильтры помогают найти острые и вегетарианские блюда. В карточках можно проверить состав, аллергены и степень остроты. Корзина сохраняет выбор между визитами. Обе формы учитывают часовой пояс Гонконга (UTC+8).", "en": "The menu features 42 dishes and drinks. Guests can filter for spicy or vegetarian options and check ingredients, allergens and heat levels before adding a dish. The cart persists between visits. Checkout and reservations both use Hong Kong local time.", "zh": "菜单包含 42 款菜品和饮品。顾客可筛选辣味菜品或素食，查看食材、过敏原和辣度。再次访问时，购物车会保留已选菜品。取餐和订座时间均以香港当地时间为准。", de: 'Die Karte umfasst 42 Gerichte und Getränke. Gäste können nach scharfen oder vegetarischen Speisen filtern und vor der Auswahl Zutaten, Allergene und Schärfegrad prüfen. Der Warenkorb bleibt bis zum nächsten Besuch gespeichert. Für Bestellungen und Reservierungen gilt die Ortszeit von Hongkong.', es: 'La carta incluye 42 platos y bebidas. Se pueden filtrar los platos picantes o vegetarianos y consultar los ingredientes, los alérgenos y el nivel de picante. El carrito se conserva entre visitas. Tanto los pedidos como las reservas usan la hora local de Hong Kong.'}, {"ru": "Спроектировал схему базы данных PostgreSQL для Supabase с отдельными таблицами для заказов, бронирований и сообщений гостей. В правилах доступа разрешил работу с этими данными только через сервер. Сервер проверяет данные форм и пересчитывает сумму заказа по ценам из меню.", "en": "I designed a PostgreSQL schema in Supabase for orders, reservations and guest messages, with database permissions that restrict direct access to the tables. The server validates form submissions and recalculates order totals using menu prices.", "zh": "我为订单、订座申请和顾客留言设计了 Supabase 上的 PostgreSQL 数据库表结构，并通过数据库权限限制客户端直接访问。服务端校验表单数据，并按菜单价格重新计算订单金额。", de: 'Ich entwarf in Supabase ein PostgreSQL-Schema für Bestellungen, Reservierungen und Nachrichten. Datenbankberechtigungen schränken den direkten Zugriff auf die Tabellen ein. Der Server prüft die Formulardaten und berechnet die Bestellsumme anhand der Preise auf der Speisekarte neu.', es: 'Diseñé en Supabase un esquema de PostgreSQL para pedidos, reservas y mensajes de los clientes. Los permisos de la base de datos restringen el acceso directo a las tablas. El servidor valida los datos de los formularios y recalcula el total del pedido según los precios de la carta.'}], "features": [{"ru": "Интерактивный каталог из 42 блюд и напитков", "en": "Interactive catalog with 42 dishes and beverages", "zh": "互动菜单，含 42 款菜品和饮品", de: 'Interaktive Speisekarte mit 42 Gerichten und Getränken', es: 'Carta interactiva con 42 platos y bebidas'}, {"ru": "Расширенный поиск и фильтрация", "en": "Advanced search and filtering", "zh": "高级搜索与筛选", de: 'Erweiterte Suche und Filter', es: 'Búsqueda avanzada y filtros'}, {"ru": "Корзина с сохранением выбранных блюд", "en": "Persistent shopping cart", "zh": "购物车内容自动保存", de: 'Gespeicherter Warenkorb', es: 'Carrito persistente'}, {"ru": "Оформление заказа в четыре шага", "en": "Four-step checkout flow", "zh": "四步结算流程", de: 'Bestellung in vier Schritten', es: 'Pedido en cuatro pasos'}, {"ru": "Выбор даты и времени для компании от 1 до 8 гостей", "en": "Reservation date and time selection for parties of 1–8", "zh": "支持 1 至 8 人选择订座日期和时间", de: 'Reservierung für 1 bis 8 Personen mit Datums- und Zeitauswahl', es: 'Selección de fecha y hora para reservas de 1 a 8 personas'}, {"ru": "Три языка: ZH / EN / RU", "en": "Multilingual support (ZH / EN / RU)", "zh": "中文、英文和俄文三种语言", de: 'Chinesisch, Englisch und Russisch', es: 'Chino, inglés y ruso'}, {"ru": "Авторские анимации и переходы между страницами", "en": "Custom animations and page transitions", "zh": "自定义动画和页面过渡", de: 'Individuelle Animationen und Seitenübergänge', es: 'Animaciones y transiciones entre páginas a medida'}, {"ru": "Адаптивный интерфейс для всех устройств", "en": "Fully responsive design", "zh": "适配手机、平板和桌面设备", de: 'Responsives Design für alle Bildschirmgrößen', es: 'Diseño adaptable a distintos tamaños de pantalla'}, {"ru": "Серверная проверка данных и пересчёт суммы заказа", "en": "Server-side validation and order total calculation", "zh": "服务端数据校验与订单金额计算", de: 'Serverseitige Validierung und Berechnung der Bestellsumme', es: 'Validación y cálculo del total del pedido en el servidor'}, {"ru": "SEO-оптимизация", "en": "SEO optimization", "zh": "搜索引擎优化（SEO）", de: 'Suchmaschinenoptimierung (SEO)', es: 'Optimización para motores de búsqueda (SEO)'}, {"ru": "Доступность интерфейса", "en": "Accessibility", "zh": "无障碍访问", de: 'Barrierefreiheit', es: 'Accesibilidad'}, {"ru": "Автоматизированные модульные и E2E-тесты", "en": "Automated unit and E2E testing", "zh": "自动化单元测试和端到端测试", de: 'Automatisierte Unit- und End-to-End-Tests', es: 'Pruebas unitarias y de extremo a extremo (E2E) automatizadas'}], "technologies": ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "next-intl", "Zod", "PostgreSQL", "Supabase", "Vitest", "Playwright"]},
  {
    slug: 'bm-pravo',
    title: 'BM Pravo',
    category: {
      ru: 'САЙТ ЮРИДИЧЕСКОЙ КОМПАНИИ',
      en: 'LAW FIRM WEBSITE',
      zh: '律师事务所网站',
      de: 'WEBSITE EINER ANWALTSKANZLEI',
      es: 'SITIO WEB DE UN DESPACHO DE ABOGADOS',
    },
    summary: {
      ru: 'Сайт юридической компании',
      en: 'Law firm website',
      zh: '律师事务所官网',
      de: 'Website einer Anwaltskanzlei',
      es: 'Sitio web de un despacho de abogados',
    },
    description: {
      ru: 'Как открыть компанию в России, проверить договор аренды или решить спор с партнёром? Сайт помогает найти нужную услугу и познакомиться с юристами.',
      en: 'From setting up a company in Russia to resolving a dispute with a business partner, visitors can find the right service and get to know the lawyers.',
      zh: '无论是想在俄罗斯成立公司、审核租赁合同，还是解决合伙人之间的纠纷，访客都能在网站上找到相关服务，了解律师团队。',
      de: 'Ob Firmengründung in Russland, Prüfung eines Mietvertrags oder Streit mit einem Geschäftspartner – auf der Website finden Interessierte die passende Beratung und lernen das Team kennen.',
      es: 'Desde la constitución de una empresa en Rusia hasta la resolución de un conflicto entre socios, el sitio permite encontrar el servicio adecuado y conocer al equipo jurídico.',
    },
    cover: '/img/bm-pravo-2026.webp',
    image: '/img/bm-pravo-2026.webp',
    accent: '#0c1830',
    url: 'http://bmpravo.com/',
    overview: [
      {
        ru: 'БМ-Право работает с российскими и зарубежными компаниями, предпринимателями и частными клиентами. Одни приходят с планами выйти на российский рынок, другим нужна помощь с недвижимостью или наследством.',
        en: 'BM Pravo advises Russian and international companies, entrepreneurs and individuals. Some visitors are planning to enter the Russian market. Others need help with a property purchase or an inheritance.',
        zh: 'BM Pravo 为俄罗斯及海外企业、创业者和个人提供法律服务。有的访客计划进入俄罗斯市场，有的则需要律师协助处理房产交易或继承事宜。',
        de: 'BM Pravo berät russische und internationale Unternehmen, Selbstständige und Privatpersonen. Manche planen den Markteintritt in Russland, andere brauchen Unterstützung beim Immobilienkauf oder in einer Erbschaftsangelegenheit.',
        es: 'BM Pravo asesora a empresas rusas e internacionales, emprendedores y particulares. Algunos quieren entrar en el mercado ruso. Otros buscan ayuda para comprar un inmueble o tramitar una herencia.',
      },
      {
        ru: 'Например, предприниматель хочет открыть представительство в России. В разделе об инвестиционных проектах он найдёт эту услугу рядом с регистрацией компании и созданием совместного предприятия. Затем сможет посмотреть, кто из юристов занимается корпоративным правом.',
        en: 'Consider a business owner looking to open a representative office in Russia. The investment section lists this service alongside company registration and joint ventures. The team profiles then show which lawyers specialise in corporate law.',
        zh: '例如，企业主想在俄罗斯开设代表处，就能在投资项目板块找到这项服务，还可以了解公司注册和设立合资企业的相关服务。接着，企业主可以查看团队介绍，了解哪些律师专长于公司法。',
        de: 'Wer beispielsweise eine Repräsentanz in Russland eröffnen möchte, findet diese Leistung im Bereich Investitionen neben der Firmengründung und der Gründung von Joint Ventures. Die Teamprofile zeigen, wer auf Gesellschaftsrecht spezialisiert ist.',
        es: 'Por ejemplo, quien quiera abrir una oficina de representación en Rusia encontrará este servicio en la sección de inversiones, junto con la constitución de sociedades y la creación de empresas conjuntas. Los perfiles del equipo indican quién se especializa en derecho societario.',
      },
    ],
    task: {
      ru: 'Помочь человеку понять, возьмётся ли компания за его вопрос, даже если он впервые обращается к юристу. Для этого нужно было объяснить каждое направление на конкретных примерах и показать опыт команды.',
      en: 'Help first-time clients decide whether the firm can handle their particular situation. Each practice area needed concrete examples of the work involved and a clear picture of the team’s expertise.',
      zh: '让第一次寻求法律帮助的访客也能判断律所能否处理自己的问题。这需要用具体事例解释各项业务，并清楚展示团队的专业经验。',
      de: 'Auch wer zum ersten Mal Rechtsrat sucht, sollte einschätzen können, ob die Kanzlei weiterhelfen kann. Dafür brauchte es konkrete Beispiele für jedes Rechtsgebiet und einen klaren Überblick über die Spezialisierungen im Team.',
      es: 'Ayudar a quienes consultan por primera vez a un abogado a saber si el despacho puede atender su caso. Para ello había que explicar cada área con ejemplos concretos y presentar las especialidades del equipo.',
    },
    work: {
      ru: 'Я разделил услуги по направлениям. Сначала посетитель видит короткий список, а по нажатию на интересующую тему открывает подробности. В карточках юристов выделил специализации. В разделе контактов собрал форму обращения, телефоны и ссылки на мессенджеры.',
      en: 'I organised the page around three questions clients ask. Can the firm help me? Who handles cases like mine? How do I get in touch? I grouped services into expandable sections, highlighted each lawyer’s specialisms and placed contact options alongside the enquiry form.',
      zh: '我围绕客户最关心的三个问题安排了页面内容。律所能帮我解决什么问题？谁擅长处理这类案件？如何联系？我按业务领域整理了可展开的服务说明，在律师简介中突出专业方向，并在咨询表单附近列出联系方式。',
      de: 'Ich strukturierte die Seite anhand dreier Fragen. Kann mir die Kanzlei helfen? Wer kennt sich mit meinem Anliegen aus? Wie nehme ich Kontakt auf? Ich gruppierte die Leistungen in aufklappbaren Abschnitten, hob die Schwerpunkte in den Profilen hervor und platzierte die Kontaktdaten neben dem Anfrageformular.',
      es: 'Organicé la página en torno a tres preguntas. ¿Puede ayudarme el despacho? ¿Quién lleva casos como el mío? ¿Cómo puedo contactar con el equipo? Agrupé los servicios en secciones desplegables, destaqué la especialidad de cada abogado y situé los datos de contacto junto al formulario.',
    },
    result: {
      ru: 'До первой консультации клиент может уточнить, какие задачи решают юристы, и подготовить вопросы по своему делу. Связаться с командой можно прямо со страницы по телефону, через Telegram или WhatsApp. Для тех, кому удобнее получить обратный звонок, есть короткая форма.',
      en: 'Before the first consultation, clients can check what the lawyers cover and prepare questions about their case. They can call, start a conversation on Telegram or WhatsApp, or leave their details in a short form to request a call back.',
      zh: '首次咨询前，客户就能了解律师可以提供哪些帮助，提前整理好要问的问题。客户可以直接拨打电话，通过 Telegram 或 WhatsApp 联系团队，也可以填写简短的表单，预约电话回访。',
      de: 'Vor dem ersten Gespräch können Interessierte das Leistungsspektrum prüfen und ihre Fragen vorbereiten. Sie erreichen die Kanzlei telefonisch, per Telegram oder WhatsApp oder bitten über ein kurzes Formular um Rückruf.',
      es: 'Antes de la primera consulta, los clientes pueden revisar los servicios y preparar sus preguntas. Pueden llamar, escribir por Telegram o WhatsApp o solicitar una llamada mediante un breve formulario.',
    },
  },
  {
    slug: 'advolatum',
    title: 'Advolatum',
    category: {
      ru: 'ИНТЕРНЕТ-МАГАЗИН ОДЕЖДЫ',
      en: 'ONLINE CLOTHING STORE',
      zh: '服装电商',
      de: 'ONLINE-MODESHOP',
      es: 'TIENDA DE ROPA EN LÍNEA',
    },
    summary: {
      ru: 'Интернет-магазин одежды',
      en: 'Online clothing store',
      zh: '在线服装商城',
      de: 'Onlineshop für Mode',
      es: 'Tienda de ropa en línea',
    },
    description: {
      ru: 'Магазин одежды, где можно рассмотреть образы из коллекции «Соцветие», подобрать вещи и собрать заказ.',
      en: 'Explore looks from the collection, choose individual pieces and put together an order.',
      zh: '从「花序」系列的整套穿搭中挑选单品，搭配出自己喜欢的造型并提交订单。',
      de: 'Entdecken Sie die Looks der Kollektion und stellen Sie aus einzelnen Stücken Ihre Bestellung zusammen.',
      es: 'Explora los conjuntos de la colección, elige las prendas que te gusten y prepara tu pedido.',
    },
    cover: '/design/01-02.jpeg',
    image: '/design/04-01.jpeg',
    accent: '#0e1219',
    url: 'https://bond-ivan.github.io/Advolatum/',
    overview: [
      {
        ru: 'Фотографии коллекции «Соцветие» показывают, как вещи смотрятся вместе. Здесь можно присмотреть целый образ, от плаща до сумки. А если нужна конкретная вещь, её удобнее искать сразу в каталоге.',
        en: 'There are two ways to explore the collection. Browse the lookbook to see how the pieces work together, or head straight to the catalogue if you already have a particular coat or colour in mind.',
        zh: '顾客可以先翻看「花序」系列的造型大片，看看不同单品如何搭配。如果已经想好要找某种颜色的风衣，也可以直接进入商品目录。',
        de: 'Im Lookbook sieht man, wie sich die Stücke kombinieren lassen. Wer schon einen bestimmten Mantel oder eine Farbe im Kopf hat, kann direkt im Katalog suchen.',
        es: 'El catálogo de estilismos muestra cómo combinar las prendas de la colección. Quien ya tenga en mente un abrigo o un color concreto puede ir directamente al catálogo de productos.',
      },
      {
        ru: 'У каждой заявки есть этап согласования с магазином. Покупатель указывает размер и желаемый цвет каждой вещи, а магазин проверяет наличие и согласовывает доставку и оплату. Важно было объяснить этот порядок ещё на странице товара.',
        en: 'Advolatum takes orders by request. Shoppers specify a size and preferred colour for each piece. The store then checks availability and arranges delivery and payment. I made that process clear on the product page, before shoppers add anything to their cart.',
        zh: '在 Advolatum，顾客先提交订购申请。顾客为每件商品选择尺码和心仪的颜色，店家核实库存后再与顾客商定配送和付款方式。商品详情页就说明了整个流程，方便顾客提前了解。',
        de: 'Bei Advolatum wählen Kunden für jedes Stück Größe und Wunschfarbe und senden eine Anfrage. Der Shop prüft die Verfügbarkeit und stimmt Lieferung und Zahlung mit ihnen ab. Ich erklärte diesen Ablauf schon auf der Produktseite, bevor ein Artikel im Warenkorb landet.',
        es: 'En Advolatum, el cliente elige la talla y el color de cada prenda y envía una solicitud. La tienda comprueba la disponibilidad y acuerda la entrega y el pago con el cliente. Expliqué el proceso en la ficha de producto, antes de añadir la prenda al carrito.',
      },
    ],
    task: {
      ru: 'Сохранить стиль модной съёмки и при этом помочь покупателю принять решение. Рядом с фотографиями должны быть видны цена и варианты изделия, а перед отправкой заявки — полная стоимость с доставкой.',
      en: 'Give the photography room to tell the story of the collection while keeping buying decisions simple. Shoppers should see the price and available options alongside each piece, then review the total including delivery before sending a request.',
      zh: '让系列摄影充分展现品牌风格，同时方便顾客做决定。商品照片旁要清楚列出价格和款式选项，提交订单前还要能核对含运费的总价。',
      de: 'Die Fotos sollten die Kollektion in den Vordergrund stellen. Gleichzeitig sollten Preis und Varianten direkt am Artikel zu sehen sein und der Gesamtbetrag inklusive Versand vor dem Absenden der Anfrage feststehen.',
      es: 'Dar protagonismo a las fotografías sin complicar la compra. Cada prenda debía mostrar su precio y sus opciones, y el cliente debía poder revisar el total con los gastos de envío antes de enviar la solicitud.',
    },
    work: {
      ru: 'Я связал страницы коллекции, каталог и корзину. В карточке товара добавил подсказку для тех, кто пропустил выбор размера. В корзине можно изменить количество вещей и сразу увидеть новую сумму. Если заявку не удалось отправить, выбранные товары сохраняются.',
      en: 'I connected the collection pages, catalogue and cart. I added a prompt on the product page for shoppers who skip the size selection. The cart recalculates the total as quantities change and keeps the selected items if the request fails to send.',
      zh: '我把系列展示页、商品目录和购物车串联起来。顾客忘选尺码时，商品页会给出提示。调整购物车里的数量后，总价会即时更新。即使订单提交失败，选好的商品也会保留。',
      de: 'Ich verknüpfte die Kollektionsseiten mit Katalog und Warenkorb. Fehlt die Größenangabe, erscheint auf der Produktseite ein Hinweis. Der Warenkorb berechnet den Gesamtbetrag bei jeder Mengenänderung neu und behält die Auswahl, falls die Anfrage nicht gesendet werden kann.',
      es: 'Conecté las páginas de la colección, el catálogo y el carrito. Añadí un aviso cuando falta la talla. El carrito recalcula el total al cambiar las cantidades y conserva las prendas si falla el envío de la solicitud.',
    },
    result: {
      ru: 'Покупатель может собрать целый образ и отправить одну заявку на все вещи. Магазин получает список моделей с размерами, цветами и количеством, а также контакты покупателя. При первом звонке уже можно обсудить наличие и доставку.',
      en: 'Shoppers can order a complete outfit in a single request. The store receives the style, size, colour and quantity of every item along with the customer’s contact details. The first call can go straight to availability and delivery.',
      zh: '顾客可以一次提交整套搭配的订购需求。店家收到的清单列明了每件商品的款式、尺码、颜色和数量，并附有顾客的联系方式。第一次联系时，双方就可以直接确认库存和配送安排。',
      de: 'Ein komplettes Outfit lässt sich mit einer einzigen Anfrage bestellen. Der Shop erhält Modell, Größe, Farbe und Stückzahl jedes Artikels sowie die Kontaktdaten. So kann es im ersten Gespräch gleich um Verfügbarkeit und Lieferung gehen.',
      es: 'El cliente puede pedir un conjunto completo en una sola solicitud. La tienda recibe el modelo, la talla, el color y la cantidad de cada prenda, además de los datos de contacto. En la primera llamada ya se puede hablar de disponibilidad y entrega.',
    },
  },
  {
    slug: 'peakman',
    title: 'PeakMan',
    category: {
      ru: 'МИНИ-ПРИЛОЖЕНИЕ В TELEGRAM',
      en: 'TELEGRAM MINI APP',
      zh: 'Telegram 小程序',
      de: 'TELEGRAM MINI APP',
      es: 'MINIAPLICACIÓN DE TELEGRAM',
    },
    summary: {
      ru: 'Программа тренировок и привычек в Telegram',
      en: 'Fitness and habit tracking in Telegram',
      zh: 'Telegram 里的健身与习惯养成计划',
      de: 'Fitness und Gewohnheiten in Telegram',
      es: 'Seguimiento de actividad física y hábitos en Telegram',
    },
    description: {
      ru: 'Что изменилось за месяц тренировок? В PeakMan участник ведёт дневник, отмечает выполненные задания и сравнивает своё самочувствие до и после программы.',
      en: 'What changes after a month of training? PeakMan brings daily tasks and a personal journal together so participants can compare how they feel at the start and finish.',
      zh: '坚持训练一个月，身体状态会有什么变化？在 PeakMan 里，用户可以记录日常感受、完成每日任务，并对比计划开始和结束时的状态。',
      de: 'Was verändert sich nach einem Monat Training? PeakMan verbindet tägliche Aufgaben mit einem persönlichen Tagebuch. So können Teilnehmer vergleichen, wie sie sich zu Beginn und am Ende fühlen.',
      es: '¿Qué cambia tras un mes de entrenamiento? PeakMan combina tareas diarias con un diario personal para comparar cómo te sientes al principio y al final del programa.',
    },
    cover: '/img/peakman.webp',
    image: '/img/peakman.webp',
    accent: '#080a09',
    url: 'https://peakman.deploya.ru/',
    overview: [
      {
        ru: 'PeakMan — мини-приложение для мужчин, которые хотят сделать тренировки частью повседневной жизни. Программа рассчитана на 30 дней. В начале участник оценивает качество сна, уровень энергии и настроение. Приложение сохраняет эти оценки, чтобы через месяц можно было увидеть, что изменилось.',
        en: 'PeakMan is a Telegram mini app for men who want to make exercise part of their daily routine. The 30-day programme starts with a few questions about sleep quality, energy and mood. Those answers give participants a baseline to revisit a month later.',
        zh: 'PeakMan 是一款面向男性的 Telegram 小程序，帮助用户把锻炼融入日常生活。计划为期 30 天。开始时，用户会对睡眠质量、精力和心情进行自评，作为一个月后回顾变化的依据。',
        de: 'PeakMan ist eine Telegram Mini App für Männer, die Bewegung in ihren Alltag integrieren möchten. Das 30-Tage-Programm beginnt mit Fragen zu Schlafqualität, Energie und Stimmung. Die Antworten dienen einen Monat später als Vergleich.',
        es: 'PeakMan es una miniaplicación de Telegram para hombres que quieren incorporar el ejercicio a su rutina. El programa de 30 días empieza con preguntas sobre el sueño, la energía y el estado de ánimo. Las respuestas sirven de referencia al terminar el mes.',
      },
      {
        ru: 'У каждого дня есть своя цель. Например, в день, посвящённый движению, нужно пройти 8 000 шагов и выделить 15–20 минут на активность по выбору. В приложении есть короткое объяснение, зачем это делать, и место для вечерней записи о самочувствии.',
        en: 'Each day has a specific goal. On the day devoted to movement, for example, the aim is to walk 8,000 steps and spend 15 to 20 minutes on an activity of your choice. The app explains the purpose of the task and gives you space to record how you feel that evening.',
        zh: '每天都有一个明确的目标。以日常活动为主题的那一天，用户需要走满 8,000 步，再花 15 到 20 分钟做一项自己喜欢的运动。小程序会简要解释任务的目的，晚上还可以记录当天的感受。',
        de: 'Jeder Tag hat ein konkretes Ziel. Am Bewegungstag stehen zum Beispiel 8.000 Schritte und 15 bis 20 Minuten einer frei gewählten Aktivität auf dem Plan. Die App erklärt den Sinn der Aufgabe. Abends lässt sich festhalten, wie man sich fühlt.',
        es: 'Cada día tiene un objetivo concreto. El día dedicado al movimiento, por ejemplo, la meta es caminar 8000 pasos y dedicar de 15 a 20 minutos a una actividad libre. La aplicación explica el propósito de la tarea y permite anotar cómo te sientes al final del día.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Telegram Mini Apps', 'Supabase'],
    task: {
      ru: 'Показать будущему участнику, как проходит обычный день программы, ещё до запуска приложения. В самом Telegram важно было сделать так, чтобы за минуту можно было проверить план, отметить выполненные задания и вернуться к своим делам.',
      en: 'Show prospective participants what a typical day looks like before they open the app. In Telegram, they should be able to check the plan, tick off completed tasks and get back to their day in under a minute.',
      zh: '让用户在打开小程序之前就能了解一天的训练安排。进入 Telegram 后，用户应能在一分钟内查看当天的计划并勾选已完成的任务。',
      de: 'Interessierte sollten schon auf der Website einen typischen Programmtag kennenlernen. In Telegram sollten sie in weniger als einer Minute den Tagesplan prüfen und erledigte Aufgaben abhaken können.',
      es: 'Mostrar cómo es un día típico del programa antes de abrir la aplicación. En Telegram, consultar el plan y marcar las tareas completadas debía llevar menos de un minuto.',
    },
    work: {
      ru: 'Я разработал мини-приложение и промосайт на русском и английском языках. На сайте можно полистать экраны приложения, заглянуть в календарь и посмотреть пример тренировки. Кнопка запуска открывает PeakMan в Telegram. В приложении я вынес план дня на главный экран, связал задания с календарём и добавил графики сна и уровня энергии.',
      en: 'I built the Telegram mini app and a promotional website in Russian and English. Visitors can swipe through the app screens, explore the calendar and preview a workout before opening PeakMan in Telegram. In the app, I put today’s plan on the home screen, linked tasks to the calendar and added charts for sleep and energy levels.',
      zh: '我开发了 Telegram 小程序和配套网站，提供俄语和英语版本。访客可以在网站上浏览小程序界面、查看日历和训练示例，再一键进入 Telegram 中的 PeakMan。我把当天的计划放在小程序首页，将任务与日历关联起来，并用图表展示睡眠质量和精力的变化。',
      de: 'Ich entwickelte die Mini App für Telegram und die dazugehörige Website auf Russisch und Englisch. Auf der Website kann man durch die Ansichten der App blättern, den Kalender erkunden und sich ein Training ansehen. In der App verknüpfte ich den Tagesplan auf der Startseite mit dem Kalender und erstellte Diagramme zu Schlaf und Energie.',
      es: 'Desarrollé la miniaplicación de Telegram y su sitio web en ruso e inglés. En el sitio se pueden recorrer las pantallas, explorar el calendario y ver un entrenamiento antes de abrir PeakMan. En la aplicación, coloqué el plan del día en la pantalla de inicio, vinculé las tareas al calendario y añadí gráficos de sueño y energía.',
    },
    result: {
      ru: 'В конце месяца PeakMan показывает рядом две оценки самочувствия — до программы и после неё. В календаре можно проверить, в какие дни удалось выполнить план, а на графиках проследить, как менялись качество сна и уровень энергии. Так участнику проще решить, какие привычки сохранить после программы.',
      en: 'By the end of the month, each participant has a personal record of their routine. The calendar shows which days they completed, while the charts trace changes in sleep and energy. A final check-in lets them compare their answers with day one and decide which habits to keep.',
      zh: '一个月后，用户就有了一份自己的训练记录。日历标出完成计划的日期，图表呈现睡眠和精力的变化。完成最后一次自评后，用户可以对照第一天的回答，决定接下来要保留哪些习惯。',
      de: 'Nach einem Monat zeigt der Kalender, an welchen Tagen die Teilnehmer ihr Programm absolviert haben. Diagramme machen Veränderungen bei Schlaf und Energie sichtbar. Zum Abschluss vergleichen die Teilnehmer ihre Antworten mit denen vom ersten Tag und entscheiden, welche Gewohnheiten sie beibehalten möchten.',
      es: 'Al cabo de un mes, el calendario muestra los días completados y los gráficos reflejan la evolución del sueño y la energía. El cuestionario final permite comparar las respuestas con las del primer día y decidir qué hábitos mantener.',
    },
  },
  {
    slug: 'primal',
    title: 'PRIMAL',
    subtitle: {
      ru: 'Before Humanity',
      en: 'Before Humanity',
      zh: '人类出现之前',
      de: 'Vor der Zeit des Menschen',
      es: 'Antes de la humanidad',
    },
    category: {
      ru: 'ИНТЕРАКТИВНАЯ ЭКСПЕДИЦИЯ',
      en: 'INTERACTIVE EXPEDITION',
      zh: '互动探险',
      de: 'INTERAKTIVE EXPEDITION',
      es: 'EXPEDICIÓN INTERACTIVA',
    },
    summary: {
      ru: 'Интерактивная экспедиция в доисторический мир',
      en: 'An interactive journey into prehistory',
      zh: '史前世界互动探险',
      de: 'Eine interaktive Reise in die Urzeit',
      es: 'Un viaje interactivo a la prehistoria',
    },
    description: {
      ru: 'Пройдите сквозь древний лес, погрузитесь в океан и посмотрите, как выглядит человек рядом с тираннозавром. В шести главах PRIMAL вы сами решаете, где остановиться и что изучить поближе.',
      en: 'Explore an ancient forest, dive beneath the ocean and see how a person measures up to T. rex. Across six chapters, you choose where to pause and what to investigate.',
      zh: '穿过远古森林，潜入史前海洋，再看看人站在霸王龙身边有多高。PRIMAL 的六个章节里，在哪里停留、仔细观察什么，都由你决定。',
      de: 'Erkunden Sie einen urzeitlichen Wald, tauchen Sie ins Meer und vergleichen Sie die Größe eines Menschen mit der eines T. rex. In sechs Kapiteln entscheiden Sie selbst, wo Sie verweilen und was Sie näher untersuchen.',
      es: 'Recorre un bosque prehistórico, sumérgete en el océano y compara el tamaño de una persona con el de un T. rex. A lo largo de seis capítulos decides dónde detenerte y qué investigar.',
    },
    cover: '/img/primal.webp',
    image: '/img/primal.webp',
    accent: '#091a18',
    url: 'https://bond-ivan.github.io/PRIMAL/',
    overview: [
      {
        ru: 'PRIMAL — путешествие по доисторической Земле, в котором зритель управляет камерой. Стоит прокрутить страницу, и ветви на переднем плане расходятся, открывая вид на долину. Можно задержаться у реки, рассмотреть её обитателей и открыть полевые заметки прямо на иллюстрации.',
        en: 'In PRIMAL, you control the camera on a journey through prehistoric Earth. Scroll and the branches in the foreground part to reveal a valley. Linger by the river, study the animals along its banks and open field notes directly on the illustration.',
        zh: '在 PRIMAL 中，你可以自己控制镜头，探索史前地球。滚动页面，眼前的枝叶逐渐散开，山谷映入眼帘。你可以在河边停留，观察岸边的动物，直接点击插画上的标记阅读野外笔记。',
        de: 'In PRIMAL steuern Sie die Kamera auf einer Reise durch die Erdgeschichte. Beim Scrollen weichen die Äste im Vordergrund zur Seite und geben den Blick auf ein Tal frei. Am Fluss können Sie die Tiere am Ufer beobachten und direkt in der Illustration Feldnotizen öffnen.',
        es: 'En PRIMAL controlas la cámara en un viaje por la Tierra prehistórica. Al desplazarte, las ramas del primer plano se apartan y dejan ver un valle. Puedes detenerte junto al río, observar los animales de la orilla y abrir notas de campo en la propia ilustración.',
      },
      {
        ru: 'В главе о тираннозавре можно увидеть, как выглядит хищник длиной 12 метров рядом с человеком ростом 1,75 метра. Обе фигуры показаны в одном масштабе. А метка у глаза ведёт к рассказу о том, мог ли тираннозавр заметить неподвижную добычу.',
        en: 'In the T. rex chapter, a 12-metre predator appears alongside a person 1.75 metres tall, both drawn to the same scale. The marker beside its eye opens a field note on a familiar question. Could T. rex spot prey that stood perfectly still?',
        zh: '在霸王龙这一章里，身长 12 米的霸王龙和身高 1.75 米的人以同一比例并排展示。点击眼睛旁的标记，就能读到一篇野外笔记，探讨霸王龙能否发现静止不动的猎物。',
        de: 'Im Kapitel über T. rex steht der zwölf Meter lange Räuber neben einem 1,75 Meter großen Menschen. Beide sind im selben Maßstab dargestellt. Eine Markierung am Auge öffnet eine Feldnotiz zu der Frage, ob T. rex reglose Beute erkennen konnte.',
        es: 'En el capítulo del T. rex, el depredador de 12 metros de largo aparece junto a una persona de 1,75 metros de altura, ambos a la misma escala. Al pulsar la marca junto al ojo se abre una nota de campo. ¿Podía el T. rex detectar una presa inmóvil?',
      },
    ],
    technologies: ['React', 'TypeScript', 'GSAP'],
    task: {
      ru: 'Соединить зрелищность фильма о природе со свободой музейной прогулки. Зритель сам выбирает темп и может в любой момент остановиться, чтобы узнать больше о детали, которая привлекла его внимание.',
      en: 'Combine the drama of a wildlife documentary with the freedom to wander through a museum. Visitors should be able to set their own pace and find an explanation right beside the detail that catches their eye.',
      zh: '让这段旅程既有自然纪录片的感染力，也有逛博物馆时的自由。观众可以按自己的节奏前进，看到感兴趣的细节时，就能在旁边找到相关解说。',
      de: 'Die Spannung einer Naturdokumentation mit der Freiheit eines Museumsbesuchs verbinden. Besucher sollten ihr Tempo selbst bestimmen und Erklärungen genau dort finden, wo ein Detail ihr Interesse weckt.',
      es: 'Combinar la emoción de un documental de naturaleza con la libertad de recorrer un museo. Cada visitante debía poder avanzar a su ritmo y encontrar la explicación junto al detalle que le llamara la atención.',
    },
    work: {
      ru: 'Я настроил движение камеры так, чтобы при прокрутке ближние ветви двигались быстрее далёких гор. Это создаёт ощущение глубины. Для каждой главы настроил звук и разместил метки с пояснениями. Для экранов телефонов изменил композицию кадров, чтобы важные детали оставались в поле зрения.',
      en: 'I made nearby branches move faster than distant mountains as the page scrolls, giving the landscape depth. I set up sound for each chapter and placed field notes on the illustrations. For phones, I adjusted the framing to keep important details in view.',
      zh: '我让近处的枝叶在页面滚动时比远山移动得更快，营造出画面的纵深感。我为每一章设置了环境音，并在插画上添加解说标记。针对手机屏幕，我还单独调整了取景范围，确保关键细节始终可见。',
      de: 'Beim Scrollen bewegen sich die nahen Äste schneller als die Berge im Hintergrund. So gab ich der Landschaft Tiefe. Ich gestaltete die Tonkulisse für jedes Kapitel und platzierte Feldnotizen direkt in den Bildern. Für Smartphones passte ich die Bildausschnitte an, damit wichtige Details sichtbar bleiben.',
      es: 'Hice que las ramas cercanas se movieran más rápido que las montañas del fondo al desplazarse por la página. Así di profundidad al paisaje. Configuré el sonido de cada capítulo e integré las notas de campo en las ilustraciones. En móviles ajusté el encuadre para mantener visibles los detalles clave.',
    },
    result: {
      ru: 'По мере путешествия у зрителя пополняется личный журнал экспедиции. К находкам можно вернуться в том же браузере, открыть научные источники и разобраться, какие детали внешности животных удалось восстановить по окаменелостям, а какие предложил художник. Вся экспедиция доступна на русском, английском и китайском языках.',
      en: 'Each visitor leaves with a personal expedition journal. Returning in the same browser, they can revisit discoveries, follow the scientific sources and see which details of an animal’s appearance come from fossils and which reflect the artist’s interpretation. The entire expedition is available in Russian, English and Chinese.',
      zh: '每位访客都会留下一本自己的探险日志。再次用同一浏览器打开网站，就能回顾之前的发现，查阅研究资料，了解动物外形的哪些细节有化石证据支持，哪些来自艺术家的想象。整个探险过程支持俄语、英语和中文。',
      de: 'Jeder Besucher erhält ein persönliches Expeditionstagebuch. Im selben Browser lassen sich Entdeckungen erneut aufrufen und wissenschaftliche Quellen nachlesen. Dabei wird deutlich, welche Merkmale der Tiere durch Fossilien belegt sind und welche auf künstlerischer Interpretation beruhen. Die Expedition ist auf Russisch, Englisch und Chinesisch verfügbar.',
      es: 'Cada visitante tiene su propio diario de expedición. Al volver con el mismo navegador puede repasar sus hallazgos, consultar las fuentes científicas y distinguir qué rasgos de los animales se deducen de los fósiles y cuáles son interpretaciones artísticas. La expedición está disponible en ruso, inglés y chino.',
    },
  },
];
