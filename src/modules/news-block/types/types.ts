export interface INewsItem {
  id: number;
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
