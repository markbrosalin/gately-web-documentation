import { Show, createEffect, createMemo, createSignal, onCleanup, onMount } from "solid-js";
import { DocPageView } from "./components/DocPageView";
import { Sidebar } from "./components/Sidebar";
import { SiteHeader } from "./components/SiteHeader";
import { TableOfContents } from "./components/TableOfContents";
import { type DocLocale, getDocPages, getDocSections } from "./lib/content";
import { UI_COPY, getPreferredLanguage } from "./lib/i18n";
import { getDefaultSlug, readRoute, scrollToHeading, setRoute } from "./lib/routing";

function App() {
    const initialRoute = readRoute();
    const [currentLanguage, setCurrentLanguage] = createSignal<DocLocale>(initialRoute.language);
    const [currentSlug, setCurrentSlug] = createSignal(initialRoute.slug);
    const [sidebarOpen, setSidebarOpen] = createSignal(false);
    let mainScrollContainer: HTMLDivElement | undefined;

    const copy = createMemo(() => UI_COPY[currentLanguage()]);
    const currentPages = createMemo(() => getDocPages(currentLanguage()));
    const currentSections = createMemo(() => getDocSections(currentLanguage()));

    const currentPage = createMemo(
        () => currentPages().find((page) => page.slug === currentSlug()) ?? currentPages()[0],
    );

    const currentIndex = createMemo(() =>
        currentPages().findIndex((page) => page.slug === currentPage()?.slug),
    );

    const previousPage = createMemo(() => {
        const index = currentIndex();
        return index > 0 ? currentPages()[index - 1] : undefined;
    });

    const nextPage = createMemo(() => {
        const index = currentIndex();
        return index >= 0 && index < currentPages().length - 1
            ? currentPages()[index + 1]
            : undefined;
    });

    const tocItems = createMemo(() =>
        (currentPage()?.headings ?? []).filter(
            (heading) => heading.level >= 2 && heading.level <= 3,
        ),
    );

    const scrollToTop = () => {
        mainScrollContainer?.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleNavigate = (slug: string) => {
        setCurrentSlug(slug);
        setSidebarOpen(false);
        setRoute(currentLanguage(), slug);
        scrollToTop();
    };

    const handleLanguageChange = (language: DocLocale) => {
        const nextPages = getDocPages(language);
        const nextSlug = nextPages.some((page) => page.slug === currentSlug())
            ? currentSlug()
            : nextPages[0]?.slug ?? "";

        setCurrentLanguage(language);
        setCurrentSlug(nextSlug);
        setSidebarOpen(false);
        setRoute(language, nextSlug);
        scrollToTop();
    };

    onMount(() => {
        const syncFromHash = () => {
            const route = readRoute();
            const pages = getDocPages(route.language);
            const slug = pages.some((page) => page.slug === route.slug)
                ? route.slug
                : getDefaultSlug(route.language);

            setCurrentLanguage(route.language);
            setCurrentSlug(slug);
        };

        if (!window.location.hash) {
            const language = getPreferredLanguage();
            window.history.replaceState({}, "", `#${language}/${getDefaultSlug(language)}`);
        }

        syncFromHash();
        window.addEventListener("hashchange", syncFromHash);
        onCleanup(() => window.removeEventListener("hashchange", syncFromHash));
    });

    createEffect(() => {
        const page = currentPage();
        if (!page) return;
        document.title = `${page.title} - ${copy().titleSuffix}`;
    });

    return (
        <div class="flex h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_26%),linear-gradient(180deg,_#f8fbff_0%,_#f2f5ff_48%,_#eef2ff_100%)] text-slate-900">
            <div class="flex min-h-0 w-full flex-col overflow-hidden">
                <SiteHeader
                    copy={copy()}
                    currentLanguage={currentLanguage()}
                    onLanguageChange={handleLanguageChange}
                    onToggleSidebar={() => setSidebarOpen((open) => !open)}
                />

                <div class="mx-auto flex min-h-0 w-full max-w-[1560px] flex-1 gap-6 overflow-hidden px-4 py-6 lg:px-8">
                    <Sidebar
                        open={sidebarOpen()}
                        closeNavigationLabel={copy().closeNavigation}
                        sections={currentSections()}
                        currentSlug={currentSlug()}
                        onClose={() => setSidebarOpen(false)}
                        onNavigate={handleNavigate}
                    />

                    <main
                        ref={mainScrollContainer}
                        class="scrollbar-hide min-w-0 flex-1 space-y-6 overflow-y-auto pr-1"
                    >
                        <Show when={currentPage()}>
                            {(page) => (
                                <DocPageView
                                    page={page()}
                                    previousPage={previousPage()}
                                    nextPage={nextPage()}
                                    copy={copy()}
                                    onNavigate={handleNavigate}
                                />
                            )}
                        </Show>
                    </main>

                    <TableOfContents
                        title={copy().pageToc}
                        headings={tocItems()}
                        onHeadingClick={scrollToHeading}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
