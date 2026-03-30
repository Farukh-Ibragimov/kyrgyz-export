import { MissionDetail } from '@shared/api/mainApi';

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
  // Additional fields for MissionCard
  period?: string;
  participants?: string;
  card_category?: string;
  country?: string;
  status?: string;
  month?: string;
  images?: { image: string }[];
  details?: MissionDetail[];
}

export interface IExhibitionsListProps {
  events: IEventItem[];
}
