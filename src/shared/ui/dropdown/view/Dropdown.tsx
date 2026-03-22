import styles from './Dropdown.module.scss';
import { DropdownProps } from '../types/types';
import React, { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';
import { IconArrowDown } from '@shared/assets/icons/Icons';
import classNames from 'classnames';

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  placeholder = 'Выберите опцию',
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className={classNames(styles.dropdown, { [styles.open]: isOpen }, className)}
    >
      {/* Toggle */}
      <button
        type='button'
        className={styles.dropdownTitle}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup='listbox'
        aria-expanded={isOpen}
      >
        <Typography
          variant='microBody'
          color='black'
          weight='regular'
          className={styles.dropdownButton}
        >
          {selectedOption?.label ?? placeholder}
        </Typography>

        <span
          className={classNames(styles.iconWrapper, {
            [styles.rotated]: isOpen,
          })}
        >
          <IconArrowDown />
        </span>
      </button>

      {/* Menu */}
      {isOpen && (
        <ul className={styles.dropdownMenu} role='listbox'>
          {options
            .filter((opt) => opt.value !== value)
            .map((opt) => (
              <li
                key={opt.value}
                role='option'
                tabIndex={0}
                className={styles.option}
                onClick={() => handleSelect(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSelect(opt.value);
                }}
              >
                <Typography variant='microBody' color='black'>
                  {opt.label}
                </Typography>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
};
