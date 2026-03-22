import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExportAccelerator, LinksBlockAccelerator } from '@modules/export-accelerator-block';
import { AcceleratorSliderImg, DataHeroBlock } from '@shared/constants/consts';
import { ImageSlider } from '@shared/ui';
import { FC } from 'react';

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
