import { useState } from 'react';

interface SpeechResultLike {
  isFinal: boolean;
  0: { transcript: string };
}

interface SpeechEventLike {
  results: { [index: number]: SpeechResultLike; length: number };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechConstructor = new () => SpeechRecognitionLike;

const getSpeechConstructor = (): SpeechConstructor | undefined => {
  const speechWindow = window as unknown as {
    SpeechRecognition?: SpeechConstructor;
    webkitSpeechRecognition?: SpeechConstructor;
  };
  return speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
};

export function useVoiceSearch(onResult: (transcript: string) => void) {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState('');

  const start = () => {
    setMessage('');
    const SpeechRecognition = getSpeechConstructor();
    if (!SpeechRecognition) {
      setMessage('Voice search is not available in this browser.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-NG';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) onResult(transcript);
    };
    recognition.onerror = () => setMessage('Microphone access is off. Turn it on in your browser settings to use voice commands.');
    recognition.onend = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  return { listening, message, start };
}
