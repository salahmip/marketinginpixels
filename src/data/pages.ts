import type { Lang } from "./content"
import { IMG_BRANDING, IMG_SOCIAL, IMG_WEBSITE } from "../assets/generated"

// Blog articles managed by SN. White Arabic for UAE expat audience.
export type Article = {
  slug: string
  image: string
  title: Record<Lang, string>
  excerpt: Record<Lang, string>
  body: string[]
  bodyAr: string[]
  category: Record<Lang, string>
  date: string
}

export const ARTICLES: Article[] = [
  {
    slug: "branding-mistakes",
    category: { en: "Branding", ar: "الهوية" },
    date: "2026-12-20",
    image: IMG_BRANDING,
    title: {
      en: "5 branding mistakes that make a good business look small",
      ar: "5 أخطاء في الهوية تجعل عملاً جيداً يبدو صغيراً",
    },
    excerpt: {
      en: "Your product can be excellent and still lose to a weaker competitor with a clearer identity. Here is what usually goes wrong.",
      ar: "قد يكون منتجك ممتازاً وتخسر أمام منافس أضعف بهوية أوضح. إليك ما يحدث عادة.",
    },
    body: [
      "Most businesses do not have a quality problem. They have a clarity problem. A customer sees your logo, your Instagram, your packaging and your website, and each one tells a slightly different story. That inconsistency reads as risk, and risk makes people choose the safer looking option.",
      "The first mistake is designing a logo before defining the brand. A logo is one piece of an identity system: colors, typography, imagery and tone of voice all have to work together. Without that system, every new design starts from zero and drifts further from the last one.",
      "The second is copying the category. If every competitor uses the same colors and the same claims, blending in feels safe but guarantees you are forgettable. Distinct does not mean loud. It means recognizable in one second, in a feed, on a shelf, on a sign.",
      "The third is inconsistency across touchpoints. The menu says one thing, the Instagram another, the website a third. Customers notice, even if they cannot name what feels off. Brand guidelines exist to stop that drift, and they only work when the whole team actually uses them.",
      "The fourth is changing the identity too often. A new logo, new colors and a new tone every year resets the recognition you paid to build. Refresh with a reason, not from boredom.",
      "The fifth is ignoring how the brand looks on a phone. Most customers meet you on a small screen first. If the logo, type and images do not survive that size, the identity fails where it matters most.",
      "Fix the system before you fix the pieces. Define who you serve, what you promise and how you look and sound, then rebuild the pieces inside that system. That is the difference between a logo and a brand.",
    ],
    bodyAr: [
      "معظم الأعمال ليس لديها مشكلة جودة، بل مشكلة وضوح. يرى العميل الشعار وإنستغرام والتغليف والموقع، وكل عنصر يحكي قصة مختلفة قليلاً. هذا عدم الاتساق يبدو مخاطرة، والمخاطرة تدفع الناس لاختيار الخيار الأكثر أماناً في نظرهم.",
      "الخطأ الأول هو تصميم شعار قبل تعريف العلامة. الشعار جزء واحد من نظام هوية متكامل: الألوان والخطوط والصور ونبرة الصوت يجب أن تعمل معاً. بدون هذا النظام يبدأ كل تصميم جديد من الصفر ويبتعد أكثر عن سابقه.",
      "الخطأ الثاني هو نسخ المنافسين. عندما يستخدم الجميع الألوان نفسها والوعود نفسها، تصبح علامتك سهلة النسيان. التميز لا يعني الصراخ، بل أن يتم التعرف عليك في ثانية واحدة، في الخلاصة أو على الرف أو على اللافتة.",
      "الخطأ الثالث هو عدم الاتساق بين نقاط التواصل. القائمة تقول شيئاً، وإنستغرام يقول شيئاً آخر، والموقع يقول شيئاً ثالثاً. العملاء يلاحظون ذلك حتى لو لم يعرفوا تسميته. دليل الهوية موجود لمنع هذا الانحراف، ولا يعمل إلا إذا استخدمه الفريق كله.",
      "الخطأ الرابع هو تغيير الهوية كثيراً. شعار جديد وألوان جديدة ونبرة جديدة كل سنة تعيد تصفير التعرف الذي دفعت لبنائه. جدّد لسبب واضح، لا بدافع الملل.",
      "الخطأ الخامس هو تجاهل مظهر العلامة على الهاتف. معظم العملاء يقابلونك أولاً على شاشة صغيرة. إذا لم يصمد الشعار والخط والصور في هذا الحجم، تفشل الهوية حيث تهم أكثر.",
      "أصلح النظام قبل إصلاح القطع. حدّد من تخدم، وما تعد به، وكيف تبدو وتتحدث، ثم أعد بناء القطع داخل هذا النظام. هذا هو الفرق بين شعار وعلامة.",
    ],
  },
  {
    slug: "social-media-system",
    category: { en: "Social Media", ar: "السوشيال ميديا" },
    date: "2026-12-20",
    image: IMG_SOCIAL,
    title: {
      en: "Posting every day is not a strategy. A system is.",
      ar: "النشر كل يوم ليس استراتيجية. النظام هو الاستراتيجية.",
    },
    excerpt: {
      en: "Consistency matters, but volume without a system burns budget and team energy. Here is how a content system actually works.",
      ar: "الاستمرارية مهمة، لكن الحجم دون نظام يحرق الميزانية وطاقة الفريق. إليك كيف يعمل نظام المحتوى فعلاً.",
    },
    body: [
      "Many brands post daily and still see flat results. The problem is rarely effort. It is that each post is invented on the day, with no connection to an offer, a funnel or a measurable goal.",
      "A content system starts with pillars: the three to five topics your brand can own, tied to what you sell. Every post then has a job, to teach, to prove, to show the product, or to convert. If a post has no job, it does not ship.",
      "Next comes a calendar built ahead, not day by day. Design, copy and video are produced in batches, in English and Arabic where the audience needs both, so quality stays high and deadlines stop being emergencies.",
      "Finally, reporting closes the loop. Reach and likes are weak signals. Saves, shares, profile visits, messages and sales tell you what to make more of. Review monthly, double down on what worked, cut what did not.",
      "Post less randomly and more deliberately. A system turns social media from a daily chore into a growth channel you can measure.",
    ],
    bodyAr: [
      "كثير من العلامات تنشر يومياً وتبقى نتائجها ثابتة. المشكلة نادراً ما تكون الجهد، بل أن كل منشور يُخترع في يومه، بلا علاقة بعرض أو مسار بيع أو هدف قابل للقياس.",
      "يبدأ نظام المحتوى بالركائز: ثلاثة إلى خمسة مواضيع تستطيع علامتك امتلاكها وترتبط بما تبيعه. بعدها يصبح لكل منشور وظيفة: التعليم أو الإثبات أو عرض المنتج أو التحويل. المنشور بلا وظيفة لا يُنشر.",
      "ثم تأتي خطة مبنية مسبقاً، لا يوماً بيوم. يُنتج التصميم والنص والفيديو على دفعات، بالإنجليزية والعربية حيث يحتاج الجمهور الاثنين، فتبقى الجودة عالية وتتوقف المواعيد عن كونها حالات طارئة.",
      "أخيراً، التقارير تغلق الحلقة. الوصول والإعجاب إشارات ضعيفة. الحفظ والمشاركة وزيارات الملف والرسائل والمبيعات تخبرك بما يجب إنتاج المزيد منه. راجع شهرياً، وضاعف ما نجح، وأوقف ما لم ينجح.",
      "انشر بعشوائية أقل وبقصد أكبر. النظام يحوّل السوشيال ميديا من مهمة يومية إلى قناة نمو تستطيع قياسها.",
    ],
  },
  {
    slug: "website-speed-seo",
    category: { en: "Websites & SEO", ar: "المواقع وSEO" },
    date: "2026-12-20",
    image: IMG_WEBSITE,
    title: {
      en: "Your website is slow, and Google noticed before your customers did",
      ar: "موقعك بطيء، وجوجل لاحظ قبل عملائك",
    },
    excerpt: {
      en: "Speed is not a technical detail. It decides whether visitors stay, whether ads convert and whether search sends you traffic at all.",
      ar: "السرعة ليست تفصيلاً تقنياً. إنها تقرر بقاء الزوار وتحويل الإعلانات ووصول زيارات البحث إليك.",
    },
    body: [
      "A visitor from an ad gives your page a few seconds. If the hero is still loading, they are gone, and you paid for that click. Slow pages quietly tax every campaign you run.",
      "Search engines measure the same thing. Core Web Vitals, mobile usability and clean structure all feed into whether your site is shown for the searches your customers actually make.",
      "The usual causes are boring: oversized images, heavy themes, too many plugins and scripts loading before the content. The fixes are equally practical. Compress and resize media, load only what the page needs, and build on a lean stack.",
      "Speed alone is not SEO. Titles, headings, internal links and genuinely useful content decide relevance. But a fast, clear, mobile-first site gives that content a fair chance to rank and convert.",
      "Treat your website like your best salesperson: available always, quick to answer, and clear about the next step. If it loads slowly, it is none of those.",
    ],
    bodyAr: [
      "زائر قادم من إعلان يمنح صفحتك ثواني قليلة. إذا كان القسم الرئيسي ما زال يُحمَّل، غادر الزائر، وقد دفعت ثمن تلك النقرة. الصفحات البطيئة تفرض ضريبة صامتة على كل حملة تديرها.",
      "محركات البحث تقيس الشيء نفسه. مؤشرات الويب الأساسية وسهولة الاستخدام على الهاتف والبنية النظيفة كلها تؤثر في ظهور موقعك لعمليات البحث التي يجريها عملاؤك فعلاً.",
      "الأسباب المعتادة بسيطة: صور ضخمة، قوالب ثقيلة، إضافات كثيرة، وسكريبتات تُحمَّل قبل المحتوى. والحلول عملية بالقدر نفسه: ضغط الوسائط وتغيير حجمها، وتحميل ما تحتاجه الصفحة فقط، والبناء على تقنية خفيفة.",
      "السرعة وحدها ليست SEO. العناوين والروابط الداخلية والمحتوى المفيد فعلاً تقرر الصلة. لكن موقعاً سريعاً وواضحاً ومصمماً للهاتف أولاً يمنح ذلك المحتوى فرصة عادلة للترتيب والتحويل.",
      "عامل موقعك كأفضل بائع لديك: متاح دائماً، سريع الإجابة، وواضح بشأن الخطوة التالية. إذا كان بطيئاً، فهو ليس أياً من ذلك.",
    ],
  },

{
  slug: "content-marketing-abu-dhabi-guide",
    category: { en: "Content Marketing", ar: "التسويق بالمحتوى" },
    date: "2026-12-20",
  image: "/marketinginpixels/blog/b1.webp",
  title: {
    en: "Content Marketing in Abu Dhabi: A Practical Guide for Businesses That Want Enquiries",
    ar: "التسويق بالمحتوى في أبوظبي: دليل عملي للأعمال التي تريد الاستفسارات",
  },
  excerpt: {
    en: "Posting every day is not a strategy. Here is how Abu Dhabi businesses turn content into enquiries with clear offers, proof and a simple system.",
    ar: "النشر كل يوم ليس استراتيجية. إليك كيف تحول أعمال أبوظبي المحتوى إلى استفسارات بعروض واضحة ودليل ونظام بسيط.",
  },
  body: [
    "Many businesses in Abu Dhabi post on Instagram every day and still receive few enquiries. The problem is rarely effort. It is that the content has no job. A post that only looks good does not tell the reader what you sell, why they should trust you, or what to do next.",
    "Content marketing works when every piece has one clear purpose. Teach something useful, prove a result, show the product in real life, or invite the reader to message you. If a post does none of those four jobs, it is decoration, not marketing.",
    "Start with your offer. Write one sentence that says who you help, what result you deliver, and how to start. Every caption, reel and article should point back to that sentence. Clarity beats creativity when a customer is deciding between you and a competitor.",
    "Next, build proof. Client results, before and after work, testimonials and real numbers make your promise believable. In Abu Dhabi, where many buyers compare several agencies and suppliers, proof is often the difference between a message and silence.",
    "Then make the next step impossible to miss. A WhatsApp button, a simple message prompt, or a short form with three fields will convert more than a long contact page. People act when the step is small and clear.",
    "Finally, measure what matters. Likes are weak. Saves, shares, profile visits, messages and sales tell you what to make more of. Review your content monthly, double down on what brought enquiries, and stop what only brought views.",
    "At Marketing in Pixels, we build content systems for brands in Abu Dhabi and across the UAE: branding, social media, reels, websites and paid advertising working together. If your content looks busy but your inbox is quiet, message us and we will show you where the system is leaking.",
  ],
  bodyAr: [
    "كثير من الأعمال في أبوظبي تنشر على إنستغرام كل يوم وما زالت الاستفسارات قليلة. المشكلة نادراً ما تكون الجهد، بل أن المحتوى بلا وظيفة. منشور جميل الشكل لا يخبر القارئ بما تبيعه، ولا لماذا يثق بك، ولا ما الخطوة التالية.",
    "يعمل التسويق بالمحتوى عندما يكون لكل قطعة هدف واحد واضح: تعليم شيء مفيد، أو إثبات نتيجة، أو عرض المنتج في الحياة الحقيقية، أو دعوة القارئ لمراسلتك. إذا لم يؤدِّ المنشور أياً من هذه الوظائف الأربع، فهو زينة لا تسويق.",
    "ابدأ بعرضك. اكتب جملة واحدة تقول من تساعد، وما النتيجة التي تحققها، وكيف يبدأ العميل. كل تعليق وريل ومقال يجب أن يعود إلى تلك الجملة. الوضوح يتفوق على الإبداع عندما يختار العميل بينك وبين منافس.",
    "ثم ابنِ الدليل. نتائج العملاء وأعمال قبل وبعد والشهادات والأرقام الحقيقية تجعل وعدك قابلاً للتصديق. في أبوظبي، حيث يقارن كثير من المشترين بين عدة وكالات وموردين، غالباً ما يكون الدليل هو الفرق بين رسالة وصمت.",
    "بعدها اجعل الخطوة التالية مستحيلة التفويت. زر واتساب أو دعوة بسيطة للرسائل أو نموذج قصير بثلاث خانات سيحوّل أكثر من صفحة اتصال طويلة. يتحرك الناس عندما تكون الخطوة صغيرة وواضحة.",
    "أخيراً، قِس ما يهم. الإعجاب ضعيف. الحفظ والمشاركة وزيارات الملف والرسائل والمبيعات تخبرك بما يجب إنتاج المزيد منه. راجع محتواك شهرياً، وضاعف ما جلب الاستفسارات، وأوقف ما جلب المشاهدات فقط.",
    "في Marketing in Pixels نبني أنظمة محتوى لعلامات في أبوظبي وعبر الإمارات: الهوية والسوشيال ميديا والريلز والمواقع والإعلانات المدفوعة تعمل معاً. إذا كان محتواك مشغولاً وصندوق رسائلك صامتاً، راسلنا وسنريك أين يتسرب النظام.",
  ],
},
]

export const ABOUT_STATS: { value: number; suffix: string; label: Record<Lang, string> }[] = [
  { value: 96, suffix: "%", label: { en: "Returning clients", ar: "عملاء يعودون" } },
  { value: 125, suffix: "+", label: { en: "Completed projects", ar: "مشروعاً مكتملاً" } },
  { value: 5, suffix: "+", label: { en: "Geographies served", ar: "أسواق نخدمها" } },
]

export const SERVICE_STATS: Record<string, { value: number; suffix: string; label: Record<Lang, string> }[]> = {
  "graphic-design": [
    { value: 2000, suffix: "+", label: { en: "Graphics created", ar: "تصميماً تم إنتاجه" } },
    { value: 500, suffix: "+", label: { en: "Design templates", ar: "قالب تصميم" } },
    { value: 100, suffix: "%", label: { en: "Returning clients", ar: "عملاء يعودون" } },
  ],
  "branding-rebranding": [
    { value: 100, suffix: "%", label: { en: "Customer satisfaction focus", ar: "تركيز على رضا العملاء" } },
    { value: 8, suffix: "", label: { en: "Logo designs in portfolio", ar: "تصميم شعار في الأعمال" } },
    { value: 85, suffix: "+", label: { en: "Happy clients", ar: "عميل سعيد" } },
  ],
}
