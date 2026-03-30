import {
  Accordion,
  ContactForm,
  CustomButton,
  CustomInput,
  Modal,
  Search,
  SuccessModal,
} from '@shared/ui';
import { useState } from 'react';
import './TestPage.scss';
import { useForm } from 'react-hook-form';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { CaravanCard } from '@shared/ui/cards/caravanCard/view/CaravanCard';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { ServiceCard } from '@modules/main-hero-block/services-cards-block/components/ServiceCard';
import { IconSteps } from '@modules/main-hero-block/services-cards-block/assets/Icons';
import { StatisticsCard } from '@modules/main-hero-block/statistics-block/components/StatisticsCard';
import { PersonCard } from '@modules/about-page-module/leadership/components/PersonCard';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { StepsToExport } from '@shared/ui/cards/stepsToExport/view/StepsToExport';
import { NewsCard } from '@shared/ui/cards/newsCard/view/NewsCard';
import { GuideCard } from '@shared/ui/cards/guideCard/view/GuideCard';
import { ReviewsCard } from '@shared/ui/cards/reviewsCard/view/ReviewsCard';
import { BriefCard } from '@shared/ui/cards/briefCard/BriefCard';

type FormData = {
  name: string;
  email: string;
  phone: { code: string; number: string };
  message: string;
  phoneError: { code: string; number: string };
  messageError: string;
  disabledField: string;
};

export const TestPage = () => {
  const [searchValue, setSearchValue] = useState('');
  const { control } = useForm<FormData>();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  return (
    <div className='test-page'>
      <h1>Тестирование UI kits</h1>

      <div className='components-grid'>
        <CustomButton variant='primary' onClick={() => setIsContactModalOpen(true)}>
          Открыть контактную форму
        </CustomButton>

        <CustomButton variant='secondary' onClick={() => setIsSuccessModalOpen(true)}>
          Открыть SuccessModal
        </CustomButton>
      </div>

      <SuccessModal isOpen={isSuccessModalOpen} onClose={() => setIsSuccessModalOpen(false)} />

      {isContactModalOpen && (
        <Modal onClose={() => setIsContactModalOpen(false)}>
          <ContactForm />
        </Modal>
      )}

      <div className='components-grid'>
        <CustomButton variant='primary' size='md'>
          Кнопка
        </CustomButton>
        <CustomButton variant='secondary' size='lg'>
          Кнопка
        </CustomButton>
        <CustomButton variant='secondary' color='orange' size='md'>
          Кнопка
        </CustomButton>
        <CustomButton variant='primary' color='orange' size='md'>
          Кнопка
        </CustomButton>
      </div>

      <div className='components-grid'>
        <Accordion title='Заголовок' content='Описание' defaultOpened={true} />
        <Accordion title='Заголовок' content='Описание' />
        <Accordion title='Заголовок' content='Описание' />
      </div>

      <div className='components-grid'>
        <Search placeholder='Поиск' value={searchValue} onChange={setSearchValue} />
      </div>

      <div className='components-grid'>
        <CustomInput
          label='Заголовок'
          name='name'
          placeholder='olivia@untitledui.com'
          control={control}
          type='text'
        />
        <CustomInput
          label='Заголовок'
          name='email'
          placeholder='olivia@untitledui.com'
          control={control}
          type='text'
          error='This is a hint text to help user.'
        />
        <CustomInput
          label='Номер телефона'
          name='phone'
          placeholder='(555) 000-000'
          control={control}
          type='phone'
        />
        <CustomInput
          label='Номер телефона'
          name='phoneError'
          placeholder='(555) 000-000'
          control={control}
          type='phone'
          error='This is a hint text to help user.'
        />
        <CustomInput
          label='Описание'
          name='message'
          placeholder='Введите текст'
          control={control}
          type='textarea'
        />
        <CustomInput
          label='Описание'
          name='messageError'
          placeholder='Введите текст'
          control={control}
          type='textarea'
          error='This is a hint text to help user.'
        />
      </div>

      <h2>Карточки</h2>
      <div className='components-grid'>
        <EventCard
          imageUrl='/images/event1.jpg'
          imageAlt='Event Image'
          date='09.09.25'
          title='Заголовок мероприятия и выставки (до 120 символов)'
          duration='07.07.2025 - 09.07.2025'
          location='Город 7, Страна 0 Город 7, Страна 0'
          organizer='Организатор мероприятия 7 (до 150 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          sector='Сектор'
        />
      </div>
      <div className='components-grid'>
        <TradeHouseCard
          imageUrl='/images/event1.jpg'
          imageAlt='Trade House'
          title='Заголовок'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
        />
      </div>
      <div className='components-grid'>
        <AnalyticsCard
          imageUrl='/images/event1.jpg'
          date='09.09.25'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
        />
      </div>
      <div className='components-grid'>
        <CaravanCard
          imageUrl='/images/event1.jpg'
          title='Караван Экспорта №1'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.'
          date='07.07.2025–09.07.2025'
        />
      </div>
      <div className='components-grid'>
        <NewsEventCard
          imageUrl='/images/event1.jpg'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          date='09.09.25'
          sector='Отчеты'
        />
      </div>
      <div className='components-grid'>
        <CustomCard
          avatarUrl='/images/event1.jpg'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 250 символов). Пример текста, дающий пользователю понимание содержания карточки.'
        />
      </div>
      <div className='components-grid'>
        <ServiceCard
          title='Помощь экспортерам'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={<IconSteps color='currentColor' />}
        />
      </div>
      <div className='components-grid'>
        <StatisticsCard
          number='150+'
          title='Партнёрских компаний'
          description='Сформировали сеть проверенных компаний в ключевых отраслях и регионах. Это ускоряет поиск покупателей.'
        />
      </div>
      <div className='components-grid'>
        <PersonCard
          imageUrl='/image'
          imageAlt='Таалайбек Айбек уулу Асанов'
          name='Таалайбек Айбек уулу Асанов'
          position='Генеральный директор. Руководство центром и стратегическое развитие.'
        />
      </div>
      <div className='components-grid'>
        <StructureCard
          name='Абдраев Нурбек Тилекович'
          position='Должность:  Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.'
          email='N.abdraev@export.gov.kg'
        />
      </div>
      <div className='components-grid'>
        <StepsToExport
          stepNumber={1}
          title='Заголовок'
          isActive={true}
          onClick={() => {
            return 'Hello';
          }}
        />
      </div>
      <div className='components-grid'>
        <NewsCard
          imageUrl='/images/news1.jpg'
          title='Финансовые инструменты для малого бизнеса'
          date='12.08.25'
          ministry='Министерство экономики'
          description='Малые компании получают доступ к кредитам'
        />
      </div>
      <div className='components-grid'>
        <GuideCard
          title='Как провести SWOT-анализ компании'
          description='пошаговое объяснение, как определить сильные и слабые стороны компании, чтобы построить правильную стратегию для экспорта.'
          additionalInfo='Сектор'
        />
      </div>
      <div className='components-grid'>
        <ReviewsCard
          imageUrl='/images/review1.jpg'
          title='Отчет по мировым экспортным трендам 2025'
          date='12.08.25'
          description='в этом обзоре рассказывается о том, какие направления экспорта будут самыми прибыльными в 2025 году и на что стоит обрати...'
        />
      </div>
      <div className='components-grid'>
        <BriefCard
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          date='07.07.2025'
          memory='1.2 MB'
          fileUrl='https://example.com/sample.pdf'
        />
      </div>
    </div>
  );
};
