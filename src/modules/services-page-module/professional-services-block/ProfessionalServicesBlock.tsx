import styles from './ProfessionalServicesBlock.module.scss';
import { useServiceCenterProf } from '@hooks/useServicesCenter';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';

export const ProfessionalServicesBlock: React.FC = () => {
  const { data: profData, isLoading } = useServiceCenterProf();

  if (isLoading) {
    return <div>loading professional services...</div>;
  }

  const serviceData = profData?.[0];

  if (!serviceData) {
    return <div>No services data available</div>;
  }

  const topDesc = serviceData?.top_description || '';

  const afterFirstBr = topDesc
    .split(/<br\s*\/?>/i)
    .slice(1)
    .join('<br />');

  const cleanedText = afterFirstBr.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '');

  const services = cleanedText
    .split(',')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  return (
    <section className={styles.professionalServices}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <div className={styles.textContent}>
              <h2 className={styles.title}>{serviceData?.title}</h2>
              <Typography variant='body' weight='regular' className={styles.description}>
                <span dangerouslySetInnerHTML={{ __html: topDesc.slice(0, 280) }}></span>
              </Typography>
              <ul className={styles.servicesList}>
                {services.map((service, index) => (
                  <li key={index} className={styles.serviceItem}>
                    <Typography variant='body' weight='regular'>
                      {service}
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <img
            className={styles.imageBlock}
            src={resolveImageUrl(serviceData?.image)}
            alt={serviceData?.title}
            onError={applyImageFallback}
          />
        </div>
      </Container>
    </section>
  );
};
