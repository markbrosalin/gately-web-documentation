import { parseMarkdown, splitFrontmatter, type DocHeading } from './markdown';

export interface DocPage {
  slug: string;
  title: string;
  description: string;
  section: string;
  sectionOrder: number;
  order: number;
  html: string;
  headings: DocHeading[];
  sourcePath: string;
}

export interface DocSection {
  title: string;
  order: number;
  pages: DocPage[];
}

const modules = import.meta.glob('../content/pages/**/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
}) as Record<string, string>;

const pages = Object.entries(modules)
  .map(([path, rawContent]) => {
    const { attributes, body } = splitFrontmatter(rawContent);
    const { html, headings } = parseMarkdown(body);
    const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? path;

    return {
      slug,
      title: attributes.title ?? slug,
      description: attributes.description ?? '',
      section: attributes.section ?? 'Общее',
      sectionOrder: Number(attributes.sectionOrder ?? 999),
      order: Number(attributes.order ?? 999),
      html,
      headings,
      sourcePath: path,
    } satisfies DocPage;
  })
  .sort(
    (left, right) =>
      left.sectionOrder - right.sectionOrder ||
      left.order - right.order ||
      left.title.localeCompare(right.title, 'ru'),
  );

export const docPages = pages;

export const docSections: DocSection[] = Array.from(
  pages.reduce((map, page) => {
    const existing = map.get(page.section);
    if (existing) {
      existing.pages.push(page);
      return map;
    }

    map.set(page.section, {
      title: page.section,
      order: page.sectionOrder,
      pages: [page],
    });

    return map;
  }, new Map<string, DocSection>()),
)
  .map(([, section]) => section)
  .sort((left, right) => left.order - right.order || left.title.localeCompare(right.title, 'ru'));
