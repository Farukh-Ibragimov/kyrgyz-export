import { createContext, useContext } from 'react';

export interface AccessibilityContextType {
  isAccessibilityMode: boolean;
  toggleAccessibilityMode: () => void;
  fontSize: 'normal' | 'large' | 'extra-large';
  setFontSize: (size: 'normal' | 'large' | 'extra-large') => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  setHighContrast: (value: boolean) => void;
  colorScheme: 'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green';
  setColorScheme: (scheme: 'normal' | 'bw' | 'wb' | 'blue' | 'brown' | 'green') => void;
  showImages: boolean;
  toggleShowImages: () => void;
  setShowImages: (value: boolean) => void;
  isSpeechEnabled: boolean;
  toggleSpeech: () => void;
  speakText: (text: string) => void;
}

export const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
