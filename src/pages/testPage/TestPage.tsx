import { Accordion, ContactForm, CustomButton, CustomInput, Modal, Search, SuccessModal } from '@shared/ui';
import { useState } from 'react';
import './TestPage.scss';
import { useForm } from 'react-hook-form';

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

      <SuccessModal 
        isOpen={isSuccessModalOpen} 
        onClose={() => setIsSuccessModalOpen(false)} 
      />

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
    </div>
  );
};