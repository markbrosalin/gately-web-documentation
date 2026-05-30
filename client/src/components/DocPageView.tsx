import { Show } from "solid-js";
import type { DocPage } from "../lib/content";
import type { UICopy } from "../lib/i18n";

type DocPageViewProps = {
    page: DocPage;
    previousPage?: DocPage;
    nextPage?: DocPage;
    copy: UICopy;
    onNavigate: (slug: string) => void;
};

export const DocPageView = (props: DocPageViewProps) => {
    return (
        <>
            <section class="overflow-hidden rounded-[2rem] border border-white/70 bg-white/86 shadow-[0_28px_80px_-50px_rgba(15,23,42,0.55)] backdrop-blur-xl">
                <div class="border-b border-slate-100 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(240,244,255,0.92))] px-6 py-8 lg:px-10">
                    <div class="flex flex-wrap items-center gap-3">
                        <span class="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-indigo-700">
                            {props.page.section}
                        </span>
                    </div>
                    <h2 class="mt-4 font-['Montserrat','Segoe_UI',sans-serif] text-3xl font-black tracking-tight text-slate-950 lg:text-[2.5rem]">
                        {props.page.title}
                    </h2>
                    <p class="mt-4 max-w-3xl text-base leading-8 text-slate-600 lg:text-lg">
                        {props.page.description}
                    </p>
                </div>

                <div class="px-6 py-8 lg:px-10">
                    <article class="doc-prose" innerHTML={props.page.html} />
                </div>
            </section>

            <section class="grid gap-4 sm:grid-cols-2">
                <Show when={props.previousPage}>
                    {(prev) => (
                        <button
                            type="button"
                            onClick={() => props.onNavigate(prev().slug)}
                            class="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 text-left shadow-[0_24px_60px_-42px_rgba(15,23,42,0.5)] transition hover:-translate-y-0.5 hover:bg-white"
                        >
                            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                {props.copy.previousPage}
                            </p>
                            <p class="mt-2 text-lg font-bold text-slate-950">{prev().title}</p>
                            <p class="mt-2 text-sm leading-6 text-slate-600">
                                {prev().description}
                            </p>
                        </button>
                    )}
                </Show>

                <Show when={props.nextPage}>
                    {(next) => (
                        <button
                            type="button"
                            onClick={() => props.onNavigate(next().slug)}
                            class="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 text-left shadow-[0_24px_60px_-42px_rgba(15,23,42,0.5)] transition hover:-translate-y-0.5 hover:bg-white sm:ml-auto"
                        >
                            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                {props.copy.nextPage}
                            </p>
                            <p class="mt-2 text-lg font-bold text-slate-950">{next().title}</p>
                            <p class="mt-2 text-sm leading-6 text-slate-600">
                                {next().description}
                            </p>
                        </button>
                    )}
                </Show>
            </section>
        </>
    );
};
