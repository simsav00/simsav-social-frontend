import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@assets/locales/en.json";
import id from "@assets/locales/id.json";
import tr from "@assets/locales/tr.json";
import my from "@assets/locales/my.json";
import EModEng from "@assets/locales/EModEng.json";

const resources = {
  en: { translation: en },
  id: { translation: id },
  tr: { translation: tr },
  my: { translation: my },
  EModEng: { translation: EModEng },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    returnObjects: true,
    lng: localStorage.getItem("lang") || "en",
    fallbackLng: "en",

    interpolation: {
      escapeValue: true,
    },
  });

export default i18n;
