import type { Isletme } from './types';

const dosyalar = import.meta.glob<Isletme>('../content/isletmeler/*.json', {
  eager: true,
  import: 'default',
});

export const isletmeler: Isletme[] = Object.values(dosyalar);

export function isletmeBul(slug: string): Isletme | undefined {
  return isletmeler.find((i) => i.slug === slug);
}

export const yemeIcmeIsletmeleri = isletmeler.filter((i) => i.sektor === 'yemeicme');

/** "(0288) 413 25 15" -> "+902884132515" */
export function telNormalize(numara: string): string {
  const rakam = numara.replace(/\D/g, '');
  if (!rakam) return '';
  if (rakam.startsWith('90')) return `+${rakam}`;
  if (rakam.startsWith('0')) return `+90${rakam.slice(1)}`;
  return `+90${rakam}`;
}
