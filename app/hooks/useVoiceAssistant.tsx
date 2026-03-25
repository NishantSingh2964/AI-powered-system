'use client';
import React, { createContext, useContext, useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

export type AssistantPhase = 'IDLE' | 'BOOT' | 'LISTENING' | 'DIALOGUE' | 'ERROR';

interface VoiceAssistantContextType {
  phase: AssistantPhase;
  transcript: string;
  response: string;
  history: ChatMessage[];
  isTyping: boolean;
  isSpeaking: boolean;
  isAcousticActive: boolean;
  error: string | null;
  isLinkEstablished: boolean;
  toggleAssistant: () => void;
  speak: (text: string) => void;
  setPhase: (phase: AssistantPhase) => void;
}

const VoiceAssistantContext = createContext<VoiceAssistantContextType | null>(null);

export function VoiceAssistantProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<AssistantPhase>('IDLE');
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLinkEstablished, setIsLinkEstablished] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAcousticActive, setIsAcousticActive] = useState(false);
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const phaseRef = useRef<AssistantPhase>('IDLE');
  const commandLockedRef = useRef(false);
  const isBlockedRef = useRef(false);
  const isSessionActiveRef = useRef(false);
  const router = useRouter();

  useEffect(() => {
    phaseRef.current = phase;
    if (phase === 'IDLE' || phase === 'LISTENING') {
        commandLockedRef.current = false;
    }
  }, [phase]);

  // Load History
  useEffect(() => {
    const saved = localStorage.getItem('ALEX_CHAT_HISTORY');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // Save History
  useEffect(() => {
    if (history.length > 0) {
        localStorage.setItem('ALEX_CHAT_HISTORY', JSON.stringify(history.slice(-10)));
    }
  }, [history]);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      
      const preferredVoices = ['Samantha', 'Alex', 'Google US English', 'Microsoft Zira', 'Microsoft David'];
      const currentVoices = window.speechSynthesis.getVoices();
      const voice = currentVoices.find(v => preferredVoices.some(p => v.name.includes(p))) || currentVoices[0];
      
      if (voice) utterance.voice = voice;
      utterance.rate = 1.0;
      utterance.pitch = 1.02;
      utterance.volume = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        console.log("🎙️ [NOVA] Speech cycle complete.");
        // Zero-Latency Reset back to IDLE
        setTimeout(() => {
            if (phaseRef.current === 'DIALOGUE') {
                console.log("🎙️ [NOVA] Returning to IDLE.");
                setPhase('IDLE');
                setTranscript('');
                setResponse('');
            }
        }, 200);
      };
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const processCommand = useCallback(async (text: string) => {
    if (!text.trim()) {
        setPhase('ERROR');
        speak("No voice input detected.");
        return;
    }

    setPhase('DIALOGUE');
    setIsTyping(true);
    const newUserMsg = { role: 'user' as const, text };
    setHistory(prev => [...prev, newUserMsg]);

    try {
        const res = await fetch('/api/ai-core', {
            method: 'POST',
            body: JSON.stringify({ message: text }),
        });
        const data = await res.json();
        
        setResponse(data.reply);
        speak(data.reply);
        setHistory(prev => [...prev, { role: 'ai' as const, text: data.reply }]);
        setIsTyping(false);

        if (data.action === 'SWITCH_MODULE') {
            setTimeout(() => {
                router.push(data.targetModule);
                setPhase('IDLE');
            }, 2500);
        }
    } catch (err) {
        setPhase('ERROR');
        setError("Core failure");
    }
  }, [router, speak]);

  const executeInstantCommand = useCallback((name: string, target: string) => {
    if (phaseRef.current !== 'LISTENING' && phaseRef.current !== 'BOOT') return;
    if (commandLockedRef.current) return;
    
    commandLockedRef.current = true;
    
    // Buffer Flush for instant command
    if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch(e) {}
    }

    setPhase('DIALOGUE');
    const isAnchor = target.startsWith('#');
    const msg = isAnchor ? `Centering on ${name}.` : `Command accepted. Accessing ${name} Sector.`;
    setResponse(msg);
    speak(msg);
    
    setTimeout(() => {
        const id = target.replace('#', '');
        const el = document.getElementById(id);
        
        if (el && isAnchor) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setPhase('IDLE');
        } else {
            router.push(isAnchor ? `/${target}` : target);
            setTimeout(() => setPhase('IDLE'), 300);
        }
    }, 400);
  }, [router, speak]);

  const onResultRef = useRef<((event: any) => void) | undefined>(undefined);
  const onEndRef = useRef<(() => void) | undefined>(undefined);
  const onErrorRef = useRef<((event: any) => void) | undefined>(undefined);
  const onStartRef = useRef<(() => void) | undefined>(undefined);

  const initRecognition = useCallback(() => {
    if (typeof window === 'undefined' || !('webkitSpeechRecognition' in window)) {
        setError("Browser unsupported");
        return null;
    }
    
    if (recognitionRef.current) return recognitionRef.current;

    // Secure Context Check
    if (typeof window !== 'undefined' && !window.isSecureContext && window.location.hostname !== 'localhost') {
        setError("Neural link requires a Secure Context. Please use http://localhost:3000 to enable voice features.");
        setPhase('ERROR');
        return null;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => onStartRef.current?.();
    recognition.onresult = (e: any) => onResultRef.current?.(e);
    recognition.onend = () => onEndRef.current?.();
    recognition.onerror = (e: any) => onErrorRef.current?.(e);
    
    // Acoustic Sync Handlers
    recognition.onsoundstart = () => setIsAcousticActive(true);
    recognition.onsoundend = () => setIsAcousticActive(false);
    recognition.onspeechstart = () => setIsAcousticActive(true);
    recognition.onspeechend = () => setIsAcousticActive(false);

    recognitionRef.current = recognition;
    return recognition;
  }, []);

  // Sync Handlers to Refs to avoid stale closures
  useEffect(() => {
    onStartRef.current = () => {
        console.log("🎙️ [ALEX] Neural Link Active.");
        isListeningRef.current = true; 
        setError(null);
        setIsLinkEstablished(true);
        isBlockedRef.current = false;
    };

    onResultRef.current = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
            else interimTranscript += event.results[i][0].transcript;
        }
        
        const currentText = (finalTranscript || interimTranscript).toLowerCase().trim();
        if (currentText) {
            setTranscript(currentText);
            console.log(`🎙️ [ALEX] onresult: phase=${phaseRef.current}, final=${!!finalTranscript}, text="${currentText}"`);
        }
        
        // Wake Word Detection
        const canWake = phaseRef.current === 'IDLE' || phaseRef.current === 'DIALOGUE' || phaseRef.current === 'ERROR';
        if (canWake && (currentText.includes('alex') || currentText.includes('hey alex'))) {
            console.log("🧠 [ALEX] Wake-word detected! Interrupting.");
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch(e) {}
            }
            setPhase('BOOT');
            speak("Alex online.");
            setTranscript('');
            setResponse('');
            return;
        }

        if (phaseRef.current === 'LISTENING' && !commandLockedRef.current) {
            // Sensitivity Hack: Trigger AI processing on completion or word count
            const results = event.results;
            const lastResult = results[results.length - 1];
            
            if (lastResult.isFinal || currentText.split(' ').length > 4) {
                console.log("🧠 [ALEX] Intent Transmitting (Sentient Mode):", currentText);
                if (recognitionRef.current) {
                    try { recognitionRef.current.stop(); } catch(e) {}
                }
                setPhase('DIALOGUE');
            }
        }
    };

    onEndRef.current = () => {
        console.log(`🎙️ [ALEX] onend: phase=${phaseRef.current}, sessionActive=${isSessionActiveRef.current}`);
        isListeningRef.current = false;
        
        if (phaseRef.current === 'BOOT') {
            console.log("🎙️ [ALEX] Resetting for LISTENING...");
            setTimeout(() => {
                try { recognitionRef.current.start(); } catch(e) {}
                setPhase('LISTENING');
            }, 50); // Hyper-Link Transition
            return;
        }

        if (isSessionActiveRef.current && 
           (phaseRef.current === 'IDLE' || phaseRef.current === 'LISTENING') && 
           !isBlockedRef.current) {
            console.log("🎙️ [ALEX] Auto-restarting...");
            try { recognitionRef.current.start(); } catch(e) {}
        }
    };

    onErrorRef.current = (event: any) => {
        const err = event.error;
        if (err === 'no-speech' || err === 'aborted') return;
        console.error("🎙️ [ALEX] Error:", err);
        if (err === 'not-allowed') {
            isBlockedRef.current = true;
            setIsLinkEstablished(false);
            setPhase('ERROR');
            setError("Mic access denied. See Lock icon above.");
        } else {
            setError(`Link signal error: ${err}`);
        }
        isListeningRef.current = false;
    };
  }, [executeInstantCommand, speak]);

  const toggleAssistant = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const warmUp = new SpeechSynthesisUtterance("");
        warmUp.volume = 0;
        window.speechSynthesis.speak(warmUp);
    }

    if (!isLinkEstablished || isBlockedRef.current) {
        isBlockedRef.current = false;
        isSessionActiveRef.current = true;
        setPhase('BOOT');
        speak("Initializing primary link.");
        const rec = initRecognition();
        if (rec) {
            try { 
                rec.start(); 
            } catch(e) { 
                setError("Manual start failed. Please enable mic access.");
                setPhase('ERROR');
            }
        }
        setTimeout(() => {
            if (phaseRef.current === 'BOOT') setPhase('LISTENING');
        }, 1200);
    } else {
        if (phase === 'IDLE' || phase === 'ERROR') {
            setPhase('BOOT');
            speak("Alex, link re-acquired.");
            setTimeout(() => setPhase('LISTENING'), 800);
        } else {
            setPhase('IDLE');
        }
    }
  }, [initRecognition, isLinkEstablished, phase, speak]);

  useEffect(() => {
    if (phase === 'DIALOGUE' && !isTyping && response === '') {
        processCommand(transcript);
    }
  }, [phase, transcript, processCommand, isTyping, response]);

  // Automated Session Recovery: Restart mic when returning to IDLE
  useEffect(() => {
    if (phase === 'IDLE' && isSessionActiveRef.current && !isListeningRef.current) {
        console.log("🎙️ [ALEX] Detected IDLE + Active Session. Attempting health recovery...");
        const rec = initRecognition();
        if (rec) {
            try { 
                rec.start(); 
            } catch(e) {
                console.log("🎙️ [ALEX] Global recovery suppressed:", e);
            }
        }
    }
  }, [phase, initRecognition]);

  return (
    <VoiceAssistantContext.Provider value={{
        phase, transcript, response, history, isTyping, isSpeaking, isAcousticActive, error, isLinkEstablished,
        toggleAssistant, speak, setPhase
    }}>
      {children}
    </VoiceAssistantContext.Provider>
  );
}

export function useVoiceAssistant() {
  const context = useContext(VoiceAssistantContext);
  if (!context) {
    throw new Error('useVoiceAssistant must be used within a VoiceAssistantProvider');
  }
  return context;
}
