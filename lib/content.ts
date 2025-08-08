export type ServiceIcon = "Package" | "Clock" | "ShieldCheck" | "Warehouse" | "Truck" | "Factory"

export type SiteContent = {
  company: {
    name: string
    phone: string
    email: string
    address: string
    whatsappIntl: string // e.g., 9665xxxxxxx
    blurb: string
    social: { label: string; href: string }[]
  }
  hero: {
    title: string
    highlight: string
    subtitle: string
  }
  offer: {
    text: string
    endsAt: string // ISO
  }
  services: {
    subtitle: string
    items: { title: string; desc: string; icon: ServiceIcon }[]
  }
  steps: { title: string; desc: string }[]
  why: { title: string; desc: string }[]
  testimonials: { name: string; city: string; text: string }[]
  faq: { q: string; a: string }[]
  cities: string[]
}

export const defaultContent: SiteContent = {
  company: {
    name: "المراكب للشحن",
    phone: "0594890045",
    email: "almrakb2030@gmail.com",
    address: "الرياض، المملكة العربية السعودية",
    whatsappIntl: "966594890045",
    blurb: "نقدم خدمات الشحن والتوصيل الأكثر موثوقية داخل المملكة بأساطيل حديثة ودعم مستمر.",
    social: [
      { label: "Twitter", href: "https://x.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "TikTok", href: "https://tiktok.com" },
    ],
  },
  hero: {
    title: "خدمة شحن موثوقة",
    highlight: "لجميع أنحاء المملكة",
    subtitle:
      "نشحن الأثاث والطرود والبضائع من الرياض إلى جدة وجيزان وخميس مشيط وجميع المدن. نخدم القطعة الواحدة والكميات الكبيرة مع توفير شاحنات خاصة.",
  },
  offer: {
    text: "خصم 15% على الشحنات بين الرياض وجدة هذا الأسبوع",
    endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  services: {
    subtitle: "حلول شاملة للشحن والتخزين",
    items: [
      { title: "شحن الطرود والبضائع", desc: "شحن تجاري آمن لجميع أنواع البضائع.", icon: "Package" },
      { title: "تسليم سريع", desc: "خدمة سريعة داخل المدن وبينها.", icon: "Clock" },
      { title: "شاحنات خاصة", desc: "شاحنات مخصصة للشحنات الكبيرة.", icon: "Truck" },
      { title: "حماية وتأمين", desc: "تغليف احترافي وضمان سلامة الشحنة.", icon: "ShieldCheck" },
      { title: "خدمة التخزين", desc: "إيجار شهري بمستودعات آمنة.", icon: "Warehouse" },
      { title: "تعاقدات الشركات", desc: "عقود مرنة للقطاعات الحكومية والتجارية.", icon: "Factory" },
    ],
  },
  steps: [
    { title: "طلب الخدمة", desc: "قدّم الطلب عبر النموذج أو واتساب." },
    { title: "تأكيد التفاصيل", desc: "نؤكد الموعد والتكلفة ونوع المركبة." },
    { title: "الاستلام والنقل", desc: "تحميل احترافي وتتبع مستمر." },
    { title: "التسليم والدفع", desc: "تسليم آمن وإصدار الفاتورة." },
  ],
  why: [
    { title: "خبرة تتجاوز 10 سنوات", desc: "فريق مختص وعمليات موثوقة." },
    { title: "أسعار تنافسية", desc: "أفضل قيمة مقابل الجودة." },
    { title: "شبكة تغطي المملكة", desc: "خدمة تشمل جميع المدن الرئيسية." },
    { title: "دعم 24/7", desc: "جاهزون للرد على استفساراتكم في أي وقت." },
  ],
  testimonials: [
    { name: "محمد العتيبي", city: "الرياض", text: "خدمة ممتازة وسريعة، وصل الأثاث بأمان وفي الموعد." },
    { name: "أميرة القحطاني", city: "جدة", text: "أسعار مناسبة وتعامل راقٍ. أنصح بالتجربة." },
    { name: "شركة التقوى", city: "جيزان", text: "تعاقد سلس والتزام بالمواعيد. شكراً لكم." },
  ],
  faq: [
    { q: "هل تقدمون تغليف للأثاث؟", a: "نعم، نوفر خدمة التغليف الاحترافي عند الطلب." },
    { q: "هل يمكن تتبع الشحنة؟", a: "فريق الدعم يزوّدك بتحديثات مستمرة حتى التسليم." },
    { q: "طرق الدفع المتاحة؟", a: "تحويل بنكي أو نقداً عند التسليم وفق الاتفاق." },
    { q: "هل يوجد تأمين على الشحنة؟", a: "نوفر خيارات تأمين حسب نوع الشحنة وقيمتها." },
  ],
  cities: ["الرياض", "جدة", "جيزان", "خميس مشيط", "مكة", "المدينة", "الدمام", "الخبر", "أبها", "الطائف", "تبوك", "نجران"],
}
