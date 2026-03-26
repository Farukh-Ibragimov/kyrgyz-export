import { Typography } from '@shared/ui';

interface PartnersFooterProps {
  className?: string;
  partnersText?: string;
}

export const PartnersFooter = ({ className, partnersText }: PartnersFooterProps) => {
  const defaultPartnersText = '<p>Министерство экономики</p><p>Торгово-промышленная палата</p>';
  const text = partnersText || defaultPartnersText;

  return (
    <div className={className}>
      <Typography variant='body' weight='semiBold' color='white'>
        Партнеры
      </Typography>
      <div dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
};
