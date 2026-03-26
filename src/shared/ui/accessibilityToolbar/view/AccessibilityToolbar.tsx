import styles from './AccessibilityToolbar.module.scss';
import { useAccessibility } from '../../../../contexts/AccessibilityContext.shared';
import React, { useState, useEffect } from 'react';

export const AccessibilityToolbar: React.FC = () => {
  const {
    isAccessibilityMode,
    toggleAccessibilityMode,
    fontSize,
    setFontSize,
    colorScheme,
    setColorScheme,
    showImages,
    toggleShowImages,
    isSpeechEnabled,
    toggleSpeech,
    speakText,
  } = useAccessibility();

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (isAccessibilityMode) {
      // Speak "Accessibility mode enabled" when turned on
      speakText('Режим для слабовидящих включен');
    }
  }, [isAccessibilityMode]);

  const handleFontSizeIncrease = () => {
    if (fontSize === 'normal') {
      setFontSize('large');
      speakText('Увеличен размер шрифта');
    } else if (fontSize === 'large') {
      setFontSize('extra-large');
      speakText('Максимальный размер шрифта');
    }
  };

  const handleFontSizeDecrease = () => {
    if (fontSize === 'extra-large') {
      setFontSize('large');
      speakText('Уменьшен размер шрифта');
    } else if (fontSize === 'large') {
      setFontSize('normal');
      speakText('Обычный размер шрифта');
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
    speakText(schemeNames[scheme]);
  };

  const handleToggleImages = () => {
    toggleShowImages();
    speakText(showImages ? 'Изображения скрыты' : 'Изображения показаны');
  };

  const handleToggleSpeech = () => {
    toggleSpeech();
    speakText(isSpeechEnabled ? 'Синтез речи выключен' : 'Синтез речи включен');
  };

  const handleNormalVersion = () => {
    toggleAccessibilityMode();
    setIsExpanded(false);
  };

  // If accessibility mode is not enabled, show toggle button
  if (!isAccessibilityMode) {
    return (
      <button
        className={styles.accessibilityToggle}
        onClick={toggleAccessibilityMode}
        title='Включить режим для слабовидящих'
        aria-label='Включить режим для слабовидящих'
      >
        <span className={styles.eyeIcon}>👁</span>
      </button>
    );
  }

  // If accessibility mode is enabled but not expanded, show compact toggle
  if (!isExpanded) {
    return (
      <button
        className={styles.accessibilityToggle}
        onClick={() => setIsExpanded(true)}
        title='Настройки доступности'
        aria-label='Настройки доступности'
      >
        <span className={styles.eyeIcon}>⚙️</span>
      </button>
    );
  }

  // If accessibility mode is enabled and expanded, show full toolbar
  return (
    <div className={`${styles.accessibilityToolbar} ${styles.expanded}`}>
      <div className={styles.header}>
        <h3>Специальные возможности</h3>
        <button
          className={styles.toggleBtn}
          onClick={() => setIsExpanded(false)}
          aria-label='Свернуть панель'
        >
          ✕
        </button>
      </div>

      <div className={styles.controls}>
        {/* Font Size Controls */}
        <div className={styles.controlGroup}>
          <label>Размер шрифта</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={handleFontSizeDecrease}
              className={fontSize === 'normal' ? styles.active : ''}
              aria-label='Уменьшить размер шрифта'
            >
              A-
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

        {/* Color Scheme Controls */}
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

        {/* Image Controls */}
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

        {/* Speech Synthesis */}
        <div className={styles.controlGroup}>
          <label>Синтез речи</label>
          <div className={styles.buttonGroup}>
            <button
              onClick={handleToggleSpeech}
              className={isSpeechEnabled ? styles.active : ''}
              aria-label={isSpeechEnabled ? 'Выключить синтез речи' : 'Включить синтез речи'}
            >
              {isSpeechEnabled ? '🔊' : '🔇'}
            </button>
          </div>
        </div>

        {/* Normal Version */}
        <div className={styles.controlGroup}>
          <button
            onClick={handleNormalVersion}
            className={styles.normalVersionBtn}
            aria-label='Обычная версия сайта'
          >
            − Обычная версия
          </button>
        </div>
      </div>
    </div>
  );
};
