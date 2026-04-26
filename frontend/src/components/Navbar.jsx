import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, MessageCircle, Zap } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Navbar() {
  const { user } = useAuthStore();
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full h-16 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-screen-2xl mx-auto h-full px-4 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-turbo to-orange-500 flex items-center justify-center shadow-[0_0_12px_rgba(255,0,60,0.5)]">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-black tracking-tight hidden sm:block">
            Turbo<span className="turbo-text">Hub</span>
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar carros, pilotos, hashtags..."
              className="w-full bg-dark-800 border border-white/10 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-neon/50 transition-colors placeholder:text-gray-600"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link 
            to="/notifications" 
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Notificações"
          >
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-neon rounded-full ring-2 ring-dark-900"></span>
          </Link>

          <Link 
            to="/messages" 
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Mensagens"
          >
            <MessageCircle className="w-5 h-5 text-gray-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-turbo rounded-full ring-2 ring-dark-900"></span>
          </Link>

          <div className="w-px h-5 bg-white/10 mx-1 hidden sm:block" />

          <Link to="/profile/me" className="flex items-center gap-2 hover:bg-white/10 p-1.5 rounded-full transition-colors">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-neon/30"
            />
            <span className="hidden md:block text-sm font-medium pr-1">{user?.name?.split(' ')[0]}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
