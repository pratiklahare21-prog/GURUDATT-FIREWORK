import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { languageOptions, translations } from './translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = window.localStorage.getItem('gurudatt-language')
    return translations[saved] ? saved : 'en'
  })

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (next) => {
    if (!translations[next]) return
    setLanguageState(next)
    window.localStorage.setItem('gurudatt-language', next)
    document.documentElement.lang = next
  }

  const value = useMemo(() => ({
    language,
    options: languageOptions,
    t: (key) => translations[language][key] ?? translations.en[key] ?? key,
    setLanguage,
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
