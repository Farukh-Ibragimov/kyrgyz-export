import { AccessibilityContext } from './AccessibilityContext.shared';
import React, { ReactNode, useEffect, useState, createContext, useContext } from 'react';

interface AccessibilityProviderProps {
  children: ReactNode;
}

const FONT_SIZE_STEP = 5;
const TEXT_ELEMENT_SELECTOR = [
  'a',
  'button',
  'em',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'input',
  'label',
  'li',
  'p',
  'select',
  'small',
  'span',
  'strong',
  'td',
  'textarea',
  'th',
].join(',');

const getFontSizeOffset = (size: 'normal' | 'large' | 'extra-large') => {
  if (size === 'large') return FONT_SIZE_STEP;
  if (size === 'extra-large') return FONT_SIZE_STEP * 2;

  return 0;
};

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra-large'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [colorScheme, setColorScheme] = useState<
    'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green'
  >('normal');
  const [showImages, setShowImages] = useState(true);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('accessibility-mode');
    const savedFontSize = localStorage.getItem('accessibility-font-size') as
      | 'normal'
      | 'large'
      | 'extra-large';
    const savedContrast = localStorage.getItem('accessibility-high-contrast');
    const savedColorScheme = localStorage.getItem('accessibility-color-scheme') as
      | 'normal'
      | 'bw'
      | 'wb'
      | 'blue'
      | 'brown'
      | 'green';
    const savedShowImages = localStorage.getItem('accessibility-show-images');
    const savedSpeech = localStorage.getItem('accessibility-speech');

    if (savedMode === 'true') {
      setIsAccessibilityMode(true);
    }
    if (savedFontSize) {
      setFontSize(savedFontSize);
    }
    if (savedContrast === 'true') {
      setHighContrast(true);
    }
    if (savedColorScheme) {
      setColorScheme(savedColorScheme);
    }
    if (savedShowImages === 'false') {
      setShowImages(false);
    }
    if (savedSpeech === 'true') {
      setIsSpeechEnabled(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('accessibility-mode', isAccessibilityMode.toString());
    localStorage.setItem('accessibility-font-size', fontSize);
    localStorage.setItem('accessibility-high-contrast', highContrast.toString());
    localStorage.setItem('accessibility-color-scheme', colorScheme);
    localStorage.setItem('accessibility-show-images', showImages.toString());
    localStorage.setItem('accessibility-speech', isSpeechEnabled.toString());

    const root = document.documentElement;

    if (isAccessibilityMode) {
      root.classList.add('accessibility-mode');
    } else {
      root.classList.remove('accessibility-mode');
    }

    root.classList.remove('font-normal', 'font-large', 'font-extra-large');
    root.classList.add(`font-${fontSize}`);

    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    root.classList.remove(
      'color-normal',
      'color-bw',
      'color-wb',
      'color-blue',
      'color-brown',
      'color-green',
    );
    root.classList.add(`color-${colorScheme}`);

    if (showImages) {
      root.classList.remove('hide-images');
    } else {
      root.classList.add('hide-images');
    }
  }, [isAccessibilityMode, fontSize, highContrast, colorScheme, showImages, isSpeechEnabled]);

  useEffect(() => {
    const fontSizeOffset = getFontSizeOffset(fontSize);

    const applyFontSize = (element: HTMLElement) => {
      if (!element.dataset.accessibilityBaseFontSize) {
        element.dataset.accessibilityBaseFontSize = window.getComputedStyle(element).fontSize;
        element.dataset.accessibilityInlineFontSize = element.style.fontSize;
      }

      const baseFontSize = Number.parseFloat(element.dataset.accessibilityBaseFontSize);

      if (!Number.isFinite(baseFontSize)) return;

      if (fontSizeOffset === 0) {
        if (element.dataset.accessibilityInlineFontSize) {
          element.style.fontSize = element.dataset.accessibilityInlineFontSize;
        } else {
          element.style.removeProperty('font-size');
        }

        delete element.dataset.accessibilityBaseFontSize;
        delete element.dataset.accessibilityInlineFontSize;
        return;
      }

      element.style.setProperty('font-size', `${baseFontSize + fontSizeOffset}px`, 'important');
    };

    const applyFontSizeToDocument = () => {
      const elements = Array.from(document.querySelectorAll<HTMLElement>(TEXT_ELEMENT_SELECTOR));

      elements.forEach(applyFontSize);
    };

    applyFontSizeToDocument();

    if (fontSizeOffset === 0) {
      return;
    }

    const observer = new MutationObserver(() => {
      applyFontSizeToDocument();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [fontSize]);

  const toggleAccessibilityMode = () => {
    setIsAccessibilityMode((prev) => !prev);
  };

  const toggleHighContrast = () => {
    setHighContrast((prev) => !prev);
  };

  const toggleShowImages = () => {
    setShowImages((prev) => !prev);
  };

  const toggleSpeech = () => {
    setIsSpeechEnabled((prev) => !prev);
  };

  const speakText = (text: string) => {
    return;
  };

  return (
    <AccessibilityContext.Provider
      value={{
        isAccessibilityMode,
        toggleAccessibilityMode,
        fontSize,
        setFontSize,
        highContrast,
        toggleHighContrast,
        setHighContrast,
        colorScheme,
        setColorScheme,
        showImages,
        toggleShowImages,
        setShowImages,
        isSpeechEnabled,
        toggleSpeech,
        speakText,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};
