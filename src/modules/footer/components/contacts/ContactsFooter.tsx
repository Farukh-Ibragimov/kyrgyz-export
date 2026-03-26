import styles from '../footer/Footer.module.scss';
import { Typography } from '@shared/ui';
import { IconCall, IconMail, IconLocation } from '@shared/assets/icons/Icons';

interface ContactsFooterProps {
  className?: string;
  contactInfo?: {
    phone: string;
    email: string;
    address: string;
    addressUrl: string;
  };
}

export const ContactsFooter = ({ className, contactInfo }: ContactsFooterProps) => {
  const defaultContactInfo = {
    phone: '+996 550 718 123',
    email: 'kyrgyzexport@gmail.com',
    address: 'Открыть карту в 2ГИС',
    addressUrl: 'https://2gis.kg',
  };

  const info = contactInfo || defaultContactInfo;

  return (
    <div className={className}>
      <Typography variant='body' weight='semiBold' color='white' className={styles.con}>
        Контакты
      </Typography>

      <Typography variant='microBody' color='white' className={styles.info}>
        <IconCall />
        {info.phone}
      </Typography>

      <Typography variant='microBody' color='white' className={styles.info}>
        <IconMail />
        {info.email}
      </Typography>

      <a  
        style={{color: '#FFFFFF'}}
        href={info.addressUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className={styles.info}
      >
        <IconLocation />
        {info.address}
      </a>
    </div>
  );
};
