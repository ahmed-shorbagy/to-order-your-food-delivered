import { LegalPage, type LegalText } from '@/components/LegalPage';

// Matches the data inventory behind the Google Play "Data safety" and App Store
// "App Privacy" answers (to-order docs/plan/13-store-launch.md S7). Keep them in step.

const ar: LegalText = {
  title: 'سياسة الخصوصية',
  updated: 'آخر تحديث: 29 نوفمبر 2026',
  intro:
    'تشرح هذه السياسة البيانات التي يجمعها تطبيق "تو أوردر" وموقعه ولوحات الشركاء، ولماذا نجمعها، ومع من نشاركها، وكيف تتحكم فيها. نحن لا نبيع بياناتك ولا نعرض إعلانات من أطراف أخرى ولا نتتبعك عبر تطبيقات أو مواقع أخرى.',
  sections: [
    {
      heading: 'من نحن',
      body: ['"تو أوردر" منصة لطلب الطعام والبقالة والصيدلية وتوصيلها في القاهرة، مصر. للتواصل بخصوص الخصوصية: toorderegy@gmail.com.'],
    },
    {
      heading: 'البيانات التي نجمعها',
      body: [
        [
          'بيانات الحساب: الاسم والبريد الإلكتروني ورقم الهاتف المحمول، وكلمة المرور (مخزنة بشكل مشفّر ولا نستطيع رؤيتها).',
          'عند الدخول باستخدام Google أو Apple: نستلم اسمك وبريدك الإلكتروني ومعرّف حسابك لدى Google أو Apple فقط. مع ميزة "إخفاء بريدي" من Apple نستلم عنوان بريد بديلاً.',
          'عناوين التوصيل التي تحفظها، وموقعك الدقيق عند استخدام التطبيق فقط (لعرض المتاجر القريبة وتحديد العنوان على الخريطة). تطبيق العملاء لا يجمع موقعك في الخلفية.',
          'الطلبات: ما طلبته ومن أي متجر والأسعار والتقييمات والملاحظات.',
          'رسائل خدمة العملاء والصور التي ترسلها، مثل صورة الروشتة أو صورة مشكلة في الطلب.',
          'معرّف الجهاز للإشعارات، ولغة التطبيق، وسجلات تقنية تلزم لتشغيل الخدمة وحمايتها (مثل وقت الدخول وأخطاء الاتصال).',
          'تطبيق المناديب فقط: موقع المندوب أثناء ما يكون متصلاً لاستلام الطلبات وتوصيلها، ومستندات التحقق التي يقدّمها.',
        ],
      ],
    },
    {
      heading: 'لماذا نستخدمها',
      body: [
        [
          'لإنشاء حسابك وتسجيل دخولك.',
          'لتوصيل طلبك: يرى المتجر والمندوب اسمك ورقم هاتفك وعنوان التوصيل لإتمام الطلب فقط.',
          'لإرسال إشعارات عن حالة طلبك، ورسائل الخدمة المهمة.',
          'لخدمة العملاء وحل المشكلات واسترداد المبالغ.',
          'لحماية الخدمة من الاحتيال وإساءة الاستخدام، والالتزام بالقانون.',
        ],
      ],
    },
    {
      heading: 'مع من نشاركها',
      body: [
        'لا نبيع بياناتك ولا نؤجرها. نشاركها فقط مع:',
        [
          'المتجر الذي طلبت منه والمندوب الذي يوصّل طلبك، بالقدر اللازم للطلب.',
          'مزودي خدمات يعملون لحسابنا: Supabase (قاعدة البيانات وتسجيل الدخول، الاتحاد الأوروبي)، Cloudflare (تخزين الصور)، Google (الخرائط وإشعارات Firebase وتسجيل الدخول بـ Google)، Apple (تسجيل الدخول بـ Apple والإشعارات على iPhone)، و Resend (إرسال البريد).',
          'الجهات الرسمية إذا طلب القانون ذلك.',
        ],
      ],
    },
    {
      heading: 'مدة الاحتفاظ',
      body: [
        'نحتفظ ببيانات حسابك ما دام حسابك قائماً. عند حذف الحساب تُحذف بياناتك الشخصية فوراً (الاسم والبريد والهاتف والعناوين والمفضلة والإشعارات). تبقى سجلات الطلبات بدون بياناتك الشخصية لأغراض المحاسبة والضرائب كما يطلب القانون.',
      ],
    },
    {
      heading: 'حقوقك',
      body: [
        [
          'تعديل اسمك ورقم هاتفك وعناوينك من صفحة الحساب في أي وقت.',
          'طلب نسخة من بياناتك من الحساب ← نسخة من بياناتي.',
          'حذف حسابك من الحساب ← حذف الحساب، أو من صفحة "حذف الحساب" على موقعنا.',
          'إيقاف الإشعارات من إعدادات التطبيق أو الهاتف.',
          'رفض إذن الموقع؛ يمكنك عندها كتابة عنوانك يدوياً.',
        ],
      ],
    },
    {
      heading: 'الأمان',
      body: ['تنتقل البيانات مشفّرة (HTTPS)، ولا يرى كل شخص في فريقنا إلا ما يحتاجه لعمله، وتُسجَّل الإجراءات الحساسة مع اسم من قام بها.'],
    },
    {
      heading: 'الأطفال',
      body: ['الخدمة غير موجهة للأطفال دون 13 سنة، ولا نجمع بياناتهم عن قصد.'],
    },
    {
      heading: 'التغييرات',
      body: ['إذا غيّرنا هذه السياسة تغييراً مهماً سنبلغك داخل التطبيق قبل سريانه، ونحدّث التاريخ أعلى الصفحة.'],
    },
  ],
};

const en: LegalText = {
  title: 'Privacy Policy',
  updated: 'Last updated: 29 November 2026',
  intro:
    'This policy explains what data the To Order app, website and partner dashboards collect, why, who we share it with and how you control it. We do not sell your data, show third-party ads, or track you across other apps or websites.',
  sections: [
    {
      heading: 'Who we are',
      body: ['To Order is a food, grocery and pharmacy ordering and delivery service in Cairo, Egypt. Privacy contact: toorderegy@gmail.com.'],
    },
    {
      heading: 'Data we collect',
      body: [
        [
          'Account data: your name, email address and mobile number, and your password (stored hashed; we cannot see it).',
          'If you continue with Google or Apple: only your name, email address and your Google or Apple account id. With Apple’s “Hide My Email” we receive a relay address instead.',
          'Delivery addresses you save, and your precise location while you use the app only (to show nearby stores and set your address on the map). The customer app does not collect location in the background.',
          'Orders: what you ordered, from which store, prices, ratings and notes.',
          'Customer service messages and photos you send, such as a prescription or a problem with an order.',
          'A device token for notifications, your app language, and technical logs needed to run and protect the service (such as sign-in times and connection errors).',
          'Driver app only: the driver’s location while online to receive and deliver orders, and the verification documents they provide.',
        ],
      ],
    },
    {
      heading: 'How we use it',
      body: [
        [
          'To create your account and sign you in.',
          'To deliver your order: the store and the driver see your name, phone number and delivery address for that order only.',
          'To send notifications about your order and important service messages.',
          'For customer service, solving problems and refunds.',
          'To protect the service against fraud and abuse, and to comply with the law.',
        ],
      ],
    },
    {
      heading: 'Who we share it with',
      body: [
        'We never sell or rent your data. We share it only with:',
        [
          'The store you ordered from and the driver delivering your order, as far as the order needs.',
          'Service providers working for us: Supabase (database and sign-in, European Union), Cloudflare (image storage), Google (Maps, Firebase notifications, Google sign-in), Apple (Sign in with Apple, iPhone notifications) and Resend (email delivery).',
          'Authorities, when the law requires it.',
        ],
      ],
    },
    {
      heading: 'How long we keep it',
      body: [
        'We keep your account data while your account exists. When you delete your account, your personal data is removed at once (name, email, phone, addresses, favourites, notifications). Order records stay without your personal data, for accounting and tax as the law requires.',
      ],
    },
    {
      heading: 'Your choices and rights',
      body: [
        [
          'Edit your name, phone and addresses in Account at any time.',
          'Ask for a copy of your data in Account → A copy of my data.',
          'Delete your account in Account → Delete account, or from the “Delete account” page on our website.',
          'Turn notifications off in the app or phone settings.',
          'Refuse location access; you can then type your address instead.',
        ],
      ],
    },
    {
      heading: 'Security',
      body: ['Data travels encrypted (HTTPS), each team member sees only what their work needs, and sensitive actions are logged with who did them.'],
    },
    {
      heading: 'Children',
      body: ['The service is not directed to children under 13, and we do not knowingly collect their data.'],
    },
    {
      heading: 'Changes',
      body: ['If we change this policy in an important way, we will tell you in the app before it applies and update the date at the top.'],
    },
  ],
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy"
      description="سياسة الخصوصية لتو أوردر - To Order privacy policy: what data we collect, why, and how to delete your account."
      ar={ar}
      en={en}
    />
  );
}
