const language = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ar';
const page = document.body.dataset.page;

const translations = {
  ar: {
    brand: 'مراقب التنزيل المحلي',
    navLabel: 'التنقل بين الصفحات',
    home: 'الرئيسية',
    downloadLink: 'Download',
    proLink: 'Pro',
    guideLink: 'شرح التطبيق',
    download: {
      title: 'تنزيل مراقب التنزيل المحلي',
      eyebrow: 'اختر النسخة التي تريدها',
      heading: 'اختر لغة التطبيق',
      description: 'تتوفر نسختان من مراقب التنزيل المحلي للويندوز: العربية والإنجليزية.',
      actionArabic: 'تنزيل النسخة العربية',
      actionEnglish: 'تنزيل النسخة الإنجليزية',
      footer: 'تحميل محلي مباشر · لا يحتاج تسجيل'
    },
    pro: {
      title: 'مراقب التنزيل المحلي Pro',
      eyebrow: 'إصدار Pro',
      heading: 'قريباً',
      description: 'نعمل على تجهيز نسخة Pro من مراقب التنزيل المحلي. ستتوفر تفاصيلها عند الإطلاق.',
      footer: 'مراقب التنزيل المحلي'
    },
    guide: {
      title: 'شرح استخدام مراقب التنزيل المحلي',
      eyebrow: 'شرح خطوة بخطوة',
      heading: 'طريقة استخدام التطبيق',
      description: 'اتبع الخطوات التالية لمراقبة تقدم الملف ومعرفة السرعة والوقت المتبقي.',
      animationHeading: 'شرح متحرك',
      animationNote: 'محاكاة توضيحية للخطوات، وليست متابعة تنزيل حقيقية.',
      imageAlt: 'واجهة مراقب التنزيل المحلي: اختيار الملفات وشريط التقدم والسرعة والوقت المتبقي',
      imageCaption: 'واجهة مراقب التنزيل المحلي',
      stepsHeading: 'الخطوات',
      stepOneTitle: 'اختر الملف',
      stepOneDescription: 'اضغط «تحديد الملفات» واختر الملف أو الملفات التي تريد متابعتها.',
      stepTwoTitle: 'تابع التقدم',
      stepTwoDescription: 'يعرض شريط التقدم حالة الملف أثناء المتابعة.',
      stepThreeTitle: 'راجع السرعة والوقت',
      stepThreeDescription: 'راقب «السرعة» لمعرفة السرعة و«الوقت المتبقي» لتقدير الزمن المتبقي.',
      stepFourTitle: 'أوقف المتابعة عند الحاجة',
      stepFourDescription: 'اضغط «إيقاف المراقبة» لإيقاف المتابعة داخل التطبيق.',
      footer: 'دليل استخدام التطبيق'
    }
  },
  en: {
    brand: 'Local Download Monitor',
    navLabel: 'Page navigation',
    home: 'Home',
    downloadLink: 'Download',
    proLink: 'Pro',
    guideLink: 'App guide',
    download: {
      title: 'Download Local Download Monitor',
      eyebrow: 'Choose the version you want',
      heading: 'Choose the app language',
      description: 'Local Download Monitor for Windows is available in Arabic and English.',
      actionArabic: 'Download Arabic version',
      actionEnglish: 'Download English version',
      footer: 'Direct local download · No sign-up required'
    },
    pro: {
      title: 'Local Download Monitor Pro',
      eyebrow: 'Pro edition',
      heading: 'Coming soon',
      description: 'We are preparing the Pro edition of Local Download Monitor. More details will be available at launch.',
      footer: 'Local Download Monitor'
    },
    guide: {
      title: 'Using Local Download Monitor',
      eyebrow: 'Step-by-step guide',
      heading: 'How to use the app',
      description: 'Follow these steps to monitor file progress, speed, and estimated time remaining.',
      animationHeading: 'Animated walkthrough',
      animationNote: 'This is an illustrative demo, not a real monitored download.',
      imageAlt: 'Local Download Monitor interface showing file selection, progress, speed, and time remaining',
      imageCaption: 'Local Download Monitor interface',
      stepsHeading: 'Steps',
      stepOneTitle: 'Choose a file',
      stepOneDescription: 'Select Choose files, then choose the file or files you want to monitor.',
      stepTwoTitle: 'Watch progress',
      stepTwoDescription: 'The progress bar shows the file status while it is being monitored.',
      stepThreeTitle: 'Check speed and time',
      stepThreeDescription: 'Use Speed to see the current speed and Time remaining for the estimate.',
      stepFourTitle: 'Stop monitoring when needed',
      stepFourDescription: 'Select Stop monitoring to stop tracking in the app.',
      footer: 'App guide'
    }
  }
};

const copy = translations[language];
const content = copy[page];

document.documentElement.lang = language;
document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl';
document.title = content.title;
document.querySelector('#brand-name').textContent = copy.brand;
document.querySelector('#brand').setAttribute('aria-label', copy.brand);
document.querySelector('#brand').href = `index.html?lang=${language}`;
document.querySelector('.page-nav').setAttribute('aria-label', copy.navLabel);
document.querySelector('#nav-home').textContent = copy.home;
document.querySelector('#nav-home').href = `index.html?lang=${language}`;
document.querySelector('#nav-download').textContent = copy.downloadLink;
document.querySelector('#nav-download').href = `download.html?lang=${language}`;
document.querySelector('#nav-pro').textContent = copy.proLink;
document.querySelector('#nav-pro').href = `pro.html?lang=${language}`;
document.querySelector('#nav-guide').textContent = copy.guideLink;
document.querySelector('#nav-guide').href = `guide.html?lang=${language}`;
document.querySelector(`#nav-${page}`).setAttribute('aria-current', 'page');
document.querySelector('#page-eyebrow').textContent = content.eyebrow;
document.querySelector('#page-heading').textContent = content.heading;
document.querySelector('#page-description').textContent = content.description;
document.querySelector('#footer-note').textContent = content.footer;
document.querySelector('#footer-brand').firstChild.textContent = `${copy.brand} `;

if (page === 'download') {
  document.querySelector('#download-ar').textContent = content.actionArabic;
  document.querySelector('#download-en').textContent = content.actionEnglish;
}

if (page === 'guide') {
  document.querySelector('#animation-demo-heading').textContent = content.animationHeading;
  document.querySelector('#animation-demo-note').textContent = content.animationNote;
  document.querySelector('#guide-image').src = language === 'ar' ? 'assets/app-tutorial-ar.png' : 'assets/app-tutorial.png';
  document.querySelector('#guide-image').alt = content.imageAlt;
  document.querySelector('#guide-caption').textContent = content.imageCaption;
  document.querySelector('#guide-steps-heading').textContent = content.stepsHeading;
  document.querySelector('#step-one-title').textContent = content.stepOneTitle;
  document.querySelector('#step-one-description').textContent = content.stepOneDescription;
  document.querySelector('#step-two-title').textContent = content.stepTwoTitle;
  document.querySelector('#step-two-description').textContent = content.stepTwoDescription;
  document.querySelector('#step-three-title').textContent = content.stepThreeTitle;
  document.querySelector('#step-three-description').textContent = content.stepThreeDescription;
  document.querySelector('#step-four-title').textContent = content.stepFourTitle;
  document.querySelector('#step-four-description').textContent = content.stepFourDescription;
}
