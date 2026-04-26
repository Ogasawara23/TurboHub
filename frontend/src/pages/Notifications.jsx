import { Heart, MessageCircle, UserPlus, AtSign, CheckCheck } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 1, type: 'like', user: { name: 'Carlos Mendes', avatar: 'https://i.pravatar.cc/150?u=2' }, content: 'curtiu sua foto do Porsche 911.', time: '2min', read: false, image: 'https://images.unsplash.com/photo-1503376712351-1c4392e666f2?q=80&w=100&auto=format&fit=crop' },
  { id: 2, type: 'follow', user: { name: 'Fernanda Costa', avatar: 'https://i.pravatar.cc/150?u=3' }, content: 'começou a te seguir.', time: '15min', read: false },
  { id: 3, type: 'comment', user: { name: 'Rafael Turbo', avatar: 'https://i.pravatar.cc/150?u=4' }, content: 'comentou: "Esse escape ficou fora de série! 🔥"', time: '1h', read: true, image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=100&auto=format&fit=crop' },
  { id: 4, type: 'mention', user: { name: 'Ana Lima', avatar: 'https://i.pravatar.cc/150?u=5' }, content: 'te marcou em uma foto no Velocitta.', time: '3h', read: true, image: 'https://images.unsplash.com/photo-1549524570-0eb7910e588e?q=80&w=100&auto=format&fit=crop' },
  { id: 5, type: 'like', user: { name: 'Paulo Machado', avatar: 'https://i.pravatar.cc/150?u=10' }, content: 'e outras 12 pessoas curtiram seu post.', time: '1d', read: true },
];

const icons = {
  like: { icon: Heart, color: 'text-turbo bg-turbo/10' },
  follow: { icon: UserPlus, color: 'text-neon bg-neon/10' },
  comment: { icon: MessageCircle, color: 'text-blue-400 bg-blue-400/10' },
  mention: { icon: AtSign, color: 'text-purple-400 bg-purple-400/10' },
};

export default function Notifications() {
  const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-20 lg:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black">Notificações</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-400 mt-0.5">{unreadCount} não lidas</p>
          )}
        </div>
        <button className="text-sm text-neon hover:underline font-semibold flex items-center gap-1">
          <CheckCheck className="w-4 h-4" /> Marcar tudo como lido
        </button>
      </div>

      <div className="space-y-1">
        {NOTIFICATIONS.map((notif) => {
          const { icon: Icon, color } = icons[notif.type] || icons.like;
          return (
            <div
              key={notif.id}
              className={`flex items-center gap-3 p-4 rounded-2xl transition-colors cursor-pointer group ${
                !notif.read ? 'bg-dark-800 border border-white/5 hover:border-white/10' : 'hover:bg-white/5'
              }`}
            >
              {/* Icon */}
              <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-4 h-4 fill-current" />
              </div>

              {/* Avatar */}
              <img src={notif.user.avatar} alt={notif.user.name} className="w-10 h-10 rounded-full object-cover shrink-0" />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-bold">{notif.user.name}</span>{' '}
                  <span className={notif.read ? 'text-gray-400' : 'text-gray-200'}>{notif.content}</span>
                </p>
                <p className="text-xs text-gray-600 mt-0.5">{notif.time}</p>
              </div>

              {/* Post thumbnail */}
              {notif.image && (
                <img src={notif.image} alt="Post" className="w-12 h-12 rounded-xl object-cover shrink-0" />
              )}

              {/* Unread dot */}
              {!notif.read && (
                <div className="w-2 h-2 bg-neon rounded-full shrink-0"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
