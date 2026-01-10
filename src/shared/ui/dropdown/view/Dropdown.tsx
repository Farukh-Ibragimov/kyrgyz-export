import styles from './Dropdown.module.scss';
import { DropdownProps, DropdownState } from '../types/types';
import React, { useEffect, useRef, useState } from 'react';

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  defaultValue = '',
  placeholder = 'Выберите опцию',
  onChange,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Закрытие при клике вне dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getDropdownState = (): DropdownState => {
    if (isOpen) return 'open';
    if (isHovered) return 'hover';
    return 'default';
  };

  const dropdownState = getDropdownState();

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  const dropdownClass = `
    ${styles.dropdown}
    ${styles[dropdownState]}
    ${className}
  `.trim();

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const handleClick = () => setIsOpen(!isOpen);

  const handleOptionClick = (optionValue: string) => {
    setSelectedValue(optionValue);
    onChange?.(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={styles.dropdownWrapper} ref={dropdownRef}>
      <div
        className={dropdownClass}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        <span className={styles.text}>{selectedOption ? selectedOption.label : placeholder}</span>
      </div>

      {isOpen && (
        <div className={styles.options}>
          {options.map((option) => (
            <div
              key={option.value}
              className={styles.option}
              onClick={() => handleOptionClick(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
