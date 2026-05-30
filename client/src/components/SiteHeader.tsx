import { For } from "solid-js";
import type { DocLocale } from "../lib/content";
import { LANGUAGES, type UICopy } from "../lib/i18n";
import { APP_URL, GITHUB_URL } from "../lib/site";

type SiteHeaderProps = {
    copy: UICopy;
    currentLanguage: DocLocale;
    onLanguageChange: (language: DocLocale) => void;
    onToggleSidebar: () => void;
};

export const SiteHeader = (props: SiteHeaderProps) => {
    return (
        <header class="z-40 shrink-0 border-b border-white/60 bg-white/85 backdrop-blur-xl">
            <div class="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-4 lg:px-8">
                <div class="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={props.onToggleSidebar}
                        class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 shadow-sm md:hidden"
                        aria-label={props.copy.openNavigation}
                    >
                        {props.copy.menu}
                    </button>
                    <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black tracking-[0.16em] text-white shadow-[0_18px_50px_-28px_rgba(15,23,42,0.9)]">
                        G
                    </div>
                    <div>
                        <p class="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-indigo-600">
                            {props.copy.eyebrow}
                        </p>
                        <h1 class="font-['Montserrat','Segoe_UI',sans-serif] text-xl font-black tracking-tight text-slate-950">
                            {props.copy.title}
                        </h1>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <div class="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                        <For each={LANGUAGES}>
                            {(language) => {
                                const active = () => language.value === props.currentLanguage;

                                return (
                                    <button
                                        type="button"
                                        onClick={() => props.onLanguageChange(language.value)}
                                        aria-pressed={active()}
                                        class={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                                            active()
                                                ? "bg-slate-950 text-white"
                                                : "text-slate-500 hover:text-slate-950"
                                        }`}
                                    >
                                        {language.label}
                                    </button>
                                );
                            }}
                        </For>
                    </div>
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
                        {props.copy.openApp}
                    </a>
                </div>
            </div>
        </header>
    );
};
