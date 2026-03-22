import styles from './Input.module.scss';
import { IconError } from '@shared/assets/icons/Icons';
import { phoneMask } from '@hooks/useMask';
import { memo, useId, type ReactElement } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Dropdown } from '@shared/ui/dropdown/view/Dropdown';
import { Typography } from '@shared/ui/typography/view/Typography';

type InputType = 'text' | 'textarea' | 'phone';

type PhoneValue = {
  code: string;
  number: string;
};
interface CustomInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  placeholder?: string;
  control: Control<T>;
  required?: boolean;
  disabled?: boolean;

  type?: InputType;
  error?: string;
}

const PHONE_CODES = [
  { value: '+1', label: 'US' },
  { value: '+996', label: 'KG' },
  { value: '+7', label: 'RU' },
];

export const CustomInput = memo(
  <T extends FieldValues>({
    label,
    name,
    placeholder,
    control,
    required,
    type = 'text',
    error,
    disabled,
  }: CustomInputProps<T>) => {
    const inputId = useId();
    const errorId = `${inputId}-error`;

    return (
      <div className={styles.wrapper}>
        <label htmlFor={inputId} className={styles.label}>
          <Typography variant='microBody2'>{label}</Typography>
        </label>

        <Controller
          name={name}
          control={control}
          rules={{ required }}
          render={({ field }) => {
            const phoneValue: PhoneValue = field.value ?? { code: '+1', number: '' };
            return (
              <div className={styles.inputContainer}>
                {type === 'phone' && (
                  <div className={styles.phoneSelect}>
                    <Dropdown
                      className={styles.phoneDropdown}
                      options={PHONE_CODES}
                      value={phoneValue.code}
                      onChange={(code) => {
                        const newNumber = phoneMask(code, code);
                        field.onChange({
                          code,
                          number: newNumber,
                        });
                      }}
                    />
                  </div>
                )}

                {type === 'textarea' ? (
                  <textarea
                    {...field}
                    id={inputId}
                    placeholder={placeholder}
                    aria-invalid={!!error}
                    aria-describedby={error ? errorId : undefined}
                    className={`${styles.input} ${styles.area} ${error ? styles.error : ''}`}
                  />
                ) : (
                  <>
                    <input
                      id={inputId}
                      placeholder={
                        type === 'phone' ? `${phoneValue.code} (___) ___-___` : placeholder
                      }
                      aria-invalid={!!error}
                      aria-describedby={error ? errorId : undefined}
                      className={`${styles.input} ${error ? styles.error : styles.default} ${disabled ? styles.disabled : ''} ${type === 'phone' ? styles.phoneInput : ''}`}
                      value={type === 'phone' ? phoneValue.number : field.value}
                      onChange={(e) =>
                        field.onChange(
                          type === 'phone'
                            ? {
                                ...phoneValue,
                                number: phoneMask(e.target.value, phoneValue.code),
                              }
                            : e.target.value,
                        )
                      }
                    />
                    {error && <IconError className={styles.errorIcon} />}
                  </>
                )}
              </div>
            );
          }}
        />

        {error && (
          <>
            <Typography variant='microBody2' color='text' className={styles.helperText}>
              {error}
            </Typography>
            <Typography variant='error' className={styles.errorText}>
              Ошибка
            </Typography>
          </>
        )}
      </div>
    );
  },
) as <T extends FieldValues>(props: CustomInputProps<T>) => ReactElement;
