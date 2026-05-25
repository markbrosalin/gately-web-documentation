import { For, Show, createEffect, createMemo, createSignal, onCleanup, onMount } from "solid-js";
import { docPages, DocPage, docSections } from "./lib/content";

const APP_URL = "https://cinabono-engine-web.vercel.app";
const GITHUB_URL = "https://github.com/markbrosalin/Gately";
const DEFAULT_SLUG = docPages[0]?.slug ?? "";

const readRoute = () => {
    if (typeof window === "undefined") return DEFAULT_SLUG;
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    return raw || DEFAULT_SLUG;
};

const setRoute = (slug: string) => {
    if (typeof window === "undefined") return;
    const nextHash = `#${slug}`;
    if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
    }
};

const scrollToHeading = (headingId: string) => {
    document.getElementById(headingId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
};

const SidebarGroup = (props: {
    title: string;
    pages: DocPage[];
    currentSlug: string;
    onNavigate: (slug: string) => void;
}) => {
    return (
        <section class="space-y-2">
            <p class="px-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                {props.title}
            </p>
            <div class="space-y-1">
                <For each={props.pages}>
                    {(page) => {
                        const active = () => page.slug === props.currentSlug;

                        return (
                            <button
                                type="button"
                                onClick={() => props.onNavigate(page.slug)}
                                class={`group flex w-full flex-col rounded-2xl border px-3 py-3 text-left transition ${
                                    active()
                                        ? "border-indigo-300 bg-white text-slate-950 shadow-[0_14px_35px_-24px_rgba(79,70,229,0.75)]"
                                        : "border-transparent bg-slate-50/75 text-slate-700 hover:border-slate-200 hover:bg-white"
                                }`}
                            >
                                <span class="text-sm font-semibold">{page.title}</span>
                                <span class="mt-1 text-xs leading-5 text-slate-500">
                                    {page.description}
                                </span>
                            </button>
                        );
                    }}
                </For>
            </div>
        </section>
    );
};

function App() {
    const [currentSlug, setCurrentSlug] = createSignal(DEFAULT_SLUG);
    const [sidebarOpen, setSidebarOpen] = createSignal(false);
    let mainScrollContainer: HTMLDivElement | undefined;

    const currentPage = createMemo(
        () => docPages.find((page) => page.slug === currentSlug()) ?? docPages[0],
    );

    const currentIndex = createMemo(() =>
        docPages.findIndex((page) => page.slug === currentPage()?.slug),
    );

    const previousPage = createMemo(() => {
        const index = currentIndex();
        return index > 0 ? docPages[index - 1] : undefined;
    });

    const nextPage = createMemo(() => {
        const index = currentIndex();
        return index >= 0 && index < docPages.length - 1 ? docPages[index + 1] : undefined;
    });

    const tocItems = createMemo(() =>
        (currentPage()?.headings ?? []).filter(
            (heading) => heading.level >= 2 && heading.level <= 3,
        ),
    );

    const handleNavigate = (slug: string) => {
        setCurrentSlug(slug);
        setSidebarOpen(false);
        setRoute(slug);
        mainScrollContainer?.scrollTo({ top: 0, behavior: "smooth" });
    };

    onMount(() => {
        const syncFromHash = () => {
            const slug = readRoute();
            setCurrentSlug(docPages.some((page) => page.slug === slug) ? slug : DEFAULT_SLUG);
        };

        if (!window.location.hash && DEFAULT_SLUG) {
            window.history.replaceState({}, "", `#${DEFAULT_SLUG}`);
        }

        syncFromHash();
        window.addEventListener("hashchange", syncFromHash);
        onCleanup(() => window.removeEventListener("hashchange", syncFromHash));
    });

    createEffect(() => {
        const page = currentPage();
        if (!page) return;
        document.title = `${page.title} — Gately Guide`;
    });

    return (
        <div class="flex h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_26%),linear-gradient(180deg,_#f8fbff_0%,_#f2f5ff_48%,_#eef2ff_100%)] text-slate-900">
            <div class="flex min-h-0 w-full flex-col overflow-hidden">
                <header class="z-40 shrink-0 border-b border-white/60 bg-white/85 backdrop-blur-xl">
                    <div class="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-4 lg:px-8">
                        <div class="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setSidebarOpen((open) => !open)}
                                class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 shadow-sm md:hidden"
                                aria-label="Открыть навигацию"
                            >
                                Меню
                            </button>
                            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black tracking-[0.16em] text-white shadow-[0_18px_50px_-28px_rgba(15,23,42,0.9)]">
                                G
                            </div>
                            <div>
                                <p class="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-indigo-600">
                                    Interactive Guide
                                </p>
                                <h1 class="font-['Montserrat','Segoe_UI',sans-serif] text-xl font-black tracking-tight text-slate-950">
                                    Gately User Instruction
                                </h1>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noreferrer"
                                class="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950 sm:inline-flex"
                            >
                                GitHub
                            </a>
                            <a
                                href={APP_URL}
                                target="_blank"
                                rel="noreferrer"
                                class="inline-flex items-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_20px_40px_-24px_rgba(15,23,42,0.85)] transition hover:-translate-y-0.5 hover:bg-indigo-600"
                            >
                                Открыть приложение
                            </a>
                        </div>
                    </div>
                </header>

                <div class="mx-auto flex min-h-0 w-full max-w-[1560px] flex-1 gap-6 overflow-hidden px-4 py-6 lg:px-8">
                    <Show when={sidebarOpen()}>
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            class="fixed inset-0 z-20 bg-slate-950/20 backdrop-blur-[1px] md:hidden"
                            aria-label="Закрыть навигацию"
                        />
                    </Show>

                    <aside
                        class={`fixed inset-y-[88px] left-4 z-30 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-[2rem] border border-white/70 bg-white/88 p-4 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.6)] backdrop-blur-xl transition md:relative md:inset-auto md:block md:h-full md:w-[22rem] ${
                            sidebarOpen()
                                ? "translate-x-0 opacity-100"
                                : "-translate-x-[110%] opacity-0 md:translate-x-0 md:opacity-100"
                        }`}
                    >
                        <div class="flex h-full flex-col">
                            <div class="scrollbar-hide flex-1 space-y-5 overflow-y-auto pr-1">
                                <For each={docSections}>
                                    {(section) => (
                                        <SidebarGroup
                                            title={section.title}
                                            pages={section.pages}
                                            currentSlug={currentSlug()}
                                            onNavigate={handleNavigate}
                                        />
                                    )}
                                </For>
                            </div>
                        </div>
                    </aside>

                    <main
                        ref={mainScrollContainer}
                        class="scrollbar-hide min-w-0 flex-1 space-y-6 overflow-y-auto pr-1"
                    >
                        <Show when={currentPage()}>
                            {(page) => (
                                <>
                                    <section class="overflow-hidden rounded-[2rem] border border-white/70 bg-white/86 shadow-[0_28px_80px_-50px_rgba(15,23,42,0.55)] backdrop-blur-xl">
                                        <div class="border-b border-slate-100 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(240,244,255,0.92))] px-6 py-8 lg:px-10">
                                            <div class="flex flex-wrap items-center gap-3">
                                                <span class="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-indigo-700">
                                                    {page().section}
                                                </span>
                                            </div>
                                            <h2 class="mt-4 font-['Montserrat','Segoe_UI',sans-serif] text-3xl font-black tracking-tight text-slate-950 lg:text-[2.5rem]">
                                                {page().title}
                                            </h2>
                                            <p class="mt-4 max-w-3xl text-base leading-8 text-slate-600 lg:text-lg">
                                                {page().description}
                                            </p>
                                        </div>

                                        <div class="px-6 py-8 lg:px-10">
                                            <article class="doc-prose" innerHTML={page().html} />
                                        </div>
                                    </section>

                                    <section class="grid gap-4 sm:grid-cols-2">
                                        <Show when={previousPage()}>
                                            {(prev) => (
                                                <button
                                                    type="button"
                                                    onClick={() => handleNavigate(prev().slug)}
                                                    class="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 text-left shadow-[0_24px_60px_-42px_rgba(15,23,42,0.5)] transition hover:-translate-y-0.5 hover:bg-white"
                                                >
                                                    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                                        Предыдущая страница
                                                    </p>
                                                    <p class="mt-2 text-lg font-bold text-slate-950">
                                                        {prev().title}
                                                    </p>
                                                    <p class="mt-2 text-sm leading-6 text-slate-600">
                                                        {prev().description}
                                                    </p>
                                                </button>
                                            )}
                                        </Show>

                                        <Show when={nextPage()}>
                                            {(next) => (
                                                <button
                                                    type="button"
                                                    onClick={() => handleNavigate(next().slug)}
                                                    class="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 text-left shadow-[0_24px_60px_-42px_rgba(15,23,42,0.5)] transition hover:-translate-y-0.5 hover:bg-white sm:ml-auto"
                                                >
                                                    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                                        Следующая страница
                                                    </p>
                                                    <p class="mt-2 text-lg font-bold text-slate-950">
                                                        {next().title}
                                                    </p>
                                                    <p class="mt-2 text-sm leading-6 text-slate-600">
                                                        {next().description}
                                                    </p>
                                                </button>
                                            )}
                                        </Show>
                                    </section>
                                </>
                            )}
                        </Show>
                    </main>

                    <aside class="hidden h-fit w-72 shrink-0 overflow-hidden rounded-[2rem] border border-white/70 bg-white/82 p-4 shadow-[0_26px_70px_-48px_rgba(15,23,42,0.58)] backdrop-blur-xl xl:flex xl:flex-col">
                        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Оглавление страницы
                        </p>
                        <Show when={tocItems().length}>
                            <div class="mt-4 space-y-2">
                                <For each={tocItems()}>
                                    {(heading) => (
                                        <button
                                            type="button"
                                            onClick={() => scrollToHeading(heading.id)}
                                            class={`w-full rounded-2xl px-3 py-2 text-left text-sm leading-6 transition hover:bg-white ${
                                                heading.level === 3
                                                    ? "pl-6 text-slate-500"
                                                    : "font-semibold text-slate-700"
                                            }`}
                                        >
                                            {heading.text}
                                        </button>
                                    )}
                                </For>
                            </div>
                        </Show>
                    </aside>
                </div>
            </div>
        </div>
    );
}

export default App;
