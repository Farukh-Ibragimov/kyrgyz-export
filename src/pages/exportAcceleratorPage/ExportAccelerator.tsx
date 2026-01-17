import { FC } from 'react';
import { AcceleratorSliderImg, DataHeroBlock } from '@shared/constants/consts';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExportAccelerator, LinksBlockAccelerator } from '@modules/export-accelerator-block';
import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';

export const ExportAcceleratorPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.exportAccelerator} />
      <ExportAccelerator />
      <ImageSlider images={AcceleratorSliderImg} />
      <LinksBlockAccelerator />
    </>
  );
};
