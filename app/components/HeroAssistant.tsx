'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useVoiceAssistant, AssistantPhase } from '../hooks/useVoiceAssistant';

export default function HeroAssistant() {
  const { 
    phase, 
    transcript, 
    response, 
    history, 
    isTyping,
    isSpeaking,
    error,
    toggleAssistant,
    isLinkEstablished,
    isAcousticActive
  } = useVoiceAssistant();

  const [expanded, setExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Handle expansion/collapse based on phase
  useEffect(() => {
    if (phase !== 'IDLE') setExpanded(true);
    else if (phase === 'IDLE') setExpanded(false);
  }, [phase]);

  // Auto-scroll history
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="fixed bottom-8 left-6 md:left-12 z-[100] pointer-events-auto">
      <div 
        className={`flex flex-col bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-500 ease-out overflow-hidden
          ${expanded ? 'w-[340px] md:w-[450px] max-h-[600px]' : 'w-[340px] md:w-[420px] max-h-[100px] hover:border-[#00f0ff]/40'}
        `}
      >
        {/* Header/Trigger Area */}
        <div 
            className="flex items-start gap-4 p-5 cursor-pointer relative"
            onClick={() => {
                if (phase === 'IDLE') toggleAssistant();
                else setExpanded(!expanded);
            }}
        >
          <div className={`w-3 h-3 rounded-full shrink-0 mt-1 transition-all duration-300 
            ${phase === 'LISTENING' ? (isAcousticActive ? 'bg-red-400 animate-ping scale-150' : 'bg-red-500 animate-pulse scale-125') : 
              phase === 'BOOT' ? 'bg-[#00f0ff] animate-ping' : 'bg-[#00f0ff] animate-pulse'}
          `}></div>
          <div className="flex flex-col flex-1">
            <div className="flex justify-between items-center mb-1.5 sticky top-0 z-20 bg-black/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#00f0ff] uppercase tracking-widest font-pixel block">ALEX // {phase}</span>
                    {isSpeaking && (
                        <div className="flex gap-0.5 items-center">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-0.5 h-2 bg-[#00f0ff] animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}></div>
                            ))}
                            <span className="text-[7px] text-[#00f0ff]/60 ml-1 font-pixel animate-pulse">VOICE_ACTIVE</span>
                        </div>
                    )}
                </div>
                {expanded && (
                    <button 
                        onClick={(e) => { e.stopPropagation(); setExpanded(false); }}
                        className="text-[8px] font-pixel text-white/20 hover:text-white transition-colors"
                    >CLOSE_HUB</button>
                )}
            </div>
            <span className="text-sm font-medium text-white/90 leading-relaxed font-mono">
                {phase === 'IDLE' ? (
                    !isLinkEstablished ? '"Offline. Tap SYNC_LINK to activate."' : '"Link active. Say \'Hey Alex\'."'
                 ) : 
                 phase === 'BOOT' ? (
                    !isLinkEstablished ? '"Establishing primary link..."' : '"Syncing neural mesh..."'
                 ) :
                 phase === 'LISTENING' ? (transcript || '"Listening for command..."') :
                 phase === 'DIALOGUE' ? (isTyping ? '"Generating response..."' : response) : 
                 phase === 'ERROR' ? `"Signal error: ${error || 'Unknown'}"` :
                 response || '"Neural link established."'}
            </span>
          </div>
        </div>

        {/* Expanded Content: History & Logs */}
        {expanded && (
            <div className="px-5 pb-5 border-t border-white/5 animate-in slide-in-from-top-2 duration-500">
                <div 
                    ref={scrollRef}
                    className="mt-4 max-h-[250px] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-white/10"
                >
                    {history.length === 0 && (
                        <p className="text-[10px] font-pixel text-white/10 italic py-4">NO_ARCHIVED_TELEMETRY</p>
                    )}
                    {history.map((msg, i) => (
                        <div key={i} className={`flex flex-col gap-1 ${msg.role === 'ai' ? 'items-start' : 'items-end'}`}>
                            <span className="text-[8px] font-pixel text-white/20 uppercase">
                                {msg.role === 'ai' ? 'Λ_ALEX' : 'V_USER'}
                            </span>
                            <p className={`text-xs p-3 rounded-xl max-w-[85%] font-mono leading-tight
                                ${msg.role === 'ai' ? 'bg-white/5 text-[#00f0ff]' : 'bg-[#00f0ff]/10 text-white'}
                            `}>
                                {msg.text}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Footer Actions */}
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                    <button 
                        onClick={() => toggleAssistant()}
                        className={`text-[9px] font-pixel uppercase tracking-widest px-4 py-2 border rounded-full transition-all
                            ${error?.includes('Mic access') ? 'border-red-500 bg-red-500/10 text-red-500' :
                              !isLinkEstablished ? 'border-[#00f0ff] bg-[#00f0ff]/10 text-[#00f0ff] animate-pulse' : 
                              phase === 'LISTENING' ? 'border-red-500/40 bg-red-500/5 text-red-500 animate-pulse' : 
                              'border-[#00f0ff]/20 text-[#00f0ff] hover:bg-[#00f0ff]/10'}
                        `}
                    >
                        {error?.includes('Mic access') ? 'ACCESS_DENIED' :
                         !isLinkEstablished ? 'SYNC_LINK' : 
                         phase === 'LISTENING' ? 'LINK_OPEN' : 'RE_INIT_LINK'}
                    </button>
                    <div className="flex flex-col items-end opacity-20">
                        <span className="text-[8px] font-pixel">ID: NV_092</span>
                        <span className="text-[8px] font-pixel">LOC: GLOBAL_VIEWPORT</span>
                    </div>
                </div>
            </div>
        )}

        {/* Scanline Effect overlay */}
        <div className={`absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#00f0ff]/5 to-transparent h-12 w-full animate-scan z-[-1] ${phase !== 'IDLE' ? 'opacity-100' : 'opacity-0'}`}></div>
      </div>

      <style jsx>{`
        @keyframes scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(800%); } }
        .animate-scan { animation: scan 4s linear infinite; }
        .scrollbar-thin::-webkit-scrollbar { width: 3px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
      `}</style>
    </div>
  );
}
