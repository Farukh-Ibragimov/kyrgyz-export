import { SearchDetailsCard } from '@shared/ui/cards/searchDetailsCard';
import { FC } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { resolveAssetUrl } from '@shared/lib/resolveAssetUrl';
import type { SearchResult } from '../../../types/api';

export const SearchDetails: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stateItem = (location.state as { item?: SearchResult })?.item;
  const searchItem = stateItem;

  const handleBack = () => {
    navigate('/search');
  };

  if (!searchItem) {
    return (
      <section>
        <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
          <h2>Материал не найден</h2>
          <p>К сожалению, запрошенный материал не найден или был удален.</p>
          <button
            onClick={handleBack}
            style={{
              padding: '12px 24px',
              backgroundColor: '#0066B3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            Вернуться к поиску
          </button>
        </div>
      </section>
    );
  }

  const mainDetail = searchItem.details?.[0];
  const displayTitle = mainDetail?.title || searchItem.title;
  const displayDescription = mainDetail?.description || searchItem.description;
  const fixedDetails = searchItem.details?.map(detail => ({
    ...detail,
    pdf: resolveAssetUrl(detail.pdf),
    image: resolveAssetUrl(detail.image),
    whatsapp: detail.whatsapp,
    telegram: detail.telegram,
    facebook: detail.facebook,
  }));

  return (
    <section>
      <SearchDetailsCard
        title={displayTitle || 'Без названия'}
        description={displayDescription}
        date={searchItem.date || searchItem.data_text}
        type={searchItem.type}
        images={searchItem.images}
        details={fixedDetails}
        onBack={handleBack}
      />
    </section>
  );
};
