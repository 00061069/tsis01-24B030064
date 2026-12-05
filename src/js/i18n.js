const translations = {
  en: {
    title: "Khanbin Sim",
    meta_description: "Personal website of Khanbin Sim, KBTU student (Computer Engineering and Software).",
    nav_label: "Main", lang_label: "Language",
    nav_education: "Education", nav_subjects: "Subjects", nav_activities: "Activities",
    nav_projects: "Projects", nav_plans: "Plans", nav_contact: "Contact",
    intro_title: "Khanbin Sim",
    intro_text: "I am a 3rd-year student at KBTU, majoring in Computer Engineering and Software. I have been programming since 7th grade.",
    education_title: "Education",
    education_text: "KBTU, 3rd year. Major: Computer Engineering and Software (VTiPO).",
    subjects_title: "Subjects",
    subjects_text: "Current course: Software Engineering (TSIS #01).",
    activities_title: "Activities and interests",
    activities_text: "I play the piano, enjoy chess and the game OSU, and I love programming.",
    projects_title: "Projects",
    projects_text: "This website is a TSIS #01 project, built with the Bolt vibe-coding platform.",
    plans_title: "Plans",
    plans_text: "I plan to keep developing as a software engineer.",
    contact_title: "Contact",
    contact_text: "Professional profile on GitHub:",
    privacy_title: "Privacy",
    privacy_text: "This site does not publish phone numbers, home addresses, grades or documents.",
    footer_text: "TSIS #01, Software Engineering, KBTU."
  },
  ru: {
    title: "Ханбин Сим",
    meta_description: "Личный сайт Ханбина Сима, студента KBTU (Вычислительная техника и программное обеспечение).",
    nav_label: "Главное меню", lang_label: "Язык",
    nav_education: "Образование", nav_subjects: "Предметы", nav_activities: "Увлечения",
    nav_projects: "Проекты", nav_plans: "Планы", nav_contact: "Контакты",
    intro_title: "Ханбин Сим",
    intro_text: "Я студент 3 курса KBTU, специальность — Вычислительная техника и программное обеспечение. Программированием занимаюсь с 7 класса.",
    education_title: "Образование",
    education_text: "KBTU, 3 курс. Специальность: ВТиПО (Вычислительная техника и программное обеспечение).",
    subjects_title: "Предметы",
    subjects_text: "Текущий курс: Программная инженерия (TSIS #01).",
    activities_title: "Увлечения и интересы",
    activities_text: "Играю на пианино, люблю шахматы и игру OSU, а также программирование.",
    projects_title: "Проекты",
    projects_text: "Этот сайт — проект TSIS #01, создан на vibe-coding платформе Bolt.",
    plans_title: "Планы",
    plans_text: "Планирую развиваться как программный инженер.",
    contact_title: "Контакты",
    contact_text: "Профессиональный профиль на GitHub:",
    privacy_title: "Конфиденциальность",
    privacy_text: "На этом сайте не публикуются телефон, домашний адрес, оценки и документы.",
    footer_text: "TSIS #01, программная инженерия, KBTU."
  },
  kk: {
    title: "Ханбин Сим",
    meta_description: "Ханбин Симнің жеке сайты, KBTU студенті (Есептеу техникасы және бағдарламалық қамтамасыз ету).",
    nav_label: "Негізгі мәзір", lang_label: "Тіл",
    nav_education: "Білім", nav_subjects: "Пәндер", nav_activities: "Қызығушылық",
    nav_projects: "Жобалар", nav_plans: "Жоспарлар", nav_contact: "Байланыс",
    intro_title: "Ханбин Сим",
    intro_text: "Мен KBTU университетінің 3-курс студентімін, мамандығым — Есептеу техникасы және бағдарламалық қамтамасыз ету. 7-сыныптан бастап бағдарламалаумен айналысамын.",
    education_title: "Білім",
    education_text: "KBTU, 3-курс. Мамандығы: Есептеу техникасы және бағдарламалық қамтамасыз ету (ВТиПО).",
    subjects_title: "Пәндер",
    subjects_text: "Қазіргі курс: Бағдарламалық инженерия (TSIS #01).",
    activities_title: "Қызығушылық пен белсенділік",
    activities_text: "Пианинода ойнаймын, шахматты және OSU ойынын ұнатамын, бағдарламалауды жақсы көремін.",
    projects_title: "Жобалар",
    projects_text: "Бұл сайт — TSIS #01 жобасы, Bolt vibe-coding платформасында жасалған.",
    plans_title: "Жоспарлар",
    plans_text: "Бағдарламалық инженер ретінде дамуды жалғастыруды жоспарлаймын.",
    contact_title: "Байланыс",
    contact_text: "GitHub-тағы кәсіби профиль:",
    privacy_title: "Құпиялылық",
    privacy_text: "Бұл сайтта телефон нөмірі, үй мекенжайы, бағалар мен құжаттар жарияланбайды.",
    footer_text: "TSIS #01, бағдарламалық инженерия, KBTU."
  }
};

function getSavedLanguage() {
  try {
    return localStorage.getItem("lang");
  } catch (e) {
    return null;
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // Storage blocked: the choice applies for this page view only.
  }
}

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang;
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", dict[el.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    el.setAttribute("content", dict[el.dataset.i18nContent]);
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  saveLanguage(lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage(getSavedLanguage() || "en");
