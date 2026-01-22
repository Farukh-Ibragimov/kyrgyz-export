export interface INewsItem {
  id: number;
  // imageUrl: string;
  // imageAlt?: string;
  images: string[];
  date: string;
  title: string;
  description: string;
  fullDesc: string;
  sector: string;
  category: 'announcements' | 'reports' | 'pressReleases';
}

export interface INewsListProps {
  news: INewsItem[];
}
