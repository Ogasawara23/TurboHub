import { Compass, Hash, Users } from 'lucide-react';

const TRENDING_POSTS = [
  { id: 1, image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=600&auto=format&fit=crop', likes: 312, tag: '#JDM' },
  { id: 2, image: 'https://images.unsplash.com/photo-1503376712351-1c4392e666f2?q=80&w=600&auto=format&fit=crop', likes: 218, tag: '#Porsche' },
  { id: 3, image: 'https://images.unsplash.com/photo-1549524570-0eb7910e588e?q=80&w=600&auto=format&fit=crop', likes: 564, tag: '#TrackDay' },
  { id: 4, image: 'https://images.unsplash.com/photo-1621255554619-a681c2069fae?q=80&w=600&auto=format&fit=crop', likes: 189, tag: '#GTR' },
  { id: 5, image: 'https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=600&auto=format&fit=crop', likes: 445, tag: '#Supra' },
  { id: 6, image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=600&auto=format&fit=crop', likes: 276, tag: '#Drift' },
  { id: 7, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=600&auto=format&fit=crop', likes: 199, tag: '#BMW' },
  { id: 8, image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?q=80&w=600&auto=format&fit=crop', likes: 876, tag: '#Ferrari' },
  { id: 9, image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=600&auto=format&fit=crop', likes: 103, tag: '#Turbo' },
];

const TOP_USERS = [
  { id: 1, name: 'Vitão GT3', username: 'vitaogt3', avatar: 'https://i.pravatar.cc/150?u=20', followers: '14k', car: 'Porsche 992 GT3' },
  { id: 2, name: 'Drift King BR', username: 'driftkingbr', avatar: 'https://i.pravatar.cc/150?u=21', followers: '9.2k', car: 'Nissan 350Z' },
  { id: 3, name: 'Track Princess', username: 'trackprincess', avatar: 'https://i.pravatar.cc/150?u=22', followers: '7.8k', car: 'Honda Civic Si' },
];

export default function Explore() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 pb-20 lg:pb-8 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Compass className="w-6 h-6 text-turbo" />
        <h1 className="text-2xl font-black">Explorar</h1>
      </div>

      {/* Top Pilots */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold uppercase tracking-wide">
          <Users className="w-4 h-4" /> Pilotos em destaque
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TOP_USERS.map((u) => (
            <div key={u.id} className="bg-dark-800 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center gap-3 hover:border-white/15 transition-colors cursor-pointer">
              <img src={u.avatar} alt={u.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-turbo/40" />
              <div>
                <h3 className="font-bold">{u.name}</h3>
                <p className="text-xs text-gray-500">@{u.username}</p>
                <p className="text-xs text-gray-600 mt-1">🚗 {u.car}</p>
              </div>
              <div className="text-sm font-bold neon-text">{u.followers} seguidores</div>
              <button className="w-full bg-turbo/10 hover:bg-turbo/20 text-turbo border border-turbo/30 font-semibold py-1.5 rounded-xl text-sm transition-colors">
                Seguir
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Hashtags */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold uppercase tracking-wide">
          <Hash className="w-4 h-4" /> Posts em alta
        </div>

        {/* Masonry-like grid */}
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {TRENDING_POSTS.map((post, i) => (
            <div
              key={post.id}
              className="break-inside-avoid rounded-2xl overflow-hidden group relative cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.tag}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${i % 3 === 0 ? 'h-60' : i % 3 === 1 ? 'h-40' : 'h-52'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                <span className="text-neon text-sm font-bold">{post.tag}</span>
                <span className="text-xs text-white/80">❤️ {post.likes}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
