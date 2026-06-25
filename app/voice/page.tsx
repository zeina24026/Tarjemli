"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function VoiceTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ha");
  const [recordingTime, setRecordingTime] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);
  const isRecordingRef = useRef(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "ha", name: "Hassaniya" },
  ];

  // Démarrer l'enregistrement
  const startRecording = async () => {
    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.lang = sourceLang === 'en' ? 'en-US' : 'ar-MR';
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event: any) => {
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptText = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcriptText;
            }
          }
          if (finalTranscript) {
            setTranscript(prev => prev + (prev ? ' ' : '') + finalTranscript);
            setTranslatedText(`Traduction: "${finalTranscript}"`);
          }
        };

        recognition.onerror = (event: any) => {
          console.error('Erreur de reconnaissance:', event.error);
          if (event.error === 'not-allowed') {
            alert('Veuillez autoriser l\'accès au microphone.');
          }
        };

        recognition.start();
        setIsRecording(true);
        isRecordingRef.current = true;
        setRecordingTime(0);
        
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);

      } else {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event: BlobEvent) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.start();
        setIsRecording(true);
        isRecordingRef.current = true;
        setRecordingTime(0);
        
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);

        simulateVoiceRecognition();
      }

    } catch (error) {
      console.error("Erreur d'accès au microphone:", error);
      alert("Veuillez autoriser l'accès au microphone pour utiliser la traduction vocale.");
    }
  };

  // Arrêter l'enregistrement
  const stopRecording = () => {
    setIsRecording(false);
    isRecordingRef.current = false;
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.log('Recognition déjà arrêtée');
      }
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  // Simulation de reconnaissance vocale (fallback)
  const simulateVoiceRecognition = () => {
    const mockTranscripts = [
      "Hello, how are you?",
      "I would like to translate this text",
      "What is your name?",
      "I am learning Hassaniya",
      "Thank you for listening to me",
    ];
    
    let index = 0;
    const interval = setInterval(() => {
      if (!isRecordingRef.current) {
        clearInterval(interval);
        return;
      }
      
      if (index < mockTranscripts.length) {
        setTranscript(prev => prev + (prev ? " " : "") + mockTranscripts[index]);
        setTranslatedText(`Traduction: "${mockTranscripts[index]}"`);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 3000);
  };

  // Swap languages
  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setTranscript("");
    setTranslatedText("");
  };

  // Effacer le texte original
  const clearTranscript = () => {
    setTranscript("");
  };

  // Effacer la traduction
  const clearTranslation = () => {
    setTranslatedText("");
  };

  // Effacer tout
  const clearAll = () => {
    setTranscript("");
    setTranslatedText("");
  };

  // Nettoyer les timers et reconnaissances
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignorer
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // Formater le temps
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white p-4 md:p-6">

      {/* --- NAVBAR --- */}
      <header className="max-w-7xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 md:px-10 md:py-4 shadow-2xl flex justify-between items-center mb-8 md:mb-12">
        <Link href="/" className="flex items-center font-bold gap-1">
          <span className="text-white text-5xl md:text-7xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            T
          </span>
          <div className="relative flex items-center mx-1">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-red-500 rounded-full shadow-[0_0_25px_rgba(239,68,68,0.4)]"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[8px] md:border-l-[12px] border-l-transparent border-t-[8px] md:border-t-[12px] border-t-red-500 rotate-[10deg]"></div>
          </div>
          <span className="text-white text-5xl md:text-7xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            rjemli
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">
            Dashboard
          </Link>
          <Link href="/text" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">
            Text
          </Link>
          <Link href="/voice" className="text-red-500 hover:text-red-400 transition-colors text-sm md:text-base font-medium">
            Voice
          </Link>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          Voice <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Translation</span>
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-gray-300 font-light tracking-wide">
          Translate English ↔ Hassaniya 
        </p>
      </section>

      {/* --- VOICE TRANSLATION BOX --- */}
      <section className="max-w-5xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10">

          {/* Language Selectors */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
            <div className="flex-1 w-full">
              <label className="block text-gray-400 text-sm font-medium mb-2">From</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#1a1a1a]">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="mt-6 md:mt-8 px-4 py-3 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <label className="block text-gray-400 text-sm font-medium mb-2">To</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#1a1a1a]">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Microphone Section */}
          <div className="flex flex-col items-center justify-center py-8">
            {/* Bouton d'enregistrement */}
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecording 
                  ? 'bg-red-500 animate-pulse shadow-[0_0_60px_rgba(239,68,68,0.5)]' 
                  : 'bg-gradient-to-br from-red-500 to-red-700 hover:shadow-[0_0_50px_rgba(239,68,68,0.3)] hover:scale-105'
              }`}
            >
              {isRecording ? (
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                </svg>
              )}
              
              {/* Onde sonore */}
              {isRecording && (
                <div className="absolute inset-0 rounded-full">
                  <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" style={{ animationDuration: '1.5s' }}></div>
                  <div className="absolute inset-[-10px] rounded-full bg-red-500/10 animate-ping" style={{ animationDuration: '2s' }}></div>
                  <div className="absolute inset-[-20px] rounded-full bg-red-500/5 animate-ping" style={{ animationDuration: '2.5s' }}></div>
                </div>
              )}
            </button>

            {/* Timer */}
            {isRecording && (
              <div className="mt-4 text-2xl font-mono text-red-400">
                {formatTime(recordingTime)}
              </div>
            )}

            {/* Status text */}
            <p className="mt-4 text-gray-400 text-sm">
              {isRecording ? 'Recording... Speak now' : 'Click the microphone to start'}
            </p>
          </div>

{/* Transcript and Translation avec un seul bouton ✕ */}
<div className="grid md:grid-cols-2 gap-6 mt-6">
  
  {/* Carte Original Text */}
  <div className="relative">
    <div className="flex justify-between items-center mb-2">
      <label className="block text-gray-400 text-sm font-medium">Original Text</label>
      {(transcript || translatedText) && (
        <button
          onClick={clearAll}
          className="text-gray-500 hover:text-red-500 transition-colors duration-300 p-1"
          title="Effacer tout"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
    <div className="w-full h-32 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white overflow-y-auto">
      {transcript || <span className="text-gray-500">Your voice will appear here...</span>}
    </div>
  </div>

  {/* Carte Translated Text */}
  <div className="relative">
    <div className="flex justify-between items-center mb-2">
      <label className="block text-gray-400 text-sm font-medium">Translated Text</label>
      {translatedText && (
        <button
          onClick={() => navigator.clipboard.writeText(translatedText)}
          className="text-gray-500 hover:text-blue-400 transition-colors duration-300 p-1"
          title="Copier la traduction"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
        </button>
      )}
    </div>
    <div className="relative w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300 overflow-y-auto">
      {translatedText || <span className="text-gray-500">Translation will appear here...</span>}
    </div>
  </div>

</div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="max-w-7xl mx-auto border-t border-white/5 py-8 text-center mt-12">
        <p className="text-gray-500 text-sm md:text-base tracking-wide">
          Made with <span className="text-red-500 inline-block hover:scale-125 transition-transform duration-300">❤️</span> for the Hassaniya community
        </p>
      </footer>

    </main>
  );
}