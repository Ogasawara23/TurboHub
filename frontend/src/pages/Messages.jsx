import { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Mic, MoreVertical, Search, Phone, Video, CheckCheck, Smile, ArrowLeft } from 'lucide-react';

const CHATS = [
  {
    id: 1,
    user: { name: 'Carlos Mendes', avatar: 'https://i.pravatar.cc/150?u=2', online: true },
    lastMessage: 'Cara, achei aquele escape que você queria!',
    time: '10:30',
    unread: 2,
  },
  {
    id: 2,
    user: { name: 'Fernanda Costa', avatar: 'https://i.pravatar.cc/150?u=3', online: false },
    lastMessage: 'Vamos fechar o track day pra semana?',
    time: 'Ontem',
    unread: 0,
  },
  {
    id: 3,
    user: { name: 'Rafael Turbo', avatar: 'https://i.pravatar.cc/150?u=4', online: true },
    lastMessage: 'Meu Supra finalmente chegou 🔥',
    time: 'Ter',
    unread: 1,
  },
];

const INITIAL_MESSAGES = {
  1: [
    { id: 1, text: 'Oi! Como vai?', isMe: false, time: '10:20' },
    { id: 2, text: 'Tudo ótimo! E você?', isMe: true, time: '10:22', read: true },
    { id: 3, text: 'Cara, achei aquele escape que você queria!', isMe: false, time: '10:30' },
  ],
  2: [
    { id: 1, text: 'Quando vai ser o track day?', isMe: true, time: 'Ontem', read: true },
    { id: 2, text: 'Vamos fechar o track day pra semana?', isMe: false, time: 'Ontem' },
  ],
  3: [
    { id: 1, text: 'Meu Supra finalmente chegou 🔥', isMe: false, time: 'Ter' },
  ],
};

export default function Messages() {
  const [activeChat, setActiveChat] = useState(1);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChatList, setShowChatList] = useState(true);
  const messagesEndRef = useRef(null);

  const chat = CHATS.find((c) => c.id === activeChat);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChat]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = { id: Date.now(), text: inputText, isMe: true, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), read: false };
    setMessages((prev) => ({ ...prev, [activeChat]: [...(prev[activeChat] || []), newMsg] }));
    setInputText('');

    // Simulate typing + response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply = { id: Date.now() + 1, text: 'Legal! Vou verificar depois 😄', isMe: false, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) };
      setMessages((prev) => ({ ...prev, [activeChat]: [...prev[activeChat], reply] }));
    }, 2000);
  };

  const selectChat = (id) => {
    setActiveChat(id);
    setShowChatList(false); // on mobile, hide list when chat is selected
  };

  return (
    <div className="h-[calc(100vh-4rem)] pb-16 lg:pb-0 flex">
      <div className="w-full max-w-6xl mx-auto flex">

        {/* Chat List */}
        <div className={`${showChatList ? 'flex' : 'hidden'} lg:flex w-full lg:w-80 xl:w-96 flex-col border-r border-white/5 bg-dark-900 shrink-0`}>
          <div className="p-4 border-b border-white/5 space-y-3">
            <h2 className="text-xl font-bold">Mensagens</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar conversa..."
                className="w-full bg-dark-800 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none border border-white/10 placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {CHATS.map((c) => (
              <button
                key={c.id}
                onClick={() => selectChat(c.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors ${activeChat === c.id ? 'bg-white/5' : 'hover:bg-white/5'}`}
              >
                <div className="relative shrink-0">
                  <img src={c.user.avatar} alt={c.user.name} className="w-12 h-12 rounded-full object-cover" />
                  {c.user.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-dark-900 rounded-full"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-sm">{c.user.name}</span>
                    <span className="text-[10px] text-gray-500 ml-2 shrink-0">{c.time}</span>
                  </div>
                  <div className="flex justify-between items-center mt-0.5">
                    <p className="text-xs text-gray-500 truncate pr-2">{c.lastMessage}</p>
                    {c.unread > 0 && (
                      <span className="bg-turbo text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1 shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className={`${!showChatList ? 'flex' : 'hidden'} lg:flex flex-1 flex-col bg-dark-800 overflow-hidden`}>
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-dark-900">
            <div className="flex items-center gap-3">
              <button onClick={() => setShowChatList(true)} className="lg:hidden p-1 text-gray-400 hover:text-white transition-colors mr-1">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="relative">
                <img src={chat?.user.avatar} alt={chat?.user.name} className="w-10 h-10 rounded-full object-cover" />
                {chat?.user.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-dark-900 rounded-full"></div>}
              </div>
              <div>
                <p className="font-semibold text-sm">{chat?.user.name}</p>
                <p className="text-xs text-green-400">{chat?.user.online ? 'Online agora' : 'Offline'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {(messages[activeChat] || []).map((msg) => (
              <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                {!msg.isMe && (
                  <img src={chat?.user.avatar} alt="" className="w-7 h-7 rounded-full object-cover mr-2 mt-1 shrink-0" />
                )}
                <div className={`max-w-[72%] group`}>
                  <div className={`rounded-2xl px-4 py-2.5 ${msg.isMe ? 'bg-turbo text-white rounded-br-sm' : 'bg-dark-700 border border-white/10 rounded-bl-sm'}`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-1 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-[10px] text-gray-600">{msg.time}</span>
                    {msg.isMe && <CheckCheck className={`w-3 h-3 ${msg.read ? 'text-neon' : 'text-gray-600'}`} />}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-end gap-2">
                <img src={chat?.user.avatar} alt="" className="w-7 h-7 rounded-full object-cover mb-1" />
                <div className="bg-dark-700 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="px-4 py-3 border-t border-white/5 bg-dark-900">
            <div className="flex items-center gap-2">
              <button type="button" className="p-2 text-gray-400 hover:text-neon transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              <button type="button" className="p-2 text-gray-400 hover:text-neon transition-colors">
                <ImageIcon className="w-5 h-5" />
              </button>
              <div className="flex-1 flex items-center bg-dark-800 border border-white/10 rounded-full px-4 focus-within:border-neon/40 transition-colors">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Mensagem..."
                  className="flex-1 bg-transparent py-2.5 text-sm focus:outline-none placeholder:text-gray-600"
                />
              </div>
              {inputText ? (
                <button type="submit" className="p-2.5 bg-turbo text-white rounded-full hover:bg-red-600 transition-colors shadow-[0_0_10px_rgba(255,0,60,0.3)]">
                  <Send className="w-4 h-4" />
                </button>
              ) : (
                <button type="button" className="p-2 text-gray-400 hover:text-neon transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
