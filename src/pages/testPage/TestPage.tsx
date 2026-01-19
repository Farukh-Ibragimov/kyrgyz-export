import { Accordion, CustomButton } from '@shared/ui';

export const TestPage = () => {
  return (
    <div className='test-page'>
      <h1>Тестирование UI kits</h1>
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

      <Accordion title='Заголовок' content='Описание' defaultOpened={true} />
      <Accordion title='Заголовок' content='Описание' />
      <Accordion title='Заголовок' content='Описание' />
    </div>
  );
};
