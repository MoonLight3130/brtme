import { createContext, useContext, useEffect } from 'react';
import { OG_IMAGE_URL, SITE_NAME, canonicalUrl } from '../data/seo';

export interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  robots?: string;
  ogType?: 'website' | 'article';
  schemas?: Array<Record<string, unknown>>;
}

export interface SsrSeoCollector {
  head?: SeoHeadProps;
}

export const SsrSeoContext = createContext<SsrSeoCollector | null>(null);

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead(props: SeoHeadProps) {
  const ssrCollector = useContext(SsrSeoContext);
  if (ssrCollector) {
    ssrCollector.head = props;
  }

  const {
    title,
    description,
    path,
    robots = 'index, follow',
    ogType = 'website',
    schemas = [],
  } = props;

  const url = canonicalUrl(path);
  const schemasJson = JSON.stringify(schemas);

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', url);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', OG_IMAGE_URL);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', OG_IMAGE_URL);

    document.head
      .querySelectorAll('script[data-seo-ld="true"]')
      .forEach((node) => node.remove());

    const parsedSchemas = JSON.parse(schemasJson) as Array<Record<string, unknown>>;
    parsedSchemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [title, description, robots, url, ogType, schemasJson]);

  return null;
}

export function renderSeoHeadTags(props: SeoHeadProps): string {
  const esc = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const url = canonicalUrl(props.path);
  const robots = props.robots ?? 'index, follow';
  const ogType = props.ogType ?? 'website';
  const ldTags = (props.schemas ?? [])
    .map(
      (s) =>
        `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify(s)}</script>`,
    )
    .join('\n');

  return [
    `<title>${esc(props.title)}</title>`,
    `<meta name="description" content="${esc(props.description)}" />`,
    `<meta name="robots" content="${esc(robots)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="${esc(ogType)}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(props.title)}" />`,
    `<meta property="og:description" content="${esc(props.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(props.title)}" />`,
    `<meta name="twitter:description" content="${esc(props.description)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE_URL)}" />`,
    ldTags,
  ]
    .filter(Boolean)
    .join('\n');
}
