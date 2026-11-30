import { LegalPage, type LegalText } from '@/components/LegalPage';

// Google Play asks for a web page where people can request account deletion without the
// app (13-store-launch S4). The app's own path is Account → Delete account.

const mail = 'mailto:toorderegy@gmail.com?subject=Delete%20my%20To%20Order%20account';

const ar: LegalText = {
  title: 'حذف حساب تو أوردر',
  updated: 'آخر تحديث: 30 نوفمبر 2026',
  intro: 'يمكنك حذف حسابك في "تو أوردر" وبياناتك الشخصية في أي وقت، من التطبيق مباشرة أو بطلب منا.',
  action: { label: 'اطلب حذف حسابي بالبريد', href: mail },
  sections: [
    {
      heading: 'من التطبيق (فوري)',
      body: [
        [
          'افتح تطبيق تو أوردر وسجّل الدخول.',
          'اذهب إلى الحساب ← حذف الحساب.',
          'أكّد أنه أنت بكلمة المرور، أو بتسجيل الدخول مرة أخرى بـ Google أو Apple إن كنت سجّلت بهما.',
          'يُحذف الحساب فوراً وتُسجَّل خروجك. لا يمكن الحذف أثناء وجود طلب جارٍ.',
        ],
      ],
    },
    {
      heading: 'بدون التطبيق',
      body: [
        'أرسل رسالة إلى toorderegy@gmail.com من البريد المسجّل في حسابك بعنوان "Delete my To Order account" واذكر رقم هاتفك المسجّل. نتحقق أنك صاحب الحساب ونحذفه خلال 7 أيام عمل كحد أقصى، ونرد عليك عند الانتهاء.',
      ],
    },
    {
      heading: 'حسابات الكباتن (تطبيق كابتن تو أوردر)',
      body: [
        'حسابات الكباتن ينشئها فريق تو أوردر. لحذف حساب كابتن أرسل رسالة إلى toorderegy@gmail.com من البريد المسجّل بعنوان "Delete my To Order driver account"، أو اطلب ذلك من مشرفك. نحذفه خلال 7 أيام عمل بعد تسوية أي نقدية معك، ونحذف معه بياناتك الشخصية ومستنداتك وصورك وسجل مواقعك. نحتفظ فقط بسجلات التوصيلات والمبالغ بدون بيانات شخصية لأغراض المحاسبة.',
      ],
    },
    {
      heading: 'ما الذي يُحذف',
      body: [
        [
          'اسمك وبريدك الإلكتروني ورقم هاتفك وطريقة الدخول (كلمة المرور أو ربط Google أو Apple).',
          'عناوينك المحفوظة والمفضلة وسلة المشتريات وتفضيلات الإشعارات وأجهزتك المسجّلة.',
        ],
      ],
    },
    {
      heading: 'ما الذي نحتفظ به',
      body: ['سجلات الطلبات السابقة (المنتجات والمبالغ والتواريخ) بدون أي بيانات شخصية، لأن القانون يلزمنا بها لأغراض المحاسبة والضرائب. لا يمكن ربطها بك بعد الحذف.'],
    },
  ],
};

const en: LegalText = {
  title: 'Delete your To Order account',
  updated: 'Last updated: 30 November 2026',
  intro: 'You can delete your To Order account and your personal data at any time, in the app or by asking us.',
  action: { label: 'Request deletion by email', href: mail },
  sections: [
    {
      heading: 'In the app (immediate)',
      body: [
        [
          'Open the To Order app and sign in.',
          'Go to Account → Delete account.',
          'Confirm it is you with your password, or by signing in again with Google or Apple if that is how you joined.',
          'The account is deleted at once and you are signed out. It cannot be deleted while an order is still running.',
        ],
      ],
    },
    {
      heading: 'Without the app',
      body: [
        'Email toorderegy@gmail.com from the email address on your account, with the subject “Delete my To Order account”, and include your registered phone number. We check that the account is yours, delete it within 7 working days at most, and reply when it is done.',
      ],
    },
    {
      heading: 'Driver accounts (To Order Driver app)',
      body: [
        'Driver accounts are created by the To Order team. To delete one, email toorderegy@gmail.com from the account’s email address with the subject “Delete my To Order driver account”, or ask your supervisor. We delete it within 7 working days once any cash you hold is settled, together with your personal details, documents, photos and location history. Only delivery and payment records are kept, without personal data, for accounting.',
      ],
    },
    {
      heading: 'What is deleted',
      body: [
        [
          'Your name, email address, phone number and sign-in method (password, or the Google or Apple link).',
          'Your saved addresses, favourites, cart, notification choices and registered devices.',
        ],
      ],
    },
    {
      heading: 'What we keep',
      body: ['Past order records (items, amounts and dates) without any personal data, because the law requires them for accounting and tax. They can no longer be linked to you.'],
    },
  ],
};

export default function DeleteAccount() {
  return (
    <LegalPage
      path="/delete-account"
      description="حذف حساب تو أوردر - How to delete your To Order account and data."
      ar={ar}
      en={en}
    />
  );
}
