import styles from './ContactForm.module.scss';
import { FormFields, schema } from '../val/val';
import React, { useState } from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CustomInput } from '@shared/ui/input/view/Input';
import { CustomButton } from '@shared/ui/button/view/CustomButton';

import { contactService } from '@services/api';
import { ContactFormData } from '@shared/ui/contactForm/types/types';
import { SuccessModal } from '@shared/ui';
import { useApiMutation } from '@hooks/useApi';


interface ContactFormProps {
  onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const { mutate: submitForm } = useApiMutation<any, ContactFormData>(
    contactService.submitForm,
    {
      onSuccess: () => {
        reset();
        onSuccess?.();
        setTimeout(() => setIsSuccessModalOpen(true), 100);
      },
      onError: (error) => {
        alert(error.message || 'Произошла ошибка при отправке сообщения');
      },
    }
  );

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      description: '',
      phone: {
        code: '+1',
        number: '',
      },
    },
  });
  const fields = [
    {
      name: 'name' as const,
      label: 'Имя',
      placeholder: 'Имя',
      type: 'text' as const,
      error: errors.name?.message,
      className: styles.inputWrapper,
    },
    {
      name: 'phone' as const,
      label: 'Телефон',
      placeholder: '(555) 000-000',
      type: 'phone' as const,
      error: errors.phone?.message,
      className: styles.inputWrapper,
    },
    {
      name: 'email' as const,
      label: 'Email',
      placeholder: 'olivia@untitledui.com',
      type: 'text' as const,
      error: errors.email?.message,
      className: `${styles.inputWrapper} ${styles.emailField}`,
    },
    {
      name: 'description' as const,
      label: 'Описание',
      placeholder: 'Введите текст',
      type: 'textarea' as const,
      error: errors.description?.message,
      className: styles.inputWrapper,
    },
  ];

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    console.log('Form submitted:', data);
    submitForm({
      name: data.name,
      email: data.email,
      phone: `${data.phone.code} ${data.phone.number}`,
      description: data.description,
    });
  };

  const onError = (errors: any) => {
    console.log('Form validation errors:', errors);
  };

  const handleReset = () => {
    reset({
      name: '',
      email: '',
      description: '',
      phone: { code: '+1', number: '' },
    });
  };

  return (
    <>
      <div className={styles.form}>
        <Typography variant='section'>Контактная форма</Typography>
        <Typography variant='microBody' color='text2' className={styles.subtitle}>
          Заполните форму, чтобы связаться с нами.
        </Typography>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          {fields.map((field) => (
            <div key={field.name} className={field.className}>
              <CustomInput
                label={field.label}
                name={field.name}
                placeholder={field.placeholder}
                type={field.type}
                control={control}
                error={field.error}
              />
            </div>
          ))}
          <Typography variant='microBody2' color='text' className={styles.infoText}>
            Информация: О сроках обратной связи.
            <br />
            Мы отвечаем в течение 1-2 рабочих дней.
          </Typography>
          <div className={styles.buttons}>
            <CustomButton
              type='button'
              onClick={handleReset}
              disabled={!isDirty || isSubmitting}
              variant='text'
            >
              Очистить форму
            </CustomButton>
            <CustomButton type='submit' withArrows={false}>Отправить</CustomButton>
          </div>
        </form>
      </div>
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </>
  );
};
