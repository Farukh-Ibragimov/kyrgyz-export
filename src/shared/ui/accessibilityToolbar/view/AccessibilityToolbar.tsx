import styles from './AccessibilityToolbar.module.scss';
import { useAccessibility } from '../../../../contexts/AccessibilityContext.shared';
import React, { useState, useEffect, FC } from 'react';

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const VolumeOnIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
);

const VolumeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <line x1="23" y1="9" x2="17" y2="15"></line>
    <line x1="17" y1="9" x2="23" y2="15"></line>
  </svg>
);

export const AccessibilityToolbar: React.FC = () => {
  const {
    isAccessibilityMode,
    toggleAccessibilityMode,
    fontSize,
    setFontSize,
    colorScheme,
    setColorScheme,
    highContrast,
    toggleHighContrast,
    setHighContrast,
    showImages,
    toggleShowImages,
    setShowImages,
    isSpeechEnabled,
    toggleSpeech,
    speakText,
  } = useAccessibility();

  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleClick = () => {
    if (!isAccessibilityMode) {
      toggleAccessibilityMode();
      setIsExpanded(true);
    } else {
      setIsExpanded(true);
    }
  };


  const handleFontSizeIncrease = () => {
    if (fontSize === 'normal') {
      setFontSize('large');
      // speakText('Увеличен размер шрифта');
    } else if (fontSize === 'large') {
      setFontSize('extra-large');
      // speakText('Максимальный размер шрифта');
    }
  };

  const handleFontSizeDecrease = () => {
    if (fontSize === 'extra-large') {
      setFontSize('large');
      // speakText('Уменьшен размер шрифта');
    } else if (fontSize === 'large') {
      setFontSize('normal');
      // speakText('Обычный размер шрифта');
    }
  };

  const handleColorSchemeChange = (scheme: typeof colorScheme) => {
    setColorScheme(scheme);
    const schemeNames = {
      normal: 'Обычная цветовая схема',
      bw: 'Черно-белая схема',
      wb: 'Бело-черная схема',
      blue: 'Синяя схема',
      brown: 'Коричневая схема',
      green: 'Зеленая схема',
    };
    // speakText(schemeNames[scheme]);
  };

  const handleToggleImages = () => {
    toggleShowImages();
    // speakText(showImages ? 'Изображения скрыты' : 'Изображения показаны');
  };

  const handleToggleSpeech = () => {
    toggleSpeech();
    // speakText(isSpeechEnabled ? 'Синтез речи выключен' : 'Синтез речи включен');
  };

  const handleNormalVersion = () => {
    setFontSize('normal');
    setColorScheme('normal');
    setHighContrast(false);
    setShowImages(true);
    if (isSpeechEnabled) {
      toggleSpeech();
    }
    toggleAccessibilityMode();
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        className={styles.accessibilityToggle}
        onClick={handleToggleClick}
        title='Настройки доступности'
        aria-label='Настройки доступности'
      >
        <EyeIcon />
      </button>
    );
  }

  return (
    <div className={`${styles.accessibilityToolbar} ${styles.expanded}`}>
      <div className={styles.header}>
        <h3>Специальные возможности</h3>
        <button
          className={styles.toggleBtn}
          onClick={() => setIsExpanded(false)}
          aria-label='Свернуть панель'
        >
          <CloseIcon />
        </button>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <label>Размер шрифта</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={handleFontSizeDecrease}
              className={fontSize === 'normal' ? styles.active : ''}
              aria-label='Уменьшить размер шрифта'
            >
              A−
            </button>
            <button
              onClick={handleFontSizeIncrease}
              className={fontSize === 'extra-large' ? styles.active : ''}
              aria-label='Увеличить размер шрифта'
            >
              A+
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <label>Цвета сайта</label>
          <div className={styles.colorButtons}>
            <button
              onClick={() => handleColorSchemeChange('bw')}
              className={colorScheme === 'bw' ? styles.active : ''}
              aria-label='Черно-белая схема'
            >
              Ч/Б
            </button>
            <button
              onClick={() => handleColorSchemeChange('wb')}
              className={colorScheme === 'wb' ? styles.active : ''}
              aria-label='Бело-черная схема'
            >
              Б/Ч
            </button>
            <button
              onClick={() => handleColorSchemeChange('blue')}
              className={colorScheme === 'blue' ? styles.active : ''}
              aria-label='Синяя схема'
            >
              С
            </button>
            <button
              onClick={() => handleColorSchemeChange('brown')}
              className={colorScheme === 'brown' ? styles.active : ''}
              aria-label='Коричневая схема'
            >
              К
            </button>
            <button
              onClick={() => handleColorSchemeChange('green')}
              className={colorScheme === 'green' ? styles.active : ''}
              aria-label='Зеленая схема'
            >
              З
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <label>Контраст</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={toggleHighContrast}
              className={highContrast ? styles.active : ''}
              aria-label={highContrast ? 'Выключить высокий контраст' : 'Включить высокий контраст'}
            >
              {highContrast ? 'Вкл' : 'Выкл'}
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <label>Изображения</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={handleToggleImages}
              className={!showImages ? styles.active : ''}
              aria-label={showImages ? 'Скрыть изображения' : 'Показать изображения'}
            >
              {showImages ? 'Скрыть' : 'Показать'}
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <label>Синтез речи</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={handleToggleSpeech}
              className={isSpeechEnabled ? styles.active : ''}
              aria-label={isSpeechEnabled ? 'Выключить синтез речи' : 'Включить синтез речи'}
            >
              {isSpeechEnabled ? <VolumeOnIcon /> : <VolumeOffIcon />}
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <button
            onClick={handleNormalVersion}
            className={styles.normalVersionBtn}
            aria-label='Обычная версия сайта'
          >
            Обычная версия
          </button>
        </div>
      </div>
    </div>
  );
};
