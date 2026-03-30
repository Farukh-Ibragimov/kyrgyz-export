import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useEffect } from 'react';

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
