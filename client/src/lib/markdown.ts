export interface DocHeading {
    id: string;
    level: number;
    text: string;
}

export interface ParsedMarkdown {
    html: string;
    headings: DocHeading[];
}

export interface ParsedFrontmatter {
    attributes: Record<string, string>;
    body: string;
}

const FRONTMATTER_PATTERN = /^---\n([\s\S]*?)\n---\n*/;

const escapeHtml = (value: string) =>
    value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

const IMAGE_HREF_PATTERN = /\.(?:gif|png|jpe?g|webp|avif|svg)(?:[?#].*)?$/i;

const isImageHref = (href: string) => IMAGE_HREF_PATTERN.test(href);

const renderFigure = (alt: string, src: string) => `
    <figure class="doc-figure">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" />
    </figure>
  `;

export const slugify = (value: string) =>
    value
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^\p{Letter}\p{Number}\s-]/gu, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

export const splitFrontmatter = (source: string): ParsedFrontmatter => {
    const normalized = source.replace(/\r\n/g, "\n").trim();
    const match = normalized.match(FRONTMATTER_PATTERN);

    if (!match) {
        return { attributes: {}, body: normalized };
    }

    const attributes = Object.fromEntries(
        match[1]
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
                const separatorIndex = line.indexOf(":");
                if (separatorIndex === -1) return [line, ""];
                const key = line.slice(0, separatorIndex).trim();
                const value = line.slice(separatorIndex + 1).trim();
                return [key, value];
            }),
    );

    return {
        attributes,
        body: normalized.slice(match[0].length).trim(),
    };
};

const renderInline = (value: string) => {
    const codeSpans: string[] = [];

    let html = value.replace(/`([^`]+)`/g, (_, code) => {
        const token = `__CODE_${codeSpans.length}__`;
        codeSpans.push(`<code>${escapeHtml(code)}</code>`);
        return token;
    });

    html = escapeHtml(html)
        .replace(
            /!\[([^\]]*)\]\(([^)]+)\)/g,
            (_, alt, src) =>
                `<img class="doc-inline-image" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" />`,
        )
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
            if (isImageHref(href)) {
                return `<img class="doc-inline-image" src="${escapeHtml(href)}" alt="${escapeHtml(text)}" loading="lazy" />`;
            }

            return `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${text}</a>`;
        })
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>");

    codeSpans.forEach((snippet, index) => {
        html = html.replace(`__CODE_${index}__`, snippet);
    });

    return html;
};

const renderImageBlock = (line: string) => {
    const imageMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
        const [, alt, src] = imageMatch;
        return renderFigure(alt, src);
    }

    const linkMatch = line.trim().match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!linkMatch) return null;

    const [, alt, src] = linkMatch;
    return isImageHref(src) ? renderFigure(alt, src) : null;
};

export const parseMarkdown = (source: string): ParsedMarkdown => {
    const lines = source.replace(/\r\n/g, "\n").split("\n");
    const html: string[] = [];
    const headings: DocHeading[] = [];
    const headingIds = new Map<string, number>();

    const getUniqueHeadingId = (text: string) => {
        const base = slugify(text) || "section";
        const nextCount = headingIds.get(base) ?? 0;
        headingIds.set(base, nextCount + 1);
        return nextCount === 0 ? base : `${base}-${nextCount + 1}`;
    };

    let index = 0;

    while (index < lines.length) {
        const line = lines[index].trimEnd();
        const trimmed = line.trim();

        if (!trimmed) {
            index += 1;
            continue;
        }

        const imageBlock = renderImageBlock(trimmed);
        if (imageBlock) {
            html.push(imageBlock);
            index += 1;
            continue;
        }

        if (/^(```)/.test(trimmed)) {
            const language = trimmed.slice(3).trim();
            const chunk: string[] = [];
            index += 1;

            while (index < lines.length && !lines[index].trim().startsWith("```")) {
                chunk.push(lines[index]);
                index += 1;
            }

            index += 1;
            html.push(
                `<pre class="doc-code"><code class="language-${escapeHtml(language)}">${escapeHtml(chunk.join("\n"))}</code></pre>`,
            );
            continue;
        }

        const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
        if (headingMatch) {
            const level = headingMatch[1].length;
            const text = headingMatch[2].trim();
            const id = getUniqueHeadingId(text);
            headings.push({ id, level, text });
            html.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
            index += 1;
            continue;
        }

        if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
            html.push("<hr />");
            index += 1;
            continue;
        }

        if (/^>\s?/.test(trimmed)) {
            const chunk: string[] = [];

            while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
                chunk.push(lines[index].trim().replace(/^>\s?/, ""));
                index += 1;
            }

            html.push(`<blockquote><p>${renderInline(chunk.join(" "))}</p></blockquote>`);
            continue;
        }

        const orderedMatch = trimmed.match(/^(\d+)\.\s+/);
        const unorderedMatch = trimmed.match(/^[-*]\s+/);
        if (orderedMatch || unorderedMatch) {
            const isOrdered = Boolean(orderedMatch);
            const tag = isOrdered ? "ol" : "ul";
            const items: string[] = [];

            while (index < lines.length) {
                const candidate = lines[index].trim();
                const pattern = isOrdered ? /^(\d+)\.\s+(.*)$/ : /^[-*]\s+(.*)$/;
                const match = candidate.match(pattern);
                if (!match) break;
                items.push(`<li>${renderInline(match[isOrdered ? 2 : 1])}</li>`);
                index += 1;
            }

            html.push(`<${tag}>${items.join("")}</${tag}>`);
            continue;
        }

        const paragraph: string[] = [];
        while (index < lines.length) {
            const candidate = lines[index].trim();
            if (
                !candidate ||
                candidate.startsWith("#") ||
                candidate.startsWith("```") ||
                candidate.startsWith(">") ||
                /^!\[([^\]]*)\]\(([^)]+)\)$/.test(candidate) ||
                /^[-*]\s+/.test(candidate) ||
                /^\d+\.\s+/.test(candidate) ||
                /^(-{3,}|\*{3,})$/.test(candidate)
            ) {
                break;
            }

            paragraph.push(candidate);
            index += 1;
        }

        html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    }

    return { html: html.join("\n"), headings };
};
