const I18N = {
  en: {
    nfTitle: "Page not found | Maksim Aan",
    nfHeading: "This ice is being resurfaced",
    nfText: "The page you are looking for does not exist or has moved.",
    nfHome: "Back to home",
    privacyLink: "Privacy",
    privacyTitle: "Privacy Policy | Maksim Aan",
    back: "← Back",
    title: "Maksim Aan | Photographer & Content Creator",
    eyebrow: "Photographer | Content Creator",
    tagline: "Visual stories. Real moments. Timeless frames.",
    shopTitle: "Shop & Gallery",
    shopText: "Browse and purchase photos.",
    allGalleries: "All galleries",
    orderTitle: "Ordering Event Photography",
    orderText: "Choose an upcoming competition to order photos.",
    owcDate: "4–6 December 2026, Tallinn",
    otherEvent: "Other event? Email me",
    supportTitle: "Support My Work",
    supportText: "Help fund future photography projects.",
    thanks: "Thank you for visiting and supporting my work.",
  },
  et: {
    nfTitle: "Lehte ei leitud | Maksim Aan",
    nfHeading: "Siin hooldatakse praegu jääd",
    nfText: "Otsitud lehte ei ole olemas või see on teisaldatud.",
    nfHome: "Tagasi avalehele",
    privacyLink: "Privaatsus",
    privacyTitle: "Privaatsuspoliitika | Maksim Aan",
    back: "← Tagasi",
    title: "Maksim Aan | Fotograaf ja sisulooja",
    eyebrow: "Fotograaf | Sisulooja",
    tagline: "Visuaalsed lood. Ehtsad hetked. Ajatud kaadrid.",
    shopTitle: "Pood ja galerii",
    shopText: "Sirvi ja osta fotosid.",
    allGalleries: "Kõik galeriid",
    orderTitle: "Võistluste fotode tellimine",
    orderText: "Vali eelseisev võistlus, et fotosid tellida.",
    owcDate: "4.–6. detsember 2026, Tallinn",
    otherEvent: "Muu üritus? Kirjuta mulle",
    supportTitle: "Toeta minu tööd",
    supportText: "Aita rahastada tulevasi fotoprojekte.",
    thanks: "Aitäh külastamast ja minu töö toetamast.",
  },
  ru: {
    nfTitle: "Страница не найдена | Maksim Aan",
    nfHeading: "Здесь сейчас заливают лёд",
    nfText: "Страница не существует или была перемещена.",
    nfHome: "На главную",
    privacyLink: "Конфиденциальность",
    privacyTitle: "Политика конфиденциальности | Maksim Aan",
    back: "← Назад",
    title: "Максим Аан | Фотограф и автор контента",
    eyebrow: "Фотограф | Автор контента",
    tagline: "Визуальные истории. Настоящие моменты. Вечные кадры.",
    shopTitle: "Магазин и галерея",
    shopText: "Просматривайте и покупайте фото.",
    allGalleries: "Все галереи",
    orderTitle: "Заказ фотосъёмки соревнований",
    orderText: "Выберите предстоящее соревнование, чтобы заказать фото.",
    owcDate: "4–6 декабря 2026, Таллин",
    otherEvent: "Другое событие? Напишите мне",
    supportTitle: "Поддержать мою работу",
    supportText: "Помогите финансировать будущие фотопроекты.",
    thanks: "Спасибо за визит и поддержку моей работы.",
  },
};

function pickLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl && I18N[fromUrl]) return fromUrl;
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved && I18N[saved]) return saved;
  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  return I18N[browser] ? browser : "en";
}

function applyLang(lang) {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  const titleKey = document.body.dataset.titleKey || "title";
  document.title = dict[titleKey];
  document.querySelectorAll("[data-lang-block]").forEach((el) => {
    el.hidden = el.dataset.langBlock !== lang;
  });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}

  // Keep the canonical URL in step with an explicit ?lang= link (for search engines)
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && new URLSearchParams(location.search).has("lang")) {
    const url = new URL(canonical.href);
    url.search = "?lang=" + lang;
    canonical.href = url.toString();
  }
}

function hidePastEvents() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  document.querySelectorAll("[data-until]").forEach((el) => {
    const until = new Date(el.dataset.until + "T23:59:59");
    if (until < today) el.remove();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hidePastEvents();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("svg.rink").forEach((svg) => svg.pauseAnimations());
  }

  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  applyLang(pickLang());
});
