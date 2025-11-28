import { useContactForm } from '@hooks/useContactForm'
import { Accordion } from '@shared/ui/accordion/view/Accordion'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard'
import { CaravanCard } from '@shared/ui/cards/caravanCard/view/CaravanCard'
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard'
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard'
import { NewsCard } from '@shared/ui/cards/newsCard/view/NewsCard'
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard'
import { PersonCard } from '@shared/ui/cards/personCard/view/PersonCard'
import { ServiceCard } from '@shared/ui/cards/serviceCard/view/ServiceCard'
import { StatisticsCard } from '@shared/ui/cards/statisticsCard/view/StatisticsCard'
import { StepsToExport } from '@shared/ui/cards/stepsToExport/view/StepsToExport'
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard'
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCardd/view/TradeHouseCard'
// import { ContactFormData } from '@shared/ui/contactForm/types/types'
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm'
import { Dropdown } from '@shared/ui/dropdown/view/Dropdown'
import { Field } from '@shared/ui/field/view/Field'
import { Input } from '@shared/ui/input/view/Input'
import { PhoneField } from '@shared/ui/phoneField/view/PhoneField'
import { Search } from '@shared/ui/search/view/Search'
import { TextareaInput } from '@shared/ui/textareaInput/view/TextareaInput'

export const HomePage = () => {
  const handleClick = () => {
    // console.log('Button clicked!')
  }
  const { isOpen, open, close } = useContactForm()

  // const handleSubmit = (data: ContactFormData) => {
  //   console.log('Form data submitted:', data)
  //   close()
  // }
  const options = [
    { value: '1', label: 'Опция 1' },
    { value: '2', label: 'Опция 2' },
    { value: '3', label: 'Опция 3' },
  ]
  return (
    <div>
      <h1>Тестирование UI Kit</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px' }}>
        <h2>Синие кнопки</h2>
        <CustomButton
          color='blue'
          variant='primary'
          onClick={handleClick}
        >
          Синяя Primary
        </CustomButton>
        <CustomButton
          color='blue'
          variant='secondary'
          onClick={handleClick}
        >
          Синяя Secondary
        </CustomButton>
        <CustomButton
          color='blue'
          variant='text'
          onClick={handleClick}
        >
          Синяя Text
        </CustomButton>
        <CustomButton
          color='blue'
          variant='circle'
          onClick={handleClick}
        >
          &gt;
        </CustomButton>
        <h2>Оранжевые кнопки</h2>
        <CustomButton
          color='orange'
          variant='primary'
          onClick={handleClick}
        >
          Оранжевая Primary
        </CustomButton>
        <CustomButton
          color='orange'
          variant='secondary'
          onClick={handleClick}
        >
          Оранжевая Secondary
        </CustomButton>
        <CustomButton
          color='orange'
          variant='text'
          onClick={handleClick}
        >
          Оранжевая Text
        </CustomButton>
        <CustomButton
          color='orange'
          variant='circle'
          onClick={handleClick}
        >
          &gt;
        </CustomButton>
        <h2>Disabled кнопки</h2>
        <CustomButton
          color='blue'
          variant='primary'
          disabled
        >
          Blue Primary Disabled
        </CustomButton>
        <CustomButton
          color='blue'
          variant='secondary'
          disabled
        >
          Blue Secondary Disabled
        </CustomButton>
        <CustomButton
          color='blue'
          variant='text'
          disabled
        >
          Blue Text Disabled
        </CustomButton>
        <CustomButton
          color='blue'
          variant='circle'
          disabled
        >
          &gt;
        </CustomButton>
        <CustomButton
          color='orange'
          variant='primary'
          disabled
        >
          Orange Primary Disabled
        </CustomButton>
        <CustomButton
          color='orange'
          variant='secondary'
          disabled
        >
          Orange Secondary Disabled
        </CustomButton>
        <CustomButton
          color='orange'
          variant='text'
          disabled
        >
          Orange Text Disabled
        </CustomButton>
        <CustomButton
          color='orange'
          variant='circle'
          disabled
        >
          &gt;
        </CustomButton>
        <Field label='Option 1' />
        <Field
          label='Option 2'
          defaultChecked
        />
        <h2>Dropdown</h2>
        <Dropdown
          options={options}
          placeholder='Выберите опцию'
        />
        <Dropdown
          options={options}
          defaultValue='2'
          placeholder='Выберите опцию'
        />
        <Dropdown
          options={options}
          // onChange={(value) => console.log('Выбрано:', value)}
        />
        <h2>Search</h2>
        <Search
          variant='default'
          placeholder='Поиск'
        />
        <Search
          variant='variant2'
          placeholder='Поиск'
        />
        <h2>Accordion</h2>
        <Accordion
          title='Заголовок 1'
          content='Это содержимое аккордеона. Здесь может быть любой текст описания или контента.'
        />
        <Accordion
          title='Заголовок 2'
          content='Наш центр предоставляет полное сопровождение при подготовке всех необходимых документов для экспорта в Кыргызстан. Специалисты помогают оформить контракты, сертификаты, лицензии и таможенные декларации, объясняют требования законодательства и дают практические рекомендации по правильной подготовке документов. Это позволяет компаниям минимизировать риски задержек на таможне и избежать ошибок, которые могут привести к финансовым потерям или штрафам.'
          defaultOpened={true}
        />
        <Accordion
          title='Заголовок 3'
          content='Третье содержимое аккордеона.'
          // onChange={(opened) => console.log('Accordion opened:', opened)}
        />
        <h2>Input</h2>
        <Input
          variant='error'
          label='Поле с ошибкой'
          placeholder='Введите email'
          error={true}
          helperText='This is a hint text to help user'
          errorText='Неверный формат email'
        />
        <Input
          label='Обычное поле'
          placeholder='Введите текст'
        />
        <Input
          variant='error'
          label='Поле с ошибкой'
          placeholder='Введите текст'
          error={true}
          errorText='Обязательное поле'
          helperText='This is a hint text to help user'
        />
        <Input
          label='Отключенное поле'
          placeholder='Неактивно'
          disabled={true}
        />
        <h2>Phone Field</h2>
        <PhoneField
          variant='error'
          label='Номер телефона'
          error={true}
          errorText='Неверный формат номера'
          helperText='This is a hint text to help user'
        />
        <PhoneField
          label='Номер телефона'
          placeholder='Введите номер'
        />
        <PhoneField
          label='Отключенный номер'
          placeholder='Неактивно'
          disabled={true}
        />
        <h2>Textarea Input</h2>
        <TextareaInput
          label='Описание'
          placeholder='Введите описание'
        />
        <TextareaInput
          label='Описание'
          placeholder='Неактивно'
          disabled={true}
        />
        <TextareaInput
          variant='error'
          label='Описание'
          error={true}
          helperText='This is a hint text to help user'
          errorText='Обязательное поле'
        />
        <TextareaInput
          variant='error'
          label='Описание'
          error={true}
          errorText='Слишком короткое описание'
          helperText='This is a hint text to help user'
        />
        <TextareaInput
          label='Описание'
          placeholder='Введите подробное описание'
          rows={6}
        />
        <h2>Contact Form</h2>
        <CustomButton
          color='blue'
          variant='primary'
          onClick={open}
        >
          Открыть контактную форму
        </CustomButton>
        <ContactForm
          isOpen={isOpen}
          onClose={close}
          // onSubmit={handleSubmit}
        />
        <EventCard
          imageUrl=''
          date='09.09.25'
          title='Заголовок мероприятия и выставки (до 120 символов)'
          duration='07.07.2025 - 09.07.2025'
          location='Город 7, Страна 0 Город 7, Страна 0'
          organizer='Организатор мероприятия 7 (до 150 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.'
          sector='Сектор'
          onDetailsClick={() => window.open('/event-details')}
        />
        <TradeHouseCard
          imageUrl='/path/to/trade-house-image.jpg'
          imageAlt='Торговый дом экспорта'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          // onLearnMoreClick={() => console.log('Learn more clicked')}
        />
        <AnalyticsCard
          imageUrl='/path/to/analytics-image.jpg'
          imageAlt='Аналитика экспорта'
          date='09.09.25'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          // onDetailsClick={() => console.log('Details clicked')}
        />
        <StatisticsCard
          number='150+'
          title='Партнёрских компаний'
          description='Сформировали сеть проверенных компаний в ключевых отраслях и регионах. Это ускоряет поиск покупателей.'
        />
        <PersonCard
          imageUrl='/path/to/person-image.jpg'
          imageAlt='Таалайбек Асанов'
          name='Таалайбек Айбек уулу Асанов'
          position='Генеральный директор. Руководство центром и стратегическое развитие.'
        />
        <StructureCard
          name='Абдраев Нурбек Тилекович'
          position='Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.'
          email='N.abdraev@export.gov.kg'
          // onEmailClick={(email) => console.log(`Email clicked: ${email}`)}
        />
        <ServiceCard
          title='Заголовок'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          // onButtonClick={() => console.log('Button clicked')}
        />
        <ServiceCard
          title='Заголовок'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          variant='variant2'
          // onButtonClick={() => console.log('Button clicked')}
        />

        <CaravanCard
          imageUrl='/path/to/caravan-image.jpg'
          imageAlt='Караван Экспорта'
          title='Караван Экспорта №1'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.'
          date='07.07.2025 – 09.07.2025'
          // onDetailsClick={() => console.log('Details clicked')}
        />

        <NewsEventCard
          imageUrl='/path/to/news-image.jpg'
          imageAlt='Новость'
          date='09.09.25'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          sector='Сектор'
          // onDetailsClick={() => console.log('Details clicked')}
        />

        <CustomCard
          avatarUrl='/path/to/avatar.jpg'
          avatarAlt='Аватар'
          title='Заголовок новости 1 — короткий и ёмкий (до 120 символов)'
          description='Краткое описание новости (до 250 символов). Пример текста, дающий пользователю понимание содержания карточки.'
          // onDetailsClick={() => console.log('Details clicked')}
        />

        <NewsCard
          imageUrl='/path/to/news-image.jpg'
          title='Заголовок новости'
          date='12.09.2025'
          ministry='Министерство экономики'
          description='Краткое описание новости с ссылкой на источник'
        />

        <StepsToExport
          stepNumber={1}
          title='Заголовок'
          // onClick={(isClicked) => console.log('Step clicked:', isClicked)}
        />
      </div>
    </div>
  )
}