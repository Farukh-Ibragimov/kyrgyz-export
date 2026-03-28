import { SearchDetailsCard } from '@shared/ui/cards/searchDetailsCard';
import { FC } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSearchItem } from '../../../hooks/useSearchItem';

export const SearchDetails: FC = () => {
  const { id, type } = useParams<{ id: string; type: string }>();
  const navigate = useNavigate();
  const { data: searchItem, isLoading, error } = useSearchItem(Number(id), type);

  const handleBack = () => {
    navigate('/search');
  };

  if (isLoading) {
    return (
      <section>
        <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
          <h2>Загрузка...</h2>
        </div>
      </section>
    );
  }

  if (error || !searchItem) {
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

  return (
    <section>
      <SearchDetailsCard
        title={searchItem.title || 'Без названия'}
        description={searchItem.description}
        date={searchItem.date}
        type={searchItem.type}
        image={searchItem.image}
        onBack={handleBack}
      />
    </section>
  );
};
