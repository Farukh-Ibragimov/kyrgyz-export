import { FC, useEffect } from 'react';
import { ultraFastCertificationService } from '../services/UltraFastCertificationService';

export const UltraFastRouter: FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const prefetchAllPages = async () => {
      ultraFastCertificationService.prefetchAll();
      

    };

    setTimeout(prefetchAllPages, 100);

    const handleLinkHover = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a');
      
      if (link) {
        const href = link.getAttribute('href');
        if (href?.includes('/certification')) {
          ultraFastCertificationService.schedulePrefetch();
        }
      }
    };

    document.addEventListener('mouseover', handleLinkHover);
    
    return () => {
      document.removeEventListener('mouseover', handleLinkHover);
    };
  }, []);

  return <>{children}</>;
};
