"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'zh' | 'zh-TW' | 'fr' | 'de' | 'ja' | 'es' | 'pt' | 'nl' | 'ru' | 'ar' | 'it' | 'ko';

type Dictionary = {
    title: string;
    subtitle: string;
    placeholder: string;
    generate: string;
    download: string;
    share: string;
    oneMore: string;
    praiseCardTitle: string;
    loading: string;
    error: string;
    copySuccess: string;
    shareTitle: string;
    appTitle: string; // Dynamic Page Title
    label: string; // Native name of the language
};

const dictionaries: Record<Language, Dictionary> = {
    en: {
        label: "English",
        title: "Everything Has Cracks",
        subtitle: "That's how the light gets in.",
        placeholder: "e.g. Your routine, your joys and sorrows...",
        generate: "Generate",
        download: "Save Card",
        share: "Share",
        oneMore: "Praise One More Thing",
        praiseCardTitle: "PRAISER.AI",
        loading: "Thinking...",
        error: "Something went wrong.",
        copySuccess: "Praise copied to clipboard!",
        shareTitle: "Praiser.ai - Instant Praise",
        appTitle: "Praiser.ai - Instant Praise Generator"
    },
    zh: {
        label: "简体中文",
        title: "万物皆有裂痕",
        subtitle: "那是光照进来的地方。",
        placeholder: "例如：你的日常，你的喜怒哀乐...",
        generate: "生成夸夸",
        download: "保存卡片",
        share: "分享",
        oneMore: "再夸一个",
        praiseCardTitle: "PRAISER.AI",
        loading: "思考中...",
        error: "出错了，请检查配置。",
        copySuccess: "夸赞已复制到剪贴板！",
        shareTitle: "Praiser.ai - 夸夸生成器",
        appTitle: "Praiser.ai - 瞬间夸夸生成器"
    },
    'zh-TW': {
        label: "繁體中文",
        title: "萬物皆有裂痕",
        subtitle: "那是光照進來的地方。",
        placeholder: "例如：你的日常，你的喜怒哀樂...",
        generate: "生成誇誇",
        download: "保存卡片",
        share: "分享",
        oneMore: "再誇一個",
        praiseCardTitle: "PRAISER.AI",
        loading: "思考中...",
        error: "出錯了，請檢查配置。",
        copySuccess: "誇讚已複製到剪貼板！",
        shareTitle: "Praiser.ai - 誇誇生成器",
        appTitle: "Praiser.ai - 瞬間誇誇生成器"
    },
    fr: {
        label: "Français",
        title: "Trouver l'étincelle...",
        subtitle: "Tout mérite un mot gentil. Même votre café.",
        placeholder: "ex. Mon voisin bruyant, Un lundi pluvieux...",
        generate: "Générer",
        download: "Enregistrer",
        share: "Partager",
        oneMore: "Encore une fois",
        praiseCardTitle: "PRAISER.AI",
        loading: "Réflexion...",
        error: "Une erreur est survenue.",
        copySuccess: "Copié dans le presse-papier !",
        shareTitle: "Praiser.ai - Louanges Instantanées",
        appTitle: "Praiser.ai - Générateur de Louanges"
    },
    de: {
        label: "Deutsch",
        title: "Finde das Funkeln in...",
        subtitle: "Alles verdient ein nettes Wort. Auch dein Kaffee.",
        placeholder: "z.B. Mein lauter Nachbar, Ein regnerischer Montag...",
        generate: "Generieren",
        download: "Karte Speichern",
        share: "Teilen",
        oneMore: "Noch einmal",
        praiseCardTitle: "PRAISER.AI",
        loading: "Nachdenken...",
        error: "Etwas ist schief gelaufen.",
        copySuccess: "In die Zwischenablage kopiert!",
        shareTitle: "Praiser.ai - Sofortiges Lob",
        appTitle: "Praiser.ai - Sofortiger Lobgenerator"
    },
    ja: {
        label: "日本語",
        title: "輝きを見つけよう...",
        subtitle: "どんなものにも優しい言葉を。冷めたコーヒーでさえも。",
        placeholder: "例：うるさい隣人、雨の月曜日...",
        generate: "生成する",
        download: "保存",
        share: "共有",
        oneMore: "もう一度",
        praiseCardTitle: "PRAISER.AI",
        loading: "思考中...",
        error: "エラーが発生しました。",
        copySuccess: "クリップボードにコピーしました！",
        shareTitle: "Praiser.ai - 褒め言葉ジェネレーター",
        appTitle: "Praiser.ai - 褒め言葉ジェネレーター"
    },
    es: {
        label: "Español",
        title: "Encuentra la chispa en...",
        subtitle: "Todo merece una palabra amable. Incluso tu café.",
        placeholder: "ej. Mi vecino ruidoso, Un lunes lluvioso...",
        generate: "Generar",
        download: "Guardar",
        share: "Compartir",
        oneMore: "Uno más",
        praiseCardTitle: "PRAISER.AI",
        loading: "Pensando...",
        error: "Algo salió mal.",
        copySuccess: "¡Copiado al portapapeles!",
        shareTitle: "Praiser.ai - Elogios Instantáneos",
        appTitle: "Praiser.ai - Generador de Elogios"
    },
    pt: {
        label: "Português",
        title: "Encontre o brilho em...",
        subtitle: "Tudo merece uma palavra gentil. Até o seu café.",
        placeholder: "ex. Meu vizinho barulhento, Uma segunda chuvosa...",
        generate: "Gerar",
        download: "Salvar",
        share: "Partilhar",
        oneMore: "Mais um",
        praiseCardTitle: "PRAISER.AI",
        loading: "Pensando...",
        error: "Algo deu errado.",
        copySuccess: "Copiado para a área de transferência!",
        shareTitle: "Praiser.ai - Elogios Instantâneos",
        appTitle: "Praiser.ai - Gerador de Elogios"
    },
    nl: {
        label: "Nederlands",
        title: "Vind de sprankeling in...",
        subtitle: "Alles verdient een vriendelijk woord. Zelfs je koffie.",
        placeholder: "bijv. Mijn luidruchtige buurman, Een regenachtige maandag...",
        generate: "Genereren",
        download: "Opslaan",
        share: "Delen",
        oneMore: "Nog een keer",
        praiseCardTitle: "PRAISER.AI",
        loading: "Denken...",
        error: "Er is iets misgegaan.",
        copySuccess: "Gekopieerd naar klembord!",
        shareTitle: "Praiser.ai - Directe Lof",
        appTitle: "Praiser.ai - Lof Generator"
    },
    ru: {
        label: "Русский",
        title: "Найти искру в...",
        subtitle: "Все заслуживает доброго слова. Даже твой кофе.",
        placeholder: "напр., Шумный сосед, Дождливый понедельник...",
        generate: "Создать",
        download: "Сохранить",
        share: "Поделиться",
        oneMore: "Ещё раз",
        praiseCardTitle: "PRAISER.AI",
        loading: "Думаю...",
        error: "Что-то пошло не так.",
        copySuccess: "Скопировано в буфер обмена!",
        shareTitle: "Praiser.ai - Генератор Похвалы",
        appTitle: "Praiser.ai - Генератор Похвалы"
    },
    ar: {
        label: "العربية",
        title: "ابحث عن البريق في...",
        subtitle: "كل شيء يستحق كلمة طيبة. حتى قهوتك.",
        placeholder: "مثال: جاري المزعج، يوم ممطر...",
        generate: "إنشاء",
        download: "حفظ البطاقة",
        share: "مشاركة",
        oneMore: "واحدة أخرى",
        praiseCardTitle: "PRAISER.AI",
        loading: "جاري التفكير...",
        error: "حدث خطأ ما.",
        copySuccess: "تم النسخ إلى الحافظة!",
        shareTitle: "Praiser.ai - ثناء فوري",
        appTitle: "Praiser.ai - مولد الثناء"
    },
    it: {
        label: "Italiano",
        title: "Trova la scintilla in...",
        subtitle: "Tutto merita una parola gentile. Anche il tuo caffè.",
        placeholder: "es. Il mio vicino rumoroso, Un lunedì piovoso...",
        generate: "Generare",
        download: "Salva",
        share: "Condividi",
        oneMore: "Ancora uno",
        praiseCardTitle: "PRAISER.AI",
        loading: "Pensando...",
        error: "Qualcosa è andato storto.",
        copySuccess: "Copiato negli appunti!",
        shareTitle: "Praiser.ai - Lodi Istantanee",
        appTitle: "Praiser.ai - Generatore di Lodi"
    },
    ko: {
        label: "한국어",
        title: "반짝임을 찾아보세요...",
        subtitle: "모든 것은 칭찬받을 자격이 있습니다. 식은 커피조차도요.",
        placeholder: "예: 시끄러운 이웃, 비 오는 월요일...",
        generate: "칭찬하기",
        download: "저장하기",
        share: "공유하기",
        oneMore: "하나 더",
        praiseCardTitle: "PRAISER.AI",
        loading: "생각 중...",
        error: "문제가 발생했습니다.",
        copySuccess: "클립보드에 복사되었습니다!",
        shareTitle: "Praiser.ai - 즉석 칭찬 생성기",
        appTitle: "Praiser.ai - 자동 칭찬 생성기"
    }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Dictionary;
    availableLanguages: { code: Language; label: string }[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('zh');

    // Dynamic Title Update
    useEffect(() => {
        if (dictionaries[language]?.appTitle) {
            document.title = dictionaries[language].appTitle;
        }
    }, [language]);

    useEffect(() => {
        const browserLang = navigator.language.toLowerCase();
        // Check for exact match or partial match (e.g. 'fr-FR' -> 'fr')
        const detected = (Object.keys(dictionaries) as Language[]).find(lang =>
            browserLang === lang || browserLang.startsWith(lang + '-')
        );

        if (detected) {
            setLanguage(detected);
        } else if (browserLang.startsWith('zh')) {
            setLanguage('zh'); // Fallback for various zh dialects not caught
        }
    }, []);

    const availableLanguages = (Object.keys(dictionaries) as Language[]).map(code => ({
        code,
        label: dictionaries[code].label
    }));

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t: dictionaries[language], availableLanguages }}>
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
