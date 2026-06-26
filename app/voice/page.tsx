// app/voice/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function VoiceTranslation() {
  const { t, language } = useLanguage();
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
    { code: "en", name: t.voiceEnglish },
    { code: "ha", name: t.voiceHassaniya },
  ];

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

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setTranscript("");
    setTranslatedText("");
  };

  const clearAll = () => {
    setTranscript("");
    setTranslatedText("");
  };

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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <main 
      className="min-h-screen bg-gradient-page text-page p-4 md:p-6"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Navbar réduite avec logo centré */}
      <header className="max-w-7xl mx-auto bg-glass backdrop-blur-xl border border-page rounded-full px-4 py-2 md:px-6 md:py-2.5 shadow-2xl flex justify-center items-center mb-6 md:mb-8">
        <Link href="/dashboard" className="flex items-center font-bold gap-1" dir="ltr">
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">T</span>
          <div className="relative flex items-center mx-1">
            <div className="w-7 h-7 md:w-10 md:h-10 bg-red-500 rounded-full shadow-[0_0_25px_rgba(239,68,68,0.4)]"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[6px] md:border-l-[8px] border-l-transparent border-t-[6px] md:border-t-[8px] border-t-red-500 rotate-[10deg]"></div>
          </div>
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">rjemli</span>
        </Link>
      </header>

      <section className="max-w-5xl mx-auto text-center py-6 md:py-10">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-page drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          <span className="text-page">{t.voiceTitlePart1}</span>
          <span className="text-red-500"> {t.voiceTitlePart2}</span>
        </h1>
        <p className="text-lg md:text-xl mt-3 text-page-secondary font-light tracking-wide">
          {t.voiceSubtitle}
        </p>
      </section>

      <section className="max-w-5xl mx-auto">
        <div className="bg-glass backdrop-blur-xl border border-page rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <label className="block text-page-secondary text-sm font-medium mb-2">{t.voiceFrom}</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-input border border-page rounded-xl px-4 py-2.5 text-page focus:outline-none focus:border-red-500 transition-colors text-sm md:text-base"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-page">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="mt-6 md:mt-8 px-3 py-2.5 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-page font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
              title={t.voiceSwap}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <label className="block text-page-secondary text-sm font-medium mb-2">{t.voiceTo}</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-input border border-page rounded-xl px-4 py-2.5 text-page focus:outline-none focus:border-red-500 transition-colors text-sm md:text-base"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-page">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-6">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`relative w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecording 
                  ? 'bg-red-500 animate-pulse shadow-[0_0_60px_rgba(239,68,68,0.5)]' 
                  : 'bg-gradient-to-br from-red-500 to-red-700 hover:shadow-[0_0_50px_rgba(239,68,68,0.3)] hover:scale-105'
              }`}
            >
              {isRecording ? (
                <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                </svg>
              )}
              
              {isRecording && (
                <div className="absolute inset-0 rounded-full">
                  <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" style={{ animationDuration: '1.5s' }}></div>
                  <div className="absolute inset-[-10px] rounded-full bg-red-500/10 animate-ping" style={{ animationDuration: '2s' }}></div>
                  <div className="absolute inset-[-20px] rounded-full bg-red-500/5 animate-ping" style={{ animationDuration: '2.5s' }}></div>
                </div>
              )}
            </button>

            {isRecording && (
              <div className="mt-3 text-xl md:text-2xl font-mono text-red-400">
                {formatTime(recordingTime)}
              </div>
            )}

            <p className="mt-3 text-page-secondary text-xs md:text-sm">
              {isRecording ? t.voiceRecording : t.voiceStart}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-page-secondary text-sm font-medium">{t.voiceOriginal}</label>
                {(transcript || translatedText) && (
                  <button
                    onClick={clearAll}
                    className="text-page-secondary hover:text-red-500 transition-colors duration-300 p-1"
                    title={t.voiceClear}
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="w-full h-28 md:h-32 bg-input border border-page rounded-xl px-4 py-3 text-page overflow-y-auto text-sm md:text-base">
                {transcript || <span className="text-page-secondary/50">{t.voicePlaceholder}</span>}
              </div>
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-page-secondary text-sm font-medium">{t.voiceTranslated}</label>
                {translatedText && (
                  <button
                    onClick={() => navigator.clipboard.writeText(translatedText)}
                    className="text-page-secondary hover:text-blue-400 transition-colors duration-300 p-1"
                    title={t.voiceCopy}
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="relative w-full h-28 md:h-32 bg-input border border-page rounded-xl px-4 py-3 text-page overflow-y-auto text-sm md:text-base">
                {translatedText || <span className="text-page-secondary/50">{t.voiceTargetPlaceholder}</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto border-t border-page py-6 text-center mt-10">
        <p className="text-page-secondary text-xs md:text-sm tracking-wide flex items-center justify-center gap-2">
          <span>🌸</span>
          <span>{t.dashboardFooter || 'Made by Vanilla technologie for the Hassaniya community'}</span>
          <span>🌸</span>
        </p>
      </footer>
    </main>
  );
}