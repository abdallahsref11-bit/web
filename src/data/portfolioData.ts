import { Project, Service, Benefit } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'al-masa-medical',
    title: 'مجمع الماسة الطبي (مجرد موقع تجريبي - لم يتم اعتماده من صاحب المنشأة)',
    titleEn: 'Al-Masa Medical & Clinics Portal (Demo Concept)',
    category: 'بوابات طبية وعيادات',
    categoryEn: 'Healthcare & Clinic Booking',
    description: 'منصة رقمية لمجمع وعيادات الماسة الطبية، تتيح حجز مواعيد الأطباء، استعراض الخدمات التخصصية، والاطلاع على أحدث العروض والتحاليل الطبية (مجرد موقع مقترح لم يتم اعتماده من صاحب المنشأة).',
    descriptionEn: 'Healthcare portal concept with doctor scheduling, department showcases, and clinic appointment booking.',
    url: 'https://al-masa-medical.netlify.app/',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    features: [
      'نظام حجز مواعيد للأطباء حسب التخصص واليوم',
      'دليل تخصصات شامل مع ملفات تعريفية للأطباء والكوادر',
      'واجهة هادئة ومريحة بألوان طبية راقية',
      'لوحة أسئلة شائعة وتواصل طارئ مباشر',
      'نظام لاستقبال استفسارات المرضى'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'Responsive UI'],
    metrics: [
      { label: 'نوع النظام', value: 'بوابة حجز عيادات' },
      { label: 'التوافق', value: 'جميع الأجهزة' },
      { label: 'الحالة', value: 'موقع تجريبي حي' }
    ],
    role: 'تصميم UI/UX وتطوير الويب الشامل',
    clientType: 'مجمعات وعيادات ومراكز طبية',
    completionYear: '2024',
    highlights: 'تنظيم تدفق حجز المواعيد مع واجهة صُممت لتناسب جميع الفئات العمرية للمرضى.',
    disclaimer: 'مجرد موقع تجريبي ونموذج مقترح - لم يتم اعتماده من صاحب المنشأة'
  },
  {
    id: 'gamelanmly',
    title: 'مطعم غاميلان - Gamelan (مجرد موقع تجريبي - لم يتم اعتماده من صاحب المحل)',
    titleEn: 'Gamelan Restaurant (Demo Concept - Dataran PHB)',
    category: 'مطاعم وقوائم ذكية',
    categoryEn: 'Restaurant & Hospitality',
    description: 'الموقع الرقمي لتجربة وقائمة مطعم Gamelan في Dataran PHB Saujana Resort (شاه علم - ماليزيا)، يعرض الأطباق الآسيوية وحجز الوجبات والطلب المباشر (مجرد موقع تجريبي لم يتم اعتماده من صاحب المحل).',
    descriptionEn: 'Digital dining portal concept for Gamelan Restaurant Dataran PHB (Shah Alam, Malaysia), featuring menu and WhatsApp orders.',
    url: 'https://gamelanmly.netlify.app/',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    features: [
      'قائمة طعام رقمية تفاعلية مصنفة',
      'تكامل مباشر للطلب عبر الواتساب بنقرة واحدة',
      'عرض تفاصيل الوجبات والأسعار وقائمة الطعام',
      'خريطة وموقع GPS مباشر (Dataran PHB Saujana Resort)',
      'أوقات العمل وتفاصيل التواصل المباشر'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Google Maps Routing', 'WhatsApp Order Flow'],
    metrics: [
      { label: 'الموقع', value: 'Shah Alam, MY' },
      { label: 'الطلب', value: 'WhatsApp Direct' },
      { label: 'الحالة', value: 'موقع تجريبي حي' }
    ],
    role: 'تصميم الواجهة وبرمجة المنيو التفاعلي',
    clientType: 'قطاع المطاعم والضيافة في ماليزيا',
    completionYear: '2024 - 2025',
    highlights: 'تسهيل وصول رواد المطعم لقائمة الطعام والطلب المباشر عبر الواتساب.',
    disclaimer: 'مجرد موقع تجريبي ونموذج مقترح - لم يتم اعتماده من صاحب المحل'
  },
  {
    id: 'bwabtk-mls',
    title: 'بوابتك الدراسية - Bwabtk Edu (مجرد نموذج تجريبي للمنصة)',
    titleEn: 'Bwabtk Educational Platform (Demo Concept)',
    category: 'بوابات دراسية ومنصات تعليمية',
    categoryEn: 'Educational & Student Portal',
    description: 'منصة وبوابة دراسية تمكّن الطلاب والدارسين من استعراض البرامج والمسارات التعليمية، التقديم، والتواصل المباشر مع المؤسسات التعليمية (مجرد موقع ونموذج تجريبي).',
    descriptionEn: 'Full-featured educational portal concept with program directories and student registration.',
    url: 'https://bwabtk-mls.netlify.app/',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    features: [
      'استعراض البرامج والمسارات والفرص الدراسية',
      'نظام تسجيل واستفسار مباشر وسريع للطلاب',
      'واجهة تفاعلية واضحة وسهلة التصفح للطلاب',
      'تكامل فوري للتواصل وحجز الاستشارات عبر الواتساب والنموذج',
      'تصميم متجاوب بالكامل مع كافة الشاشات والأجهزة'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Netlify'],
    metrics: [
      { label: 'بنية الواجهة', value: 'React + Vite' },
      { label: 'التصميم والتجاوب', value: 'Tailwind CSS' },
      { label: 'الحالة الحالية', value: 'موقع تجريبي حي' }
    ],
    role: 'تصميم الواجهة وتطوير المنظومة بالكامل (UI/UX & Dev)',
    clientType: 'الطلاب، المعاهد، والجهات التعليمية',
    completionYear: '2024 - 2025',
    highlights: 'بنية برمجية خفيفة وسريعة تجعل تصفح البرامج الدراسية والمعلومات تجربة سهلة وسلسة للطلاب.',
    disclaimer: 'مجرد نموذج تجريبي مقترح للمنصة التعليمية'
  },
  {
    id: 'sebhatk',
    title: 'تطبيق سبحتك الإلكترونية - Sebhatk (تطبيق ويب تفاعلي)',
    titleEn: 'Sebhatk Digital Rosary & Athkar App',
    category: 'تطبيقات ويب خدمية وتفاعلية',
    categoryEn: 'Interactive Web Utilities',
    description: 'تطبيق ويب إسلامي وتفاعلي للأذكار والتسبيح اليومي مع عدّاد رقمي، ومؤثرات صوتية هادئة، وحفظ تلقائي للإنجازات والذكر اليومي.',
    descriptionEn: 'Spiritual digital rosary & daily athkar web app with sound/haptic feedback and daily streak memory tracking.',
    url: 'https://sebhatk.netlify.app/',
    image: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=1200&q=80',
    features: [
      'عدّاد تسبيح إلكتروني تفاعلي مع نقرات صوتية ولمسية',
      'حفظ أوتوماتيكي لعدد التسبيحات عبر الذاكرة المحلية (Offline Ready)',
      'فهرس متكامل لأذكار الصباح والمساء وما بعد الصلاة',
      'تصميم مريح للعينين وثيمات هادئة',
      'يعمل كتطبيق ويب تقدمي (PWA) قابل للتثبيت على الهاتف'
    ],
    techStack: ['React', 'TypeScript', 'Web Audio API', 'LocalStorage', 'Tailwind CSS', 'PWA Ready'],
    metrics: [
      { label: 'التقنية الصوتية', value: 'Web Audio API' },
      { label: 'التخزين', value: 'LocalStorage' },
      { label: 'العمل دون إنترنت', value: 'مدعوم' }
    ],
    role: 'تصميم واجهات وبرمجة كاملة',
    clientType: 'تطبيق ويب عام ومجتمعي',
    completionYear: '2024',
    highlights: 'تجربة مستخدم بدون إعلانات مع أداء خفيف للغاية يعمل على أي سرعة إنترنت.',
    disclaimer: 'تطبيق ويب خدمي وتفاعلي مجاني متاح أونلاين'
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 'credibility',
    icon: 'ShieldCheck',
    title: 'المصداقية وبناء الثقة',
    shortDesc: 'امتلاك موقع رسمي يمنح نشاطك حضوراً مهنياً معتمداً أمام العملاء والشركاء.',
    fullDesc: 'الموقع الإلكتروني هو مقرك الرقمي الرسمي؛ يمنح علامتك التجارية وزناً ومصداقية ويثبت للعميل أنك كيان رسمي واحترافي مستعد لخدمته.',
    impactMetric: 'حضور رسمي',
    impactLabel: 'هوية مهنية مستقلة'
  },
  {
    id: 'sales-24-7',
    icon: 'Clock',
    title: 'استقبال الطلبات على مدار الساعة',
    shortDesc: 'استقبال استفسارات وحجوزات العملاء في أي وقت دون انقطاع.',
    fullDesc: 'موقعك الإلكتروني يستقبل استفسارات العملاء وطلباتهم ويعرض خدماتك ومنتجاتك على مدار اليوم حتى خارج أوقات العمل الرسمية.',
    impactMetric: '24 ساعة',
    impactLabel: 'تواجد مستمر'
  },
  {
    id: 'fast-response',
    icon: 'Zap',
    title: 'سرعة الرد والتنفيذ الفوري',
    shortDesc: 'استجابة فورية لاستفساراتك وإنجاز للمشاريع في وقت قياسي وبجودة عالية.',
    fullDesc: 'أحرص على الرد السريع والتواصل المباشر طوال اليوم، وتنفيذ المشاريع البرمجية والتصميمية بأعلى سرعة وأدق تفاصيل دون تأخير أو تسويف.',
    impactMetric: 'سرعة قياسية',
    impactLabel: 'تنفيذ فوري'
  },
  {
    id: 'no-commissions',
    icon: 'Coins',
    title: 'تواصل وطلب مباشر بدون وسيط',
    shortDesc: 'استقبال الطلبات والمحادثات مباشرة مع عملائك بدون عمولات منصات وسيطة.',
    fullDesc: 'امتلاكك لموقعك يمنحك اتصالاً مباشراً مع عملائك دون دفع نسب وعمولات مستمرة لمنصات التوصيل أو التطبيقات الوسيطة.',
    impactMetric: 'مباشر',
    impactLabel: 'بدون وسطاء'
  },
  {
    id: 'custom-experience',
    icon: 'Sparkles',
    title: 'تصميم مخصص يعبر عن نشاطك',
    shortDesc: 'واجهة مصممة خصيصاً لهوية مشروعك وبما يناسب طبيعة عملائك.',
    fullDesc: 'على عكس القوالب الجاهزة المكررة، الموقع المخصص يمنحك تجربة استخدام مريحة وسريعة تعكس جودة ما تقدمه وتسهل على العميل اتخاذ القرار.',
    impactMetric: 'مخصص',
    impactLabel: 'هوية فريدة'
  },
  {
    id: 'analytics-marketing',
    icon: 'BarChart3',
    title: 'إدارة وتتبع مسار الزوار',
    shortDesc: 'الاطلاع على اهتمامات الزوار وأكثر الخدمات طلباً لتطوير أعمالك.',
    fullDesc: 'ربط أدوات التحليل يتيح لك معرفة عدد الزوار والصفحات الأكثر مشاهدة، مما يساعدك في اتخاذ قرارات مبنية على بيانات واضحة.',
    impactMetric: 'بيانات',
    impactLabel: 'تتبع واضح'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'custom-websites',
    icon: 'Layout',
    title: 'تصميم وتطوير المواقع المخصصة',
    description: 'مواقع ويب مبنية وفق أحدث تقنيات React & Tailwind، تعكس هوية مشروعك بدون أي قوالب مكررة.',
    features: [
      'تصميم واجهات UI/UX مريحة للعين ومتجاوبة',
      'سرعة تحميل وتوافق تام مع كافة الشاشات',
      'عناصر تفاعلية سلسة',
      'ربط مباشر مع الواتساب ونماذج التواصل'
    ],
    idealFor: 'الشركات، المؤسسات، المكاتب، والأطباء، والمشاريع التجارية',
    deliveryTime: '7 - 14 يوم عمل'
  },
  {
    id: 'ecommerce-stores',
    icon: 'ShoppingBag',
    title: 'المتاجر الإلكترونية والقوائم الذكية',
    description: 'متاجر رقمية وقوائم طعام تفاعلية لتسهيل استعراض المنتجات والطلب السريع عبر الواتساب أو بوابات الدفع.',
    features: [
      'استعراض سريع للمنتجات والتصنيفات',
      'ربط الطلب الفوري عبر WhatsApp بنقرة واحدة',
      'إمكانية تكامل بوابات الدفع الإلكتروني',
      'تصميم متجاوب وسهل الاستخدام على الهواتف'
    ],
    idealFor: 'المتاجر، المطاعم والمقاهي، وأصحاب المنتجات',
    deliveryTime: '10 - 20 يوم عمل'
  },
  {
    id: 'landing-pages',
    icon: 'Flame',
    title: 'صفحات الهبوط (Landing Pages)',
    description: 'صفحات هبوط مركزة ومصممة لعرض منتج أو خدمة محددة بطريقة مقنعة وسريعة.',
    features: [
      'هيكلة واضحة ومباشرة للمحتوى والمزايا',
      'نماذج تواصل واشتراك سريعة',
      'سرعة تحميل عالية على كافة الأجهزة',
      'أزرار اتصال وواتساب واضحة'
    ],
    idealFor: 'الخدمات، الإعلانات، إطلاق المنتجات، والعقارات',
    deliveryTime: '3 - 6 أيام عمل'
  },
  {
    id: 'fast-turnaround-service',
    icon: 'Zap',
    title: 'التنفيذ السريع والتسليم في أوقات قياسية',
    description: 'خدمة تسليم سريعة جداً للمشاريع المستعجلة مع رد مباشر وفوري على كافة الاستفسارات والتعديلات طوال اليوم.',
    features: [
      'بدء فوري في العمل بمجرد الاتفاق على التفاصيل',
      'تحديثات يومية متواصلة ورد سريع عبر الواتساب والمكالمات',
      'تسليم واجهات برمجية نظيفة وخالية من الأخطاء',
      'إجراء التعديلات والتحسينات بشكل فوري ومباشر'
    ],
    idealFor: 'أصحاب المشاريع المستعجلة، الإطلاقات السريعة، والحملات الفورية',
    deliveryTime: '2 - 5 أيام عمل'
  }
];

export const DEVELOPER_INFO = {
  name: 'الشريف',
  nameEn: 'Alshareif',
  brandName: 'الشريف لتصميم وتطوير المواقع',
  brandNameEn: 'Alshareif Web Design & Development',
  title: 'مصمم ومطور واجهات ويب | UI/UX & Web Developer',
  phone: '+60 01128778837',
  phoneRaw: '601128778837',
  whatsappUrl: 'https://wa.me/601128778837',
  email: 'abdallahsref11@gmail.com',
  location: 'Saujana Resort / Dataran PHB, Shah Alam, Selangor, Malaysia',
  locationAr: 'ماليزيا - سيلانجور (شاه علم)',
  bio: 'أنا الشريف، مطور ومصمم ويب أتميز بالرد السريع وإنجاز المشاريع في أوقات قياسية. أعمل على بناء مواقع وتطبيقات ويب سريعة، متجاوبة، وعصرية باستخدام أحدث التقنيات مثل React و TypeScript و Tailwind CSS مع كود نظيف وتواصل مستمر وتعديلات فورية.'
};
