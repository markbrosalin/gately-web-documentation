import { parseMarkdown, splitFrontmatter, type DocHeading } from './markdown';

export type DocLocale = 'ru' | 'en';

export interface DocPage {
  locale: DocLocale;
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

const LOCALES = ['ru', 'en'] as const;

const isDocLocale = (value: string): value is DocLocale =>
  LOCALES.includes(value as DocLocale);

const modules = import.meta.glob('../content/pages/**/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
}) as Record<string, string>;

const pages = Object.entries(modules)
  .map(([path, rawContent]) => {
    const { attributes, body } = splitFrontmatter(rawContent);
    const { html, headings } = parseMarkdown(body);
    const pathParts = path.split('/');
    const pagesIndex = pathParts.indexOf('pages');
    const localeCandidate = pagesIndex >= 0 ? pathParts[pagesIndex + 1] : '';
    const locale: DocLocale = isDocLocale(localeCandidate) ? localeCandidate : 'ru';
    const slug = pathParts.at(-1)?.replace(/\.md$/, '') ?? path;

    return {
      locale,
      slug,
      title: attributes.title ?? slug,
      description: attributes.description ?? '',
      section: attributes.section ?? (locale === 'ru' ? 'Общее' : 'General'),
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
      left.title.localeCompare(right.title, left.locale),
  );

export const docPages = pages;

export const getDocPages = (locale: DocLocale) => pages.filter((page) => page.locale === locale);

export const getDocSections = (locale: DocLocale): DocSection[] => Array.from(
  getDocPages(locale).reduce((map, page) => {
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
  .sort((left, right) => left.order - right.order || left.title.localeCompare(right.title, locale));

export const docSections = getDocSections('ru');
