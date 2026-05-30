import { getDocPages, type DocLocale } from "./content";
import { getPreferredLanguage, isDocLocale } from "./i18n";

export type DocRoute = {
    language: DocLocale;
    slug: string;
};

export const getDefaultSlug = (language: DocLocale) => getDocPages(language)[0]?.slug ?? "";

export const readRoute = (): DocRoute => {
    const fallbackLanguage = getPreferredLanguage();
    if (typeof window === "undefined") {
        return { language: fallbackLanguage, slug: getDefaultSlug(fallbackLanguage) };
    }

    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    if (!raw) {
        return { language: fallbackLanguage, slug: getDefaultSlug(fallbackLanguage) };
    }

    const [maybeLanguage, ...slugParts] = raw.split("/").filter(Boolean);
    if (isDocLocale(maybeLanguage)) {
        return {
            language: maybeLanguage,
            slug: slugParts.join("/") || getDefaultSlug(maybeLanguage),
        };
    }

    return { language: fallbackLanguage, slug: raw };
};

export const setRoute = (language: DocLocale, slug: string) => {
    if (typeof window === "undefined") return;
    const nextHash = `#${language}/${slug}`;
    if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
    }
};

export const scrollToHeading = (headingId: string) => {
    document.getElementById(headingId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
};
