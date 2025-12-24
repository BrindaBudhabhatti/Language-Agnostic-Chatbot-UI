import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'english' | 'hindi' | 'marathi' | 'gujarati' | 'marwadi';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    // Initialize from localStorage or default to English
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('edubot-language');
      if (saved && ['english', 'hindi', 'marathi', 'gujarati', 'marwadi'].includes(saved)) {
        return saved as Language;
      }
    }
    return 'english';
  });

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    if (typeof window !== 'undefined') {
      localStorage.setItem('edubot-language', language);
    }
  };

  useEffect(() => {
    // Apply language-specific styles or data attributes if needed
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', currentLanguage);
    }
  }, [currentLanguage]);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Language content for common UI elements
export const commonTranslations = {
  english: {
    welcome: "Welcome",
    dashboard: "Dashboard",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    search: "Search",
    notFound: "Not found",
    error: "Error",
    success: "Success",
    warning: "Warning"
  },
  hindi: {
    welcome: "स्वागत",
    dashboard: "डैशबोर्ड",
    settings: "सेटिंग्स",
    profile: "प्रोफ़ाइल",
    logout: "लॉगआउट",
    loading: "लोड हो रहा है...",
    save: "सेव करें",
    cancel: "रद्द करें",
    edit: "संपादित करें",
    delete: "हटाएं",
    search: "खोजें",
    notFound: "नहीं मिला",
    error: "त्रुटि",
    success: "सफलता",
    warning: "चेतावनी"
  },
  marathi: {
    welcome: "स्वागत",
    dashboard: "डॅशबोर्ड",
    settings: "सेटिंग्स",
    profile: "प्रोफाइल",
    logout: "लॉगआउट",
    loading: "लोड होत आहे...",
    save: "सेव करा",
    cancel: "रद्द करा",
    edit: "संपादित करा",
    delete: "हटवा",
    search: "शोधा",
    notFound: "सापडले नाही",
    error: "त्रुटी",
    success: "यश",
    warning: "चेतावणी"
  },
  gujarati: {
    welcome: "સ્વાગત",
    dashboard: "ડેશબોર્ડ",
    settings: "સેટિંગ્સ",
    profile: "પ્રોફાઇલ",
    logout: "લૉગઆઉટ",
    loading: "લોડ થઈ રહ્યું છે...",
    save: "સેવ કરો",
    cancel: "રદ કરો",
    edit: "સંપાદિત કરો",
    delete: "ડિલીટ કરો",
    search: "શોધો",
    notFound: "મળ્યું નથી",
    error: "ભૂલ",
    success: "સફળતા",
    warning: "ચેતવણી"
  },
  marwadi: {
    welcome: "सुवागत",
    dashboard: "डैशबोर्ड",
    settings: "सेटिंग्स",
    profile: "प्रोफाइल",
    logout: "लॉगआउट",
    loading: "लोड हो रह्यो है...",
    save: "सेव करो",
    cancel: "रद्द करो",
    edit: "संपादित करो",
    delete: "हटाओ",
    search: "खोजो",
    notFound: "नहीं मिल्यो",
    error: "त्रुटि",
    success: "सफलता",
    warning: "चेतावनी"
  }
};