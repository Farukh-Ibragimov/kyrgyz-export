import { footerNav } from '@shared/constants/consts';
import { Typography } from '@shared/ui';
import { Link } from 'react-router-dom';

type NavProps = {
  nav: typeof footerNav;
  columnClass: string;
  linkClass: string;
  textClass: string;
  onNavigate: (path: string) => void;
};

export const FooterNav = ({ nav, columnClass, linkClass, textClass, onNavigate }: NavProps) => (
  <>
    {nav.map((group, index) => (
      <div key={index} className={columnClass}>
        {group.links.map((link, linkIndex) => (
          <Link
            key={linkIndex}
            to={link.path}
            className={linkClass}
            onClick={() => onNavigate(link.path)}
          >
            <Typography variant='microBody' color='white' className={textClass}>
              {link.label}
            </Typography>
          </Link>
        ))}
      </div>
    ))}
  </>
);
