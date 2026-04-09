import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useEffect } from 'react';

export const TextToSpeechInitializer: React.FC = () => {
  const initializeTextToSpeech = useTextToSpeech();

  useEffect(() => {
    const cleanup = initializeTextToSpeech();

    return cleanup;
  }, []);

  return null;
};
