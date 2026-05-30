import { For, Show } from "solid-js";
import type { DocSection } from "../lib/content";
import { SidebarGroup } from "./SidebarGroup";

type SidebarProps = {
    open: boolean;
    closeNavigationLabel: string;
    sections: DocSection[];
    currentSlug: string;
    onClose: () => void;
    onNavigate: (slug: string) => void;
};

export const Sidebar = (props: SidebarProps) => {
    return (
        <>
            <Show when={props.open}>
                <button
                    type="button"
                    onClick={props.onClose}
                    class="fixed inset-0 z-20 bg-slate-950/20 backdrop-blur-[1px] md:hidden"
                    aria-label={props.closeNavigationLabel}
                />
            </Show>

            <aside
                class={`fixed inset-y-[88px] left-4 z-30 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-[2rem] border border-white/70 bg-white/88 p-4 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.6)] backdrop-blur-xl transition md:relative md:inset-auto md:block md:h-full md:w-[22rem] ${
                    props.open
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-[110%] opacity-0 md:translate-x-0 md:opacity-100"
                }`}
            >
                <div class="flex h-full flex-col">
                    <div class="scrollbar-hide flex-1 space-y-5 overflow-y-auto pr-1">
                        <For each={props.sections}>
                            {(section) => (
                                <SidebarGroup
                                    title={section.title}
                                    pages={section.pages}
                                    currentSlug={props.currentSlug}
                                    onNavigate={props.onNavigate}
                                />
                            )}
                        </For>
                    </div>
                </div>
            </aside>
        </>
    );
};
