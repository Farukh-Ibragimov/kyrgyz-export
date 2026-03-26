import styles from './Accordion.module.scss';
import { AccordionProps, AccordionState } from '../types/types';
import React, { useState } from 'react';

export const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  defaultOpened = false,
  onChange,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpened, setIsOpened] = useState(defaultOpened);

  const getAccordionState = (): AccordionState => {
    if (isOpened) return 'opened';
    if (isHovered) return 'hover';
    return 'default';
  };

  const accordionState = getAccordionState();

  const accordionClass = `
    ${styles.accordion}
    ${styles[accordionState]}
    ${className}
    `.trim();

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const handleToggle = () => {
    const newOpenedState = !isOpened;
    setIsOpened(newOpenedState);
    onChange?.(newOpenedState);
  };

  return (
    <div className={accordionClass} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className={styles.header} onClick={handleToggle}>
        <span className={styles.title}>{title}</span>
        <span className={styles.icon}>{isOpened ? '-' : '+'}</span>
      </div>

      {isOpened && (
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: description }}></div>
      )}
    </div>
  );
};
