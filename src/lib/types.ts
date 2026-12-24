export type Sektor = 'dugun' | 'yemeicme';
export type Alan = 'kapali' | 'acik';

export interface Salon {
  ad: string;
  kapasite: number | null;
  alan: Alan;
  not?: string;
}

export interface Paket {
  ad: string;
  aciklama?: string;
  kapsam: string[];
  fiyat?: string | null;
  ornek?: boolean;
}

export interface Gorsel {
  src: string;
  alt: string;
  yerTutucu?: boolean;
}

/** Menü satırı. Fiyat bilinmiyorsa null bırakılır, uydurulmaz. */
export interface MenuUrun {
  ad: string;
  aciklama?: string;
  fiyat?: string | null;
}

export interface MenuKategori {
  ad: string;
  urunler: MenuUrun[];
}

export interface CalismaSaati {
  gun: string;
  saat: string;
}

export interface Isletme {
  slug: string;
  ad: string;
  sektor: Sektor;
  taslak: boolean;
  tanitim?: string;
  telefon: string;
  whatsapp: string;
  adres: string;
  haritaUrl: string;
  renkler: { ana: string; zemin: string };
  kapak?: Gorsel;
  galeri: Gorsel[];

  /** Düğün */
  salonlar?: Salon[];
  paketler?: Paket[];

  /** Yeme içme */
  menu?: MenuKategori[];
  menuNotu?: string;
  saatler?: CalismaSaati[];
  rezervasyon?: boolean;
}
