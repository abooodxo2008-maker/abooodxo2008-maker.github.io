const languageButton = document.querySelector('#language-button');

const translations = {
  ar: {
    pageTitle: 'مراقب التنزيل المحلي — النسخة العادية',
    brand: 'مراقب التنزيل المحلي',
    switchLabel: 'Switch to English',
    switchButton: 'English',
    guideButton: 'شرح التطبيق',
    availability: 'النسخة العادية متاحة الآن',
    eyebrow: 'الإصدار الجديد وصل',
    headlineFirst: 'النسخة العادية',
    headlineSecond: 'جاهزة للتحميل',
    description: 'النسخة العادية متاحة الآن. إصدار Pro قادم قريباً.',
    packageTitle: 'مراقب التنزيل المحلي',
    packageDescription: 'النسخة العادية · ملف ZIP للويندوز',
    downloadButton: 'Download',
    releaseNote: 'النسخة العادية جاهزة الآن — ونسخة Pro قريباً بإذن الله.',
    cardLabel: 'مراقب التنزيل المحلي',
    cardVersion: 'النسخة العادية',
    cardState: 'جاهزة',
    floatLabel: 'READY TO DOWNLOAD',
    footerNote: 'تحميل محلي مباشر · لا يحتاج تسجيل',
    footerBrand: 'مراقب التنزيل المحلي'
  },
  en: {
    pageTitle: 'Local Download Monitor — Standard Edition',
    brand: 'Local Download Monitor',
    switchLabel: 'التبديل إلى العربية',
    switchButton: 'العربية',
    guideButton: 'App guide',
    availability: 'Standard version available now',
    eyebrow: 'The new release is here',
    headlineFirst: 'Standard edition',
    headlineSecond: 'Ready to download',
    description: 'The standard version is available now. Pro edition coming soon.',
    packageTitle: 'Local Download Monitor',
    packageDescription: 'Standard edition · Windows ZIP package',
    downloadButton: 'Download',
    releaseNote: 'The standard edition is ready now — Pro is coming soon.',
    cardLabel: 'Local Download Monitor',
    cardVersion: 'Standard edition',
    cardState: 'Ready',
    floatLabel: 'READY TO DOWNLOAD',
    footerNote: 'Direct local download · No sign-up required',
    footerBrand: 'Local Download Monitor'
  }
};

function setLanguage(language) {
  const copy = translations[language];
  const isEnglish = language === 'en';

  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  document.title = copy.pageTitle;
  document.querySelector('#brand').setAttribute('aria-label', copy.brand);
  document.querySelector('#brand').href = `index.html?lang=${language}`;
  document.querySelector('#brand-name').textContent = copy.brand;
  document.querySelector('#language-button').textContent = copy.switchButton;
  document.querySelector('#language-button').setAttribute('aria-label', copy.switchLabel);
  document.querySelector('#download-button').href = `download.html?lang=${language}`;
  document.querySelector('#pro-button').href = `pro.html?lang=${language}`;
  document.querySelector('#guide-button').textContent = copy.guideButton;
  document.querySelector('#guide-button').href = `guide.html?lang=${language}`;
  document.querySelector('#availability').textContent = copy.availability;
  document.querySelector('#eyebrow').textContent = copy.eyebrow;
  document.querySelector('#headline-first').textContent = copy.headlineFirst;
  document.querySelector('#headline-second').textContent = copy.headlineSecond;
  document.querySelector('#description').textContent = copy.description;
  document.querySelector('#package-title').textContent = copy.packageTitle;
  document.querySelector('#package-description').textContent = copy.packageDescription;
  document.querySelector('#download-button').textContent = copy.downloadButton;
  document.querySelector('#release-note').textContent = copy.releaseNote;
  document.querySelector('#card-label').textContent = copy.cardLabel;
  document.querySelector('#card-version').textContent = copy.cardVersion;
  document.querySelector('#card-state').textContent = copy.cardState;
  document.querySelector('#float-label').textContent = copy.floatLabel;
  document.querySelector('#footer-note').textContent = copy.footerNote;
  document.querySelector('#footer-brand').firstChild.textContent = `${copy.footerBrand} `;
}

languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

if (new URLSearchParams(window.location.search).get('lang') === 'en') {
  setLanguage('en');
}
