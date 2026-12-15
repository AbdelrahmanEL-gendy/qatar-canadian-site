/*
  Privacy policy and terms of use, written from what this website actually does (Dec 2026):
  one enquiry form, no accounts, Google Analytics 4 (no consent banner, by the owner's choice),
  no advertising tags, fonts self-hosted.
  Revisit both texts when that changes (email delivery, analytics, a new host) and have the
  company's legal adviser review them before launch on the company domain.
*/

export type LegalSection = { id: string; h: string; p?: string[]; list?: string[]; after?: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const privacyEn: LegalDoc = {
  title: "Privacy policy",
  intro:
    "This policy explains what personal data Qatar Canadian Co. (“we”, “us”) collects through this website, why we collect it, and the choices you have. We handle personal data in line with Qatar’s Law No. 13 of 2016 on the Protection of Personal Data Privacy.",
  sections: [
    {
      id: "who-we-are",
      h: "Who we are",
      p: [
        "Qatar Canadian Co. is a landscape engineering and contracting company based in Doha, State of Qatar. We are responsible for the personal data described in this policy.",
      ],
    },
    {
      id: "what-we-collect",
      h: "What we collect",
      p: ["We only collect personal data that you choose to send us through the enquiry form:"],
      list: [
        "your name, email address and, if you give it, your phone number;",
        "your company or project name, if you give it;",
        "the type of enquiry and the message you write.",
      ],
      after: [
        "Like any website, the servers that host this site record technical data about each visit, such as your IP address, browser type, the pages requested and the time of the request. The hosting provider uses these records to run and secure the service.",
      ],
    },
    {
      id: "cookies",
      h: "Cookies and tracking",
      p: [
        "We use Google Analytics to understand how visitors find and use this website, for example which pages are read most and whether people reach us through search. It sets cookies (named _ga and _ga_ followed by an ID) that last up to two years, and it records pages viewed, approximate location, device and browser type, and whether an enquiry was sent. It does not receive what you write in the enquiry form. Google processes this data for us under its data processing terms and may store it on servers outside Qatar.",
        "We do not use advertising or social media tracking tools, and our fonts are served from our own website. You can refuse or delete cookies in your browser settings, or install Google’s opt-out add-on at tools.google.com/dlpage/gaoptout. The website works the same without them.",
      ],
    },
    {
      id: "how-we-use",
      h: "How we use your data",
      list: [
        "to reply to your enquiry and prepare a quotation or pre-qualification documents you request;",
        "to discuss and manage a project with you if we go on to work together;",
        "to keep a record of our business correspondence and meet our legal obligations;",
        "to protect the website against misuse, for example by blocking automated spam.",
      ],
      after: ["We do not sell your personal data and we do not use it for automated decision-making."],
    },
    {
      id: "sharing",
      h: "Who we share it with",
      p: [
        "Your enquiry is read by the Qatar Canadian team members who need it to answer you. We share personal data with others only where necessary:",
      ],
      list: [
        "service providers that host this website, measure its use (Google Analytics), screen enquiries for spam or deliver our email, who may only use it to provide that service to us;",
        "government authorities or courts, when the law requires us to.",
      ],
      after: [
        "Some of these providers may store data on servers outside Qatar. Where that happens, we take steps so that your data stays protected to the standard this policy describes.",
      ],
    },
    {
      id: "retention",
      h: "How long we keep it",
      p: [
        "We keep enquiry data for as long as we need it to answer you and, if we work together, for the length of the project and the period the law requires us to keep business records. After that we delete it or make it anonymous.",
      ],
    },
    {
      id: "security",
      h: "How we protect it",
      p: [
        "The website is served over an encrypted connection (HTTPS). Access to enquiries is limited to the staff who handle them, and we review our safeguards as the website changes. No method of sending data over the internet is completely secure, so please do not send sensitive information such as identity documents through the form.",
      ],
    },
    {
      id: "your-rights",
      h: "Your rights",
      p: ["Under Qatari law you can ask us to:"],
      list: [
        "tell you whether we hold personal data about you and give you a copy;",
        "correct personal data that is inaccurate or incomplete;",
        "delete your personal data, or stop processing it, where there is no longer a lawful reason to keep it;",
        "withdraw your consent where we rely on it.",
      ],
      after: ["To make a request, use the contact details below. We will reply within a reasonable time and may ask you to confirm your identity first."],
    },
    {
      id: "children",
      h: "Children",
      p: ["This website is meant for businesses and public bodies. It is not aimed at children, and we do not knowingly collect their personal data."],
    },
    {
      id: "changes",
      h: "Changes to this policy",
      p: ["We may update this policy when our website or the law changes. The date at the top of this page shows when it was last updated."],
    },
    {
      id: "contact",
      h: "Contact us",
      p: [
        "For any question about this policy or your personal data, call us on +974 5569 9002, email info@qatarcanadian.com or send a message through the contact page, choosing any enquiry type and mentioning “privacy” in your message.",
      ],
    },
  ],
};

const privacyAr: LegalDoc = {
  title: "سياسة الخصوصية",
  intro:
    "توضح هذه السياسة البيانات الشخصية التي تجمعها الشركة القطرية الكندية («نحن») عبر هذا الموقع، وسبب جمعها، والخيارات المتاحة لك. ونتعامل مع البيانات الشخصية وفق القانون رقم (13) لسنة 2016 بشأن حماية خصوصية البيانات الشخصية في دولة قطر.",
  sections: [
    {
      id: "who-we-are",
      h: "من نحن",
      p: [
        "الشركة القطرية الكندية شركة هندسة ومقاولات تنسيق مواقع مقرها الدوحة، دولة قطر، وهي المسؤولة عن البيانات الشخصية الموضحة في هذه السياسة.",
      ],
    },
    {
      id: "what-we-collect",
      h: "البيانات التي نجمعها",
      p: ["لا نجمع إلا البيانات الشخصية التي تختار إرسالها إلينا عبر نموذج الطلب:"],
      list: [
        "اسمك وبريدك الإلكتروني، ورقم هاتفك إن أدخلته؛",
        "اسم شركتك أو مشروعك إن أدخلته؛",
        "نوع الطلب والرسالة التي تكتبها.",
      ],
      after: [
        "وكما هو الحال في أي موقع إلكتروني، تسجّل الخوادم التي تستضيف هذا الموقع بيانات فنية عن كل زيارة، مثل عنوان IP ونوع المتصفح والصفحات المطلوبة ووقت الطلب. ويستخدم مزود الاستضافة هذه السجلات لتشغيل الخدمة وتأمينها.",
      ],
    },
    {
      id: "cookies",
      h: "ملفات تعريف الارتباط وأدوات التتبع",
      p: [
        "نستخدم خدمة Google Analytics لفهم كيف يصل الزوار إلى هذا الموقع وكيف يستخدمونه، مثل الصفحات الأكثر قراءة وما إذا كان الزائر قد وصل إلينا عبر محركات البحث. وتضع هذه الخدمة ملفات تعريف ارتباط (باسم ‎_ga و‎_ga_ متبوعًا بمعرّف) تبقى حتى سنتين، وتسجّل الصفحات التي تمت زيارتها والموقع التقريبي ونوع الجهاز والمتصفح، وما إذا أُرسل طلب. ولا تتلقى ما تكتبه في نموذج الطلب. وتعالج Google هذه البيانات لصالحنا وفق شروط معالجة البيانات الخاصة بها، وقد تحفظها على خوادم خارج قطر.",
        "لا نستخدم أدوات الإعلانات أو التتبع عبر وسائل التواصل الاجتماعي، وتُحمَّل الخطوط من موقعنا نفسه. ويمكنك رفض ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك، أو تثبيت إضافة إلغاء الاشتراك من Google على tools.google.com/dlpage/gaoptout، ويعمل الموقع بالطريقة نفسها من دونها.",
      ],
    },
    {
      id: "how-we-use",
      h: "كيف نستخدم بياناتك",
      list: [
        "للرد على طلبك وإعداد عرض السعر أو مستندات التأهيل المسبق التي تطلبها؛",
        "لمناقشة المشروع وإدارته معك إذا تعاونّا فيه؛",
        "للاحتفاظ بسجل لمراسلاتنا التجارية والوفاء بالتزاماتنا القانونية؛",
        "لحماية الموقع من إساءة الاستخدام، مثل حجب الرسائل المزعجة الآلية.",
      ],
      after: ["لا نبيع بياناتك الشخصية، ولا نستخدمها في اتخاذ قرارات آلية."],
    },
    {
      id: "sharing",
      h: "الجهات التي نشارك البيانات معها",
      p: ["يطّلع على طلبك أعضاء فريق القطرية الكندية الذين يحتاجون إليه للرد عليك. ولا نشارك البيانات الشخصية مع غيرهم إلا عند الضرورة:"],
      list: [
        "مزودو الخدمات الذين يستضيفون هذا الموقع أو يقيسون استخدامه (Google Analytics) أو يفحصون الطلبات لاستبعاد الرسائل المزعجة أو يتولون إيصال بريدنا الإلكتروني، ولا يجوز لهم استخدامها إلا لتقديم تلك الخدمة لنا؛",
        "الجهات الحكومية أو المحاكم، عندما يُلزمنا القانون بذلك.",
      ],
      after: [
        "قد يحفظ بعض هؤلاء المزودين البيانات على خوادم خارج قطر، وفي هذه الحالة نتخذ الإجراءات التي تُبقي بياناتك محمية بالمستوى الذي تصفه هذه السياسة.",
      ],
    },
    {
      id: "retention",
      h: "مدة الاحتفاظ بالبيانات",
      p: [
        "نحتفظ ببيانات الطلب طوال المدة التي نحتاجها للرد عليك، وفي حال تعاونّا، طوال مدة المشروع والمدة التي يُلزمنا القانون فيها بالاحتفاظ بالسجلات التجارية. وبعد ذلك نحذفها أو نجعلها مجهولة الهوية.",
      ],
    },
    {
      id: "security",
      h: "كيف نحمي بياناتك",
      p: [
        "يُعرض الموقع عبر اتصال مشفّر (HTTPS)، ويقتصر الاطلاع على الطلبات على الموظفين الذين يتولون معالجتها، ونراجع إجراءات الحماية كلما تغيّر الموقع. ولا توجد وسيلة لإرسال البيانات عبر الإنترنت آمنة تمامًا، لذا نرجو عدم إرسال معلومات حساسة مثل وثائق الهوية عبر النموذج.",
      ],
    },
    {
      id: "your-rights",
      h: "حقوقك",
      p: ["يحق لك وفق القانون القطري أن تطلب منا:"],
      list: [
        "إبلاغك بما إذا كنا نحتفظ ببيانات شخصية عنك، وتزويدك بنسخة منها؛",
        "تصحيح البيانات الشخصية غير الدقيقة أو غير المكتملة؛",
        "حذف بياناتك الشخصية أو التوقف عن معالجتها إذا لم يعد هناك سبب مشروع للاحتفاظ بها؛",
        "سحب موافقتك في الحالات التي نعتمد فيها عليها.",
      ],
      after: ["لتقديم طلب، استخدم بيانات التواصل أدناه. وسنرد خلال مدة معقولة، وقد نطلب منك تأكيد هويتك أولًا."],
    },
    {
      id: "children",
      h: "الأطفال",
      p: ["هذا الموقع موجّه إلى الشركات والجهات العامة، وليس موجّهًا إلى الأطفال، ولا نجمع بياناتهم الشخصية عن علم."],
    },
    {
      id: "changes",
      h: "التعديلات على هذه السياسة",
      p: ["قد نحدّث هذه السياسة عند تغيّر موقعنا أو القانون، ويبيّن التاريخ في أعلى الصفحة موعد آخر تحديث."],
    },
    {
      id: "contact",
      h: "تواصل معنا",
      p: [
        "لأي استفسار بشأن هذه السياسة أو بياناتك الشخصية، اتصل بنا على الرقم ⁦+974 5569 9002⁩، أو راسلنا على ⁦info@qatarcanadian.com⁩، أو أرسل رسالة عبر صفحة التواصل، مع اختيار أي نوع من أنواع الطلبات وذكر كلمة «الخصوصية» في رسالتك.",
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms of use",
  intro:
    "These terms apply to your use of the Qatar Canadian Co. website. By using the website you accept them. If you do not agree with them, please do not use the website.",
  sections: [
    {
      id: "about",
      h: "About this website",
      p: [
        "This website is operated by Qatar Canadian Co., a landscape engineering and contracting company based in Doha, State of Qatar. It presents our services, farms and completed projects and lets you send us an enquiry.",
      ],
    },
    {
      id: "information",
      h: "Information on the website",
      p: [
        "We take care to keep the information on this website accurate. Project details and figures come from our own records and portfolio. Some images are design renders and are labelled as such.",
        "The content is general information about our company. It is not an offer, a quotation or professional advice for a specific site. Prices, scope and programme are agreed only in a written quotation or a signed contract, and those documents prevail over anything on this website.",
      ],
    },
    {
      id: "ip",
      h: "Intellectual property",
      p: [
        "The text, photographs, logo and design of this website belong to Qatar Canadian Co. or are used with permission. You may view and print pages for your own reference, for example to evaluate us as a contractor. You may not copy, republish or use them commercially without our written permission.",
        "Client and partner logos are the trademarks of their owners. We show them only to identify organisations we have worked for or with, and showing them does not mean they endorse this website.",
      ],
    },
    {
      id: "use",
      h: "Acceptable use",
      p: ["When you use this website, you agree not to:"],
      list: [
        "send false, misleading or unlawful information through the enquiry form;",
        "try to gain unauthorised access to the website, its servers or data;",
        "introduce malware or interfere with the website’s operation, including by automated requests that overload it;",
        "use the website in any way that breaks the laws of the State of Qatar.",
      ],
    },
    {
      id: "links",
      h: "Links to other websites",
      p: ["Where this website links to other websites, we provide the links for convenience only. We do not control those websites and are not responsible for their content or practices."],
    },
    {
      id: "liability",
      h: "Limitation of liability",
      p: [
        "We provide this website “as is”. We do not guarantee that it will always be available or free of errors. To the extent permitted by law, Qatar Canadian Co. is not liable for any loss arising from use of the website or reliance on its content. Nothing in these terms limits a liability that the law does not allow us to limit.",
      ],
    },
    {
      id: "privacy",
      h: "Privacy",
      p: ["Our privacy policy explains how we handle the personal data you send through this website."],
    },
    {
      id: "law",
      h: "Governing law",
      p: ["These terms are governed by the laws of the State of Qatar, and the courts of the State of Qatar have jurisdiction over any dispute about them."],
    },
    {
      id: "changes",
      h: "Changes to these terms",
      p: ["We may update these terms from time to time. The date at the top of this page shows when they were last updated, and the version published here applies to your use of the website."],
    },
    {
      id: "contact",
      h: "Contact us",
      p: ["For questions about these terms, call us on +974 5569 9002, email info@qatarcanadian.com or use the contact page."],
    },
  ],
};

const termsAr: LegalDoc = {
  title: "شروط الاستخدام",
  intro:
    "تسري هذه الشروط على استخدامك موقع الشركة القطرية الكندية، ويُعد استخدامك للموقع قبولًا لها. وإذا كنت لا توافق عليها، فنرجو عدم استخدام الموقع.",
  sections: [
    {
      id: "about",
      h: "عن هذا الموقع",
      p: [
        "تدير هذا الموقعَ الشركةُ القطرية الكندية، وهي شركة هندسة ومقاولات تنسيق مواقع مقرها الدوحة، دولة قطر. ويعرض الموقع خدماتنا ومزارعنا ومشاريعنا المنجزة، ويتيح لك إرسال طلب إلينا.",
      ],
    },
    {
      id: "information",
      h: "المعلومات الواردة في الموقع",
      p: [
        "نحرص على دقة المعلومات الواردة في هذا الموقع. وتستند تفاصيل المشاريع وأرقامها إلى سجلاتنا وملف أعمالنا، وبعض الصور تصورات تصميمية وقد أشرنا إليها بذلك.",
        "المحتوى معلومات عامة عن شركتنا، وليس عرضًا أو عرض سعر أو استشارة مهنية لموقع بعينه. ولا يُتفق على الأسعار ونطاق العمل والجدول الزمني إلا في عرض سعر مكتوب أو عقد موقّع، وتكون لهذه المستندات الأولوية على أي محتوى في هذا الموقع.",
      ],
    },
    {
      id: "ip",
      h: "الملكية الفكرية",
      p: [
        "النصوص والصور والشعار وتصميم هذا الموقع مملوكة للشركة القطرية الكندية أو مستخدمة بإذن من أصحابها. ويجوز لك عرض الصفحات وطباعتها لاستخدامك الخاص، كأن تقيّم شركتنا بصفتها مقاولًا، ولا يجوز نسخها أو إعادة نشرها أو استخدامها تجاريًا دون إذن كتابي منا.",
        "شعارات العملاء والشركاء علامات تجارية مملوكة لأصحابها، ونعرضها فقط للتعريف بالجهات التي عملنا لها أو معها، ولا يعني عرضها أنها تؤيد هذا الموقع.",
      ],
    },
    {
      id: "use",
      h: "الاستخدام المقبول",
      p: ["عند استخدامك هذا الموقع، فإنك توافق على ألا:"],
      list: [
        "ترسل معلومات كاذبة أو مضللة أو مخالفة للقانون عبر نموذج الطلب؛",
        "تحاول الوصول غير المصرح به إلى الموقع أو خوادمه أو بياناته؛",
        "تُدخل برمجيات خبيثة أو تعطّل عمل الموقع، بما في ذلك إرسال طلبات آلية تُثقل عليه؛",
        "تستخدم الموقع بأي طريقة تخالف قوانين دولة قطر.",
      ],
    },
    {
      id: "links",
      h: "الروابط إلى مواقع أخرى",
      p: ["إذا تضمّن هذا الموقع روابط إلى مواقع أخرى، فهي للتيسير فقط. ولا نتحكم في تلك المواقع، ولسنا مسؤولين عن محتواها أو ممارساتها."],
    },
    {
      id: "liability",
      h: "حدود المسؤولية",
      p: [
        "نقدّم هذا الموقع «كما هو»، ولا نضمن أن يكون متاحًا دائمًا أو خاليًا من الأخطاء. وفي الحدود التي يسمح بها القانون، لا تتحمل الشركة القطرية الكندية المسؤولية عن أي خسارة تنشأ عن استخدام الموقع أو الاعتماد على محتواه. ولا يحدّ أي بند في هذه الشروط من مسؤولية لا يجيز القانون الحدّ منها.",
      ],
    },
    {
      id: "privacy",
      h: "الخصوصية",
      p: ["توضح سياسة الخصوصية كيف نتعامل مع البيانات الشخصية التي ترسلها عبر هذا الموقع."],
    },
    {
      id: "law",
      h: "القانون الواجب التطبيق",
      p: ["تخضع هذه الشروط لقوانين دولة قطر، وتختص محاكم دولة قطر بالنظر في أي نزاع يتعلق بها."],
    },
    {
      id: "changes",
      h: "التعديلات على هذه الشروط",
      p: ["قد نحدّث هذه الشروط من وقت لآخر، ويبيّن التاريخ في أعلى الصفحة موعد آخر تحديث، وتسري على استخدامك للموقع النسخة المنشورة هنا."],
    },
    {
      id: "contact",
      h: "تواصل معنا",
      p: ["للاستفسار عن هذه الشروط، اتصل بنا على الرقم ⁦+974 5569 9002⁩، أو راسلنا على ⁦info@qatarcanadian.com⁩، أو استخدم صفحة التواصل."],
    },
  ],
};

export const legal = {
  en: { privacy: privacyEn, terms: termsEn },
  ar: { privacy: privacyAr, terms: termsAr },
};

export const legalDoc = (lang: string, doc: "privacy" | "terms") => (lang === "ar" ? legal.ar : legal.en)[doc];
