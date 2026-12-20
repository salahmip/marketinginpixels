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
  {
    slug: "choose-digital-marketing-agency-abu-dhabi",
    category: { en: "Guides", ar: "أدلة" },
    date: "2026-12-20",
    image: "/marketinginpixels/blog/b2.webp",
    title: { en: "How to choose a digital marketing agency in Abu Dhabi: 7 questions before you sign", ar: "كيف تختار وكالة تسويق رقمي في أبوظبي: 7 أسئلة قبل التوقيع" },
    excerpt: { en: "The right agency is not the one with the loudest pitch. It is the one that can answer these seven questions clearly, in writing.", ar: "الوكالة الصحيحة ليست صاحبة العرض الأعلى صوتاً، بل التي تجيب عن هذه الأسئلة السبعة بوضوح وكتابة." },
    body: ["Choosing a digital marketing agency in Abu Dhabi comes down to clarity. Before you sign, ask who will actually work on your account, what they will deliver each month, and how success will be measured. Vague answers now become expensive surprises later.", "Ask to see real work in your sector, not just logos. Ask what the first 30 days look like, what they need from you, and who approves content before it goes live. A good agency welcomes these questions because its process can survive them.", "Ask how reporting works. You should know what was published, what it cost, and what it produced: enquiries, bookings or sales, not only reach and likes. If reporting is a screenshot of vanity numbers, keep looking.", "Finally, ask about ownership. Your ad accounts, your content, your website and your data should belong to you, with access you control. An agency that holds your assets hostage is not a partner.", "At Marketing in Pixels we answer these questions before any contract: scope, process, reporting and ownership, in English and Arabic. Message us and judge us by the same seven questions."],
    bodyAr: ["اختيار وكالة تسويق رقمي في أبوظبي يقوم على الوضوح. قبل التوقيع اسأل من سيعمل فعلياً على حسابك، وما الذي سيُسلَّم كل شهر، وكيف سيُقاس النجاح. الإجابات الغامضة اليوم تصبح مفاجآت مكلفة لاحقاً.", "اطلب رؤية أعمال حقيقية في قطاعك، لا شعارات فقط. اسأل كيف تبدو أول 30 يوماً، وما الذي يحتاجونه منك، ومن يعتمد المحتوى قبل نشره. الوكالة الجيدة ترحب بهذه الأسئلة لأن عمليتها تصمد أمامها.", "اسأل عن التقارير. يجب أن تعرف ما نُشر، وكم كلف، وماذا أنتج: استفسارات أو حجوزات أو مبيعات، لا الوصول والإعجاب فقط. إذا كان التقرير لقطة أرقام للزينة، واصل البحث.", "أخيراً اسأل عن الملكية. حسابات إعلاناتك ومحتواك وموقعك وبياناتك يجب أن تكون لك، بصلاحيات تتحكم فيها. الوكالة التي تحتجز أصولك ليست شريكاً.", "في Marketing in Pixels نجيب عن هذه الأسئلة قبل أي عقد: النطاق والعملية والتقارير والملكية، بالإنجليزية والعربية. راسلنا واحكم علينا بالأسئلة السبعة نفسها."],
  },
  {
    slug: "digital-marketing-cost-uae-small-business",
    category: { en: "Guides", ar: "أدلة" },
    date: "2026-12-20",
    image: "/marketinginpixels/blog/b3.webp",
    title: { en: "How much does digital marketing cost for a small business in the UAE?", ar: "كم تكلفة التسويق الرقمي للشركات الصغيرة في الإمارات؟" },
    excerpt: { en: "There is no single price, and anyone who quotes one without asking about your goals is guessing. Here is what actually drives the cost.", ar: "لا يوجد سعر واحد، ومن يعطيك رقماً دون أن يسأل عن أهدافك يخمن. إليك ما يحدد التكلفة فعلاً." },
    body: ["Digital marketing cost in the UAE depends on scope, not on a fixed menu. Content only is one price. Content plus paid ads, photography and a website is another. The first question is always: what result are we buying?", "Three things drive most quotes. How much content is produced each month, whether ads are managed and with what budget, and how much production is involved: design only, or photo and video shoots as well.", "Beware packages that list volume without outcomes. Twelve posts a month means nothing if nobody can tell you what those posts are supposed to produce. Pay for a system with reporting, not for a pile of files.", "Start where the return is clearest. For many small businesses that is a strong profile, a simple offer, and one paid channel tested properly, before expanding into everything at once.", "At Marketing in Pixels we quote after a short discovery conversation, so the price matches the work your business actually needs. Message us with your goals and we will give you a clear, itemised quote."],
    bodyAr: ["تكلفة التسويق الرقمي في الإمارات تعتمد على النطاق، لا على قائمة ثابتة. المحتوى وحده سعر، والمحتوى مع الإعلانات المدفوعة والتصوير والموقع سعر آخر. السؤال الأول دائماً: ما النتيجة التي نشتريها؟", "ثلاثة عوامل تحدد معظم العروض: كم محتوى يُنتج شهرياً، وهل تُدار إعلانات وبأي ميزانية، وحجم الإنتاج: تصميم فقط أم تصوير فوتوغرافي وفيديو أيضاً.", "احذر الباقات التي تعدد الحجم دون نتائج. اثنا عشر منشوراً شهرياً لا تعني شيئاً إذا لم يستطع أحد إخبارك بما يفترض أن تنتجه. ادفع مقابل نظام مع تقارير، لا مقابل كومة ملفات.", "ابدأ حيث العائد أوضح. لكثير من الشركات الصغيرة يعني ذلك ملفاً قوياً وعرضاً بسيطاً وقناة مدفوعة واحدة تُختبر كما يجب، قبل التوسع في كل شيء دفعة واحدة.", "في Marketing in Pixels نعطي السعر بعد محادثة اكتشاف قصيرة، ليطابق العمل الذي يحتاجه نشاطك فعلاً. راسلنا بأهدافك وسنعطيك عرضاً واضحاً ومفصلاً."],
  },
  {
    slug: "meta-ads-vs-google-ads",
    category: { en: "Paid Advertising", ar: "الإعلانات المدفوعة" },
    date: "2026-12-20",
    image: "/marketinginpixels/blog/b4.webp",
    title: { en: "Meta ads or Google ads: which one fits your business?", ar: "إعلانات Meta أم Google: أيهما يناسب نشاطك؟" },
    excerpt: { en: "Google captures people already searching. Meta creates demand before the search. The right choice depends on how your customers buy.", ar: "Google يلتقط من يبحث أصلاً. Meta يخلق الطلب قبل البحث. الاختيار الصحيح يعتمد على كيف يشتري عملاؤك." },
    body: ["Google ads work when people search for what you sell with intent to buy: a clinic near me, a restaurant booking, a service with a name. You pay to appear at the exact moment of decision.", "Meta ads, on Instagram and Facebook, work when the product needs to be seen to be wanted: food, beauty, fashion, events, new offers. Strong creative stops the scroll and creates the enquiry.", "Many UAE businesses need both, in sequence. Meta builds awareness and retargeting pools. Google captures the searches that awareness creates. Running only one often leaves money on the table.", "Budget decides the test. Start with the channel closest to purchase, measure cost per enquiry honestly, then expand. Creative quality matters more on Meta; keyword and landing page quality matter more on Google.", "At Marketing in Pixels we plan paid advertising around how your customers actually buy, then report cost per result, not just clicks. Message us and we will tell you which channel we would test first, and why."],
    bodyAr: ["تعمل إعلانات Google عندما يبحث الناس عما تبيعه بنية الشراء: عيادة قريبة، حجز مطعم، خدمة باسمها. تدفع لتظهر في لحظة القرار بالضبط.", "تعمل إعلانات Meta على إنستغرام وفيسبوك عندما يحتاج المنتج أن يُرى ليُرغب: الطعام والجمال والأزياء والفعاليات والعروض الجديدة. الإبداع القوي يوقف التمرير ويخلق الاستفسار.", "كثير من أعمال الإمارات تحتاج الاثنين بالتسلسل. Meta يبني الوعي وجماهير إعادة الاستهداف، وGoogle يلتقط عمليات البحث التي يخلقها ذلك الوعي. تشغيل واحد فقط يترك مالاً على الطاولة غالباً.", "الميزانية تحدد الاختبار. ابدأ بالقناة الأقرب إلى الشراء، وقِس تكلفة الاستفسار بصدق، ثم توسع. جودة الإبداع أهم في Meta، وجودة الكلمات وصفحة الهبوط أهم في Google.", "في Marketing in Pixels نخطط الإعلانات المدفوعة حول طريقة شراء عملائك فعلاً، ونقرر تكلفة النتيجة لا النقرات فقط. راسلنا وسنخبرك أي قناة نختبر أولاً ولماذا."],
  },
  {
    slug: "google-maps-not-showing-business",
    category: { en: "Websites & SEO", ar: "المواقع وSEO" },
    date: "2026-12-20",
    image: "/marketinginpixels/blog/b5.webp",
    title: { en: "Why is your business not showing on Google Maps? A fix guide", ar: "لماذا لا تظهر شركتك في خرائط Google؟ دليل الإصلاح" },
    excerpt: { en: "Most map visibility problems are profile problems, not penalties. Work through these checks before paying anyone for a shortcut.", ar: "معظم مشاكل الظهور في الخرائط مشاكل ملف تعريفي، لا عقوبات. مر على هذه الفحوص قبل دفع أي مبلغ مقابل اختصار." },
    body: ["Start with the basics. Is your Google Business Profile claimed and verified, with the correct name, category, address, hours and phone number? An unverified or duplicate profile is the most common reason a business does not show.", "Check consistency. Your name, address and phone should match everywhere: website, Instagram, directories. Conflicting details make Google unsure which listing to trust, so it shows a competitor instead.", "Then look at signals Google can see: recent photos, answered reviews, updated hours, and a website that loads fast on mobile. Businesses that look active get shown; silent profiles fade.", "Reviews deserve a system, not luck. Ask happy customers at the right moment, reply to every review, and never buy fake ones. A profile removed for fake reviews costs far more than patience.", "At Marketing in Pixels we audit local presence as part of our SEO and website work. If your business is invisible on the map, message us and we will check the profile with you, step by step."],
    bodyAr: ["ابدأ بالأساسيات. هل ملف نشاطك على Google مُطالب به وموثق، بالاسم والفئة والعنوان وساعات العمل ورقم الهاتف الصحيحة؟ الملف غير الموثق أو المكرر هو السبب الأكثر شيوعاً لعدم الظهور.", "تحقق من الاتساق. الاسم والعنوان والهاتف يجب أن تتطابق في كل مكان: الموقع وإنستغرام والأدلة. التفاصيل المتضاربة تجعل Google غير متأكد أي قائمة يثق بها، فيعرض منافساً بدلاً منك.", "ثم انظر إلى الإشارات التي يراها Google: صور حديثة، وتقييمات مُجاب عنها، وساعات محدثة، وموقع سريع على الهاتف. الأعمال التي تبدو نشطة تُعرض، والملفات الصامتة تختفي.", "التقييمات تستحق نظاماً لا حظاً. اطلب من العملاء السعداء في اللحظة المناسبة، ورد على كل تقييم، ولا تشترِ تقييمات وهمية أبداً. ملف يُحذف بسبب التقييمات الوهمية يكلف أكثر بكثير من الصبر.", "في Marketing in Pixels ندقق الحضور المحلي ضمن عملنا في SEO والمواقع. إذا كان نشاطك غير مرئي على الخريطة، راسلنا وسنفحص الملف معك خطوة بخطوة."],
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
