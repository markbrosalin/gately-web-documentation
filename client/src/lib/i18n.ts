import type { DocLocale } from "./content";

export const DEFAULT_LANGUAGE: DocLocale = "en";

export const LANGUAGES: Array<{ value: DocLocale; label: string }> = [
    { value: "ru", label: "RU" },
    { value: "en", label: "EN" },
];

export type UICopy = {
    eyebrow: string;
    title: string;
    menu: string;
    openNavigation: string;
    closeNavigation: string;
    openApp: string;
    previousPage: string;
    nextPage: string;
    pageToc: string;
    titleSuffix: string;
};

export const UI_COPY: Record<DocLocale, UICopy> = {
    ru: {
        eyebrow: "Интерактивное руководство",
        title: "Инструкция Gately",
        menu: "Меню",
        openNavigation: "Открыть навигацию",
        closeNavigation: "Закрыть навигацию",
        openApp: "Открыть приложение",
        previousPage: "Предыдущая страница",
        nextPage: "Следующая страница",
        pageToc: "Оглавление страницы",
        titleSuffix: "Gately Guide",
    },
    en: {
        eyebrow: "Interactive Guide",
        title: "Gately User Guide",
        menu: "Menu",
        openNavigation: "Open navigation",
        closeNavigation: "Close navigation",
        openApp: "Open app",
        previousPage: "Previous page",
        nextPage: "Next page",
        pageToc: "On this page",
        titleSuffix: "Gately Guide",
    },
};

export const isDocLocale = (value: string): value is DocLocale => value === "ru" || value === "en";

export const getPreferredLanguage = (): DocLocale => {
    if (typeof navigator === "undefined") return DEFAULT_LANGUAGE;
    return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
};
