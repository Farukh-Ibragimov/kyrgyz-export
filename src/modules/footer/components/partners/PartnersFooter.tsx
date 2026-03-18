import { Typography } from '@shared/ui';

const PARTNERS = ['Министерство экономики', 'Торгово-промышленная палата'];

export const PartnersFooter = ({ className }: { className: string }) => (
  <div className={className}>
    <Typography variant='body' weight='semiBold' color='white'>
      Партнеры
    </Typography>
    {PARTNERS.map((name, index) => (
      <Typography key={index} variant='microBody' color='white'>
        {name}
      </Typography>
    ))}
  </div>
);
