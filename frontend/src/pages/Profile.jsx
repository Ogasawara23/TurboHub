import { useState } from 'react';
import { Settings, MapPin, Link as LinkIcon, Calendar, Grid, Bookmark, Heart, Edit2, MessageCircle } from 'lucide-react';
import useAuthStore from '../store/authStore';
import usePostsStore from '../store/postsStore';
import PostCard from '../components/PostCard';

const GARAGE_IMAGES = [
  'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1549524570-0eb7910e588e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503376712351-1c4392e666f2?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1621255554619-a681c2069fae?q=80&w=800&auto=format&fit=crop',
];

export default function Profile() {
  const { user } = useAuthStore();
  const { posts } = usePostsStore();
  const [activeTab, setActiveTab] = useState('garagem');

  const myPosts = posts.filter((p) => p.user.id === user.id);

  return (
    <div className="max-w-4xl mx-auto pb-20 lg:pb-8">
      {/* Cover */}
      <div className="h-52 md:h-72 relative">
        <img
          src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1470&auto=format&fit=crop"
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />
        <button className="absolute top-4 right-4 glass p-2 rounded-xl text-white/80 hover:text-white transition-colors text-sm flex items-center gap-1.5">
          <Edit2 className="w-4 h-4" /> Editar capa
        </button>
      </div>

      <div className="px-4 md:px-6 -mt-16 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          {/* Avatar */}
          <div className="relative w-fit">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-28 h-28 rounded-2xl border-4 border-dark-900 object-cover shadow-2xl"
            />
            {user?.verified && (
              <div className="absolute -bottom-1 -right-1 bg-turbo text-white text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-lg">✓</div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mb-2">
            <button className="flex items-center gap-2 glass border border-white/10 px-4 py-2 rounded-xl hover:bg-white/10 transition-colors text-sm font-semibold">
              <Edit2 className="w-4 h-4" /> Editar Perfil
            </button>
            <button className="glass border border-white/10 p-2 rounded-xl hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="mt-4 space-y-3">
          <div>
            <h1 className="text-2xl font-black flex items-center flex-wrap gap-2">
              {user?.name}
              {user?.verified && (
                <span className="bg-turbo text-white text-[11px] font-black px-2 py-0.5 rounded-full tracking-wide">VERIFICADO</span>
              )}
            </h1>
            <p className="text-gray-400 mt-0.5">@{user?.username}</p>
          </div>

          <p className="text-gray-300 max-w-xl">{user?.bio}</p>

          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
            {user?.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> {user.location}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Entrou em Março de 2026
            </div>
            {user?.favoriteCar && (
              <div className="flex items-center gap-1.5">
                🚗 {user.favoriteCar}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex gap-6 py-3 border-y border-white/10">
            <div className="text-center">
              <div className="text-xl font-black">{user?.stats?.posts ?? myPosts.length}</div>
              <div className="text-xs text-gray-500">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-black">{(user?.stats?.followers ?? 0).toLocaleString()}</div>
              <div className="text-xs text-gray-500">Seguidores</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-black">{user?.stats?.following ?? 0}</div>
              <div className="text-xs text-gray-500">Seguindo</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-6 border-b border-white/10">
          {[
            { id: 'garagem', label: 'Garagem', icon: Grid },
            { id: 'posts', label: 'Posts', icon: MessageCircle },
            { id: 'salvos', label: 'Salvos', icon: Bookmark },
            { id: 'curtidas', label: 'Curtidas', icon: Heart },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                activeTab === id
                  ? 'border-turbo text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'garagem' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {GARAGE_IMAGES.map((img, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden group relative cursor-pointer">
                  <img src={img} alt="Car" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-dark-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <div className="flex items-center gap-1 text-white font-bold text-sm">
                      <Heart className="w-4 h-4 fill-current" /> {Math.floor(Math.random() * 200 + 50)}
                    </div>
                    <div className="flex items-center gap-1 text-white font-bold text-sm">
                      <MessageCircle className="w-4 h-4 fill-current" /> {Math.floor(Math.random() * 30 + 5)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="space-y-4">
              {myPosts.length === 0 ? (
                <p className="text-center text-gray-500 py-12">Nenhum post ainda.</p>
              ) : (
                myPosts.map((p) => <PostCard key={p.id} post={p} />)
              )}
            </div>
          )}

          {activeTab === 'salvos' && (
            <p className="text-center text-gray-500 py-12">Nenhum post salvo ainda.</p>
          )}

          {activeTab === 'curtidas' && (
            <p className="text-center text-gray-500 py-12">Nenhum post curtido ainda.</p>
          )}
        </div>
      </div>
    </div>
  );
}
