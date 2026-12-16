import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/config';

export async function getWissen(lang: Lang) {
  const list = await getCollection(lang === 'sq' ? 'wissenSq' : 'wissen');
  return list
    .map((e) => ({ ...e, key: e.id.replace(/\.md$/, ''), url: e.data.urlSlug ?? e.id }))
    .sort((a, b) => a.data.order - b.data.order);
}
