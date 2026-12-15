export type Language = 'fa' | 'en';

export type DivisionId =
  | 'silos'
  | 'milling'
  | 'manufacturing'
  | 'coldstorage'
  | 'terminals'
  | 'logistics';

export const ASSETS = {
  logos: {
    enFull: `${import.meta.env.BASE_URL}assets/aistudio/ardin_ghalleh_en_477a14e4.png`,
    faFull: `${import.meta.env.BASE_URL}assets/aistudio/ardin_ghalleh_farsi_ee65e460.png`,
    markOnDark: `${import.meta.env.BASE_URL}assets/aistudio/logo_on_dark_back_804d3af1.png`,
    markOnLight: `${import.meta.env.BASE_URL}assets/aistudio/logo_on_white_back_05593f81.png`,
  },
  images: {
    heroWarehouse: `${import.meta.env.BASE_URL}src/assets/images/hero_warehouse_interior_1797272922822.webp`,
    heroSilos: `${import.meta.env.BASE_URL}src/assets/images/hero_grain_silos_1797269567576.webp`,
    siloTowers: `${import.meta.env.BASE_URL}src/assets/images/facility_silo_towers_1797269568251.webp`,
    flourMilling: `${import.meta.env.BASE_URL}src/assets/images/flour_milling_plant_1797269568803.webp`,
    foodManufacturing: `${import.meta.env.BASE_URL}src/assets/images/food_manufacturing_line_1797269568654.webp`,
    exportTerminal: `${import.meta.env.BASE_URL}src/assets/images/export_terminal_logistics_1797269568614.webp`,
    qualityLab: `${import.meta.env.BASE_URL}src/assets/images/quality_control_lab_1797269570370.webp`,
  },
} as const;

export interface DivisionItem {
  id: DivisionId;
  index: string;
  category: string;
  title: string;
  summary: string;
  meta: string;
  image?: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  details: string[];
  standards: string[];
  featured?: boolean;
}

export interface FacilityTab {
  id: string;
  label: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export interface ValueChainStage {
  step: string;
  title: string;
  shortDesc: string;
  inputs: string;
  process: string;
  outputs: string;
}

export interface ArticleItem {
  id: number;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    about: string;
    business: string;
    infrastructure: string;
    valueChain: string;
    news: string;
    contact: string;
    switchLangLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: { index: string; label: string }[];
  };
  about: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    cta: string;
    imageCaption: string;
    capabilities: { title: string; desc: string; iconKey: 'silo' | 'mill' | 'factory' | 'truck' }[];
  };
  business: {
    kicker: string;
    title: string;
    intro: string;
    exploreLabel: string;
    primaryDivisionLabel: string;
    filterAll: string;
    filterStorage: string;
    filterProcessing: string;
    filterLogistics: string;
    divisions: DivisionItem[];
  };
  infrastructure: {
    kicker: string;
    title: string;
    subtitle: string;
    kpis: { value: string; unit: string; label: string; note: string }[];
    facilities: FacilityTab[];
  };
  valueChain: {
    kicker: string;
    title: string;
    subtitle: string;
    inputsLabel: string;
    processLabel: string;
    outputsLabel: string;
    stages: ValueChainStage[];
  };
  quality: {
    kicker: string;
    title: string;
    intro: string;
    pillars: { index: string; title: string; desc: string }[];
  };
  profile: {
    kicker: string;
    title: string;
    desc: string;
    ctaDossier: string;
    ctaBriefing: string;
    dossierSections: { heading: string; body: string }[];
    printLabel: string;
  };
  news: {
    kicker: string;
    title: string;
    readMore: string;
    articles: ArticleItem[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    hqLabel: string;
    hqAddress: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      categoryLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      resetLabel: string;
      successTitle: string;
      successMessage: string;
      errorInvalidEmail: string;
      errorRequired: string;
      categories: { value: string; label: string }[];
    };
  };
  footer: {
    desc: string;
    navTitle: string;
    divisionsTitle: string;
    contactTitle: string;
    copyright: string;
    taglineBottom: string;
  };
  modal: {
    close: string;
    inquireDivision: string;
    specsHeading: string;
    standardsHeading: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  fa: {
    brand: {
      name: 'آردین غله',
      tagline: 'صنایع غذایی و زیرساخت صنعتی',
    },
    nav: {
      home: 'صفحه اصلی',
      about: 'درباره گروه',
      business: 'حوزه‌های کسب‌وکار',
      infrastructure: 'زیرساخت‌ها',
      valueChain: 'زنجیره ارزش',
      news: 'اخبار و تحلیل‌ها',
      contact: 'تماس با ما',
      switchLangLabel: 'EN',
    },
    hero: {
      kicker: 'گروه صنعتی یکپارچه غله و صنایع غذایی',
      title: 'پیوند غله، صنعت و فردا.',
      subtitle:
        'یک زیست‌بوم صنعتی یکپارچه که ذخیره‌سازی غلات، فرآوری، تولید صنایع غذایی و لجستیک صادراتی را از طریق زیرساخت‌های مدرن و توانمندی مهندسی به یکدیگر متصل می‌کند.',
      primaryCta: 'کشف حوزه‌های کسب‌وکار',
      secondaryCta: 'مشاهده پروفایل سازمانی',
      pillars: [
        { index: '۰۱', label: 'سیلوهای صنعتی و ذخیره‌سازی' },
        { index: '۰۲', label: 'آسیابانی و فرآوری غلات' },
        { index: '۰۳', label: 'تولید صنایع غذایی' },
        { index: '۰۴', label: 'پایانه‌های صادراتی و لجستیک' },
      ],
    },
    about: {
      kicker: 'معرفی گروه آردین غله',
      title: 'ساختن آینده‌ای یکپارچه برای صنعت غله و غذا',
      p1: 'گروه صنعتی آردین غله به عنوان یک مجموعه یکپارچه، تأمین غلات راهبردی را به ذخیره‌سازی در مقیاس بزرگ، آسیابانی دقیق، تولید صنایع غذایی و لجستیک چندوجهی متصل می‌سازد.',
      p2: 'این گروه با تکیه بر سیلوهای صنعتی با ظرفیت بالا و سامانه‌های مکانیزه انتقال مواد، تداوم زنجیره تأمین را برای صنایع غذایی داخلی و بازارهای صادراتی منطقه‌ای تضمین می‌کند.',
      cta: 'پروفایل سازمانی و ساختار گروه',
      imageCaption: 'مجتمع سیلوهای صنعتی و زیرساخت انتقال مکانیزه غلات',
      capabilities: [
        {
          iconKey: 'silo',
          title: 'ذخیره‌سازی غلات',
          desc: 'سیلوهای فلزی و بتنی با ظرفیت بالا مجهز به سامانه‌های هوادهی مکانیزه و پایش دمایی.',
        },
        {
          iconKey: 'mill',
          title: 'فرآوری و آسیابانی',
          desc: 'خطوط تمام‌اتوماتیک آسیابانی برای تولید آرد صنعتی و سمولینا با مشخصات فنی دقیق.',
        },
        {
          iconKey: 'factory',
          title: 'تولید صنایع غذایی',
          desc: 'تولید صنعتی پاستا، ماکارونی، شیرینی و شکلات با اتکا به آرد تولیدی درون‌گروهی.',
        },
        {
          iconKey: 'truck',
          title: 'لجستیک صنعتی',
          desc: 'سردخانه‌های چنددمایی، پایانه‌های صادراتی و ناوگان حمل‌ونقل جاده‌ای و ریلی.',
        },
      ],
    },
    business: {
      kicker: 'بخش‌های عملیاتی گروه',
      title: 'زیست‌بوم یکپارچه کسب‌وکار',
      intro: 'شش بخش صنعتی هم‌افزا که تحت نظام واحد مدیریت کیفیت و هماهنگی لجستیکی فعالیت می‌کنند.',
      exploreLabel: 'مشاهده جزئیات فنی',
      primaryDivisionLabel: 'حوزه محوری گروه',
      filterAll: 'همه بخش‌ها',
      filterStorage: 'ذخیره‌سازی و سردخانه',
      filterProcessing: 'فرآوری و تولید غذا',
      filterLogistics: 'صادرات و حمل‌ونقل',
      divisions: [
        {
          id: 'silos',
          index: '۰۱',
          category: 'storage',
          featured: true,
          title: 'ذخیره‌سازی غلات و سیلوهای صنعتی',
          summary:
            'بخش بنیادین گروه که به تخلیه مکانیزه، بوجاری، خشک‌کردن و نگهداری بلندمدت غلات در مجتمع‌های سیلوی فلزی و بتنی با سیستم‌های پایش هوشمند اختصاص دارد.',
          meta: 'ذخیره‌سازی راهبردی · انتقال مکانیزه و هوادهی',
          image: ASSETS.images.heroSilos,
          imageAlt: 'سیلوهای صنعتی ذخیره‌سازی غلات آردین غله',
          specs: [
            { label: 'نوع تأسیسات', value: 'سیلوهای بتنی و فلزی گالوانیزه' },
            { label: 'نرخ تخلیه و بارگیری', value: '۲۵۰ تا ۵۰۰ تن در ساعت' },
            { label: 'پایش نگهداری', value: 'حسگرهای دمای چندنقطه‌ای و رطوبت' },
            { label: 'اتصال حمل‌ونقل', value: 'خطوط اختصاصی ریلی و جاده‌ای' },
          ],
          details: [
            'پذیرش فله غلات شامل گندم، جو، ذرت و دانه‌های روغنی از مبادی داخلی و وارداتی با کنترل کیفیت لحظه‌ای در ورودی باسکول.',
            'بوجاری دو مرحله‌ای، جداسازی ناخالصی‌ها و خشک‌کن‌های پیوسته برای تثبیت رطوبت استاندارد پیش از ذخیره‌سازی بلندمدت.',
            'سامانه‌های نوار نقاله سرپوشیده و الواتورهای با راندمان بالا جهت به حداقل رساندن شکست دانه و اتلاف انرژی.',
          ],
          standards: ['ISO 22000 ایمنی مواد غذایی', 'پایش خودکار دما و گاز CO2', 'استاندارد بین‌المللی نگهداری غلات'],
        },
        {
          id: 'milling',
          index: '۰۲',
          category: 'processing',
          title: 'فرآوری غلات و تولید آرد',
          summary:
            'تأسیسات مدرن آسیابانی غلطکی و آماده‌سازی غلات برای تولید انواع آردهای تخصصی نانوایی، قنادی، صنعتی و سمولینا با ثبات رئولوژیکی بالا.',
          meta: 'آسیابانی و تبدیل · کنترل کیفیت رئولوژیکی',
          image: ASSETS.images.flourMilling,
          imageAlt: 'خطوط مدرن آسیابانی و فرآوری آرد صنعتی',
          specs: [
            { label: 'فناوری خط', value: 'آسیاب‌های غلطکی تمام‌اتوماتیک' },
            { label: 'تنوع محصول', value: 'آرد ستاره، نول، کامل و سمولینا' },
            { label: 'بسته‌بندی و تحویل', value: 'بونکر فله، کیسه‌های ۲۵ و ۵۰ کیلویی' },
            { label: 'آزمایشگاه خط', value: 'آزمون فارینوگراف، اکستنسوگراف و گلوتن' },
          ],
          details: [
            'فرآیند کامل شستشو، مشروط‌سازی (Conditioning) و استراحت کنترل‌شده گندم پیش از ورود به مرحله آسیاب.',
            'تولید آردهای فرموله‌شده بر اساس سفارش کارخانجات پاستا، بیسکویت، شیرینی و نانوایی‌های صنعتی.',
            'خطوط بارگیری مستقیم به تانکرهای فله‌بر آرد جهت کاهش هزینه‌های بسته‌بندی و حفظ بهداشت.',
          ],
          standards: ['گواهی استاندارد ملی و ISO 9001', 'سیستم ردیابی بچ تولید', 'پایش مداوم خاکستر و پروتئین'],
        },
        {
          id: 'manufacturing',
          index: '۰۳',
          category: 'processing',
          title: 'تولید صنایع غذایی',
          summary:
            'تولید یکپارچه عمودی شامل خطوط پیشرفته پاستا و ماکارونی، فرآورده‌های شیرینی و شکلات صنعتی با بهره‌گیری مستقیم از آرد و مواد اولیه درون‌گروهی.',
          meta: 'تولید پایین‌دستی · پاستا، شیرینی و شکلات',
          image: ASSETS.images.foodManufacturing,
          imageAlt: 'خط تولید مکانیزه ماکارونی و صنایع غذایی',
          specs: [
            { label: 'سبد تولید', value: 'پاستا، شیرینی صنعتی و شکلات' },
            { label: 'تأمین ماده اولیه', value: 'یکپارچه با واحد سمولینا و آرد' },
            { label: 'خشک‌کن‌ها', value: 'تونل‌های خشک‌کن دما-رطوبت کنترل‌شده' },
            { label: 'بسته‌بندی', value: 'خطوط تمام‌اتوماتیک مصرفی و صادراتی' },
          ],
          details: [
            'اتصال مستقیم واحدهای سمولینا و آرد به خطوط اکستروژن پاستا که یکنواختی رنگ، بافت و زمان پخت را تضمین می‌کند.',
            'بخش تخصصی تولید شکلات و شیرینی مجهز به خطوط کانچینگ، تمپرینگ و قالب‌گیری با ظرفیت صادراتی.',
            'بسته‌بندی چندلایه مقاوم در برابر رطوبت با کدگذاری دقیق تاریخ تولید و ردیابی.',
          ],
          standards: ['HACCP و FSSC 22000', 'استانداردهای بسته‌بندی صادراتی', 'اتاق‌های تمیز کنترل‌شده'],
        },
        {
          id: 'coldstorage',
          index: '۰۴',
          category: 'storage',
          title: 'سردخانه و انبارداری صنعتی',
          summary:
            'مجتمع‌های سردخانه‌ای چنددمایی و انبارهای خشک مرتفع جهت نگهداری مواد اولیه حساس غذایی، کاکائو، کره و محصولات نهایی در زنجیره سرد پایدار.',
          meta: 'نگهداری کنترل‌شده · زیر صفر، بالای صفر و خشک',
          imageAlt: 'سردخانه صنعتی چنددمایی و انبارداری مکانیزه',
          specs: [
            { label: 'بازه دمایی انجماد', value: '۱۸- تا ۲۵- درجه سانتی‌گراد' },
            { label: 'بازه دمایی خنک', value: '۰ تا ۱۵+ درجه سانتی‌گراد' },
            { label: 'سیستم چیدمان', value: 'قفسه‌بندی مرتفع پالت‌رکینگ' },
            { label: 'مدیریت انبار', value: 'سامانه WMS با ردیابی FEFO/FIFO' },
          ],
          details: [
            'سالن‌های مستقل با کنترل دقیق دما و رطوبت ویژه نگهداری ترکیبات حساس شکلات، لبنیات صنعتی و مواد اولیه شیرینی.',
            'داک‌های بارگیری هم‌تراز و ایزوله‌شده جهت جلوگیری از شکست زنجیره سرد هنگام تخلیه و بارگیری کامیون‌های یخچال‌دار.',
            'سیستم برق اضطراری و کمپرسورهای پشتیبان برای تداوم ۲۴ ساعته عملیات سرمایش.',
          ],
          standards: ['مانیتورینگ آنلاین زنجیره سرد', 'استاندارد بهداشتی انبارداری', 'ایمنی حریق پیشرفته'],
        },
        {
          id: 'terminals',
          index: '۰۵',
          category: 'logistics',
          title: 'پایانه‌های صادراتی و تخلیه و بارگیری',
          summary:
            'پایانه‌های مکانیزه بارگیری، تخلیه و انتقال فله جهت اتصال ذخایر داخلی غلات و محصولات فرآوری‌شده به کریدورهای بازرگانی منطقه‌ای و بین‌المللی.',
          meta: 'ترانزیت و صادرات · انتقال فله و کانتینری',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'پایانه صادراتی غلات و عملیات بارگیری ریلی و بندری',
          specs: [
            { label: 'نوع عملیات', value: 'فله غلات، جامبوبگ و کانتینر' },
            { label: 'تجهیزات انتقال', value: 'مکش پنوماتیک و نوارهای تلسکوپی' },
            { label: 'باسکول و گمرک', value: 'توزین دیجیتال و هماهنگی ترخیص' },
            { label: 'ظرفیت انبار ترانزیت', value: 'محوطه کانتینری و سوله‌های سرپوشیده' },
          ],
          details: [
            'کاهش چشمگیر زمان توقف ناوگان ریلی، کامیون‌ها و شناورها از طریق تجهیزات بارگیری پرظرفیت.',
            'خدمات کامل کیسه ‌گیری در پایانه (Bagging)، پالت‌سازی و آماده‌سازی اسناد کیفی و صادراتی.',
            'ظرفیت ذخیره‌سازی موقت پیش از حمل جهت هم‌زمانی دقیق با برنامه حرکت کشتی‌ها و قطارهای باری.',
          ],
          standards: ['بازرسی کمی و کیفی بین‌المللی', 'استاندارد ایمنی پایانه و حفاظت محیط‌زیست', 'توزین کالیبره‌شده قانونی'],
        },
        {
          id: 'logistics',
          index: '۰۶',
          category: 'logistics',
          title: 'حمل‌ونقل و لجستیک صنعتی',
          summary:
            'شبکه یکپارچه ناوگان تخصصی فله‌بر جاده‌ای، واگن‌های غله‌بر ریلی و حمل یخچال‌دار که سیلوهای مبدا را مستقیماً به کارخانجات فرآوری و پایانه‌های صادراتی متصل می‌کند.',
          meta: 'حمل ترکیبی · ناوگان جاده‌ای و ریلی اختصاصی',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'شبکه حمل‌ونقل ریلی و جاده‌ای فله غلات',
          specs: [
            { label: 'ناوگان جاده‌ای', value: 'کامیون‌های کمپرسی فله، بونکر و یخچال‌دار' },
            { label: 'ناوگان ریلی', value: 'واگن‌های تخصصی هاپر غله‌بر' },
            { label: 'پایش ناوگان', value: 'ردیابی GPS و کنترل دما در مسیر' },
            { label: 'پوشش مسیر', value: 'کریدورهای شمال-جنوب و غرب-شرق' },
          ],
          details: [
            'برنامه‌ریزی متمرکز اعزام ناوگان برای هماهنگی بی‌وقفه میان تخلیه کشتی، سیلوهای بین‌راهی و کارخانجات تولیدی.',
            'بهره‌گیری از واگن‌های ریلی برای جابه‌جایی اقتصادی محموله‌های سنگین در مسافت‌های طولانی.',
            'پروتکل‌های شستشو و ضدعفونی استاندارد واگن‌ها و تانکرها پیش از هر بارگیری مواد غذایی.',
          ],
          standards: ['ردیابی لحظه‌ای محموله‌ها', 'بیمه کامل کالا و ناوگان', 'برنامه‌ریزی JIT تحویل به موقع'],
        },
      ],
    },
    infrastructure: {
      kicker: 'مقیاس و توانمندی مهندسی',
      title: 'زیرساختی ساخته شده برای مقیاس بزرگ.',
      subtitle:
        'تأسیسات یکپارچه و توانمندی‌های صنعتی برای پشتیبانی مطمئن از جابه‌جایی، ذخیره‌سازی و فرآوری غلات در تراز ملی و منطقه‌ای.',
      kpis: [
        {
          value: '۴۵۰,۰۰۰+',
          unit: 'تن',
          label: 'ظرفیت کل ذخیره‌سازی سیلوهای غلات',
          note: 'مجموع ظرفیت سیلوهای بتنی و فلزی فعال و در حال توسعه',
        },
        {
          value: '۱,۸۰۰',
          unit: 'تن / روز',
          label: 'ظرفیت فرآوری و آسیابانی غلات',
          note: 'خطوط تمام‌اتوماتیک تولید آرد صنعتی، نانوایی و سمولینا',
        },
        {
          value: '۴۵,۰۰۰',
          unit: 'تن',
          label: 'ظرفیت سردخانه و انبارداری صنعتی',
          note: 'شامل سالن‌های زیر صفر، بالای صفر و انبار خشک مرتفع',
        },
        {
          value: '۶',
          unit: 'مرکز راهبردی',
          label: 'شبکه مراکز لجستیک و پایانه‌های صادراتی',
          note: 'متصل به خطوط ریلی سراسری، جاده‌ها و پایانه‌های مرزی',
        },
      ],
      facilities: [
        {
          id: 'silo-complex',
          label: 'مجتمع‌های سیلو',
          title: 'سیلوهای ذخیره‌سازی هوشمند و مکانیزه',
          description:
            'طراحی مهندسی‌شده برای حفظ کیفیت غلات در بازه‌های زمانی طولانی با حداقل دخالت انسانی و نظارت مداوم بر رطوبت و دما.',
          metrics: [
            { label: 'سرعت تخلیه هم‌زمان', value: '۴ خط مکانیزه' },
            { label: 'پایش دمایی', value: 'سنسور در هر ۲ متر ارتفاع' },
            { label: 'سیستم بوجاری', value: 'تصفیه چندمرحله‌ای دوار' },
          ],
          highlights: [
            'سیستم‌های غبارگیر مرکزی برای حفظ ایمنی و استاندارد زیست‌محیطی',
            'خطوط انتقال بسته ضدآب جهت کارکرد در تمام شرایط جوی',
            'باسکول‌های دیجیتال ۶۰ و ۸۰ تنی متصل به سامانه مرکزی انبار',
          ],
        },
        {
          id: 'milling-hub',
          label: 'کارخانجات آرد و غذا',
          title: 'خطوط آسیابانی و تولید صنایع غذایی',
          description:
            'ترکیب فناوری آسیابانی اروپایی با خطوط اتوماتیک تولید پاستا و شیرینی‌جات جهت خلق ارزش افزوده حداکثری از غلات خام.',
          metrics: [
            { label: 'راندمان استخراج آرد', value: 'بهینه‌سازی‌شده دیجیتال' },
            { label: 'اتوماسیون خط', value: 'کنترل PLC متمرکز' },
            { label: 'آزمایشگاه کنترل', value: 'پایش ۲۴ ساعته بچ‌ها' },
          ],
          highlights: [
            'تفکیک دقیق جریان‌های آرد بر اساس میزان پروتئین و خاکستر',
            'اتصال پنوماتیک مستقیم از سیلوهای آرد به خطوط تولید غذا',
            'تحلیل آنلاین رنگ، رطوبت و ویژگی‌های خمیر در حین تولید',
          ],
        },
        {
          id: 'cold-chain',
          label: 'سردخانه و انبار',
          title: 'تأسیسات زنجیره سرد و انبارهای مرتفع',
          description:
            'پشتیبانی از صنایع غذایی نیازمند کنترل دقیق دما، از مواد اولیه حساس شکلات و شیرینی تا نگهداری محصولات بسته‌بندی‌شده.',
          metrics: [
            { label: 'کنترل دما', value: '۲۵- تا ۱۵+ درجه' },
            { label: 'بهره‌وری فضا', value: 'قفسه‌بندی مرتفع صنعتی' },
            { label: 'داک‌های ایزوله', value: '۱۲ سکوی هم‌تراز هیدرولیک' },
          ],
          highlights: [
            'کمپرسورهای آمونیاکی و فریونی با راندمان انرژی بالا',
            'ثبت خودکار تاریخچه دما برای ممیزی‌های کیفی مشتریان',
            'تفکیک کامل سالن‌های مواد اولیه و محصولات آماده ارسال',
          ],
        },
        {
          id: 'export-hub',
          label: 'پایانه‌ها و لجستیک',
          title: 'پایانه‌های صادراتی و ناوگان ترکیبی',
          description:
            'زیرساخت تخلیه و بارگیری پرظرفیت متصل به ریل و جاده برای تسهیل تجارت منطقه‌ای غلات و فرآورده‌های غذایی.',
          metrics: [
            { label: 'اتصال ریلی', value: 'خط آنتن اختصاصی داخل سایت' },
            { label: 'بارگیری فله و کیسه', value: 'خدمات دوگانه پایانه' },
            { label: 'پشتیبانی گمرکی', value: 'همکاری مستقیم با نهادهای بازرسی' },
          ],
          highlights: [
            'امکان تغییر مد حمل از ریلی به جاده‌ای و کانتینری در کوتاه‌ترین زمان',
            'محوطه‌های استاندارد پارکینگ و ترخیص ناوگان باری',
            'هماهنگی کامل با آزمایشگاه‌های مرجع جهت صدور گواهی مبدا و سلامت',
          ],
        },
      ],
    },
    valueChain: {
      kicker: 'یکپارچگی سرتاسری زنجیره',
      title: 'از غله تا صنعت.',
      subtitle:
        'آردین غله تمامی مراحل چرخه صنعتی غله را در یک ساختار پیوسته مدیریت می‌کند تا ریسک گسستگی تأمین و نوسان کیفیت از میان برداشته شود.',
      inputsLabel: 'ورودی مرحله',
      processLabel: 'عملیات و کنترل',
      outputsLabel: 'خروجی و ارزش افزوده',
      stages: [
        {
          step: '۰۱',
          title: 'تأمین غلات',
          shortDesc: 'تأمین درجه‌بندی‌شده، بازرسی کیفی ورودی و پذیرش فله غلات از مبادی داخلی و بین‌المللی.',
          inputs: 'محصولات کشاورزی درجه‌یک از مبادی داخلی و بنادر وارداتی',
          process: 'نمونه‌برداری خودکار، سنجش پروتئین، رطوبت، سن‌زدگی و وزن مخصوص',
          outputs: 'محموله‌های استاندارد و تفکیک‌شده آماده تخلیه در سیلو',
        },
        {
          step: '۰۲',
          title: 'ذخیره‌سازی و سیلوها',
          shortDesc: 'سیلوهای صنعتی مجهز به پایش شرایط محیطی برای حفظ کیفیت غلات و ذخایر راهبردی در تمام فصول.',
          inputs: 'غلات پذیرش‌شده و پاک‌سازی‌شده در خط بوجاری',
          process: 'هوادهی هوشمند، کنترل دما، پیشگیری از آفات و ذخیره‌سازی ایزوله',
          outputs: 'ذخایر پایدار و آماده بهره‌برداری در تمام طول سال',
        },
        {
          step: '۰۳',
          title: 'فرآوری و آسیابانی',
          shortDesc: 'آسیابانی مکانیزه و جداسازی دقیق برای تبدیل غلات خام به آردهای تخصصی و مواد اولیه صنعتی.',
          inputs: 'گندم مشروط‌شده با فرمول اختلاط دقیق آزمایشگاهی',
          process: 'آسیاب غلطکی، الک‌های چندطبقه و غنی‌سازی کنترل‌شده',
          outputs: 'انواع آرد نانوایی، قنادی، سمولینا و سبوس صنعتی',
        },
        {
          step: '۰۴',
          title: 'تولید صنایع غذایی',
          shortDesc: 'تولید صنعتی در مقیاس بالا در خطوط پاستا، شیرینی و فرآورده‌های شکلاتی.',
          inputs: 'سمولینا و آرد تخصصی تأمین‌شده مستقیماً از واحد فرآوری',
          process: 'اختلاط وکیوم، شکل‌دهی، خشک‌کن‌های کنترل‌شده و پخت صنعتی',
          outputs: 'محصولات غذایی بسته‌بندی‌شده با کیفیت صادراتی',
        },
        {
          step: '۰۵',
          title: 'بسته‌بندی و سردخانه',
          shortDesc: 'کیسه‌گیری فله، پالت‌بندی، انبارداری سرد و سامانه‌های بارگیری مکانیزه.',
          inputs: 'محصولات نهایی و مواد اولیه نیازمند نگهداری کنترل‌شده',
          process: 'بسته‌بندی رباتیک، پالت‌چینی و نگهداری در سردخانه‌های WMS',
          outputs: 'موجودی آماده ارسال با ردیابی دقیق تاریخ و بچ تولید',
        },
        {
          step: '۰۶',
          title: 'توزیع و صادرات',
          shortDesc: 'ارسال جاده‌ای، ریلی و پایانه‌های بندری برای مشتریان صنعتی داخلی و بازارهای صادراتی.',
          inputs: 'محموله‌های فله، کیسه‌ای و پالت‌شده آماده تحویل',
          process: 'حمل ترکیبی ریلی-جاده‌ای و تشریفات گمرکی در پایانه‌های صادراتی',
          outputs: 'تحویل مطمئن به صنایع داخلی و بازارهای هدف بین‌المللی',
        },
      ],
    },
    quality: {
      kicker: 'حاکمیت کیفیت و استانداردها',
      title: 'دقت در هر مرحله.',
      intro:
        'قابلیت اطمینان صنعتی از طریق مهندسی دقیق فرآیندها، پایش مستمر آزمایشگاهی و لجستیک هماهنگ در تمامی تأسیسات گروه حاصل می‌شود.',
      pillars: [
        {
          index: '۰۱',
          title: 'مدیریت کیفیت و آزمایشگاه مرجع',
          desc: 'آزمون‌های شیمیایی، میکروبی و رئولوژیکی در تمامی نقاط زنجیره با پروتکل‌های ردیابی کامل از مبدأ تا محصول نهایی.',
        },
        {
          index: '۰۲',
          title: 'زیرساخت صنعتی مدرن و خودکار',
          desc: 'پایش دیجیتال سیلوها، خطوط انتقال پرسرعت و ماشین‌آلات آسیابانی و بسته‌بندی روز دنیا برای بهره‌برداری پیوسته.',
        },
        {
          index: '۰۳',
          title: 'بهره‌وری عملیاتی و مدیریت انرژی',
          desc: 'فرآیندهای مهندسی‌شده انتقال مواد که ضایعات جابه‌جایی، شکست دانه و زمان توقف ناوگان را به حداقل می‌رساند.',
        },
        {
          index: '۰۴',
          title: 'زنجیره تأمین یکپارچه و پاسخگو',
          desc: 'هم‌افزایی مستقیم میان مراکز ذخیره‌سازی، کارخانجات تولیدی، سردخانه‌ها و کریدورهای حمل‌ونقل ریلی و جاده‌ای.',
        },
      ],
    },
    profile: {
      kicker: 'معرفی‌نامه و مستندات سازمانی',
      title: 'یک گروه یکپارچه. یک صنعت متصل.',
      desc: 'ساختار سازمانی، نقشه راه زیرساختی، حوزه‌های عملیاتی و ظرفیت‌های مهندسی گروه صنعتی آردین غله را در پرونده رسمی معرفی گروه مشاهده یا چاپ نمایید.',
      ctaDossier: 'مشاهده پرونده معرفی شرکت',
      ctaBriefing: 'درخواست جلسه معرفی سازمانی',
      printLabel: 'چاپ / ذخیره PDF',
      dossierSections: [
        {
          heading: 'ماموریت و چشم‌انداز گروه',
          body: 'آردین غله با هدف ایجاد پیوند پایدار میان زیرساخت‌های ذخیره‌سازی غلات، فرآوری مدرن و شبکه‌های توزیع صادراتی شکل گرفته است تا امنیت تأمین و کیفیت مواد اولیه صنایع غذایی را در بالاترین استاندارد تضمین کند.',
        },
        {
          heading: 'مزیت یکپارچگی عمودی',
          body: 'تجمیع شش حلقه کلیدی شامل سیلوهای ذخیره‌سازی، آسیابانی، تولید غذا، سردخانه، پایانه صادراتی و ناوگان حمل‌ونقل در یک گروه واحد، هزینه‌های واسطه‌ای و ریسک توقف خط را برای شرکای تجاری به حداقل می‌رساند.',
        },
        {
          heading: 'آمادگی همکاری‌های B2B و صادراتی',
          body: 'بخش‌های بازرگانی گروه آماده عقد قراردادهای تأمین بلندمدت آرد صنعتی، اجاره ظرفیت سیلو و سردخانه، تولید قراردادی و خدمات ترانزیت کالاهای فله و کانتینری هستند.',
        },
      ],
    },
    news: {
      kicker: 'تحلیل‌ها و رویدادهای صنعت',
      title: 'آخرین اخبار و دیدگاه‌ها',
      readMore: 'مطالعه کامل',
      articles: [
        {
          id: 1,
          category: 'زیرساخت صنعتی',
          date: 'آذر ۱۴۰۵',
          readTime: '۴ دقیقه مطالعه',
          title: 'نوسازی سیلوهای ذخیره‌سازی غلات با ظرفیت بالا و سامانه‌های هوادهی هوشمند',
          excerpt:
            'بررسی نقش پایش دمایی خودکار و سیستم‌های انتقال سرپوشیده در ارتقای کیفیت نگهداری بلندمدت غلات و پایداری زنجیره تأمین.',
          image: ASSETS.images.siloTowers,
          imageAlt: 'سیلوهای ذخیره‌سازی و نوار نقاله‌های صنعتی',
          paragraphs: [
            'نگهداری بلندمدت غلات در مقیاس صنعتی نیازمند کنترل دقیق دو متغیر حیاتی است: دما و رطوبت توده دانه. کوچک‌ترین نوسان حرارتی در لایه‌های میانی سیلو می‌تواند منجر به افزایش فعالیت بیولوژیکی و افت کیفیت پروتئین غله شود.',
            'در مجتمع‌های سیلوی گروه آردین غله، کابل‌های حسگر دمایی با فواصل عمودی منظم در تمام سلول‌ها مستقر شده‌اند و داده‌های لحظه‌ای را به اتاق کنترل مرکزی ارسال می‌کنند. به محض شناسایی اختلاف دمای جزئی، سامانه هوادهی مکانیزه به صورت هدفمند فعال می‌شود.',
            'افزون بر این، بهره‌گیری از نوار نقاله‌های سرپوشیده و سیستم‌های مکش گردوغبار نه تنها ایمنی صنعتی تأسیسات را به سطح استانداردهای بین‌المللی ارتقا داده، بلکه ضایعات جابه‌جایی را به نزدیک صفر رسانده است.',
          ],
        },
        {
          id: 2,
          category: 'لجستیک و صادرات',
          date: 'آبان ۱۴۰۵',
          readTime: '۵ دقیقه مطالعه',
          title: 'هم‌افزایی حمل‌ونقل ریلی، جاده‌ای و پایانه‌های صادراتی در جابه‌جایی کالاهای فله',
          excerpt:
            'تحلیل زیرساخت‌های یکپارچه تخلیه و بارگیری و برنامه‌ریزی حمل ترکیبی برای بهینه‌سازی توزیع غلات و محصولات غذایی.',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'عملیات پایانه صادراتی و خطوط ریلی حمل غلات',
          paragraphs: [
            'در اقتصاد کالاهای اساسی و غلات، سرعت و هزینه لجستیک نقشی تعیین‌کننده در رقابت‌پذیری نهایی دارد. انتقال فله غلات از مبادی تولید یا بنادر وارداتی به کارخانجات فرآوری نیازمند هماهنگی دقیق میان زیرساخت‌های ریلی و جاده‌ای است.',
            'گروه آردین غله با اتصال خطوط آنتن ریلی به مجتمع‌های سیلو و پایانه‌های صادراتی خود، امکان جابه‌جایی مستقیم واگن‌های هاپر بدون نیاز به تخلیه و بارگیری مکرر را فراهم ساخته است.',
            'این هم‌افزایی در کنار ناوگان جاده‌ای فله‌بر و یخچال‌دار، زمان چرخش ناوگان را به شکل محسوسی کاهش داده و پایداری تحویل را برای مشتریان داخلی و صادراتی تضمین می‌کند.',
          ],
        },
        {
          id: 3,
          category: 'صنایع غذایی',
          date: 'مهر ۱۴۰۵',
          readTime: '۴ دقیقه مطالعه',
          title: 'یکپارچگی عمودی: اتصال خطوط آسیابانی آرد به تولید پاستا و محصولات شیرینی و شکلات',
          excerpt:
            'چگونه کنترل مستقیم فرآیند آسیابانی موجب ثبات مشخصات مواد اولیه در خطوط تولید صنایع غذایی پایین‌دستی می‌شود.',
          image: ASSETS.images.qualityLab,
          imageAlt: 'آزمایشگاه کنترل کیفیت غلات و آرد صنعتی',
          paragraphs: [
            'کیفیت محصولاتی همچون پاستای سمولینا، بیسکویت و شیرینی‌های صنعتی به شدت وابسته به ثبات ویژگی‌های آرد مصرفی از جمله درصد گلوتن، شاخص جذب آب و دانه‌بندی است.',
            'وقتی واحد تولید غذا به طور مستقیم از خطوط آسیابانی درون همان گروه صنعتی تغذیه می‌شود، تغییر فرمولاسیون و کالیبراسیون خط تولید بر اساس نیاز واقعی محصول نهایی با سرعت و دقت بی‌نظیری انجام می‌پذیرد.',
            'آزمایشگاه مرجع آردین غله پیش از انتقال پنوماتیک آرد به خطوط تولید غذا، هر بچ تولیدی را از نظر فارینوگراف و شاخص‌های میکروبی تایید می‌کند تا کیفیت برند در تمام بازارهای هدف یکنواخت باقی بماند.',
          ],
        },
      ],
    },
    contact: {
      kicker: 'روابط تجاری و سازمانی',
      title: 'فصل بعدی را با هم بسازیم.',
      subtitle:
        'برای هماهنگی در زمینه ظرفیت ذخیره‌سازی غلات، تأمین آرد صنعتی، همکاری در تولید صنایع غذایی یا خدمات پایانه‌های صادراتی با بخش‌های بازرگانی گروه در ارتباط باشید.',
      hqLabel: 'دفتر مرکزی گروه',
      hqAddress: 'تهران، بلوار نلسون ماندلا، خیابان وحید دستگردی، پلاک ۲۴۸، ساختمان آردین غله',
      phoneLabel: 'تلفن و واحد بازرگانی',
      phoneValue: '+98 (21) 8800-4200',
      emailLabel: 'پست الکترونیکی رسمی',
      emailValue: 'commercial@ardinghalleh.com',
      hoursLabel: 'ساعات پاسخگویی بازرگانی',
      hoursValue: 'شنبه تا چهارشنبه · ۸:۳۰ الی ۱۷:۰۰',
      form: {
        nameLabel: 'نام و نام خانوادگی *',
        namePlaceholder: 'نام و نام خانوادگی خود را وارد کنید',
        companyLabel: 'نام شرکت / سازمان *',
        companyPlaceholder: 'نام شرکت یا مجموعه صنعتی',
        emailLabel: 'ایمیل سازمانی *',
        emailPlaceholder: 'name@company.com',
        phoneLabel: 'شماره تماس',
        phonePlaceholder: '۰۹۱۲۰۰۰۰۰۰ یا تلفن ثابت',
        categoryLabel: 'موضوع درخواست همکاری *',
        messageLabel: 'شرح درخواست، حجم مورد نیاز یا پروژه *',
        messagePlaceholder: 'تناژ برآوردی، بازه زمانی یا جزئیات همکاری را بنویسید...',
        submitLabel: 'ثبت و ارسال درخواست بازرگانی',
        resetLabel: 'ثبت درخواست جدید',
        successTitle: 'درخواست شما با موفقیت ثبت شد',
        successMessage:
          'کارشناسان واحد بازرگانی و لجستیک گروه آردین غله درخواست شما را بررسی کرده و در کوتاه‌ترین زمان با شما تماس خواهند گرفت.',
        errorInvalidEmail: 'لطفاً یک نشانی ایمیل معتبر وارد نمایید.',
        errorRequired: 'لطفاً تمامی فیلدهای الزامی ستاره‌دار را تکمیل کنید.',
        categories: [
          { value: 'silos', label: 'ذخیره‌سازی غلات و سیلوهای صنعتی' },
          { value: 'milling', label: 'فرآوری غلات و تأمین آرد صنعتی' },
          { value: 'manufacturing', label: 'تولید صنایع غذایی (ماکارونی، شیرینی و شکلات)' },
          { value: 'coldstorage', label: 'سردخانه و انبارداری صنعتی' },
          { value: 'terminals', label: 'پایانه‌های صادراتی و تخلیه و بارگیری' },
          { value: 'logistics', label: 'حمل‌ونقل جاده‌ای، ریلی و لجستیک' },
          { value: 'corporate', label: 'همکاری‌های سازمانی و سرمایه‌گذاری' },
        ],
      },
    },
    footer: {
      desc: 'گروه صنعتی یکپارچه در حوزه ذخیره‌سازی غلات، آسیابانی، تولید صنایع غذایی، سردخانه‌های صنعتی و لجستیک صادراتی.',
      navTitle: 'دسترسی سریع',
      divisionsTitle: 'بخش‌های کسب‌وکار',
      contactTitle: 'اطلاعات تماس',
      copyright: '© ۱۴۰۵ گروه صنایع غذایی آردین غله. تمامی حقوق محفوظ است.',
      taglineBottom: 'زنجیره یکپارچه غله، صنایع غذایی و زیرساخت‌های صنعتی',
    },
    modal: {
      close: 'بستن',
      inquireDivision: 'ثبت استعلام تجاری برای این بخش',
      specsHeading: 'مشخصات فنی و عملیاتی',
      standardsHeading: 'استانداردها و کنترل‌ها',
    },
  },
  en: {
    brand: {
      name: 'ARDIN GHALLEH',
      tagline: 'FOOD INDUSTRIES',
    },
    nav: {
      home: 'Home',
      about: 'About Group',
      business: 'Divisions',
      infrastructure: 'Infrastructure',
      valueChain: 'Value Chain',
      news: 'Insights',
      contact: 'Contact',
      switchLangLabel: 'فارسی',
    },
    hero: {
      kicker: 'Integrated Grain & Food Industrial Group',
      title: 'Connecting Grain, Industry and Tomorrow.',
      subtitle:
        'An integrated industrial ecosystem bringing together grain storage, precision milling, food manufacturing, and multimodal export logistics through modern engineering infrastructure.',
      primaryCta: 'Explore Our Divisions',
      secondaryCta: 'Corporate Profile',
      pillars: [
        { index: '01', label: 'Industrial Silos & Storage' },
        { index: '02', label: 'Flour Milling & Processing' },
        { index: '03', label: 'Food Manufacturing' },
        { index: '04', label: 'Export Terminals & Logistics' },
      ],
    },
    about: {
      kicker: 'Corporate Overview',
      title: 'Building an Integrated Future for the Grain & Food Industry',
      p1: 'ARDIN GHALLEH operates as an integrated industrial group bridging agricultural grain sourcing with large-scale silo storage, precision milling, downstream food manufacturing, and multimodal freight logistics.',
      p2: 'Anchored by high-capacity industrial silo complexes and automated material handling systems, the group provides reliable supply chain continuity for domestic food producers and regional export markets.',
      cta: 'Explore Corporate Profile',
      imageCaption: 'Integrated Industrial Grain Storage & Material Handling Complex',
      capabilities: [
        {
          iconKey: 'silo',
          title: 'Grain Storage',
          desc: 'High-capacity steel and concrete silos equipped with automated aeration and thermal monitoring.',
        },
        {
          iconKey: 'mill',
          title: 'Grain Processing',
          desc: 'Automated roller-milling plants engineered for consistent industrial flour and semolina specs.',
        },
        {
          iconKey: 'factory',
          title: 'Food Manufacturing',
          desc: 'High-volume production lines for pasta, confectionery, and chocolate integrated upstream.',
        },
        {
          iconKey: 'truck',
          title: 'Industrial Logistics',
          desc: 'Multi-temperature cold storage, export terminals, and integrated road and rail freight fleets.',
        },
      ],
    },
    business: {
      kicker: 'Core Divisions',
      title: 'Integrated Business Ecosystem',
      intro: 'Six synergistic industrial divisions operating under unified quality governance and logistical coordination.',
      exploreLabel: 'View Technical Details',
      primaryDivisionLabel: 'Primary Core Division',
      filterAll: 'All Divisions',
      filterStorage: 'Storage & Cold Chain',
      filterProcessing: 'Milling & Food Mfg',
      filterLogistics: 'Export & Logistics',
      divisions: [
        {
          id: 'silos',
          index: '01',
          category: 'storage',
          featured: true,
          title: 'Grain Storage & Industrial Silos',
          summary:
            'Our foundational division dedicated to high-speed grain reception, cleaning, drying, and multi-season preservation inside engineered steel and concrete silo complexes.',
          meta: 'Storage Infrastructure · Automated Handling & Aeration',
          image: ASSETS.images.heroSilos,
          imageAlt: 'ARDIN GHALLEH industrial grain storage silos and conveyor bridges',
          specs: [
            { label: 'Structure Type', value: 'Reinforced Concrete & Galvanized Steel' },
            { label: 'Intake & Outload Rate', value: '250 – 500 MT / Hour' },
            { label: 'Preservation Telemetry', value: 'Multi-point thermal & moisture probes' },
            { label: 'Modal Access', value: 'Direct Rail Spur & Heavy Truck Bays' },
          ],
          details: [
            'Bulk grain intake for wheat, barley, corn, and oilseeds from domestic harvests and maritime imports with automated weighbridge sampling.',
            'Two-stage rotary pre-cleaning, foreign matter separation, and continuous-flow drying prior to sealed storage.',
            'Enclosed overhead belt and chain conveyors engineered to minimize kernel breakage, dust emission, and energy consumption.',
          ],
          standards: ['ISO 22000 Food Safety Management', 'Automated CO2 & Temperature Telemetry', 'Zero-Contamination Segregation'],
        },
        {
          id: 'milling',
          index: '02',
          category: 'processing',
          title: 'Grain Processing & Flour Milling',
          summary:
            'Precision roller-milling and grain conditioning plants producing standardized industrial flours and durum semolina tailored to commercial bakeries and food manufacturers.',
          meta: 'Milling & Transformation · Rheological Precision',
          image: ASSETS.images.flourMilling,
          imageAlt: 'Automated industrial flour milling facility with stainless steel roller mills',
          specs: [
            { label: 'Milling Technology', value: 'Automated Pneumatic Roller Mills' },
            { label: 'Product Grades', value: 'Bakery, Pastry, Industrial & Semolina' },
            { label: 'Dispatch Formats', value: 'Bulk Pneumatic Tankers, 25kg / 50kg Bags' },
            { label: 'In-Line QA', value: 'Farinograph, Extensograph & Gluten Index' },
          ],
          details: [
            'Controlled grain washing, tempering, and resting bins ensuring optimal bran separation and extraction consistency.',
            'Custom flour formulations calibrated to industrial pasta extrusion, biscuit baking, and confectionery requirements.',
            'Direct bulk-flour tanker loading bays eliminating intermediate bag handling for large industrial clients.',
          ],
          standards: ['ISO 9001 Quality Management', 'Batch-Level Digital Traceability', 'Continuous Ash & Protein Monitoring'],
        },
        {
          id: 'manufacturing',
          index: '03',
          category: 'processing',
          title: 'Food Manufacturing',
          summary:
            'Vertically integrated production of pasta, confectionery, and chocolate products utilizing direct flour and semolina supply from our upstream processing facilities.',
          meta: 'Downstream Production · Pasta, Confectionery & Chocolate',
          image: ASSETS.images.foodManufacturing,
          imageAlt: 'Automated industrial pasta and food manufacturing line',
          specs: [
            { label: 'Product Lines', value: 'Durum Pasta, Confectionery & Chocolate' },
            { label: 'Raw Material Link', value: 'Direct Pneumatic Flour & Semolina Feed' },
            { label: 'Thermal Processing', value: 'High-Precision Drying & Tempering Tunnels' },
            { label: 'Packaging', value: 'Automated Retail & Export Palletizing' },
          ],
          details: [
            'Seamless feed from upstream semolina mills into vacuum pasta extrusion presses delivering uniform cooking texture and golden color.',
            'Dedicated confectionery and chocolate lines equipped with automated conching, tempering, and molding systems.',
            'Moisture-barrier multi-layer packaging with laser batch coding for domestic retail and international export.',
          ],
          standards: ['FSSC 22000 & HACCP Certified', 'Export Packaging Compliance', 'Positive-Pressure Clean Zones'],
        },
        {
          id: 'coldstorage',
          index: '04',
          category: 'storage',
          title: 'Cold Storage & Warehousing',
          summary:
            'Multi-temperature industrial cold storage complexes and high-bay dry warehousing engineered for sensitive food ingredients, cocoa derivatives, and finished goods.',
          meta: 'Preservation Infrastructure · Frozen, Chilled & Dry',
          imageAlt: 'Multi-temperature cold storage and industrial warehousing architecture',
          specs: [
            { label: 'Deep Freeze Chambers', value: '-18°C to -25°C' },
            { label: 'Chilled & Confectionery Zones', value: '0°C to +15°C' },
            { label: 'Racking System', value: 'High-Bay Selective Pallet Racking' },
            { label: 'Inventory Control', value: 'WMS with Strict FEFO / FIFO Rotation' },
          ],
          details: [
            'Independent climate-controlled chambers tailored to temperature-sensitive chocolate fats, dairy powders, and food ingredients.',
            'Insulated hydraulic dock levelers maintaining an unbroken cold chain during refrigerated trailer loading and unloading.',
            'Redundant refrigeration compressors and standby power generation ensuring uninterrupted 24/7 thermal stability.',
          ],
          standards: ['24/7 Automated Thermal Logging', 'Hygienic Food-Grade Flooring', 'Advanced Fire Suppression'],
        },
        {
          id: 'terminals',
          index: '05',
          category: 'logistics',
          title: 'Export Terminals & Handling',
          summary:
            'High-throughput loading, unloading, and bulk material transfer terminals facilitating regional and international grain and processed food trade corridors.',
          meta: 'Trade Corridors · Bulk & Containerized Handling',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'Intermodal bulk grain export terminal with conveyors and rail tracks',
          specs: [
            { label: 'Cargo Modes', value: 'Bulk Grain, Jumbo Bags & Containers' },
            { label: 'Handling Gear', value: 'Pneumatic Unloaders & Telescopic Chutes' },
            { label: 'Customs & Weighing', value: 'Certified Weighbridges & Clearance Desk' },
            { label: 'Staging Capacity', value: 'Covered Transit Sheds & Container Yards' },
          ],
          details: [
            'High-capacity ship, rail, and truck transfer rates minimizing vessel demurrage and carrier turnaround times.',
            'On-terminal mobile bagging, stretch-wrapping, and phytosanitary inspection staging for export consignments.',
            'Synchronized buffer warehousing aligning inland storage releases with maritime and rail departure schedules.',
          ],
          standards: ['SGS / International Survey Coordination', 'Terminal Dust & Environmental Controls', 'Legal-for-Trade Calibrated Scales'],
        },
        {
          id: 'logistics',
          index: '06',
          category: 'logistics',
          title: 'Transportation & Industrial Logistics',
          summary:
            'Coordinated bulk hopper railcars, specialized grain transport fleets, and refrigerated distribution connecting origin silos directly to plants and export gateways.',
          meta: 'Multimodal Freight · Road & Rail Fleet Network',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'Road and rail bulk grain freight transportation network',
          specs: [
            { label: 'Road Fleet', value: 'Bulk Tippers, Flour Tankers & Reefers' },
            { label: 'Rail Assets', value: 'Dedicated Bulk Grain Hopper Railcars' },
            { label: 'Fleet Visibility', value: 'Real-Time GPS & Cargo Temperature Telemetry' },
            { label: 'Corridor Coverage', value: 'National Trunk Routes & Cross-Border Hubs' },
          ],
          details: [
            'Centralized dispatch scheduling synchronizing port discharge, inland silo replenishment, and plant manufacturing demand.',
            'Dedicated rail hopper corridors providing cost-efficient long-haul movement of bulk wheat and feed grains.',
            'Strict food-grade washout and sanitation protocols enforced between cargo cycles.',
          ],
          standards: ['End-to-End GPS Tracking', 'Comprehensive Cargo Insurance', 'Just-in-Time Plant Replenishment'],
        },
      ],
    },
    infrastructure: {
      kicker: 'Operational Scale',
      title: 'Infrastructure Built for Scale.',
      subtitle:
        'Integrated facilities and engineering capabilities supporting the movement, preservation, and transformation of grain across national and export corridors.',
      kpis: [
        {
          value: '450,000+',
          unit: 'MT',
          label: 'Total Grain Silo Storage Capacity',
          note: 'Combined concrete & galvanized steel silo capacity across active hubs',
        },
        {
          value: '1,800',
          unit: 'MT / Day',
          label: 'Grain Processing & Milling Throughput',
          note: 'Automated industrial flour, bakery grades, and durum semolina lines',
        },
        {
          value: '45,000',
          unit: 'MT',
          label: 'Cold Storage & Industrial Warehousing',
          note: 'Deep-freeze, chilled ingredient chambers, and high-bay dry storage',
        },
        {
          value: '6',
          unit: 'Strategic Hubs',
          label: 'Logistics & Export Terminal Network',
          note: 'Connected to national rail spurs, trunk highways, and border gateways',
        },
      ],
      facilities: [
        {
          id: 'silo-complex',
          label: 'Silo Complexes',
          title: 'Automated High-Capacity Grain Silos',
          description:
            'Engineered for multi-season grain preservation with automated aeration, minimal kernel breakage, and continuous thermal telemetry.',
          metrics: [
            { label: 'Simultaneous Intake', value: '4 Automated Lines' },
            { label: 'Thermal Sensing', value: 'Probes every 2m depth' },
            { label: 'Pre-Cleaning', value: 'Multi-Stage Rotary Cleaners' },
          ],
          highlights: [
            'Centralized dust-extraction networks meeting strict industrial safety standards',
            'Weather-sealed overhead conveyors allowing uninterrupted all-season operation',
            '60–80 MT digital weighbridges integrated into central inventory software',
          ],
        },
        {
          id: 'milling-hub',
          label: 'Milling & Food Plants',
          title: 'Precision Milling & Food Production Lines',
          description:
            'Combining modern European roller-milling technology with automated pasta and confectionery lines to maximize downstream value.',
          metrics: [
            { label: 'Extraction Yield', value: 'Digitally Calibrated' },
            { label: 'Line Control', value: 'Centralized PLC Automation' },
            { label: 'QA Lab Coverage', value: '24/7 Batch Testing' },
          ],
          highlights: [
            'Precision flour stream segregation by protein content and ash specification',
            'Direct pneumatic transfer from flour silos into downstream food manufacturing',
            'Real-time inline color, moisture, and dough rheology verification',
          ],
        },
        {
          id: 'cold-chain',
          label: 'Cold Chain & Warehousing',
          title: 'Multi-Zone Cold Storage & High-Bay Racking',
          description:
            'Supporting temperature-sensitive food ingredients and finished goods with unbroken thermal control from dock to dispatch.',
          metrics: [
            { label: 'Temperature Range', value: '-25°C to +15°C' },
            { label: 'Storage Geometry', value: 'High-Bay Selective Racking' },
            { label: 'Insulated Docks', value: '12 Hydraulic Levelers' },
          ],
          highlights: [
            'High-efficiency industrial refrigeration plants with redundant backup units',
            'Automated temperature audit logs available for commercial partners',
            'Segregated chambers for raw ingredients, allergens, and export goods',
          ],
        },
        {
          id: 'export-hub',
          label: 'Terminals & Freight',
          title: 'Export Terminals & Multimodal Corridors',
          description:
            'High-throughput rail and road transfer infrastructure streamlining bulk grain and packaged food movement to regional markets.',
          metrics: [
            { label: 'Rail Integration', value: 'On-Site Dedicated Rail Spurs' },
            { label: 'Handling Modes', value: 'Bulk & Bagging Operations' },
            { label: 'Trade Readiness', value: 'Integrated Customs Staging' },
          ],
          highlights: [
            'Rapid modal switching between hopper railcars, bulk trucks, and containers',
            'Dedicated heavy-fleet staging yards eliminating highway bottlenecks',
            'Direct coordination with accredited inspection agencies for export certification',
          ],
        },
      ],
    },
    valueChain: {
      kicker: 'End-to-End Integration',
      title: 'From Grain to Industry.',
      subtitle:
        'ARDIN GHALLEH coordinates every stage of the industrial grain lifecycle—eliminating supply chain fragmentation from origin intake to global delivery.',
      inputsLabel: 'Stage Input',
      processLabel: 'Process & Control',
      outputsLabel: 'Output Value',
      stages: [
        {
          step: '01',
          title: 'Grain Sourcing',
          shortDesc: 'Quality-graded procurement, intake inspection, and bulk reception from domestic and international origins.',
          inputs: 'Graded agricultural harvests from domestic regions & import ports',
          process: 'Automated probe sampling, protein, moisture, and test-weight grading',
          outputs: 'Verified, segregated grain lots cleared for silo discharge',
        },
        {
          step: '02',
          title: 'Storage & Silos',
          shortDesc: 'Climate-monitored industrial silos preserving grain integrity and strategic reserves year-round.',
          inputs: 'Cleaned and moisture-stabilized grain consignments',
          process: 'Automated aeration, thermal monitoring, and sealed reserve protection',
          outputs: 'Consistent, year-round strategic grain inventory',
        },
        {
          step: '03',
          title: 'Processing & Milling',
          shortDesc: 'Automated milling and separation converting raw grains into specialized industrial flours and ingredients.',
          inputs: 'Conditioned wheat blends calibrated to laboratory formulas',
          process: 'Pneumatic roller milling, plansifting, and controlled enrichment',
          outputs: 'Bakery flours, durum semolina, and industrial millfeed',
        },
        {
          step: '04',
          title: 'Food Manufacturing',
          shortDesc: 'High-volume industrial manufacturing of pasta, confectionery, and chocolate product lines.',
          inputs: 'Direct pneumatic semolina & specialty flours from group mills',
          process: 'Vacuum extrusion, controlled drying tunnels, and automated molding',
          outputs: 'Export-grade packaged pasta, confectionery & chocolate products',
        },
        {
          step: '05',
          title: 'Packaging & Cold Chain',
          shortDesc: 'Bulk bagging, palletization, cold warehousing, and automated conveyor loading systems.',
          inputs: 'Finished food goods & temperature-sensitive ingredients',
          process: 'Robotic palletizing, batch coding, and WMS cold-chain storage',
          outputs: 'Dispatch-ready inventory with full FEFO traceability',
        },
        {
          step: '06',
          title: 'Distribution & Export',
          shortDesc: 'Road, rail, and port terminal dispatch serving domestic industrial clients and global export markets.',
          inputs: 'Bulk, bagged, and palletized commercial consignments',
          process: 'Multimodal rail-road haulage and export terminal customs clearance',
          outputs: 'Reliable delivery to industrial buyers and international markets',
        },
      ],
    },
    quality: {
      kicker: 'Operational Standards',
      title: 'Precision in Every Stage.',
      intro:
        'Industrial reliability is achieved through disciplined process engineering, continuous laboratory verification, and synchronized logistics across every facility.',
      pillars: [
        {
          index: '01',
          title: 'Quality Management & Reference Lab',
          desc: 'Systematic chemical, microbiological, and rheological testing with end-to-end lot traceability from grain intake to dispatch.',
        },
        {
          index: '02',
          title: 'Modern Industrial Infrastructure',
          desc: 'Automated silo telemetry, high-speed enclosed conveyors, and precision milling machinery engineered for continuous duty.',
        },
        {
          index: '03',
          title: 'Operational & Energy Efficiency',
          desc: 'Streamlined material flows and heat-recovery systems minimizing transit loss, breakage, and fleet turnaround times.',
        },
        {
          index: '04',
          title: 'Integrated Supply Chain Continuity',
          desc: 'Direct operational synchronization linking storage hubs, processing plants, cold warehouses, and rail/road transport corridors.',
        },
      ],
    },
    profile: {
      kicker: 'Corporate Dossier',
      title: 'An Integrated Group. A Connected Industry.',
      desc: 'Review our organizational structure, industrial infrastructure footprint, core divisions, and B2B partnership framework inside the official ARDIN GHALLEH Corporate Dossier.',
      ctaDossier: 'Open Corporate Dossier',
      ctaBriefing: 'Request Institutional Briefing',
      printLabel: 'Print / Save PDF',
      dossierSections: [
        {
          heading: 'Group Mission & Industrial Mandate',
          body: 'ARDIN GHALLEH was established to unify grain storage infrastructure, precision milling, downstream food production, and export logistics into a single dependable industrial platform.',
        },
        {
          heading: 'Advantage of Vertical Integration',
          body: 'Uniting six operational pillars—silos, flour milling, food manufacturing, cold storage, export terminals, and multimodal freight—eliminates intermediary friction and guarantees specification consistency for B2B partners.',
        },
        {
          heading: 'B2B Commercial & Export Readiness',
          body: 'Our commercial desks support long-term bulk flour supply contracts, dedicated silo and cold-chain capacity leasing, contract food manufacturing, and cross-border bulk transit.',
        },
      ],
    },
    news: {
      kicker: 'Industry Insights',
      title: 'Latest News & Insights',
      readMore: 'Read Full Article',
      articles: [
        {
          id: 1,
          category: 'Industrial Infrastructure',
          date: 'December 2026',
          readTime: '4 min read',
          title: 'Modernizing High-Capacity Grain Storage & Automated Aeration Systems',
          excerpt:
            'How automated thermal telemetry and enclosed conveyor infrastructure strengthen multi-season grain preservation and supply chain resilience.',
          image: ASSETS.images.siloTowers,
          imageAlt: 'Towering industrial grain silos and overhead catwalks',
          paragraphs: [
            'Preserving grain quality across multiple seasons requires disciplined control over two critical variables: bulk kernel temperature and moisture migration. Even localized hot spots inside large silo cells can accelerate biological spoilage and degrade gluten integrity.',
            'Across ARDIN GHALLEH storage complexes, multi-point thermal sensing cables are suspended throughout every concrete and steel silo cell, streaming real-time readings to central control consoles. Whenever subtle temperature gradients appear, targeted automated aeration fans restore equilibrium.',
            'Combined with weather-sealed conveyors and centralized dust extraction, these engineering controls minimize kernel breakage while elevating facility safety to international benchmarks.',
          ],
        },
        {
          id: 2,
          category: 'Logistics & Export',
          date: 'November 2026',
          readTime: '5 min read',
          title: 'Synchronizing Rail, Road & Export Terminal Operations for Bulk Commodities',
          excerpt:
            'Examining integrated loading/unloading infrastructure and intermodal freight scheduling to optimize bulk grain and processed food distribution.',
          image: ASSETS.images.exportTerminal,
          imageAlt: 'Intermodal bulk grain export terminal with gantry conveyors and railcars',
          paragraphs: [
            'In bulk agri-industrial trade, logistics velocity and handling precision directly determine commercial competitiveness. Moving grain from ports or agricultural basins to inland mills demands synchronized rail and highway capacity.',
            'By connecting dedicated hopper rail spurs directly into our silo complexes and export terminals, ARDIN GHALLEH enables high-throughput bulk transfers without redundant double-handling.',
            'Paired with specialized bulk tippers, pneumatic flour tankers, and temperature-controlled trailers, our multimodal dispatch network maintains predictable delivery schedules for industrial buyers.',
          ],
        },
        {
          id: 3,
          category: 'Food Manufacturing',
          date: 'October 2026',
          readTime: '4 min read',
          title: 'Vertical Integration: Connecting Flour Milling to Pasta & Confectionery Production',
          excerpt:
            'How direct upstream milling control ensures consistent raw material specifications across downstream industrial food manufacturing lines.',
          image: ASSETS.images.qualityLab,
          imageAlt: 'Grain and flour quality control analytical laboratory',
          paragraphs: [
            'Consistent quality in industrial pasta, biscuits, and confectionery products depends heavily on flour rheology—specifically protein quality, water absorption, and granulation uniformity.',
            'When food manufacturing lines are fed directly from captive flour and semolina mills within the same industrial group, millers can calibrate wheat blends and extraction curves specifically for downstream extrusion and baking behavior.',
            'Before any batch moves pneumatically to our food plants, ARDIN GHALLEH reference laboratories verify farinograph stability and microbiological parameters, ensuring uniform product performance across every export market.',
          ],
        },
      ],
    },
    contact: {
      kicker: 'Commercial & Institutional Relations',
      title: "Let's Build the Next Chapter Together.",
      subtitle:
        'Connect with our commercial, logistics, and industrial divisions regarding grain storage capacity, bulk flour supply, food manufacturing partnerships, or export terminal services.',
      hqLabel: 'Corporate Headquarters',
      hqAddress: 'No. 248, Vahid Dastgerdi St., Nelson Mandela Blvd., Tehran, Iran',
      phoneLabel: 'Telephone & Commercial Desk',
      phoneValue: '+98 (21) 8800-4200',
      emailLabel: 'Official Corporate Email',
      emailValue: 'commercial@ardinghalleh.com',
      hoursLabel: 'Commercial Desk Hours',
      hoursValue: 'Sat – Wed · 08:30 – 17:00 IRST',
      form: {
        nameLabel: 'Full Name *',
        namePlaceholder: 'Enter your full name',
        companyLabel: 'Company / Organization *',
        companyPlaceholder: 'Company or industrial entity',
        emailLabel: 'Corporate Email *',
        emailPlaceholder: 'name@company.com',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '+98 21 0000 0000',
        categoryLabel: 'Business Inquiry Category *',
        messageLabel: 'Project / Inquiry Details *',
        messagePlaceholder: 'Specify estimated volume, timeline, or partnership scope...',
        submitLabel: 'Submit Business Inquiry',
        resetLabel: 'Submit Another Inquiry',
        successTitle: 'Business Inquiry Received',
        successMessage:
          'Thank you. Your inquiry has been recorded for review by the ARDIN GHALLEH commercial and logistics desk.',
        errorInvalidEmail: 'Please enter a valid corporate email address.',
        errorRequired: 'Please complete all required fields marked with *.',
        categories: [
          { value: 'silos', label: 'Grain Storage & Industrial Silos' },
          { value: 'milling', label: 'Grain Processing & Flour Milling' },
          { value: 'manufacturing', label: 'Food Manufacturing (Pasta, Confectionery, Chocolate)' },
          { value: 'coldstorage', label: 'Cold Storage & Industrial Warehousing' },
          { value: 'terminals', label: 'Export Terminals & Bulk Handling' },
          { value: 'logistics', label: 'Road & Rail Transportation & Logistics' },
          { value: 'corporate', label: 'Corporate & Institutional Partnerships' },
        ],
      },
    },
    footer: {
      desc: 'An integrated grain, food-processing, industrial silo storage, cold warehousing, and export logistics group built for long-term industrial reliability.',
      navTitle: 'Navigation',
      divisionsTitle: 'Business Divisions',
      contactTitle: 'Corporate Contact',
      copyright: '© 2026 ARDIN GHALLEH Food Industries Group. All rights reserved.',
      taglineBottom: 'Integrated Grain, Food Processing & Industrial Infrastructure',
    },
    modal: {
      close: 'Close',
      inquireDivision: 'Inquire About This Division',
      specsHeading: 'Technical Specifications',
      standardsHeading: 'Standards & Governance',
    },
  },
};
