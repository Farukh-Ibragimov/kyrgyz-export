import styles from '../footer/Footer.module.scss';
import { footerInfoIcons } from '@shared/constants/consts';
import { Typography } from '@shared/ui';

export const ContactsFooter = ({ className }: { className: string }) => (
  <div className={className}>
    <Typography variant='body' weight='semiBold' color='white' className={styles.con}>
      Контакты
    </Typography>

    {footerInfoIcons.map((item, index) => (
      <Typography key={index} variant='microBody' color='white' className={styles.info}>
        <item.Icon />
        {item.text}
      </Typography>
    ))}
  </div>
);
