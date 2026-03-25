import { useEffect } from 'react';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

export const TextToSpeechInitializer: React.FC = () => {
  const initializeTextToSpeech = useTextToSpeech();
  
  useEffect(() => {
    // Initialize text-to-speech when component mounts
    const cleanup = initializeTextToSpeech();
    
    // Cleanup on unmount
    return cleanup;
  }, []);

  // This component doesn't render anything
  return null;
};
