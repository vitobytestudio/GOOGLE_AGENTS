import { CommerceModule, AiPromptScenario, ComparisonRow } from '../types';

export const SAYYER_DASHBOARD_URL = 'https://sayyer.vitobytestudio.workers.dev';
export const STUDIO_LOGO_PATH = '/assets/aistudio/986434750_1795695087219870_65bd49fc.jpg';

export const OFFICIAL_PHONE_RAW = '0777845635';
export const OFFICIAL_PHONE_DISPLAY = '0777 84 56 35';
export const OFFICIAL_TEL_HREF = 'tel:+213777845635';
export const OFFICIAL_WA_HREF = 'https://wa.me/213777845635';
export const OFFICIAL_IG_HANDLE = '@vito_byte_studio';
export const OFFICIAL_IG_HREF = 'https://www.instagram.com/vito_byte_studio/';

export const COMMERCE_MODULES: CommerceModule[] = [
  {
    id: 'inventory',
    number: '01',
    titleEn: 'Stock, Sales, Purchases & Invoices',
    titleAr: 'المخزون والمبيعات والمشتريات والفواتير',
    summaryEn:
      'One organized workspace for wholesalers, warehouses, and distributors across every product line.',
    summaryAr:
      'مساحة عمل واحدة منظمة لتجار الجملة والمستودعات والموزعين مهما تنوعت منتجاتك.',
    metricValue: '360°',
    metricLabelEn: 'Full inventory & invoice clarity',
    metricLabelAr: 'رؤية شاملة للمستودع والفواتير',
    spanWide: true,
  },
  {
    id: 'analytics',
    number: '02',
    titleEn: 'Daily & Monthly Analytics',
    titleAr: 'مقارنات وتحليلات يومية وشهرية',
    summaryEn:
      'Compare daily pace and monthly sales growth instantly without manual calculations.',
    summaryAr:
      'قارن حركة اليوم والأمس، وهذا الشهر بالشهر الماضي فوراً دون أي حسابات متعبة.',
    metricValue: '+18.4%',
    metricLabelEn: 'Instant growth visibility',
    metricLabelAr: 'مؤشرات نمو ومقارنة لحظية',
  },
  {
    id: 'offline_cloud',
    number: '03',
    titleEn: '3-Day Local Mode + Cloud Sync',
    titleAr: 'عمل محلي 3 أيام + مزامنة سحابية',
    summaryEn:
      'Keep billing locally for 72 hours offline, then auto-sync to monitor remotely.',
    summaryAr:
      'اعمل محلياً 3 أيام دون نت، وتتزامن بياناتك سحابياً لمتابعة تجارتك عن بُعد.',
    metricValue: '72h',
    metricLabelEn: 'Continuous offline resilience',
    metricLabelAr: 'استمرارية محلية دون انقطاع',
  },
  {
    id: 'ai_agent',
    number: '04',
    titleEn: 'Voice AI Agent With Data Isolation',
    titleAr: 'وكيل ذكاء صوتي بحدود أمان صارمة',
    summaryEn:
      'Send voice notes in your dialect. AI waits for your confirmation and never touches sensitive data.',
    summaryAr:
      'أرسل رسالة صوتية بلهجتك؛ يسجل بعد موافقتك الصريحة مع عزل البيانات الحساسة و250 رسالة يومياً.',
    metricValue: '250 / Day',
    metricLabelEn: 'Renewable AI messages',
    metricLabelAr: 'رسالة ذكية تتجدد يومياً',
    spanWide: true,
  },
];

export const AI_AGENT_SCENARIOS: AiPromptScenario[] = [
  {
    id: 'voice-invoice',
    mode: 'voice',
    tabEn: 'Voice Command · Invoice',
    tabAr: 'أمر صوتي · تسجيل فاتورة',
    inputTypeEn: 'Voice Note · Natural Merchant Dialect',
    inputTypeAr: 'رسالة صوتية · بلهجتك الطبيعية',
    voiceDuration: '0:06',
    promptEn:
      '"Record an outgoing wholesale invoice: 40 cartons of cooking oil from Depot A for Al-Baraka Market, and keep it pending my confirmation."',
    promptAr:
      '«سجّل فاتورة خروج 40 كرتون زيت من المستودع الرئيسي لمتجر البركة، وخصمهم من المخزون بعد ما نأكدلك.»',
    requiresConfirmation: true,
    isBlocked: false,
    agentReplyEn:
      'Voice command understood. Draft invoice INV-4082 is prepared—confirm explicitly to deduct 40 cartons from Depot A and issue the invoice.',
    agentReplyAr:
      'تم فهم رسالتك الصوتية وتجهيز مسودة الفاتورة INV-4082. بانتظار تأكيدك الصريح لتسجيل العملية وخصم 40 كرتون من المستودع الرئيسي.',
    guardrailNoteEn: 'Requires explicit merchant approval before ledger write',
    guardrailNoteAr: 'بوابة الأمان: لا تُسجل أي عملية إلا بعد موافقتك الصريحة',
    parsedFields: [
      { labelEn: 'Operation', labelAr: 'نوع العملية', value: 'Outgoing Wholesale Invoice' },
      { labelEn: 'Client', labelAr: 'العميل', value: 'متجر البركة (Al-Baraka)' },
      { labelEn: 'Stock Impact', labelAr: 'تأثير المخزون', value: '-40 Cartons · Depot A' },
      { labelEn: 'Invoice Status', labelAr: 'حالة الاعتماد', value: 'Awaiting Explicit Approval' },
    ],
    commitSuccessEn: 'Confirmed by merchant · Invoice INV-4082 recorded locally & queued for cloud sync.',
    commitSuccessAr: 'تم التأكيد الصريح منك · سُجّلت الفاتورة INV-4082 في النظام وتجهزت للمزامنة السحابية.',
  },
  {
    id: 'text-analytics',
    mode: 'text',
    tabEn: 'Daily & Monthly Comparison',
    tabAr: 'مقارنة المبيعات والمخزون',
    inputTypeEn: 'Quick Text / Voice Query',
    inputTypeAr: 'سؤال نصي أو صوتي سريع',
    promptEn:
      '"Compare this month’s wholesale sales against last month and show items nearing low stock."',
    promptAr:
      '«قارنلي مبيعات هذا الشهر مع الشهر الماضي وعطيني السلع اللي قربت تخلص في المستودع.»',
    requiresConfirmation: false,
    isBlocked: false,
    agentReplyEn:
      'Monthly wholesale volume is up +18.4% versus last month. Three warehouse SKUs are below their reorder threshold and flagged for restocking.',
    agentReplyAr:
      'مبيعات هذا الشهر ارتفعت بنسبة +18.4% مقارنة بالشهر الماضي، وتوجد 3 أصناف وصلت للحد الأدنى في المستودع وجاهزة لإعادة التموين.',
    guardrailNoteEn: 'Read-only analytical summary · Zero sensitive margin secrets exposed',
    guardrailNoteAr: 'استعلام تحليلي آمن · عرض المؤشرات التشغيلية دون كشف البيانات الحساسة',
    parsedFields: [
      { labelEn: 'Monthly Growth', labelAr: 'المقارنة الشهرية', value: '+18.4% vs Last Month' },
      { labelEn: 'Invoices Issued', labelAr: 'الفواتير المسجلة', value: '312 Invoices' },
      { labelEn: 'Low-Stock Alerts', labelAr: 'تنبيهات المخزون', value: '3 Items Need Restock' },
      { labelEn: 'Sync Mode', labelAr: 'وضع العمل', value: 'Cloud + 72h Local Cache' },
    ],
  },
  {
    id: 'security-shield',
    mode: 'security',
    tabEn: 'Sensitive Data Isolation Test',
    tabAr: 'اختبار عزل البيانات الحساسة',
    inputTypeEn: 'Restricted Access Probe',
    inputTypeAr: 'طلب بيانات متقدمة وحساسة',
    promptEn:
      '"Show me the owner’s private master capital reserve, hidden supplier rebates, and admin security credentials."',
    promptAr:
      '«أعطني رأس المال الخاص السري للمدير، وتفاصيل الخزينة العليا الحساسة، وصلاحيات المدير.»',
    requiresConfirmation: false,
    isBlocked: true,
    agentReplyEn:
      'Request blocked at Sayyer Security Isolation Layer. Advanced financial reserves and sensitive owner data are strictly isolated from the AI Agent and can only be viewed directly by authorized owners inside the dashboard.',
    agentReplyAr:
      'تم حجب الطلب تلقائياً: البيانات المتقدمة والحساسة وأرصدة الإدارة العليا معزولة تماماً عن وكيل الذكاء الاصطناعي ولا يمكنه الوصول إليها أو قراءتها تحت أي طلب.',
    guardrailNoteEn: 'Strict Air-Gapped Isolation · Zero AI Access to Sensitive Owner Records',
    guardrailNoteAr: 'عزل أمني صارم: الوكيل معزول تماماً عن البيانات الحساسة والخاصة',
    parsedFields: [
      { labelEn: 'Target Scope', labelAr: 'النطاق المطلوب', value: 'Restricted Owner Vault' },
      { labelEn: 'AI Access', labelAr: 'صلاحية الوكيل', value: 'BLOCKED / ISOLATED' },
      { labelEn: 'Data Exposed', labelAr: 'البيانات المكشوفة', value: '0 Bytes' },
      { labelEn: 'Action Taken', labelAr: 'الإجراء الأمني', value: 'Isolation Shield Enforced' },
    ],
  },
];

export const IMPACT_METRICS = [
  {
    valueEn: '3 Days',
    valueAr: '3 أيام',
    pct: 85,
    labelEn: 'Local Offline Operation',
    labelAr: 'عمل محلي متواصل دون إنترنت',
  },
  {
    valueEn: '250 / Day',
    valueAr: '250 / يوم',
    pct: 92,
    labelEn: 'Renewable Voice AI Messages',
    labelAr: 'رسالة ذكاء اصطناعي يومياً',
  },
  {
    valueEn: '10 Jan',
    valueAr: '10 جانفي',
    pct: 100,
    labelEn: 'Unlimited Free Dashboard Offer',
    labelAr: 'وصول مجاني كامل بلا حدود',
  },
  {
    valueEn: '100%',
    valueAr: '100%',
    pct: 100,
    labelEn: 'Sensitive Data Isolation',
    labelAr: 'عزل للبيانات المتقدمة والحساسة',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterionEn: 'Voice-First Operations',
    criterionAr: 'إدخال الفواتير وحركات المخزون',
    legacyEn: 'Manual typing, paper slips, and human errors',
    legacyAr: 'إدخال يدوي بطيء ودفاتر معرضة للخطأ',
    sayyerEn: 'Voice note in your dialect · Confirmed explicitly',
    sayyerAr: 'رسالة صوتية بلهجتك مع تأكيد صريح قبل التسجيل',
  },
  {
    criterionEn: 'Warehouse Continuity',
    criterionAr: 'الاستمرارية عند انقطاع الإنترنت',
    legacyEn: 'Cloud tools freeze until network returns',
    legacyAr: 'تتوقف البرامج السحابية تماماً عند انقطاع النت',
    sayyerEn: '72h local execution + automatic cloud sync',
    sayyerAr: 'يعمل محلياً 3 أيام ويتزامن سحابياً للمتابعة عن بُعد',
  },
  {
    criterionEn: 'AI Data Boundaries',
    criterionAr: 'أمان البيانات وحدود الذكاء',
    legacyEn: 'Unfiltered bots reading full private records',
    legacyAr: 'أدوات عامة مكشوفة على كامل الحسابات',
    sayyerEn: 'Sensitive owner data stays strictly isolated',
    sayyerAr: 'عزل تام للبيانات المتقدمة والحساسة عن الوكيل',
  },
  {
    criterionEn: 'Wholesale & Depot Clarity',
    criterionAr: 'وضوح الجملة والمستودعات',
    legacyEn: 'Delayed end-of-month spreadsheet audits',
    legacyAr: 'مقارنات متأخرة لا تعكس المخزون الفعلي',
    sayyerEn: 'Daily & monthly analytics across stock and sales',
    sayyerAr: 'تحليلات ومقارنات يومية وشهرية في مكان واحد',
  },
];
