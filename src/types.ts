export interface Flower {
  id: string;
  name: string;
  color: string;
  meaning: string;
  emoji: string;
  colorHex: string;
}

export interface BouquetItem {
  id: string;
  flower: Flower;
  x: number; // percentage width
  y: number; // percentage height
  scale: number; // size multiplier
  rotation: number; // degrees
}

export interface BouquetConfig {
  items: BouquetItem[];
  wrapType: 'pink-pastel' | 'craft-paper' | 'silk-ribbon' | 'burlap';
  ribbonColor: string;
  greetingCard: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  url?: string;
  notes?: Array<{ frequency: number; duration: number }>; // For our custom synthesized soundtrack!
}

export interface Memory {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
}

export interface StarConstellation {
  name: string;
  points: Array<{ x: number; y: number }>;
}

export interface Star {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
}
