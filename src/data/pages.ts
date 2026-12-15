import { DivisionId, Language } from './content';

export type PageId =
  | 'home'
  | 'about'
  | 'business'
  | 'infrastructure'
  | 'products'
  | 'news'
  | 'contact';

export interface PageMeta {
  id: PageId;
  navLabel: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
}

export interface ProductOffering {
  index: string;
  divisionId: DivisionId;
  category: string;
  title: string;
  description: string;
  items: string[];
  ctaLabel: string;
}

export interface HomeGatewayCard {
  index: string;
  pageId: PageId;
  kicker: string;
  title: string;
  desc: string;
  cta: string;
}

export const PAGE_DATA: Record<
  Language,
  {
    switchLabel: string;
    contactCta: string;
    pages: Record<PageId, PageMeta>;
    homeGatewayTitle: string;
    homeGatewaySubtitle: string;
    homeGateway: HomeGatewayCard[];
    productsCatalogTitle: string;
    productsCatalogSubtitle: string;
    productOfferings: ProductOffering[];
  }
> = {
  en: {
    switchLabel: 'فارسی / EN',
    contactCta: 'Contact Us',
    homeGatewayTitle: 'Explore the ARDIN GHALLEH Ecosystem',
    homeGatewaySubtitle:
      'Navigate directly to our dedicated corporate divisions, operational scale, industrial value chain, and B2B services.',
    homeGateway: [
      {
        index: '01',
        pageId: 'about',
        kicker: 'Corporate Profile',
        title: 'About the Group & Governance',
        desc: 'Discover our corporate heritage, quality laboratory protocols, and vertically integrated industrial governance.',
        cta: 'View About Us',
      },
      {
        index: '02',
        pageId: 'business',
        kicker: 'Six Divisions',
        title: 'Integrated Business Areas',
        desc: 'From high-capacity grain silos and roller milling to pasta, confectionery, cold storage, and export terminals.',
        cta: 'Explore Business Areas',
      },
      {
        index: '03',
        pageId: 'infrastructure',
        kicker: 'Engineering Scale',
        title: 'Industrial Infrastructure',
        desc: 'Review silo capacities, automated milling throughput, cold-chain chambers, and rail-connected logistics hubs.',
        cta: 'View Infrastructure',
      },
      {
        index: '04',
        pageId: 'products',
        kicker: 'Value Chain',
        title: 'Products & Services',
        desc: 'Trace our 6-stage industrial lifecycle from origin intake to commercial flour, food lines, and bulk exports.',
        cta: 'View Products & Services',
      },
    ],
    productsCatalogTitle: 'Commercial Products & Industrial Services',
    productsCatalogSubtitle:
      'Direct B2B supply contracts, industrial processing outputs, and dedicated storage and freight solutions.',
    productOfferings: [
      {
        index: '01',
        divisionId: 'silos',
        category: 'Storage & Preservation',
        title: 'Bulk Grain Silo & Conditioning Services',
        description:
          'Commercial storage allocation, rotary cleaning, moisture stabilization, and continuous thermal monitoring.',
        items: [
          'Contracted wheat, barley, corn & oilseed storage',
          'High-speed rail & truck intake weighbridge lanes',
          'Automated aeration & pest-prevention management',
          'Real-time batch inventory & moisture telemetry',
        ],
        ctaLabel: 'Inquire Storage Capacity',
      },
      {
        index: '02',
        divisionId: 'milling',
        category: 'Milling & Food Output',
        title: 'Industrial Flours, Semolina & Food Lines',
        description:
          'Precision-calibrated flours and downstream pasta, confectionery, and chocolate production built for commercial scale.',
        items: [
          'Bakery, pastry, biscuit & industrial grade flours',
          'Durum wheat semolina & specialty millfeeds',
          'Contract & private-label pasta manufacturing',
          'Industrial chocolate, cocoa compounds & confectionery',
        ],
        ctaLabel: 'Request Product Specs',
      },
      {
        index: '03',
        divisionId: 'logistics',
        category: 'Cold Chain & Trade',
        title: 'Cold Warehousing, Terminals & Multimodal Freight',
        description:
          'End-to-end temperature-controlled storage, port/border terminal handling, and dedicated bulk transport.',
        items: [
          'Multi-zone frozen (-25°C) & chilled (+4°C) bays',
          'Export terminal bagging, palletizing & customs staging',
          'Dedicated bulk grain hopper railcars & tipper fleets',
          'Pneumatic bulk flour tankers & reefer distribution',
        ],
        ctaLabel: 'Book Logistics Desk',
      },
    ],
    pages: {
      home: {
        id: 'home',
        navLabel: 'Home',
        breadcrumb: 'Home',
        title: 'Connecting Grain, Industry and Tomorrow.',
        subtitle: 'Integrated Grain, Food Processing & Industrial Infrastructure',
      },
      about: {
        id: 'about',
        navLabel: 'About Us',
        breadcrumb: 'Corporate Overview',
        title: 'About ARDIN GHALLEH',
        subtitle:
          'Building an integrated future for the grain and food industry through precision engineering, laboratory governance, and institutional scale.',
      },
      business: {
        id: 'business',
        navLabel: 'Business Areas',
        breadcrumb: 'Core Divisions',
        title: 'Business Areas',
        subtitle:
          'Six synergistic industrial divisions connecting grain storage, milling, food manufacturing, cold warehousing, export terminals, and freight logistics.',
      },
      infrastructure: {
        id: 'infrastructure',
        navLabel: 'Infrastructure',
        breadcrumb: 'Operational Scale',
        title: 'Infrastructure & Capabilities',
        subtitle:
          'High-capacity silo complexes, automated processing plants, temperature-controlled warehouses, and rail-connected export hubs.',
      },
      products: {
        id: 'products',
        navLabel: 'Products & Services',
        breadcrumb: 'End-to-End Integration',
        title: 'Products & Services',
        subtitle:
          'Coordinating every stage of the industrial grain lifecycle from origin sourcing to commercial flours, manufactured foods, and export delivery.',
      },
      news: {
        id: 'news',
        navLabel: 'News & Insights',
        breadcrumb: 'Editorial & Briefings',
        title: 'News & Industry Insights',
        subtitle:
          'Technical briefings, infrastructure developments, and industrial supply chain perspectives from ARDIN GHALLEH.',
      },
      contact: {
        id: 'contact',
        navLabel: 'Contact',
        breadcrumb: 'Commercial & Institutional Relations',
        title: 'Contact Us',
        subtitle:
          'Connect directly with our commercial, storage, milling, manufacturing, and export logistics desks.',
      },
    },
  },
  fa: {
    switchLabel: 'فارسی / EN',
    contactCta: 'تماس با ما',
    homeGatewayTitle: 'آشنایی با زیست‌بوم یکپارچه آردین غله',
    homeGatewaySubtitle:
      'دسترسی مستقیم به صفحات تخصصی معرفی گروه، شش بخش کسب‌وکار، زیرساخت‌های مهندسی و خدمات تجاری B2B.',
    homeGateway: [
      {
        index: '۰۱',
        pageId: 'about',
        kicker: 'پروفایل سازمانی',
        title: 'درباره گروه و حاکمیت کیفیت',
        desc: 'آشنایی با ساختار یکپارچه گروه، آزمایشگاه‌های مرجع کنترل کیفیت و استانداردهای عملیاتی.',
        cta: 'صفحه درباره ما',
      },
      {
        index: '۰۲',
        pageId: 'business',
        kicker: 'شش بخش محوری',
        title: 'حوزه‌های کسب‌وکار',
        desc: 'از سیلوهای صنعتی و آسیابانی آرد تا تولید ماکارونی، شیرینی و شکلات، سردخانه و پایانه‌های صادراتی.',
        cta: 'مشاهده حوزه‌های کسب‌وکار',
      },
      {
        index: '۰۳',
        pageId: 'infrastructure',
        kicker: 'مقیاس مهندسی',
        title: 'زیرساخت‌ها و تأسیسات',
        desc: 'بررسی ظرفیت سیلوها، خطوط تمام‌اتوماتیک آسیابانی، سالن‌های زنجیره سرد و پایانه‌های ریلی.',
        cta: 'مشاهده زیرساخت‌ها',
      },
      {
        index: '۰۴',
        pageId: 'products',
        kicker: 'زنجیره ارزش',
        title: 'محصولات و خدمات صنعتی',
        desc: 'مرور چرخه ۶ مرحله‌ای از تأمین غله تا آرد تخصصی، محصولات غذایی و صادرات فله و کانتینری.',
        cta: 'مشاهده محصولات و خدمات',
      },
    ],
    productsCatalogTitle: 'سبد محصولات و خدمات تجاری B2B',
    productsCatalogSubtitle:
      'قراردادهای تأمین بلندمدت آرد صنعتی، خدمات ذخیره‌سازی سیلو و سردخانه، و راهکارهای حمل‌ونقل ترکیبی.',
    productOfferings: [
      {
        index: '۰۱',
        divisionId: 'silos',
        category: 'ذخیره‌سازی و نگهداری',
        title: 'خدمات سیلوی غلات و بوجاری مکانیزه',
        description:
          'تخصیص ظرفیت ذخیره‌سازی، بوجاری چندمرحله‌ای، تثبیت رطوبت و پایش دمایی ۲۴ ساعته.',
        items: [
          'ذخیره‌سازی قراردادی گندم، جو، ذرت و دانه‌های روغنی',
          'باسکول‌های پرسرعت ریلی و جاده‌ای ورودی',
          'هوادهی هوشمند و پیشگیری استاندارد از آفات',
          'گزارش‌دهی لحظه‌ای موجودی و رطوبت محموله',
        ],
        ctaLabel: 'استعلام ظرفیت سیلو',
      },
      {
        index: '۰۲',
        divisionId: 'milling',
        category: 'فرآوری و تولید غذا',
        title: 'آردهای صنعتی، سمولینا و خطوط تولید غذا',
        description:
          'آردهای فرموله‌شده بر اساس مشخصات آزمایشگاهی به همراه تولید صنعتی پاستا، شیرینی و شکلات.',
        items: [
          'آرد نانوایی، قنادی، بیسکویت و مصارف صنعتی',
          'سمولینای گندم دوروم و سبوس تخصصی',
          'تولید قراردادی و صادراتی انواع پاستا و ماکارونی',
          'شکلات صنعتی، فرآورده‌های کاکائو و شیرینی',
        ],
        ctaLabel: 'درخواست مشخصات فنی',
      },
      {
        index: '۰۳',
        divisionId: 'logistics',
        category: 'زنجیره سرد و تجارت',
        title: 'سردخانه صنعتی، پایانه صادراتی و حمل ترکیبی',
        description:
          'نگهداری چنددمایی، خدمات تخلیه و بارگیری صادراتی و ناوگان تخصصی حمل جاده‌ای و ریلی.',
        items: [
          'سالن‌های انجماد (۲۵- درجه) و خنک (۴+ درجه)',
          'کیسه‌گیری، پالت‌بندی و امور گمرکی در پایانه صادراتی',
          'واگن‌های تخصصی هاپر غله‌بر و کامیون‌های فله‌بر',
          'بونکرهای حمل فله آرد و ناوگان یخچال‌دار',
        ],
        ctaLabel: 'هماهنگی واحد لجستیک',
      },
    ],
    pages: {
      home: {
        id: 'home',
        navLabel: 'صفحه اصلی',
        breadcrumb: 'صفحه اصلی',
        title: 'پیوند غله، صنعت و فردا.',
        subtitle: 'گروه صنعتی یکپارچه غله، صنایع غذایی و زیرساخت',
      },
      about: {
        id: 'about',
        navLabel: 'درباره ما',
        breadcrumb: 'معرفی گروه',
        title: 'درباره گروه آردین غله',
        subtitle:
          'ساختن آینده‌ای یکپارچه برای صنعت غله و غذا از طریق مهندسی دقیق، آزمایشگاه مرجع و مقیاس سازمانی.',
      },
      business: {
        id: 'business',
        navLabel: 'حوزه‌های کسب‌وکار',
        breadcrumb: 'بخش‌های عملیاتی',
        title: 'حوزه‌های کسب‌وکار',
        subtitle:
          'شش بخش صنعتی هم‌افزا شامل سیلوهای غلات، آسیابانی، تولید صنایع غذایی، سردخانه، پایانه‌های صادراتی و لجستیک.',
      },
      infrastructure: {
        id: 'infrastructure',
        navLabel: 'زیرساخت‌ها',
        breadcrumb: 'مقیاس عملیاتی',
        title: 'زیرساخت‌ها و توانمندی‌ها',
        subtitle:
          'مجتمع‌های سیلوی با ظرفیت بالا، خطوط فرآوری خودکار، سردخانه‌های چنددمایی و پایانه‌های متصل به شبکه ریلی.',
      },
      products: {
        id: 'products',
        navLabel: 'محصولات و خدمات',
        breadcrumb: 'یکپارچگی سرتاسری',
        title: 'محصولات و خدمات',
        subtitle:
          'مدیریت کامل چرخه صنعتی غله از تأمین در مبدا تا تولید آردهای تخصصی، محصولات غذایی و تحویل صادراتی.',
      },
      news: {
        id: 'news',
        navLabel: 'اخبار و تحلیل‌ها',
        breadcrumb: 'نشریه و گزارش‌ها',
        title: 'اخبار و تحلیل‌های صنعت',
        subtitle:
          'گزارش‌های تخصصی، تحولات زیرساختی و دیدگاه‌های زنجیره تأمین از گروه صنعتی آردین غله.',
      },
      contact: {
        id: 'contact',
        navLabel: 'تماس با ما',
        breadcrumb: 'روابط تجاری و سازمانی',
        title: 'تماس با ما',
        subtitle:
          'ارتباط مستقیم با واحدهای بازرگانی، ذخیره‌سازی، آسیابانی، تولید صنایع غذایی و لجستیک صادراتی گروه.',
      },
    },
  },
};
