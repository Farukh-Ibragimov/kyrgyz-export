import { SearchDetailsCard } from '@shared/ui/cards/searchDetailsCard';
import { FC } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import type { SearchResult } from '../../../types/api';

export const SearchDetails: FC = () => {
  const { id, type, model } = useParams<{ id: string; type: string; model: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const stateItem = (location.state as { item?: SearchResult })?.item;
  
  // If we have state from navigation, use it directly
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

  // Get main detail item (first one) or fallback to search item
  const mainDetail = searchItem.details?.[0];
  
  // Use detail data if available, otherwise use search item data
  const displayTitle = mainDetail?.title || searchItem.title;
  const displayDescription = mainDetail?.description || searchItem.description;
  
  const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1/', '') || 'https://kyrgyz-expo.geekspro.kg';

  // Fix details PDF and image URLs
  const fixedDetails = searchItem.details?.map(detail => ({
    ...detail,
    pdf: detail.pdf?.startsWith('http') ? detail.pdf : `${apiBaseUrl}${detail.pdf}`,
    image: detail.image?.startsWith('http') ? detail.image : `${apiBaseUrl}${detail.image}`,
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
