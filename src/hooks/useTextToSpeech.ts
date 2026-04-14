import { useEffect } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext.shared';

export const useTextToSpeech = () => {
  const { isSpeechEnabled, speakText } = useAccessibility();

  useEffect(() => {
    if (!isSpeechEnabled) return;

    const getTextContent = (element: HTMLElement): string => {
      const tagName = element.tagName.toLowerCase();

      if (['input', 'textarea', 'select', 'button'].includes(tagName)) {
        return '';
      }

      if (element.textContent) {
        return element.textContent.trim();
      }

      if (element.getAttribute('aria-label')) {
        return element.getAttribute('aria-label') || '';
      }

      if (element.getAttribute('title')) {
        return element.getAttribute('title') || '';
      }

      if (element.getAttribute('alt')) {
        return element.getAttribute('alt') || '';
      }

      if (element.getAttribute('placeholder')) {
        return element.getAttribute('placeholder') || '';
      }

      return '';
    };

    // Use event delegation instead of adding listeners to all elements
    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const text = getTextContent(target);
      if (text && text.trim()) {
        speakText(text);
      }
    };

    document.body.addEventListener('mouseenter', handleMouseEnter, true);

    return () => {
      document.body.removeEventListener('mouseenter', handleMouseEnter, true);
    };
  }, [isSpeechEnabled, speakText]);

  return () => {};
};
