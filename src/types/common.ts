export interface ImageItem {
  id: number;
  image: string;
  order?: number;
}

export interface BaseEntity {
  id: number;
  title: string;
  description: string;
}

export interface EntityWithImages extends BaseEntity {
  images: ImageItem[];
  date?: string;
}

export interface FilterOption {
  id: number;
  name: string;
  value: string;
}

export interface StatisticsItem {
  id: number;
  value: string;
  title: string;
  description: string;
  order: number;
}

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  images: ImageItem[];
  category: string;
  sector?: string;
}

export interface ExhibitionItem {
  id: number;
  title: string;
  description: string;
  date: string;
  period: string;
  location: string;
  participants: string;
  images: ImageItem[];
  category?: string;
  sector?: string;
}

export interface PathPageItem {
  id: number;
  title: string;
  description: string;
  icon?: string;
  link?: string;
}

export interface BenefitItem {
  id: number;
  title: string;
  description: string;
  image?: string;
  images: ImageItem[];
}

export interface GuideItem {
  id: number;
  title: string;
  description: string;
  image?: string;
  steps?: string[];
}

