export interface IHeroBlockData {
  id: number;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface IHeroBlockProps {
  data: IHeroBlockData;
}
