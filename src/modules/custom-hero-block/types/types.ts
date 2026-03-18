export interface IHeroBlockData {
  image: {
    src: string;
    alt: string;
  };
  title: string;
  description: string;
}

export interface IHeroBlockProps {
  data: IHeroBlockData;
}
