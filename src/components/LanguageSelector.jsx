// Componente selector de idioma
import React from 'react';
import { useTranslation } from '../i18n/useTranslation.jsx';

const LanguageSelector = ({ 
  position = 'fixed', // 'fixed', 'relative', 'inline'
  size = 'normal', // 'small', 'normal', 'large'
  showText = true, // mostrar texto del idioma o solo bandera
  showLabel = false, // mostrar etiqueta descriptiva
  className = '' 
}) => {
  const { currentLanguage, changeLanguage, languages, availableLanguages, t } = useTranslation();

  const baseStyles = {
    fixed: 'fixed top-4 right-4 z-50',
    relative: 'relative',
    inline: 'inline-block'
  };

  const sizeStyles = {
    small: 'text-xs',
    normal: 'text-sm', 
    large: 'text-base'
  };

  return (
    <div className={`${baseStyles[position]} ${className}`}>
      {showLabel && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t ? t('config.language.title') : 'Idioma'}
        </label>
      )}
      <div className="relative group">
        {/* Botón actual */}
        <button className={`
          bg-white border border-gray-300 rounded-lg px-3 py-2 
          hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500
          flex items-center gap-2 shadow-sm transition-all duration-200 w-full justify-between
          ${sizeStyles[size]}
        `}>
          <div className="flex items-center gap-2">
            <span className="text-lg">{languages[currentLanguage].flag}</span>
            {showText && (
              <span className="font-medium text-gray-700">
                {languages[currentLanguage].name}
              </span>
            )}
          </div>
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown */}
        <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
          <div className="py-1">
            {availableLanguages.map((langCode) => (
              <button
                key={langCode}
                onClick={() => changeLanguage(langCode)}
                className={`
                  w-full px-4 py-2 text-left hover:bg-gray-50 
                  flex items-center gap-3 transition-colors duration-150
                  ${sizeStyles[size]}
                  ${currentLanguage === langCode ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}
                `}
              >
                <span className="text-lg">{languages[langCode].flag}</span>
                <span className="font-medium">{languages[langCode].name}</span>
                {currentLanguage === langCode && (
                  <span className="ml-auto text-blue-500">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;