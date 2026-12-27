/**
 * Single Source of Truth for Selected Projects (Bilingual AR / EN)
 * To add a new project later, append one object matching this shape.
 * Keep every claim factual and tied to real deployed behavior.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'seerty',
    category: 'saas',
    icon: 'fa-file-lines',
    updated: '2026-12',
    liveUrl: 'https://seerty.islam-apps.workers.dev/',
    image: 'images/projects/seerty.webp',
    hostingLabel: 'Cloudflare Workers',
    ar: {
      categoryLabel: 'منصة ويب',
      title: 'سيرتي',
      tagline: 'منصة لبناء سيرة ذاتية إنجليزية من صفحة واحدة A4 متوافقة مع أنظمة ATS.',
      outcome: 'تساعد الباحثين عن عمل على كتابة سيرتهم بالإنجليزية مع معاينة حية لورقة A4 وتنبيهات ATS فورية، ثم تنزيل نسختي PDF وWord نظيفتين بعد التفعيل.',
      highlights: [
        '3 قوالب عمود واحد ثابتة مع معاينة حية ومؤشر امتلاء صفحة A4',
        'حفظ تلقائي محلي في المتصفح وتنبيهات فورية لقواعد ATS',
        'تفعيل عبر واتساب وتنزيل ملفات PDF وWord (DOCX) بدون علامة مائية'
      ]
    },
    en: {
      categoryLabel: 'Web Platform',
      title: 'Seerty',
      tagline: 'Single-page A4 English ATS-ready resume builder with live preview.',
      outcome: 'Helps job seekers write a clean English CV with a true-A4 live preview and instant ATS checks, then download watermark-free PDF and Word files after activation.',
      highlights: [
        '3 fixed single-column templates with live A4 preview and fill meter',
        'Local browser autosave with real-time ATS validation cues',
        'WhatsApp activation flow with clean PDF and Word (DOCX) downloads'
      ]
    },
    stack: ['TypeScript', 'Hono', 'Cloudflare Workers', 'D1', 'Cron', 'pdf-lib', 'docx']
  },
  {
    id: 'sadaqa-jariyah',
    category: 'saas',
    icon: 'fa-heart',
    updated: '2026-12',
    liveUrl: 'https://sadaqa-jariyah.islam-apps.workers.dev/',
    repoUrl: 'https://github.com/bndq69/sadaqa-jariyah',
    image: 'images/projects/sadaqa-jariyah.webp',
    hostingLabel: 'Cloudflare Workers',
    ar: {
      categoryLabel: 'منصة ويب',
      title: 'صدقة جارية',
      tagline: 'منصة عربية مجانية لإنشاء صفحات ذكرى ودعاء بدون إعلانات أو تتبّع.',
      outcome: 'تمكّن الأسر من إنشاء صفحة خاصة بفقيدهم خلال دقائق ومشاركتها بسهولة على واتساب، مع إمكانية حفظ نسخة مستقلة تعمل بدون إنترنت.',
      highlights: [
        'رابط مخصص لكل صفحة وتفعيل مباشر عبر واتساب',
        'تحميل نسخة أوفلاين (HTML + JSON) لحفظ الذكرى',
        'إشعارات Web Push وتحسين ظهور الصفحات من الـ Edge'
      ]
    },
    en: {
      categoryLabel: 'Web Platform',
      title: 'Sadaqa Jariyah',
      tagline: 'Free Arabic memorial & dua platform with zero ads or tracking.',
      outcome: 'Helps families publish a dedicated memorial page in minutes and share it cleanly on WhatsApp, with an offline keepsake download option.',
      highlights: [
        'Dedicated slug per page with WhatsApp activation flow',
        'Offline HTML + JSON keepsake export',
        'Web Push support and Edge HTMLRewriter SEO'
      ]
    },
    stack: ['React 19', 'TypeScript', 'Hono', 'Cloudflare Workers', 'D1', 'Tailwind v4', 'Vitest']
  },
  {
    id: 'eyadty',
    category: 'booking',
    icon: 'fa-stethoscope',
    updated: '2026-12',
    liveUrl: 'https://eyadty.islam-apps.workers.dev/',
    repoUrl: 'https://github.com/bndq69/eyadty',
    image: 'images/projects/eyadty.webp',
    hostingLabel: 'Cloudflare Workers',
    ar: {
      categoryLabel: 'حجز وخدمات',
      title: 'عيادتي',
      tagline: 'منصة تُمكّن العيادات من إطلاق صفحة حجز مواعيد منظمة خلال دقائق.',
      outcome: 'تقلل عشوائية الحجز عبر الهاتف بمنع تعارض المواعيد وإظهار رسوم الكشف وموقع العيادة بوضوح، مع إشعارات فورية وتواصل واتساب.',
      highlights: [
        'منع تعارض المواعيد وعرض الرسوم والخريطة',
        'لوحة تحكم للعيادة ولوحة إدارة مركزية',
        'إشعارات Web Push فورية ودعم عربي وإنجليزي'
      ]
    },
    en: {
      categoryLabel: 'Booking & Services',
      title: 'Eyadty',
      tagline: 'Clinic booking SaaS for launching an appointment page in minutes.',
      outcome: 'Replaces messy phone scheduling with slot conflict prevention, clear consultation fees, map directions, WhatsApp reach, and instant push alerts.',
      highlights: [
        'Conflict-safe appointment slots with fees and map location',
        'Clinic dashboard and admin overview portal',
        'Real-time Web Push alerts with AR/EN support'
      ]
    },
    stack: ['React 19', 'TypeScript', 'Hono', 'Cloudflare Workers', 'D1', 'Web Push', 'Tailwind v4']
  },
  {
    id: 'far7ty',
    category: 'saas',
    icon: 'fa-envelope-open-text',
    updated: '2026-12',
    liveUrl: 'https://far7ty.islam-apps.workers.dev/',
    repoUrl: 'https://github.com/bndq69/wedding-invitations',
    image: 'images/projects/far7ty.webp',
    hostingLabel: 'Cloudflare Workers',
    ar: {
      categoryLabel: 'منصة ويب',
      title: 'فرحتي',
      tagline: 'منصة دعوات زفاف إلكترونية تفاعلية بالعربي والإنجليزي.',
      outcome: 'تسهّل على العروسين تصميم دعوتهم في ستوديو من 5 خطوات وإرسال رابط مخصص لكل ضيف مع تأكيد حضور، خريطة، تقويم، وتذكيرات تلقائية.',
      highlights: [
        'ستوديو 5 خطوات ومعاينة حية وحجز عبر InstaPay',
        'تأكيد حضور RSVP ودفتر تهاني وروابط مخصصة للضيوف',
        'تذكيرات Web Push مجدولة وأرشيف HTML أوفلاين'
      ]
    },
    en: {
      categoryLabel: 'Web Platform',
      title: 'Far7ty',
      tagline: 'Interactive bilingual digital wedding invitation platform.',
      outcome: 'Lets couples craft and preview invitations in a 5-step studio and send personalized guest links with RSVP, maps, calendar sync, and reminders.',
      highlights: [
        '5-step live preview studio with InstaPay reservation flow',
        'Personalized guest links (?to=), RSVP, and guestbook',
        'Scheduled Web Push reminders (Cron) and offline snapshot'
      ]
    },
    stack: ['React 19', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'Cron', 'Vitest']
  },
  {
    id: 'catalogy',
    category: 'commerce',
    icon: 'fa-store',
    updated: '2026-12',
    liveUrl: 'https://bndq69.github.io/catalogy/',
    repoUrl: 'https://github.com/bndq69/catalogy',
    image: 'images/projects/catalogy.webp',
    hostingLabel: 'GitHub Pages',
    ar: {
      categoryLabel: 'متاجر وتشغيل',
      title: 'كتالوجي',
      tagline: 'كتالوج رقمي خفيف للمحلات الصغيرة مع طلب منظّم عبر واتساب وماسنجر.',
      outcome: 'يحوّل تصفّح المنتجات من رسائل متفرقة إلى طلب واضح وجاهز بالتفاصيل والكميات، بدون تعقيد أو تكلفة منصات المتاجر الكبيرة.',
      highlights: [
        'متجر تجريبي تفاعلي مع بحث وتصفية وسلة طلبات',
        'تبديل لوحة ألوان الهوية لحظيًا داخل العرض',
        'توليد رسالة طلب جاهزة للإرسال على واتساب وماسنجر'
      ]
    },
    en: {
      categoryLabel: 'Shops & Operations',
      title: 'Catalogy',
      tagline: 'Lightweight digital catalog for local shops with WhatsApp ordering.',
      outcome: 'Turns scattered product messages into a structured order message ready for WhatsApp or Messenger without heavy e-commerce overhead.',
      highlights: [
        'Interactive demo storefront with search, filters, and cart',
        'Live brand color palette switcher',
        'Automated WhatsApp & Messenger order message builder'
      ]
    },
    stack: ['React 19', 'Vite 6', 'TypeScript', 'Tailwind v4', 'GitHub Actions']
  },
  {
    id: 'al-shifa-medical-center',
    category: 'booking',
    icon: 'fa-hospital',
    updated: '2026-12',
    liveUrl: 'https://bndq69.github.io/al-shifa-medical-center/',
    repoUrl: 'https://github.com/bndq69/al-shifa-medical-center',
    image: 'images/projects/al-shifa-medical-center.webp',
    hostingLabel: 'GitHub Pages',
    ar: {
      categoryLabel: 'حجز وخدمات',
      title: 'مركز الشفاء الطبي',
      tagline: 'نظام حجز مواعيد عربي RTL ولوحة استقبال لمركز طبي في بورسعيد.',
      outcome: 'يقدّم للمريض رحلة حجز واضحة من 5 خطوات، ويمنح فريق الاستقبال لوحة محمية تمنع الحجز المزدوج وتُصدر كود تأكيد فوري للمريض.',
      highlights: [
        '5 عيادات مع عرض الأسعار ومدد الكشف وتوقيت القاهرة',
        'حجز ذري في Firestore يمنع تضارب نفس الموعد',
        'لوحة استقبال محمية (/reception) ومتابعة عبر واتساب'
      ]
    },
    en: {
      categoryLabel: 'Booking & Services',
      title: 'Al-Shifa Medical Center',
      tagline: 'Arabic RTL booking wizard and reception portal for a medical center.',
      outcome: 'Gives patients a clear 5-step booking path while equipping reception staff with a protected dashboard and conflict-free confirmation codes.',
      highlights: [
        '5 clinics with visit prices, durations, and Cairo timezone',
        'Atomic Firestore slot locking prevents double bookings',
        'Protected /reception dashboard with WhatsApp confirmation'
      ]
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Firebase Firestore', 'Firebase Auth', 'Tailwind v4']
  },
  {
    id: 'smart-invoice-reader',
    category: 'commerce',
    icon: 'fa-file-invoice',
    updated: '2026-10',
    liveUrl: 'https://bndq69.github.io/smart-invoice-reader/',
    repoUrl: 'https://github.com/bndq69/smart-invoice-reader',
    image: 'images/projects/smart-invoice-reader.webp',
    hostingLabel: 'GitHub Pages',
    ar: {
      categoryLabel: 'متاجر وتشغيل',
      title: 'قارئ الفواتير الذكي',
      tagline: 'صفحة تعريفية لتطبيق إدارة المحل والمخزن والبيع بدون إنترنت.',
      outcome: 'تعرض للتاجر بوضوح كيف يختصر إدخال فواتير الموردين ويتابع المخزون والديون حتى عند انقطاع الإنترنت، مع مسار تواصل مباشر.',
      highlights: [
        'عرض عملي لواجهة التطبيق على الموبايل ومزايا العمل أوفلاين',
        'توضيح قراءة فواتير الموردين بالذكاء الاصطناعي ومتابعة المخزن',
        'مسار تواصل وتسجيل واضح ومباشر عبر واتساب'
      ]
    },
    en: {
      categoryLabel: 'Shops & Operations',
      title: 'Smart Invoice Reader',
      tagline: 'Product landing page for an offline-first shop & inventory app.',
      outcome: 'Clearly demonstrates how merchants handle supplier invoices, stock, and customer balances offline, paired with direct WhatsApp onboarding.',
      highlights: [
        'Mobile app preview highlighting offline-first store workflow',
        'Clear walkthrough of AI supplier invoice reading & inventory',
        'Direct WhatsApp onboarding path for shop owners'
      ]
    },
    stack: ['Next.js 16', 'React 19', 'Clerk', 'Supabase', 'Tailwind v4']
  }
];
