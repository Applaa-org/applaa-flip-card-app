import type { ThemeName } from "@/components/applaa/presets/themes";

export interface AppItem {
  id: number;
  title: string;
  subtitle?: string;
  image?: string;
  badge?: string;
  value?: string;
  category?: string;
  date?: string;
  progress?: number;
  [key: string]: unknown;
}

export interface AppStat {
  label: string;
  value: string;
  icon: string;
  trend?: "up" | "down" | "neutral";
}

export interface AppConfig {
  name: string;
  tagline: string;
  emoji: string;
  theme: ThemeName;
  stats: AppStat[];
  items: AppItem[];
  categories: string[];
  cta: {
    label: string;
    icon?: string;
  };
  features: {
    search?: boolean;
    filter?: boolean;
    stats?: boolean;
    detail?: boolean;
    counter?: boolean;
    progress?: boolean;
    admin?: boolean;
    offline?: boolean;
  };
}

export const APP_CONFIG: AppConfig = {
  name: "FlipCards",
  tagline: "Train your memory with fun card games!",
  emoji: "🎴",
  theme: "CANDY",

  stats: [
    { label: "Best Score", value: "12", icon: "🏆" },
    { label: "Games Played", value: "45", icon: "🎮" },
    { label: "Win Rate", value: "78%", icon: "⭐" },
  ],

  items: [
    { id: 1, title: "Animals Deck", subtitle: "Match cute animal pairs!", badge: "🦁", category: "Easy", value: "8 pairs", image: "https://picsum.photos/seed/animal/400/200" },
    { id: 2, title: "Fruit Frenzy", subtitle: "Sweet fruit matching game", badge: "🍎", category: "Easy", value: "6 pairs", image: "https://picsum.photos/seed/fruit/400/200" },
    { id: 3, title: "Emoji Match", subtitle: "Test your emoji memory", badge: "😀", category: "Medium", value: "10 pairs", image: "https://picsum.photos/seed/emoji/400/200" },
    { id: 4, title: "Sports Stars", subtitle: "Athlete memory challenge", badge: "⚽", category: "Medium", value: "12 pairs", image: "https://picsum.photos/seed/sports/400/200" },
    { id: 5, title: "Space Explorer", subtitle: "Journey through the cosmos", badge: "🚀", category: "Hard", value: "16 pairs", image: "https://picsum.photos/seed/space/400/200" },
    { id: 6, title: "Ocean Discovery", subtitle: "Deep sea memory test", badge: "🐠", category: "Hard", value: "14 pairs", image: "https://picsum.photos/seed/ocean/400/200" },
  ],

  categories: ["All", "Easy", "Medium", "Hard"],

  cta: {
    label: "Play Now",
    icon: "🎯",
  },

  features: {
    search: true,
    filter: true,
    stats: true,
    detail: true,
    counter: false,
    progress: false,
  },
};
