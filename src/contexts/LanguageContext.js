import React, { createContext, useState, useEffect, useContext } from 'react';
import { StorageService } from '../services/StorageService';
import enTranslations from '../locales/en.json';
import teTranslations from '../locales/te.json';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState(enTranslations);

  useEffect(() => {
    loadLanguage();
  }, []);

  useEffect(() => {
    // Update translations when language changes
    setTranslations(language === 'en' ? enTranslations : teTranslations);
  }, [language]);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await StorageService.getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    }
  };

  const changeLanguage = async (lang) => {
    try {
      setLanguage(lang);
      await StorageService.saveLanguage(lang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const t = (key, params = {}) => {
    // Handle nested keys like "home.title" or "gratitude.saveEntry"
    const keys = key.split('.');
    let translation = translations;
    
    for (const k of keys) {
      if (translation && typeof translation === 'object' && k in translation) {
        translation = translation[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    // If translation is not a string, return the key
    if (typeof translation !== 'string') {
      return key;
    }
    
    // Replace parameters in translation
    Object.keys(params).forEach(param => {
      translation = translation.replace(`{{${param}}}`, params[param]);
    });
    
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

