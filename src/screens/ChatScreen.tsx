import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CornerDownLeft, Send, Phone, MoreVertical, CheckCheck } from 'lucide-react';

export const ChatScreen: React.FC = () => {
  const { 
    theme, 
    assignedDriver, 
    chatMessages, 
    sendChatMessage, 
    triggerVoiceCall, 
    navigate 
  } = useApp();

  const [inputText, setInputText] = useState('');
  const messageEndRef = useRef<HTMLDivElement | null>(null);

  const isDark = theme === 'dark';

  // Auto scroll chats to bottom
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  if (!assignedDriver) {
    return (
      <div className={`p-6 text-center select-none h-full flex flex-col items-center justify-center ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <p className="text-sm text-gray-400">Rider must be assigned to initiate chat.</p>
        <button onClick={() => navigate('HOME')} className="mt-4 bg-emerald-600 px-4 py-2 rounded text-xs text-white">
          Go Home
        </button>
      </div>
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  // Preset quick replies for Ghanaian waste collection contexts
  const CHAT_PRESETS = [
    "I am waiting fine outside.",
    "Bags are sorted, please load all.",
    "Bypassing MoMo payment shortly.",
    "Is the tricycle nearby?"
  ];

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-950'}`}>
      
      {/* Chats Header */}
      <div className={`p-3 border-b flex items-center justify-between transition-colors ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
        <div className="flex items-center gap-2.5">
          <button 
            id="chat-back"
            onClick={() => navigate('TRACKING')}
            className={`p-1 bg-transparent border-none cursor-pointer ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <CornerDownLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full overflow-hidden border">
              <img src={assignedDriver.avatarUrl} alt={assignedDriver.fullName} className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <h3 className="text-xs font-black truncate max-w-[120px] uppercase">{assignedDriver.fullName}</h3>
              <span className="text-[9px] text-emerald-500 font-bold font-mono">● Active Driver Online</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button 
            id="chat-call-btn"
            onClick={triggerVoiceCall}
            className={`p-2.5 rounded-full transition-colors ${isDark ? 'bg-gray-800 text-emerald-400 hover:bg-gray-700' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
          >
            <Phone className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Messages Logs Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-dashed">
        
        {chatMessages.length === 0 ? (
          <div className="text-center text-[10.5px] text-gray-500 py-10">
            <span>Security warning: All chats are encrypted for Accra environmental tracking. Ask riders about packing sizes here.</span>
          </div>
        ) : (
          chatMessages.map(msg => {
            const isMe = msg.senderRole === 'customer';
            return (
              <div 
                key={msg.id} 
                className={`flex flex-col max-w-[78%] text-left ${isMe ? 'ml-auto items-end animate-fade-in' : 'mr-auto items-start'}`}
              >
                <div className={`p-3 rounded-2xl text-xs relative leading-relaxed ${isMe ? 'bg-emerald-600 text-white rounded-br-xs' : (isDark ? 'bg-gray-900 text-gray-200 rounded-bl-xs' : 'bg-gray-200 text-gray-900 rounded-bl-xs')}`}>
                  <span>{msg.text}</span>
                </div>
                
                <div className="flex items-center gap-1 mt-1 text-[9px] text-gray-500 font-mono">
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {isMe && <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
              </div>
            );
          })
        )}

        <div ref={messageEndRef} />
      </div>

      {/* Preset pills for quick answers */}
      <div className="px-3 py-1 flex gap-1.5 overflow-x-auto shrink-0 border-t border-gray-100/15">
        {CHAT_PRESETS.map((pst, idx) => (
          <button
            id={`chat-preset-${idx}`}
            key={idx}
            onClick={() => sendChatMessage(pst)}
            className={`py-1.5 px-3 rounded-full text-[10px] font-semibold shrink-0 transition-all border ${isDark ? 'bg-gray-900 hover:bg-gray-800 text-gray-350 border-gray-850' : 'bg-white hover:bg-emerald-50 text-gray-700 border-emerald-100'}`}
          >
            {pst}
          </button>
        ))}
      </div>

      {/* Text Form Input Bar */}
      <form onSubmit={handleSend} className={`p-3 border-t flex items-center gap-2.5 transition-colors shrink-0 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
        <input
          id="chat-message-input"
          type="text"
          placeholder="Type message fine here..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className={`w-full text-xs px-3.5 py-2.5 rounded-full border focus:outline-none ${isDark ? 'border-gray-800 bg-gray-950 text-white' : 'border-emerald-105 bg-gray-50 text-gray-900'}`}
        />
        <button
          id="chat-send-submit-btn"
          type="submit"
          disabled={!inputText.trim()}
          className={`p-2.5 rounded-full text-white shadow transition-all ${!inputText.trim() ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 hover:scale-105 active:scale-95'}`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
