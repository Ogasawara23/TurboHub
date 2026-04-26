import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Car, Bell, MessageCircle, Bookmark, Settings, LogOut, PlusSquare } from 'lucide-react';
import { clsx } from 'clsx';
import { useState } from 'react';
import CreatePostModal from './CreatePostModal';

const links = [
  { to: '/', icon: Home, label: 'Feed' },
  { to: '/explore', icon: Compass, label: 'Explorar' },
  { to: '/marketplace', icon: Car, label: 'Marketplace' },
  { to: '/notifications', icon: Bell, label: 'Notificações' },
  { to: '/messages', icon: MessageCircle, label: 'Mensagens' },
];

export default function Sidebar() {
  const location = useLocation();
  const [showCreatePost, setShowCreatePost] = useState(false);

  return (
    <>
      <aside className="hidden lg:flex w-60 xl:w-72 flex-col bg-dark-900 border-r border-white/5 h-[calc(100vh-4rem)] sticky top-16 shrink-0">
        <div className="flex-1 py-4 px-3 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                  isActive
                    ? 'bg-gradient-to-r from-turbo/20 to-transparent text-white font-semibold'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                )}
              >
                <Icon className={clsx('w-5 h-5', isActive ? 'text-turbo' : 'group-hover:text-white')} />
                <span className="text-sm">{link.label}</span>
                {link.to === '/notifications' && (
                  <span className="ml-auto bg-neon text-dark-900 text-[10px] font-black px-1.5 py-0.5 rounded-full">3</span>
                )}
                {link.to === '/messages' && (
                  <span className="ml-auto bg-turbo text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">2</span>
                )}
              </Link>
            );
          })}

          <div className="pt-3">
            <button
              onClick={() => setShowCreatePost(true)}
              className="w-full flex items-center justify-center gap-2 bg-turbo hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-[0_0_18px_rgba(255,0,60,0.3)] hover:shadow-[0_0_28px_rgba(255,0,60,0.5)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlusSquare className="w-5 h-5" />
              Novo Post
            </button>
          </div>
        </div>

        <div className="border-t border-white/5 p-3 space-y-1">
          <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-white/5 hover:text-white rounded-xl transition-colors text-sm">
            <Settings className="w-5 h-5" /> Configurações
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors text-sm">
            <LogOut className="w-5 h-5" /> Sair
          </button>
        </div>
      </aside>

      {/* Bottom navigation for mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-xl border-t border-white/5 z-50 flex items-center justify-around px-2 h-16">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <Link key={link.to} to={link.to} className={clsx('flex flex-col items-center gap-1 p-2', isActive ? 'text-turbo' : 'text-gray-500')}>
              <Icon className="w-6 h-6" />
            </Link>
          );
        })}
        <button onClick={() => setShowCreatePost(true)} className="p-2 text-gray-500">
          <PlusSquare className="w-6 h-6" />
        </button>
      </nav>

      {showCreatePost && <CreatePostModal onClose={() => setShowCreatePost(false)} />}
    </>
  );
}
