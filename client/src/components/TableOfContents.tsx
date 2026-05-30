import { For, Show } from "solid-js";
import type { DocHeading } from "../lib/markdown";

type TableOfContentsProps = {
    title: string;
    headings: DocHeading[];
    onHeadingClick: (headingId: string) => void;
};

export const TableOfContents = (props: TableOfContentsProps) => {
    return (
        <aside class="hidden h-fit w-72 shrink-0 overflow-hidden rounded-[2rem] border border-white/70 bg-white/82 p-4 shadow-[0_26px_70px_-48px_rgba(15,23,42,0.58)] backdrop-blur-xl xl:flex xl:flex-col">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {props.title}
            </p>
            <Show when={props.headings.length}>
                <div class="mt-4 space-y-2">
                    <For each={props.headings}>
                        {(heading) => (
                            <button
                                type="button"
                                onClick={() => props.onHeadingClick(heading.id)}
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
    );
};
