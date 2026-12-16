// Enhance the static Next export after hydration, with no service or tracking requests.
(() => {
  const phrases = {
    "فريلا سوريا": "Freela Syria",
    "الرئيسية": "Overview",
    "المستخدمين": "Users",
    "الخبراء": "Experts",
    "الخدمات": "Services",
    "الفئات": "Categories",
    "الحجوزات": "Bookings",
    "المدفوعات": "Payments",
    "النزاعات": "Disputes",
    "التحليلات": "Analytics",
    "التقارير": "Reports",
    "الإعدادات": "Settings",
    "فتح الشريط الجانبي": "Open sidebar",
    "تبديل المظهر": "Switch theme",
    "عرض الإشعارات": "View notifications",
    "فتح قائمة المستخدم": "Open account menu",
    "أ": "A",
    "المدير العام": "Administrator",
    "التحليلات والإحصائيات": "Analytics",
    "نظرة شاملة على أداء المنصة والمقاييس الرئيسية": "Monitor marketplace performance over time.",
    "آخر 7 أيام": "Last 7 days",
    "آخر 30 يوم": "Last 30 days",
    "آخر 3 أشهر": "Last 3 months",
    "آخر 6 أشهر": "Last 6 months",
    "آخر سنة": "Past year",
    "إجمالي المستخدمين": "Total users",
    "زيادة": "Increase",
    "بنسبة": "by",
    "الإيرادات الشهرية": "Monthly revenue",
    "الخدمات النشطة": "Active services",
    "معدل التحويل": "Conversion",
    "نقصان": "Decrease",
    "نمو المستخدمين": "User growth",
    "الإيرادات والعمولات": "Revenue and fees",
    "توزيع الفئات": "Categories",
    "أفضل الخبراء أداءً": "Top experts",
    "حجز مكتمل": "completed bookings",
    "مقاييس الأداء الرئيسية": "Key metrics",
    "معدل إكمال الحجوزات": "Bookings completed",
    "متوسط التقييم": "Average rating",
    "متوسط وقت الاستجابة": "Response time",
    "رضا العملاء": "Client satisfaction",
    "البحث في الحجوزات...": "Find a booking…",
    "عرض التفاصيل": "View details",
    "تأكيد الحجز": "Confirm booking",
    "إلغاء الحجز": "Cancel booking",
    "إدارة الحجوزات": "Bookings",
    "قائمة بجميع الحجوزات في منصة فريلا سوريا مع إمكانية المتابعة والإدارة": "Review schedules, bookings and payment status.",
    "جميع الحالات": "All statuses",
    "في الانتظار": "Pending",
    "مؤكد": "Confirmed",
    "مكتمل": "Completed",
    "ملغي": "Cancelled",
    "متنازع عليه": "Disputed",
    "جميع حالات الدفع": "All payments",
    "مدفوع": "Paid",
    "مسترد": "Refunded",
    "الحجز": "Booking",
    "الموعد": "Schedule",
    "المبلغ": "Amount",
    "حالة الحجز": "Booking status",
    "حالة الدفع": "Payment",
    "الإجراءات": "Actions",
    "تصميم موقع إلكتروني": "Website design",
    "العميل:": "Client",
    "الخبير:": "Expert",
    "دقيقة)": "min)",
    "استشارة تقنية": "Technology consulting",
    "تطوير تطبيق موبايل": "Mobile app development",
    "البحث في الفئات...": "Find a category…",
    "تعديل": "Edit",
    "حذف": "Delete",
    "إدارة الفئات": "Categories",
    "إدارة فئات الخدمات في منصة فريلا سوريا مع إمكانية الإضافة والتعديل والحذف": "Organize the services listed in your marketplace.",
    "إضافة فئة جديدة": "New category",
    "إجمالي الفئات": "All categories",
    "الفئات النشطة": "Active categories",
    "إجمالي الخدمات": "Total services",
    "إجمالي الإيرادات": "Total revenue",
    "نشطة": "Active",
    "غير نشطة": "Inactive",
    "الفئة": "Category",
    "الإحصائيات": "Performance",
    "الحالة": "Status",
    "تاريخ الإنشاء": "Created",
    "تطوير الويب": "Web development",
    "خدمة": "services",
    "إيرادات": "revenue",
    "تطوير التطبيقات": "App development",
    "تصميم واجهات المستخدم": "Interface design",
    "التسويق الرقمي": "Digital marketing",
    "كتابة المحتوى": "Content writing",
    "إدارة النزاعات": "Disputes",
    "إدارة ومتابعة النزاعات بين العملاء والخبراء في منصة فريلا سوريا": "Review and resolve disputes between clients and experts.",
    "إجمالي النزاعات": "All disputes",
    "مفتوحة": "Open",
    "قيد التحقيق": "Under review",
    "محلولة": "Resolved",
    "القيمة الإجمالية": "Total value",
    "حالة النزاع": "Dispute status",
    "مفتوح": "Open",
    "محلول": "Resolved",
    "مصعد": "Escalated",
    "مغلق": "Closed",
    "الأولوية": "Priority",
    "جميع الأولويات": "All priorities",
    "منخفضة": "Low",
    "متوسطة": "Medium",
    "عالية": "High",
    "عاجلة": "Urgent",
    "النزاع": "Dispute",
    "الأطراف": "Parties",
    "مشاكل في الجودة": "Quality issue",
    "تطوير موقع إلكتروني": "Website development",
    "تأخير في التسليم": "Delivery delay",
    "تصميم شعار": "Logo design",
    "نزاع مالي": "Payment dispute",
    "كتابة محتوى": "Content writing",
    "مشاكل في التواصل": "Communication issue",
    "لوحة التحكم الرئيسية": "Marketplace overview",
    "نظرة عامة على منصة فريلا سوريا": "Track activity and revenue across Freela Syria.",
    "مقارنة بالشهر الماضي": "vs. last month",
    "الخبراء النشطين": "Active experts",
    "الخدمات المنشورة": "Published services",
    "نمو المستخدمين والخبراء": "Audience growth",
    "إحصائيات النمو الشهري للمنصة": "New users and experts each month",
    "إحصائيات الإيرادات الشهرية بالدولار الأمريكي": "Monthly earnings in USD",
    "النشاطات الأخيرة": "Recent activity",
    "آخر الأحداث والنشاطات على المنصة": "Account, payment and booking events",
    "مستخدم جديد سجل في المنصة": "New user registered",
    "بواسطة": "by",
    "منذ 5 دقائق": "5 min ago",
    "خدمة جديدة تم نشرها": "Service published",
    "منذ 15 دقيقة": "15 min ago",
    "فشل في عملية دفع": "Payment failed",
    "منذ 30 دقيقة": "30 min ago",
    "حجز جديد في انتظار الموافقة": "Booking pending",
    "منذ ساعة": "1 hour ago",
    "تم التحقق من خبير جديد": "Expert verified",
    "منذ ساعتين": "2 hours ago",
    "عرض جميع النشاطات": "View all activity",
    "البحث في المدفوعات...": "Find a payment…",
    "استرداد المبلغ": "Refund",
    "إدارة المدفوعات": "Payments",
    "قائمة بجميع المدفوعات والمعاملات المالية في منصة فريلا سوريا": "Review payment history, platform fees and expert earnings.",
    "رسوم المنصة": "Platform fees",
    "مدفوعات معلقة": "Pending payments",
    "نزاعات مالية": "Payment disputes",
    "فشل": "Failed",
    "جميع طرق الدفع": "All payment methods",
    "بطاقة ائتمان": "Credit card",
    "تحويل بنكي": "Bank transfer",
    "محفظة إلكترونية": "Digital wallet",
    "المعاملة": "Transaction",
    "المبالغ": "Amounts",
    "طريقة الدفع": "Payment method",
    "التاريخ": "Date",
    "المبلغ الكلي: $": "Total $",
    "رسوم المنصة: $": "Fees $",
    "أرباح الخبير: $": "Expert earnings $",
    "معالج:": "Processed by",
    "التقارير والتحليلات": "Reports",
    "إنشاء وتحميل التقارير التفصيلية لأداء منصة فريلا سوريا": "Download and schedule marketplace reports.",
    "إجمالي التقارير": "Reports",
    "التقارير المجدولة": "Scheduled",
    "تقارير هذا الشهر": "This month",
    "حجم البيانات": "Data size",
    "نوع التقرير": "Report type",
    "جميع الأنواع": "All types",
    "مالية": "Financial",
    "الأداء": "Performance",
    "التكرار": "Frequency",
    "جميع التكرارات": "All frequencies",
    "يومي": "Daily",
    "أسبوعي": "Weekly",
    "شهري": "Monthly",
    "ربع سنوي": "Quarterly",
    "سنوي": "Yearly",
    "تقرير الإيرادات الشهرية": "Monthly revenue",
    "تحليل شامل للإيرادات الشهرية": "Revenue by month",
    "مالي": "Financial",
    "التكرار:": "Frequency",
    "آخر إنشاء:": "Last generated",
    "حجم الملف:": "File size",
    "مجدول:": "Scheduled",
    "نعم": "Yes",
    "تحميل": "Download",
    "إنشاء جديد": "Generate",
    "تحليل نمو المستخدمين": "User growth",
    "تقرير أسبوعي لتسجيل المستخدمين والنشاط": "Weekly registrations and activity",
    "مستخدمين": "Users",
    "تقرير أداء الخدمات": "Service performance",
    "تحليل شهري لحجوزات الخدمات والتقييمات": "Monthly service bookings and ratings",
    "خدمات": "Services",
    "لوحة أداء الخبراء": "Expert performance",
    "تقرير ربع سنوي لأداء الخبراء والأرباح": "Quarterly expert metrics and earnings",
    "أداء": "Performance",
    "لا": "No",
    "ملخص العمليات اليومية": "Daily operations",
    "ملخص يومي لأنشطة المنصة": "Daily activity overview",
    "إجراءات سريعة": "Quick actions",
    "تقرير الإيرادات الفوري": "Revenue report",
    "تقرير المستخدمين الفوري": "User report",
    "تقرير الخدمات الفوري": "Service report",
    "البحث عن خدمة...": "Find a service…",
    "إدارة الخدمات": "Services",
    "إدارة جميع الخدمات المنشورة على المنصة مع إمكانية الموافقة والرفض والتعديل": "Review, approve and edit listings.",
    "نشط": "Active",
    "مرفوض": "Rejected",
    "معلق": "Suspended",
    "جميع الفئات": "All categories",
    "استشارات": "Consulting",
    "تصميم": "Design",
    "تصميم مواقع الويب الاحترافية": "Professional website design",
    "تصميم وتطوير مواقع ويب حديثة ومتجاوبة باستخدام أحدث التقنيات": "Responsive web design and development",
    "عرض": "View",
    "تطوير تطبيقات الموبايل": "Mobile app development",
    "تطوير تطبيقات iOS و Android باستخدام React Native": "React Native development for iOS and Android",
    "موافقة": "Approve",
    "رفض": "Reject",
    "استشارات تقنية متخصصة": "Technology consulting",
    "استشارات في مجال التكنولوجيا والحلول الرقمية": "Technology and digital solutions",
    "إعدادات النظام": "Settings",
    "إدارة إعدادات منصة فريلا سوريا والتحكم في خصائص النظام": "Configure the marketplace and its services.",
    "إعدادات المنصة": "Platform",
    "الرسوم والمدفوعات": "Fees & payments",
    "الأمان": "Security",
    "الإشعارات": "Notifications",
    "اللغة والمنطقة": "Language & region",
    "المحتوى": "Content",
    "إعدادات المنصة الأساسية": "Platform details",
    "اسم المنصة": "Marketplace name",
    "بريد الدعم الفني": "Support email",
    "هاتف الدعم الفني": "Support phone",
    "وصف المنصة": "Description",
    "منصة الخدمات المهنية الرائدة في سوريا": "Freelance services in Syria",
    "حفظ الإعدادات": "Save settings",
    "البحث عن مستخدم...": "Find a user…",
    "تعليق الحساب": "Suspend account",
    "إدارة المستخدمين": "Users",
    "قائمة بجميع المستخدمين في منصة فريلا سوريا مع إمكانية البحث والتصفية والإدارة": "Search accounts, review roles and manage access.",
    "إضافة مستخدم جديد": "Add user",
    "جميع الأدوار": "All roles",
    "مدير": "Admin",
    "خبير": "Expert",
    "عميل": "Client",
    "المستخدم": "User",
    "الدور": "Role",
    "تاريخ الانضمام": "Joined",
    "آخر نشاط": "Last active",
    "منذ يوم": "1 day ago",
    "منذ 3 أيام": "3 days ago",
    "السابق": "Previous",
    "التالي": "Next",
    "إلى": "to",
    "من": "of",
    "نتيجة": "results",
    "بواسطة ": "by ",
    "يناير": "Jan",
    "فبراير": "Feb",
    "مارس": "Mar",
    "أبريل": "Apr",
    "مايو": "May",
    "يونيو": "Jun",
    "يوليو": "Jul",
    "إغلاق الشريط الجانبي": "Close sidebar",
    "البريد الإلكتروني غير صحيح": "Invalid email address",
    "البريد الإلكتروني مطلوب": "Email required",
    "هل أنت متأكد من استرداد هذا المبلغ؟": "Refund this payment?",
    "جاري تحميل المدفوعات...": "Loading payments…",
    "جاري تحميل التقارير...": "Loading reports…",
    "خدمات تطوير المواقع وتطبيقات الويب": "Website and web app development",
    "شروط الخدمة...": "Terms of service…",
    "سياسة الخصوصية...": "Privacy policy…",
    "نبذة عنا...": "About us…",
    "معلومات التواصل...": "Contact information…",
    "تم حفظ الإعدادات بنجاح": "Settings saved",
    "حدث خطأ أثناء حفظ الإعدادات": "Failed to save settings",
    "التصميم": "Design",
    "التسويق": "Marketing",
    "أخرى": "Other",
    "جاري تحميل الحجوزات...": "Loading bookings…",
    "عمولات المنصة": "Platform fees",
    "الملف الشخصي": "Profile",
    "تسجيل الخروج": "Sign out",
    "إغلاق": "Close",
    "الاسم مطلوب": "Name required",
    "تعديل المستخدم": "Edit user",
    "عرض المستخدم": "View user",
    "الاسم الكامل *": "Full name *",
    "البريد الإلكتروني *": "Email *",
    "رقم الهاتف": "Phone",
    "حساب موثق": "Verified account",
    "نبذة شخصية": "Bio",
    "إلغاء": "Cancel",
    "إضافة": "Add",
    "حفظ التغييرات": "Save changes",
    "هل أنت متأكد من حذف هذا المستخدم؟": "Delete this user?",
    "هل أنت متأكد من تعليق هذا المستخدم؟": "Suspend this user?",
    "جاري المعالجة...": "Processing…",
    "جاري التحميل...": "Loading…",
    "لا توجد مدفوعات": "No payments",
    "لم يتم العثور على مدفوعات تطابق معايير البحث المحددة": "Try another payment filter.",
    "جاري الإنشاء...": "Generating…",
    "العمل المسلم لا يطابق المواصفات المتفق عليها": "Delivered work differs from the agreed scope",
    "تأخير في التسليم لأكثر من أسبوعين": "Over two weeks late",
    "خلاف حول المبلغ المستحق": "Disagreement on amount due",
    "تم الاتفاق على تسوية بمبلغ 250 دولار": "Settled for $250",
    "عدم استجابة الخبير للرسائل": "Expert hasn’t responded",
    "تغيير في النطاق": "Scope change",
    "جاري تحميل النزاعات...": "Loading disputes…",
    "لا توجد نزاعات": "No disputes",
    "لم يتم العثور على نزاعات تطابق معايير البحث المحددة": "Try another filter.",
    "تطوير تطبيقات الهواتف الذكية لنظامي iOS و Android": "iOS and Android development",
    "تصميم واجهات المستخدم وتجربة المستخدم": "Interface and experience design",
    "التسويق الرقمي وإدارة وسائل التواصل الاجتماعي": "Digital marketing and social media management",
    "خدمات كتابة المحتوى والنصوص الإعلانية": "Copywriting",
    "هل أنت متأكد من حذف هذه الفئة؟": "Delete this category?",
    "جاري تحميل الفئات...": "Loading categories…",
    "لا توجد فئات": "No categories",
    "لم يتم العثور على فئات تطابق معايير البحث المحددة": "Try another filter.",
    "تعديل الفئة": "Edit category",
    "تفاصيل الفئة": "Category details",
    "الاسم بالعربية": "Arabic name",
    "الاسم بالإنجليزية": "English name",
    "الأيقونة": "Icon",
    "مثال: \\uD83D\\uDCBB": "Example · laptop",
    "اللون": "Color",
    "الوصف بالعربية": "Description in Arabic",
    "الوصف بالإنجليزية": "Description in English",
    "فئة نشطة": "Active category",
    "إعدادات الرسوم والمدفوعات": "Fees and payments",
    "نسبة رسوم المنصة (%)": "Platform fee (%)",
    "الحد الأدنى للحجز ($)": "Minimum booking ($)",
    "الحد الأقصى للحجز ($)": "Maximum booking ($)",
    "رسوم السحب ($)": "Withdrawal fee ($)",
    "الحد الأدنى للسحب ($)": "Minimum withdrawal ($)",
    "إعدادات الأمان": "Security",
    "تأكيد البريد الإلكتروني مطلوب": "Email verification",
    "يجب على المستخدمين تأكيد بريدهم الإلكتروني قبل استخدام المنصة": "Require email verification before use.",
    "تأكيد رقم الهاتف مطلوب": "Phone verification",
    "يجب على المستخدمين تأكيد رقم هاتفهم": "Require phone verification.",
    "تفعيل المصادقة الثنائية": "Two-factor authentication",
    "تمكين المصادقة الثنائية للحسابات الحساسة": "Use additional verification for sensitive accounts.",
    "مهلة انتهاء الجلسة (دقيقة)": "Session timeout (minutes)",
    "الحد الأقصى لمحاولات تسجيل الدخول": "Login attempt limit",
    "إعدادات الإشعارات": "Notifications",
    "إشعارات البريد الإلكتروني": "Email notifications",
    "إرسال إشعارات مهمة عبر البريد الإلكتروني": "Email important updates.",
    "إشعارات الرسائل النصية": "Text notifications",
    "إرسال إشعارات عاجلة عبر الرسائل النصية": "Send urgent text alerts.",
    "الإشعارات الفورية": "Push notifications",
    "إرسال إشعارات فورية للتطبيق المحمول": "Send alerts to mobile devices.",
    "رسائل تسويقية": "Marketing messages",
    "إرسال رسائل تسويقية وعروض ترويجية": "Send offers and promotions.",
    "إعدادات اللغة والمنطقة": "Language and region",
    "اللغة الافتراضية": "Default language",
    "العربية": "Arabic",
    "العملة الافتراضية": "Default currency",
    "دولار أمريكي (USD)": "US dollar (USD)",
    "ليرة سورية (SYP)": "Syrian pound (SYP)",
    "يورو (EUR)": "Euro (EUR)",
    "المنطقة الزمنية": "Time zone",
    "دمشق (GMT+3)": "Damascus (GMT+3)",
    "التوقيت العالمي (UTC)": "Universal time (UTC)",
    "إعدادات المحتوى": "Content",
    "شروط الخدمة": "Terms of service",
    "سياسة الخصوصية": "Privacy policy",
    "نبذة عنا": "About us",
    "عمولة المنصة": "Platform fee",
    "لا توجد خدمات": "No services",
    "لم يتم العثور على خدمات تطابق معايير البحث.": "Try another search.",
    "لا توجد حجوزات": "No bookings",
    "لم يتم العثور على حجوزات تطابق معايير البحث المحددة": "Try another filter."
  };
  const root = document.documentElement;
  const base = '/work/freela-admin/dashboard/';
  const current = new URL(location.href);
  let pref;
  try { pref = localStorage.getItem('freela-ui-language'); } catch { /* Session only */ }
  let english = !(current.searchParams.get('lang') || pref || navigator.language).startsWith('ar');
  const label = (en, ar) => english ? en : ar;
  const originals = new WeakMap();
  const slots = ['aria-label', 'placeholder', 'title'];
  const roleFilter = 'main select:has(option[value="expert"])';

  // Keep the original text node. The renderer can update or remove it normally.
  function localize(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data;
    const slot = attr || 'text';
    const cache = originals.get(node) || {};
    const source = cache[slot]?.display === value ? cache[slot].source : value;
    if (!source || !/[\u0600-\u06ff]/u.test(source)) return;
    let display = source;
    if (english) {
      const key = source.trim();
      if (Object.hasOwn(phrases, key)) display = source.replace(key, phrases[key]);
      else if (/^[\u0660-\u0669\u200f/]+$/u.test(source)) {
        display = source.replace(/\u200f/g, '').replace(/[٠-٩]/g, n => n.charCodeAt(0) - 1632);
      }
    }
    cache[slot] = { source, display };
    originals.set(node, cache);
    if (english && !attr && node.parentElement?.closest('main .divide-y') && /^\d+ min/.test(display)) {
      cache[slot].display = display = '\u2066' + display + '\u2069';
    }
    if (display !== value) {
      if (attr) node.setAttribute(attr, display);
      else node.data = display;
    }
  }

  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement?.closest('input,textarea,script,style,[contenteditable],[data-console]')) localize(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,textarea,[contenteditable],[data-console]')) return;
    slots.forEach(attr => { if (node.hasAttribute(attr)) localize(node, attr); });
    for (const child of node.childNodes) translate(child);
  }

  function element(name, className, value) {
    const node = document.createElement(name);
    node.className = className;
    node.dataset.console = '';
    if (value) node.textContent = value;
    return node;
  }

  function setLanguage() {
    root.lang = english ? 'en' : 'ar';
    root.dir = english ? 'ltr' : 'rtl';
    try { localStorage.setItem('freela-ui-language', root.lang); } catch { /* Session only */ }
    translate(document.body);
    document.querySelectorAll('.console-legend, .console-tools').forEach(el => el.remove());
    mount();
  }

  // Offer keyboard navigation and a working destination for the bell and activity feed.
  function openMenu(mode) {
    if (document.querySelector('.console-menu')) return;
    const dialog = element('dialog', 'console-menu');
    const activity = mode === 'activity';
    const heading = element('h2', '', activity ? label('Activity inbox', 'النشاطات') : label('Go to section', 'الانتقال إلى قسم'));
    heading.id = 'console-heading';
    dialog.setAttribute('aria-labelledby', heading.id);
    const close = element('button', 'console-close', '×');
    close.setAttribute('aria-label', label('Close', 'إغلاق'));
    close.onclick = () => dialog.close();
    dialog.append(close, heading);
    if (!activity) {
      const input = element('input', 'console-find');
      input.placeholder = label('Search sections', 'البحث في الأقسام');
      input.setAttribute('aria-label', input.placeholder);
      input.oninput = () => dialog.querySelectorAll('a').forEach(a => {
        a.hidden = !a.textContent.toLowerCase().includes(input.value.toLowerCase().trim());
      });
      input.onkeydown = event => {
        if (event.key === 'Enter') dialog.querySelector('a:not([hidden])')?.click();
      };
      dialog.append(input);
    }
    const items = activity ? [
      ['users/', 'New registration · أحمد محمد', 'مستخدم جديد · أحمد محمد'],
      ['services/', 'Service published · فاطمة أحمد', 'نشر خدمة · فاطمة أحمد'],
      ['payments/', 'Failed payment · محمد علي', 'تعذر الدفع · محمد علي'],
      ['bookings/', 'Pending booking · سارة خالد', 'حجز معلّق · سارة خالد'],
      ['users/?role=expert', 'Expert verified · عمر حسن', 'تم توثيق خبير · عمر حسن']
    ] : [...document.querySelectorAll('body > div.min-h-screen nav a')].map(a => [a.getAttribute('href').replace(base, ''), a.textContent, a.textContent]);
    for (const [path, en, ar] of items) {
      const link = element('a', '', label(en, ar));
      link.href = base + path;
      dialog.append(link);
    }
    dialog.onclose = () => dialog.remove();
    dialog.onclick = event => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    };
    document.body.append(dialog);
    dialog.showModal();
    dialog.querySelector('input')?.focus();
  }

  function mount() {
    const toolbar = document.querySelector('.sticky > .self-stretch > .relative.flex-1');
    if (toolbar && !toolbar.querySelector('.console-tools')) {
      const tools = element('div', 'console-tools');
      const jump = element('button', 'console-jump', label('Go to…', 'انتقال سريع'));
      jump.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
      jump.onclick = () => openMenu('sections');
      const language = element('button', 'console-language', label('عربي', 'EN'));
      language.setAttribute('aria-label', label('Switch to Arabic', 'تبديل إلى الإنجليزية'));
      language.onclick = () => {
        english = !english;
        const url = new URL(location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', english ? 'en' : 'ar');
          history.replaceState(history.state, '', url);
        }
        setLanguage();
        document.querySelector('.console-language')?.focus();
      };
      tools.append(jump, language, element('span', 'console-demo', label('Demo data', 'بيانات تجريبية')));
      toolbar.append(tools);
    }
    const expertView = new URL(location.href).searchParams.get('role') === 'expert';
    const active = expertView ? base + 'experts/' : location.pathname;
    document.querySelectorAll('nav a').forEach(link => {
      if (link.pathname === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const select = document.querySelector(roleFilter);
    if (expertView && select && !select.dataset.filtered) {
      select.dataset.filtered = 'true';
      select.value = 'expert';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Series legends are controls. Keep the underlying Recharts tooltips and data.
    const cards = document.querySelectorAll('main .grid:has(.recharts-wrapper) > div:has(.h-80)');
    cards.forEach((card, i) => {
      if (card.querySelector('.console-legend') || i > 1) return;
      const legend = element('div', 'console-legend');
      const series = i ? [label('Revenue', 'الإيرادات'),label('Fees', 'العمولات')] : [label('Users', 'المستخدمون'),label('Experts', 'الخبراء')];
      series.forEach((name, j) => {
        const button = element('button', '', name);
        const key = 'dim' + j;
        button.setAttribute('aria-pressed', String(!card.hasAttribute('data-' + key)));
        button.onclick = () => {
          const dim = card.toggleAttribute('data-' + key);
          button.setAttribute('aria-pressed', String(!dim));
        };
        legend.append(button);
      });
      card.querySelector('.mb-4')?.append(legend);
    });
  }

  function ready() {
    setLanguage();
    root.dataset.consoleReady = '';
    let pending = false;
    const observer = new MutationObserver(records => {
      let layout = false;
      records.forEach(record => {
        if (record.type === 'childList') for (const node of record.addedNodes) {
          translate(node);
          if (node.nodeType === 1 && (node.matches('nav,.sticky,.h-80,.recharts-wrapper,select') || node.querySelector('nav,.sticky,.h-80,.recharts-wrapper,select'))) layout = true;
        }
        else if (record.type === 'attributes') localize(record.target, record.attributeName);
        else translate(record.target);
      });
      if (layout && !pending) {
        pending = true;
        requestAnimationFrame(() => { pending = false; mount(); });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributeFilter: slots });
    document.addEventListener('keydown', event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openMenu('sections');
      }
    });
    document.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (button?.matches('.sticky .items-center > button:nth-of-type(2)') ||
          button?.textContent.trim() === label('View all activity', 'عرض جميع النشاطات')) {
        openMenu('activity');
        return;
      }
      const link = event.target.closest('nav a');
      if (!link || link.origin !== location.origin) return;
      const drawer = link.closest('[role="dialog"]');
      if (drawer) requestAnimationFrame(() => drawer.querySelector('button')?.click());
      // A client-side route can replace only the main panel, leaving the rail mounted.
      requestAnimationFrame(mount);
      if (link.pathname === base + 'experts/' || link.pathname === base + 'users/' && location.search.includes('role=expert')) {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        event.stopPropagation();
        location.assign(base + 'users/' + (link.pathname.endsWith('/experts/') ? '?role=expert' : ''));
      }
    }, true);
    document.addEventListener('change', event => {
      if (!event.target.matches(roleFilter)) return;
      const url = new URL(location.href);
      if (event.target.value === 'expert') url.searchParams.set('role', 'expert');
      else url.searchParams.delete('role');
      history.replaceState(history.state, '', url);
      mount();
    });
    window.addEventListener('popstate', () => requestAnimationFrame(mount));
  }
  // This deferred script has the full DOM. As soon as Next has hydrated the
  // controls, translate without waiting for unrelated images or fonts to load.
  let attempts = 0;
  function waitForApp() {
    const hydrated = document.querySelector('next-route-announcer') &&
      document.querySelector('.sticky button[aria-haspopup="menu"]');
    if (hydrated || (document.readyState === 'complete' && attempts++ > 100)) ready();
    else setTimeout(waitForApp, 40);
  }
  waitForApp();
})();
