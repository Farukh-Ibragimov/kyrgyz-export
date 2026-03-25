import { useEffect } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';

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
      // Check if element has meaningful text content
      const tagName = element.tagName.toLowerCase();
      
      // Skip form inputs, buttons, and other interactive elements that have their own labels
      if (['input', 'textarea', 'select', 'button'].includes(tagName)) {
        return '';
      }

      // Get text from various elements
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
      
      // For elements with placeholder
      if (element.getAttribute('placeholder')) {
        return element.getAttribute('placeholder') || '';
      }
      
      return '';
    };

    // Add event listeners to all elements with text
    const addListeners = () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach(element => {
        (element as HTMLElement).addEventListener('mouseenter', handleMouseEnter);
      });
    };

    // Initial setup
    addListeners();

    // Watch for DOM changes
    const observer = new MutationObserver(() => {
      addListeners();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach(element => {
        (element as HTMLElement).removeEventListener('mouseenter', handleMouseEnter);
      });
      observer.disconnect();
    };
  }, [isSpeechEnabled, speakText]);

  // Return the setup function for manual initialization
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
      // Check if element has meaningful text content
      const tagName = element.tagName.toLowerCase();
      
      // Skip form inputs, buttons, and other interactive elements that have their own labels
      if (['input', 'textarea', 'select', 'button'].includes(tagName)) {
        return '';
      }

      // Get text from various elements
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
      
      // For elements with placeholder
      if (element.getAttribute('placeholder')) {
        return element.getAttribute('placeholder') || '';
      }
      
      return '';
    };

    // Add event listeners to all elements with text
    const addListeners = () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach(element => {
        (element as HTMLElement).addEventListener('mouseenter', handleMouseEnter);
      });
    };

    // Initial setup
    addListeners();

    // Watch for DOM changes
    const observer = new MutationObserver(() => {
      addListeners();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      const allElements = document.querySelectorAll('*');
      allElements.forEach(element => {
        (element as HTMLElement).removeEventListener('mouseenter', handleMouseEnter);
      });
      observer.disconnect();
    };
  };
};
