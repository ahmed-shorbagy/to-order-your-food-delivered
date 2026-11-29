import { LegalPage, type LegalText } from '@/components/LegalPage';

const ar: LegalText = {
  title: 'شروط الاستخدام',
  updated: 'آخر تحديث: 29 نوفمبر 2026',
  intro: 'باستخدامك تطبيق "تو أوردر" أو موقعه فإنك توافق على هذه الشروط. يُرجى قراءتها مع سياسة الخصوصية وسياسة الاسترداد والإلغاء.',
  sections: [
    {
      heading: 'الخدمة',
      body: [
        '"تو أوردر" منصة تربطك بالمطاعم والمتاجر والصيدليات في المناطق التي نخدمها (حالياً الشروق، القاهرة)، ويوصّل طلبك مندوبو "تو أوردر" أو المتجر نفسه، أو تستلمه بنفسك من المتجر. المتجر هو المسؤول عن تحضير المنتجات وجودتها.',
      ],
    },
    {
      heading: 'حسابك',
      body: [
        [
          'يجب أن تكون بياناتك صحيحة، وأن يكون رقم هاتفك رقمك ليتواصل معك المندوب.',
          'أنت مسؤول عن الحفاظ على سرية دخولك، وعن الطلبات التي تتم من حسابك.',
          'يمكنك حذف حسابك في أي وقت من صفحة الحساب.',
        ],
      ],
    },
    {
      heading: 'الطلبات والأسعار',
      body: [
        [
          'يحدد كل متجر أسعار منتجاته. تظهر رسوم التوصيل وأي رسوم أخرى والخصومات قبل تأكيد الطلب، وما تراه عند التأكيد هو ما تدفعه.',
          'قد يرفض المتجر الطلب أو يعتذر عن منتج غير متوفر؛ عندها نبلغك فوراً ولا تدفع ثمن ما لم يصلك.',
          'أوقات التوصيل تقديرية وقد تتأثر بالزحام أو الطقس.',
        ],
      ],
    },
    {
      heading: 'الدفع',
      body: ['الدفع حالياً نقداً عند الاستلام أو عند الاستلام من المتجر. سنضيف طرق دفع أخرى لاحقاً ونوضّح شروطها في حينه.'],
    },
    {
      heading: 'الإلغاء والاسترداد',
      body: ['تشرح "سياسة الاسترداد والإلغاء" متى يمكنك إلغاء الطلب وكيف نعالج المشكلات والمبالغ المستردة.'],
    },
    {
      heading: 'منتجات الصيدلية',
      body: ['تصرف الصيدلية الأدوية وفق القانون المصري ومسؤوليتها المهنية، وقد تطلب روشتة سارية. صورة الروشتة التي ترسلها تراها الصيدلية لهذا الطلب فقط.'],
    },
    {
      heading: 'الاستخدام المقبول',
      body: [
        [
          'لا تقدّم طلبات وهمية ولا تسيء معاملة المندوبين أو فريق المتاجر.',
          'لا تحاول الوصول إلى بيانات أو أنظمة لا تخصك.',
          'قد نوقف الدفع عند الاستلام أو نعلّق الحساب عند تكرار رفض الطلبات أو إساءة الاستخدام، مع إبلاغك بالسبب.',
        ],
      ],
    },
    {
      heading: 'المسؤولية',
      body: ['نبذل جهدنا لتكون الخدمة متاحة ودقيقة، لكنها تُقدَّم "كما هي". في حدود ما يسمح به القانون، لا نتحمل الأضرار غير المباشرة، وتقتصر مسؤوليتنا عن أي طلب على قيمة ذلك الطلب.'],
    },
    {
      heading: 'القانون والتواصل',
      body: ['تخضع هذه الشروط لقوانين جمهورية مصر العربية. لأي سؤال أو شكوى: toorderegy@gmail.com أو خدمة العملاء داخل التطبيق. قد نحدّث هذه الشروط ونبلغك بالتغييرات المهمة داخل التطبيق.'],
    },
  ],
};

const en: LegalText = {
  title: 'Terms of Use',
  updated: 'Last updated: 29 November 2026',
  intro: 'By using the To Order app or website you agree to these terms. Please read them together with our Privacy Policy and our Refund and Cancellation Policy.',
  sections: [
    {
      heading: 'The service',
      body: [
        'To Order connects you with restaurants, stores and pharmacies in the areas we serve (currently El Shorouk, Cairo). Your order is delivered by To Order drivers or by the store itself, or you pick it up at the store. The store is responsible for preparing its products and for their quality.',
      ],
    },
    {
      heading: 'Your account',
      body: [
        [
          'Your details must be correct, and your mobile number must be yours so the driver can reach you.',
          'You are responsible for keeping your sign-in safe and for orders placed from your account.',
          'You can delete your account at any time from the Account page.',
        ],
      ],
    },
    {
      heading: 'Orders and prices',
      body: [
        [
          'Each store sets its own prices. Delivery fees, any other fees and discounts are shown before you confirm, and what you see when you confirm is what you pay.',
          'A store may decline an order or an item that is not available; we tell you at once and you do not pay for what you did not receive.',
          'Delivery times are estimates and can be affected by traffic or weather.',
        ],
      ],
    },
    {
      heading: 'Payment',
      body: ['For now you pay in cash on delivery, or at the store when you pick up. Other payment methods will come later, with their terms explained then.'],
    },
    {
      heading: 'Cancellations and refunds',
      body: ['Our Refund and Cancellation Policy explains when you can cancel and how we handle problems and refunds.'],
    },
    {
      heading: 'Pharmacy items',
      body: ['Pharmacies dispense medicines under Egyptian law and their professional responsibility, and may ask for a valid prescription. A prescription photo you send is seen by the pharmacy for that order only.'],
    },
    {
      heading: 'Acceptable use',
      body: [
        [
          'Do not place fake orders or mistreat drivers or store staff.',
          'Do not try to access data or systems that are not yours.',
          'We may switch off cash on delivery or suspend an account after repeated refused orders or abuse, and we tell you why.',
        ],
      ],
    },
    {
      heading: 'Liability',
      body: ['We work to keep the service available and accurate, but it is provided “as is”. To the extent the law allows, we are not liable for indirect damages, and our liability for any order is limited to the value of that order.'],
    },
    {
      heading: 'Law and contact',
      body: ['These terms are governed by the laws of the Arab Republic of Egypt. Questions or complaints: toorderegy@gmail.com or customer service in the app. We may update these terms and will tell you about important changes in the app.'],
    },
  ],
};

export default function TermsOfUse() {
  return (
    <LegalPage
      path="/terms"
      description="شروط استخدام تو أوردر - To Order terms of use."
      ar={ar}
      en={en}
    />
  );
}
