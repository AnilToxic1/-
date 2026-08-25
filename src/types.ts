export interface Compliment {
  id: string;
  emoji: string;
  title: string;
  text: string;
  vibe: string;
}

export interface NailStylePreset {
  id: string;
  name: string;
  colorName: string;
  bgGradient: string;
  accentColor: string;
  description: string;
  icon: string;
}

export interface StickerItem {
  id: string;
  emoji: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface CustomNote {
  recipientName: string;
  senderName: string;
  message: string;
  date: string;
}
