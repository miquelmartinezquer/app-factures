// Hook personalizado para manejar las traducciones
import { createContext, useContext, useState, useEffect } from 'react';
import { languages, defaultLanguage, availableLanguages } from './languages.js';

// Crear contexto para el idioma
const LanguageContext = createContext();

// Proveedor del contexto de idioma
export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(defaultLanguage);

  // Cargar idioma desde localStorage al inicializar
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && availableLanguages.includes(savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  // Función para cambiar idioma
  const changeLanguage = (languageCode) => {
    if (availableLanguages.includes(languageCode)) {
      setCurrentLanguage(languageCode);
      localStorage.setItem('preferredLanguage', languageCode);
    }
  };

  // Función para obtener traducción
  const getTranslation = (key) => {
    const keys = key.split('.');
    let translation = languages[currentLanguage].translations;

    for (const k of keys) {
      if (translation && translation[k]) {
        translation = translation[k];
      } else {
        // Si no encuentra la traducción, usar la del idioma por defecto
        translation = languages[defaultLanguage].translations;
        for (const fallbackKey of keys) {
          if (translation && translation[fallbackKey]) {
            translation = translation[fallbackKey];
          } else {
            return key; // Devolver la key si no se encuentra traducción
          }
        }
        break;
      }
    }

    return translation || key;
  };

  // Función abreviada para traducir
  const t = getTranslation;

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    getTranslation,
    languages,
    availableLanguages
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook para usar las traducciones
export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};

// Hook simplificado solo para obtener la función de traducción
export const useT = () => {
  const { t } = useTranslation();
  return t;
};