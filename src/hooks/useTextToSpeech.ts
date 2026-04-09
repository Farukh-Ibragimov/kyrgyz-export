import { useEffect } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext.shared';

export const useTextToSpeech = () => {
  const { isSpeechEnabled, speakText } = useAccessibility();

  useEffect(() => {
    if (!isSpeechEnabled) return;

    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const text = getTextContent(target);
      if (text && text.trim()) {
        speakText(text);
      }
    };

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

    const addListeners = () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach((element) => {
        (element as HTMLElement).addEventListener('mouseenter', handleMouseEnter);
      });
    };

    addListeners();

    const observer = new MutationObserver(() => {
      addListeners();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach((element) => {
        (element as HTMLElement).removeEventListener('mouseenter', handleMouseEnter);
      });
      observer.disconnect();
    };
  }, [isSpeechEnabled, speakText]);

  return () => {
    if (!isSpeechEnabled) return;

    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const text = getTextContent(target);
      if (text && text.trim()) {
        speakText(text);
      }
    };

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

    const addListeners = () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach((element) => {
        (element as HTMLElement).addEventListener('mouseenter', handleMouseEnter);
      });
    };

    addListeners();

    const observer = new MutationObserver(() => {
      addListeners();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach((element) => {
        (element as HTMLElement).removeEventListener('mouseenter', handleMouseEnter);
      });
      observer.disconnect();
    };
  };
};
