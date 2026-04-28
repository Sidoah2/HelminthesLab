import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      registry: "Registry",
      diagnosis: "Diagnosis",
      analytics: "Analytics",
      comparison: "Comparison",
      settings: "Settings",
      bibliography: "Bibliography"
    },
    hero: {
      badge: "SCIENTIFIC_PROTOTYPE",
      subtitle: "Veterinary Helminthology System.",
      description: "Deploying high-resolution diagnostic clusters for unified livestock management and pathological tracking.",
      auth: "Auth: Louhani Assia Alaa",
      cta_primary: "INFRASTRUCTURE",
      cta_secondary: "EXECUTE MODULE"
    },
    about: {
      tag: "Scientific Foundation",
      title_1: "METHODOLOGY",
      title_2: "WITHOUT COMPROMISE.",
      desc_1: "HelminthesLab is a high-resolution veterinary research platform specialized in helminth identification, diagnosis, and pathological analysis.",
      desc_2: "Developed as an academic project by Louhani Assia Alaa, the system bridges the gap between field observation and formal taxonomy using standardized biological matrices.",
      stat_1: "Resolution Floor",
      stat_2: "Data Distribution"
    },
    settings: {
      title: "SYSTEM_SETTINGS",
      subtitle: "Configure platform parameters and localization nodes.",
      language: "Language Selection",
      lang_desc: "Select the primary interface language for the diagnostic terminal.",
      version: "Core Version",
      build: "Build_ID",
      status: "System Status",
      active: "ACTIVE",
      academic: "Academic Attribution",
      author: "Louhani Assia Alaa",
      institution: "Veterinary Research Institute"
    },
    footer: {
      mission: "HelminthesLab is a veterinary research platform focused on helminth identification, diagnosis, and pathological analysis. Dedicated to advancing clinical parasitology through high-fidelity datasets.",
      registry: "Registry Modules",
      academic: "Academic Network",
      copyright: "HELMINTHESLAB RESEARCH PLATFORM",
      attribution: "Academic Project Attribution: Louhani Assia Alaa"
    }
  },
  fr: {
    nav: {
      registry: "Registre",
      diagnosis: "Diagnostic",
      analytics: "Analytique",
      comparison: "Comparaison",
      settings: "Paramètres",
      bibliography: "Bibliographie"
    },
    hero: {
      badge: "PROTOTYPE_SCIENTIFIQUE",
      subtitle: "Système d'Helminthologie Vétérinaire.",
      description: "Déploiement de clusters de diagnostic haute résolution pour une gestion unifiée du bétail et un suivi pathologique.",
      auth: "Auteur : Louhani Assia Alaa",
      cta_primary: "INFRASTRUCTURE",
      cta_secondary: "EXÉCUTER MODULE"
    },
    about: {
      tag: "Fondation Scientifique",
      title_1: "MÉTHODOLOGIE",
      title_2: "SANS COMPROMIS.",
      desc_1: "HelminthesLab est une plateforme de recherche vétérinaire haute résolution spécialisée dans l'identification, le diagnostic et l'analyse pathologique des helminthes.",
      desc_2: "Développé comme projet académique par Louhani Assia Alaa, le système comble le fossé entre l'observation sur le terrain et la taxonomie formelle en utilisant des matrices biologiques standardisées.",
      stat_1: "Seuil de Résolution",
      stat_2: "Distribution des Données"
    },
    settings: {
      title: "PARAMÈTRES_SYSTÈME",
      subtitle: "Configurer les paramètres de la plateforme et les nœuds de localisation.",
      language: "Sélection de la Langue",
      lang_desc: "Sélectionnez la langue principale de l'interface pour le terminal de diagnostic.",
      version: "Version du Cœur",
      build: "ID_Build",
      status: "État du Système",
      active: "ACTIF",
      academic: "Attribution Académique",
      author: "Louhani Assia Alaa",
      institution: "Institut de Recherche Vétérinaire"
    },
    footer: {
      mission: "HelminthesLab est une plateforme de recherche vétérinaire axée sur l'identification, le diagnostic et l'analyse pathologique des helminthes. Dédiée à l'avancement de la parasitologie clinique.",
      registry: "Modules de Registre",
      academic: "Réseau Académique",
      copyright: "PLATEFORME DE RECHERCHE HELMINTHESLAB",
      attribution: "Attribution du projet académique : Louhani Assia Alaa"
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('hl_lang') || 'en');

  useEffect(() => {
    localStorage.setItem('hl_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (path) => {
    const keys = path.split('.');
    let result = translations[lang];
    for (const key of keys) {
      if (result[key]) {
        result = result[key];
      } else {
        return path;
      }
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
