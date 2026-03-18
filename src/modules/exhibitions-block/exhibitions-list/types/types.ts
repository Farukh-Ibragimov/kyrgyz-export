export interface IEventItem {
  id: number;
  imageUrl: string;
  imageAlt?: string;
  date: string;
  title: string;
  duration: string;
  location: string;
  organizer: string;
  description: string;
  sector: string;
  category: 'exhibition' | 'trade-mission';
}

export interface IExhibitionsListProps {
  events: IEventItem[];
}
