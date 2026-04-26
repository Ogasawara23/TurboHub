import { useState } from 'react';
import PostCard from '../components/PostCard';
import CreatePostModal from '../components/CreatePostModal';
import usePostsStore from '../store/postsStore';
import useAuthStore from '../store/authStore';
import { Image as ImageIcon, PlusSquare, TrendingUp, Users } from 'lucide-react';

const TRENDING = ['#JDM', '#TrackDay', '#GT3RS', '#Supra', '#Turbo', '#F1', '#Drift', '#CarMeet'];
const SUGGESTIONS = [
  { id: 2, name: 'Carlos Mendes', username: 'carlosmendes', avatar: 'https://i.pravatar.cc/150?u=2', car: 'Nissan GT-R' },
  { id: 3, name: 'Fernanda Costa', username: 'fernandacosta', avatar: 'https://i.pravatar.cc/150?u=3', car: 'Honda Civic Si' },
  { id: 4, name: 'Rafael Turbo', username: 'rafaelturbo', avatar: 'https://i.pravatar.cc/150?u=4', car: 'Toyota Supra' },
];

export default function Home() {
  const { posts } = usePostsStore();
  const { user } = useAuthStore();
  const [showCreatePost, setShowCreatePost] = useState(false);

  return (
    <div className="min-h-full py-6 px-4 pb-20 lg:pb-6">
      <div className="max-w-screen-xl mx-auto flex gap-6 justify-center">
        
        {/* Feed */}
        <div className="flex-1 max-w-2xl space-y-4">
          
          {/* Quick post bar */}
          <div className="bg-dark-800 border border-white/5 rounded-2xl p-4 flex items-center gap-3">
            <img src={user?.avatar} alt="Me" className="w-10 h-10 rounded-full object-cover ring-2 ring-neon/20" />
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex-1 text-left bg-dark-900 border border-white/10 rounded-full px-4 py-2.5 text-sm text-gray-500 hover:border-white/30 hover:text-gray-400 transition-colors"
            >
              O que está acelerando hoje, {user?.name?.split(' ')[0]}?
            </button>
            <button
              onClick={() => setShowCreatePost(true)}
              className="hidden sm:flex items-center gap-2 text-neon hover:bg-neon/10 px-3 py-2.5 rounded-xl transition-colors text-sm font-semibold"
            >
              <ImageIcon className="w-4 h-4" />
              Foto
            </button>
          </div>

          {/* Posts */}
          {posts.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-dark-800 flex items-center justify-center">
                <PlusSquare className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-gray-500">Nenhum post ainda. Seja o primeiro a postar!</p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>

        {/* Right Panel - hidden on small screens */}
        <div className="hidden xl:block w-72 space-y-4 shrink-0">
          {/* Trending */}
          <div className="bg-dark-800 border border-white/5 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-turbo" />
              <h3 className="font-bold">Em Alta</h3>
            </div>
            <div className="space-y-3">
              {TRENDING.map((tag, i) => (
                <div key={tag} className="flex justify-between items-center cursor-pointer group">
                  <div>
                    <span className="text-xs text-gray-600">#{i + 1} · Carros</span>
                    <p className="text-sm font-semibold text-gray-200 group-hover:text-neon transition-colors">{tag}</p>
                  </div>
                  <span className="text-xs text-gray-500">{Math.floor(Math.random() * 15 + 5)}k posts</span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-dark-800 border border-white/5 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-neon" />
              <h3 className="font-bold">Sugestões para você</h3>
            </div>
            <div className="space-y-4">
              {SUGGESTIONS.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold leading-tight">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.car}</p>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-turbo hover:text-red-400 transition-colors">
                    Seguir
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-700 px-1">© 2026 TurboHub · Onde a paixão acelera.</p>
        </div>
      </div>

      {showCreatePost && <CreatePostModal onClose={() => setShowCreatePost(false)} />}
    </div>
  );
}
