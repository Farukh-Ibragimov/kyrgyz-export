import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AccessibilityContextType {
  isAccessibilityMode: boolean;
  toggleAccessibilityMode: () => void;
  fontSize: 'normal' | 'large' | 'extra-large';
  setFontSize: (size: 'normal' | 'large' | 'extra-large') => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  colorScheme: 'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green';
  setColorScheme: (scheme: 'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green') => void;
  showImages: boolean;
  toggleShowImages: () => void;
  isSpeechEnabled: boolean;
  toggleSpeech: () => void;
  speakText: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

interface AccessibilityProviderProps {
  children: ReactNode;
}

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra-large'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [colorScheme, setColorScheme] = useState<'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green'>('normal');
  const [showImages, setShowImages] = useState(true);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('accessibility-mode');
    const savedFontSize = localStorage.getItem('accessibility-font-size') as 'normal' | 'large' | 'extra-large';
    const savedContrast = localStorage.getItem('accessibility-high-contrast');
    const savedColorScheme = localStorage.getItem('accessibility-color-scheme') as 'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green';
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

    root.classList.remove('color-normal', 'color-bw', 'color-wb', 'color-blue', 'color-brown', 'color-green');
    root.classList.add(`color-${colorScheme}`);

    if (showImages) {
      root.classList.remove('hide-images');
    } else {
      root.classList.add('hide-images');
    }
  }, [isAccessibilityMode, fontSize, highContrast, colorScheme, showImages, isSpeechEnabled]);

  const toggleAccessibilityMode = () => {
    setIsAccessibilityMode(prev => !prev);
  };

  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };

  const toggleShowImages = () => {
    setShowImages(prev => !prev);
  };

  const toggleSpeech = () => {
    setIsSpeechEnabled(prev => !prev);
  };

  const speakText = (text: string) => {
    if (isSpeechEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    }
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
        colorScheme,
        setColorScheme,
        showImages,
        toggleShowImages,
        isSpeechEnabled,
        toggleSpeech,
        speakText,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};
