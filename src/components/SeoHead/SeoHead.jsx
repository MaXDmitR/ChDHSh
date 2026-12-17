import { useEffect } from 'react';

const SITE_URL = 'https://www.dhshnarbuta.ck.ua';
const SITE_NAME = 'Черкаська дитяча художня школа ім. Данила Нарбута';
const DEFAULT_DESCRIPTION =
  'Офіційний сайт Черкаської дитячої художньої школи ім. Данила Нарбута (м. Черкаси, вул. Хрещатик, 214). Мистецька освіта для дітей від 6 до 18 років: вступ, рівні навчання, предмети, викладачі, віртуальна галерея учнівських робіт.';

const upsertMeta = (attrName, attrValue, content) => {
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const upsertCanonical = (href) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

const SeoHead = ({ title, description, path = '/', noindex = false }) => {
  useEffect(() => {
    const fullTitle = !title
      ? `${SITE_NAME} — Офіційний сайт`
      : title.includes('Черкаська дитяча художня школа')
        ? title
        : `${title} | ${SITE_NAME}`;

    const metaDesc = description || DEFAULT_DESCRIPTION;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', metaDesc);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDesc);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', metaDesc);
  }, [title, description, path, noindex]);

  return null;
};

export default SeoHead;
