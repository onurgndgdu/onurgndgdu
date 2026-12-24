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

export interface Isletme {
  slug: string;
  ad: string;
  sektor: 'dugun';
  taslak: boolean;
  tanitim?: string;
  telefon: string;
  whatsapp: string;
  adres: string;
  haritaUrl: string;
  haritaGomme?: string;
  renkler: { ana: string; zemin: string };
  kapak?: Gorsel;
  salonlar: Salon[];
  paketler?: Paket[];
  galeri: Gorsel[];
}
