import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        settings: "Settings",
        customizeExperience: "Customize your experience and preferences",
        appearance: "Appearance",
        account: "Account",
        privacySecurity: "Privacy & Security",
        preferences: "Preferences",
        themeMode: "Theme Mode",
        themeDesc: "Choose between light and dark mode",
        profileSettings: "Profile Settings",
        personalInfo: "Manage your personal information",
        privacy: "Privacy Settings",
        privacyDesc: "Control your data and privacy",
        security: "Security",
        securityDesc: "Password and authentication settings",
        language: "Language",
        languageDesc: "Select your preferred language",
        region: "Region",
        regionDesc: "Set your regional preferences",
        session: "Session",
        logout: "Logout",
        logoutDesc: "You will be logged out of your account",
      },
    },
    az: {
      translation: {
        settings: "Tənzimləmələr",
        customizeExperience: "Təcrübənizi və üstünlüklərinizi fərdiləşdirin",
        appearance: "Görünüş",
        account: "Hesab",
        privacySecurity: "Məxfilik və Təhlükəsizlik",
        preferences: "Üstünlüklər",
        themeMode: "Tema rejimi",
        themeDesc: "Açıq və qaranlıq rejim arasında seçim edin",
        profileSettings: "Profil Tənzimləmələri",
        personalInfo: "Şəxsi məlumatlarınızı idarə edin",
        privacy: "Məxfilik Tənzimləmələri",
        privacyDesc: "Məlumatlarınızı və məxfiliyinizi idarə edin",
        security: "Təhlükəsizlik",
        securityDesc: "Şifrə və autentifikasiya parametrləri",
        language: "Dil",
        languageDesc: "İstədiyiniz dili seçin",
        region: "Region",
        regionDesc: "Regional üstünlüklərinizi təyin edin",
        session: "Sessiya",
        logout: "Çıxış",
        logoutDesc: "Hesabınızdan çıxış ediləcək",
      },
    },
  },
  lng: localStorage.getItem("language") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
