import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'brand.name': 'Sayyer',
    'nav.modules': 'Capabilities',
    'nav.ai': 'AI Agent',
    'nav.why': 'Why Sayyer',
    'nav.about': 'About & Contact',
    'nav.cta': 'Free Dashboard',

    'hero.kicker': 'VITO BYTE STUDIO · AS2 Team · Year-End Free Access Until January 10',
    'hero.title': 'Complete Peace of Mind for Wholesalers, Warehouses & Distributors',
    'hero.desc':
      'Sayyer brings inventory, sales, purchases, invoices, and daily/monthly analytics into one place. Work offline locally for 3 days, sync to the cloud remotely, and let our dialect-fluent AI agent record approved operations—250 daily messages with sensitive data strictly isolated.',
    'hero.cta.primary': 'Try Sayyer Free Until Jan 10',
    'hero.cta.secondary': 'Watch AI Showcase',
    'hero.offerLine': 'Year-End Offer · Unlimited full access to Sayyer Dashboard free until Jan 10',

    'three.label': 'System Architecture',
    'three.title': 'Sayyer Commerce & AI Core',
    'three.node.overview': 'Full View',
    'three.node.inventory': 'Inventory',
    'three.node.analytics': 'Analytics',
    'three.node.offline_cloud': '3d Offline/Cloud',
    'three.node.ai_agent': 'AI Agent',
    'three.dock.rotate': 'Auto Orbit',
    'three.dock.wireframe': 'Wireframe',
    'three.dock.explode': 'Explode Layers',
    'three.dock.reset': 'Reset',
    'three.dock.hide': 'Hide Controls',
    'three.dock.show': 'Show Controls',

    'modules.kicker': '01. Built for Wholesale Peace of Mind',
    'modules.title': 'Organize Stock, Invoices & Remote Operations Without Friction',
    'modules.desc':
      'Designed specifically for wholesale merchants, warehouses, and distributors across every product category—built by the AS2 Team at VITO BYTE STUDIO.',

    'ai.kicker': '02. Hands-Free AI Operations & Security Showcase',
    'ai.title': 'Speak Your Language. Confirm Explicitly. Keep Sensitive Data Isolated.',
    'ai.desc':
      'Watch how Sayyer’s AI agent parses voice dialect requests, enforces explicit merchant confirmation, and isolates sensitive records. Live voice & text agent access opens once you register and claim your workspace.',
    'ai.quotaLabel': 'Daily Renewable Quota',
    'ai.voiceBadge': 'Voice Waveform',
    'ai.blockedStatus': 'ISOLATION SHIELD ACTIVE',
    'ai.awaitingStatus': 'EXPLICIT APPROVAL REQUIRED',
    'ai.confirmedStatus': 'CONFIRMED & LOGGED',
    'ai.safeStatus': 'SAFE ANALYTICAL READ',
    'ai.liveGateTitle': 'Want to Speak With the Real AI Agent?',
    'ai.liveGateDesc':
      'Live voice and text AI conversations are unlocked inside Sayyer Dashboard right after you sign up and claim your dedicated workspace—with 250 daily messages free until January 10.',
    'ai.liveGateCta': 'Register & Claim Your Workspace Now',

    'proof.kicker': '03. Proven Merchant Advantage',
    'proof.title': 'Resilience When Offline, Clarity When Remote, Control at Every Step',
    'proof.col.criterion': 'Operational Dimension',
    'proof.col.legacy': 'Conventional Tools & Cloud-Only Apps',
    'proof.col.sayyer': 'Sayyer (AS2 · VITO BYTE STUDIO)',

    'offer.kicker': 'Year-End Launch Offer · Limited Time',
    'offer.title': 'Unlimited Free Access to the Full Sayyer Dashboard Until January 10',
    'offer.desc':
      'Onboard your wholesale store, warehouse stock, and invoices today at zero cost with full access to every dashboard feature and 250 daily AI messages until January 10.',
    'offer.cta': 'Open Sayyer Dashboard Free',
    'offer.whatsapp': 'WhatsApp Team (0777845635)',

    'about.kicker': '04. Who We Are & Direct Contact',
    'about.title': 'Engineered by AS2 Team at VITO BYTE STUDIO',
    'about.story':
      'Led by Director Mohamed Zineddine Amara, VITO BYTE STUDIO builds dependable software tailored to real commercial workflows. Our AS2 engineering team created Sayyer to replace operational anxiety with organized inventory, invoice clarity, offline continuity, and safe AI assistance.',
    'about.directorLabel': 'Studio Director',
    'about.directorName': 'Mohamed Zineddine Amara',
    'about.teamLabel': 'Product Engineering Team',
    'about.teamName': 'AS2 Team · VITO BYTE STUDIO',
    'about.targetLabel': 'Built Specifically For',
    'about.targetValue': 'Wholesalers · Warehouses · Distributors (All Product Lines)',

    'contact.whatsappTitle': 'Official WhatsApp & Direct Call',
    'contact.whatsappSub': 'Instant onboarding, dashboard activation & wholesale guidance',
    'contact.igTitle': 'Official Instagram',
    'contact.igSub': 'Product updates, AS2 releases & VITO BYTE STUDIO news',
    'contact.call': 'Call Now',
    'contact.whatsapp': 'WhatsApp',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'contact.visitIg': 'Open Instagram',
    'contact.form.title': 'Send a Direct Inquiry to the Team',
    'contact.form.desc': 'Prepare your store details and send them straight to WhatsApp 0777845635 in one click.',
    'contact.form.name': 'Your Name',
    'contact.form.namePh': 'e.g. Mohamed Benali',
    'contact.form.business': 'Activity Type',
    'contact.form.businessPh': 'e.g. Food Wholesale, Warehouse, Regional Distributor',
    'contact.form.phone': 'Phone Number',
    'contact.form.phonePh': '07XX XX XX XX',
    'contact.form.submit': 'Prepare WhatsApp Message',
    'contact.form.errorName': 'Please enter your name.',
    'contact.form.errorPhone': 'Please enter a valid phone number (at least 8 digits).',
    'contact.form.successTitle': 'Inquiry Ready to Send',
    'contact.form.successDesc': 'Click below to open WhatsApp directly with our team or launch Sayyer Dashboard right away.',
    'contact.form.reset': 'Edit Details',

    'cmd.placeholder': 'Jump to section, open dashboard, switch language, or copy 0777845635...',
    'cmd.noResults': 'No matching actions found.',
    'cmd.esc': 'ESC to close',

    'footer.note': 'Sayyer by AS2 Team · VITO BYTE STUDIO · Directed by Mohamed Zineddine Amara',
  },
  ar: {
    'brand.name': 'سيّر · Sayyer',
    'nav.modules': 'القدرات',
    'nav.ai': 'الوكيل الذكي',
    'nav.why': 'لماذا سيّر',
    'nav.about': 'من نحن وتواصل',
    'nav.cta': 'جرّب الداشبورد',

    'hero.kicker': 'VITO BYTE STUDIO · فريق AS2 · عرض نهاية السنة مجاناً حتى 10 جانفي',
    'hero.title': 'نظّم تجارتك ومستودعك بالكامل واكسب راحة التاجر الحقيقية',
    'hero.desc':
      'منصة سيّر من تطوير فريق AS2 في VITO BYTE STUDIO تجمع مخزونك ومبيعاتك ومشترياتك وفواتيرك وتحليلاتك اليومية والشهرية في مكان واحد. تعمل محلياً 3 أيام وسحابياً عن بُعد، مع وكيل ذكاء اصطناعي يفهم رسائلك الصوتية بلغتك ويمنحك 250 رسالة يومياً مع عزل تام للبيانات الحساسة.',
    'hero.cta.primary': 'افتح داشبورد سيّر مجاناً حتى 10 جانفي',
    'hero.cta.secondary': 'شاهد محاكاة الوكيل الذكي',
    'hero.offerLine': 'عرض نهاية السنة · وصول كامل بلا حدود إلى لوحة تحكم سيّر مجاناً إلى غاية 10 جانفي',

    'three.label': 'الهيكل التفاعلي للمنصة',
    'three.title': 'نواة سيّر الهجينة والذكية',
    'three.node.overview': 'نظرة شاملة',
    'three.node.inventory': 'المخزون والفواتير',
    'three.node.analytics': 'المقارنات',
    'three.node.offline_cloud': 'محلي 3 أيام / سحابي',
    'three.node.ai_agent': 'الوكيل الذكي',
    'three.dock.rotate': 'دوران تلقائي',
    'three.dock.wireframe': 'الشبكة الهندسية',
    'three.dock.explode': 'تفكيك الطبقات',
    'three.dock.reset': 'إعادة ضبط',
    'three.dock.hide': 'إخفاء التحكم',
    'three.dock.show': 'إظهار التحكم',

    'modules.kicker': '01. مصممة لتجار الجملة والمستودعات والموزعين',
    'modules.title': 'تسهيل، تنظيم، وحفظ تجارتك أياً كانت منتجاتك',
    'modules.desc':
      'كل ما يحتاجه تاجر الجملة وصاحب المستودع والموزّع لمتابعة البضائع والفواتير يومياً وشهرياً براحة بال كاملة ودون تعقيد.',

    'ai.kicker': '02. محاكاة بصرية للوكيل الذكي وحدود الأمان (عرض تلقائي)',
    'ai.title': 'رسالة صوتية بلغتك، تأكيد صريح، وعزل تام لبياناتك الحساسة.',
    'ai.desc':
      'شاهد دون لمس كيف يستوعب وكيل سيّر طلباتك الصوتية والنصية ويلتزم بالتأكيد الصريح وبوابات العزل. التحدث وتجريب الوكيل الحقيقي متاح مباشرة بعد التسجيل في المنصة وأخذ مساحتك الخاصة.',
    'ai.quotaLabel': 'الرصيد اليومي المتجدد',
    'ai.voiceBadge': 'موجة صوتية',
    'ai.blockedStatus': 'حاجز العزل مفعّل · محجوب',
    'ai.awaitingStatus': 'بانتظار التأكيد الصريح',
    'ai.confirmedStatus': 'تم الاعتماد والتسجيل',
    'ai.safeStatus': 'قراءة تحليلية آمنة',
    'ai.liveGateTitle': 'هل تريد التحدث وتجريب الوكيل الذكي الحقيقي؟',
    'ai.liveGateDesc':
      'التجربة الفعلية الكاملة بالصوت والكتابة متاحة لك داخل المنصة مباشرة بعد التسجيل وأخذ مساحتك الخاصة، مع 250 رسالة تتجدد يومياً مجاناً حتى 10 جانفي.',
    'ai.liveGateCta': 'سجّل في المنصة وخذ مساحتك لتجربة الوكيل',

    'proof.kicker': '03. الأثر التشغيلي والأمان',
    'proof.title': 'استمرارية محلية لـ 3 أيام ومراقبة سحابية عن بُعد في أي وقت',
    'proof.col.criterion': 'محور التشغيل والأمان',
    'proof.col.legacy': 'الدفاتر التقليدية والأنظمة المقيدة',
    'proof.col.sayyer': 'منصة سيّر (AS2 · VITO BYTE STUDIO)',

    'offer.kicker': 'عرض نهاية السنة الحصري · حتى 10 جانفي',
    'offer.title': 'وصول كامل ومجاني تماماً بلا حدود إلى داشبورد سيّر إلى غاية 10 جانفي',
    'offer.desc':
      'ابدأ الآن تنظيم مخزونك وفواتيرك ومبيعاتك واستفد من كامل خصائص لوحة التحكم و250 رسالة ذكاء اصطناعي يومياً مجاناً طيلة عرض نهاية السنة.',
    'offer.cta': 'الدخول إلى داشبورد سيّر الآن',
    'offer.whatsapp': 'تواصل واتساب (0777845635)',

    'about.kicker': '04. من نحن والتواصل المباشر',
    'about.title': 'من تطوير فريق AS2 في شركة VITO BYTE STUDIO',
    'about.story':
      'بإدارة الشاب محمد زين الدين عمارة، تركز شركة VITO BYTE STUDIO على بناء أنظمة تجارية عملية تمنح التاجر السيطرة الكاملة وراحة البال. وقد طوّر فريق AS2 منصة سيّر لتجمع بين العمل المحلي لمدة 3 أيام والمزامنة السحابية ووكيل الذكاء الاصطناعي الآمن.',
    'about.directorLabel': 'المدير العام',
    'about.directorName': 'الشاب محمد زين الدين عمارة',
    'about.teamLabel': 'الفريق المطوّر للمنصة',
    'about.teamName': 'فريق AS2 · VITO BYTE STUDIO',
    'about.targetLabel': 'الفئة المستهدفة',
    'about.targetValue': 'تجار الجملة · المستودعات · الموزعون (جميع المنتجات)',

    'contact.whatsappTitle': 'واتساب والاتصال المباشر الرسمي',
    'contact.whatsappSub': 'للاستفسار، طلب التفعيل، ومرافقة فريق AS2 لتجارتك',
    'contact.igTitle': 'الحساب الرسمي على إنستغرام',
    'contact.igSub': 'تابع جديد سيّر وإصدارات فريق AS2 و VITO BYTE STUDIO',
    'contact.call': 'اتصال مباشر',
    'contact.whatsapp': 'مراسلة واتساب',
    'contact.copy': 'نسخ الرقم',
    'contact.copied': 'تم النسخ',
    'contact.visitIg': 'فتح إنستغرام',
    'contact.form.title': 'أرسل بيانات نشاطك مباشرة عبر واتساب',
    'contact.form.desc': 'املأ بياناتك وسنجهّز لك رسالة جاهزة للإرسال فوراً إلى رقمنا الرسمي 0777845635.',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.namePh': 'مثال: كريم بن علي',
    'contact.form.business': 'نوع النشاط',
    'contact.form.businessPh': 'مثال: تاجر جملة، مستودع مواد غذائية، موزّع',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.phonePh': '07XX XX XX XX',
    'contact.form.submit': 'تجهيز رسالة الواتساب',
    'contact.form.errorName': 'يرجى إدخال اسمك الكامل.',
    'contact.form.errorPhone': 'يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).',
    'contact.form.successTitle': 'رسالتك جاهزة للإرسال الفوري',
    'contact.form.successDesc': 'اضغط على زر واتساب أدناه لإرسال التفاصيل مباشرة، أو افتح داشبورد سيّر الآن مجاناً.',
    'contact.form.reset': 'تعديل البيانات',

    'cmd.placeholder': 'انتقل إلى قسم، افتح الداشبورد، بدّل اللغة، أو انسخ 0777845635...',
    'cmd.noResults': 'لا توجد نتائج مطابقة.',
    'cmd.esc': 'ESC للإغلاق',

    'footer.note': 'منصة سيّر من تطوير فريق AS2 · VITO BYTE STUDIO · بإدارة الشاب محمد زين الدين عمارة',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ar',
  setLang: () => {},
  t: (key) => key,
  isRTL: true,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('sayyer_lang');
    return saved === 'en' || saved === 'ar' ? saved : 'ar';
  });

  const isRTL = lang === 'ar';

  useEffect(() => {
    localStorage.setItem('sayyer_lang', lang);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (isRTL) {
      document.body.classList.add('font-arabic');
    } else {
      document.body.classList.remove('font-arabic');
    }
  }, [lang, isRTL]);

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
