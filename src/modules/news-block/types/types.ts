export interface INewsItem {
  id: number;
  imageUrl: string;
  imageAlt?: string;
  date: string;
  title: string;
  description: string;
  sector: string;
  category: 'announcements' | 'reports' | 'pressReleases';
}

export interface INewsListProps {
  news: INewsItem[];
}
