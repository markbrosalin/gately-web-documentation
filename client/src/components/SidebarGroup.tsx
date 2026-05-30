import { For } from "solid-js";
import type { DocPage } from "../lib/content";

type SidebarGroupProps = {
    title: string;
    pages: DocPage[];
    currentSlug: string;
    onNavigate: (slug: string) => void;
};

export const SidebarGroup = (props: SidebarGroupProps) => {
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
