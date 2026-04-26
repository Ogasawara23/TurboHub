import { create } from 'zustand';

// Dados mock de posts para simular o feed
const INITIAL_POSTS = [
  {
    id: 1,
    user: { id: 2, name: 'Carlos Mendes', username: 'carlosmendes', avatar: 'https://i.pravatar.cc/150?u=2' },
    content: 'Novo escape Akrapovic instalado hoje! O som é divino. Alguém conhece uma boa oficina de mapeamento em SP? 🔥',
    images: ['https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=1469&auto=format&fit=crop'],
    likes: 124,
    liked: false,
    saved: false,
    comments: [
      { id: 1, user: { name: 'Ana Lima', avatar: 'https://i.pravatar.cc/150?u=5' }, text: 'Ficou incrível! 🔥', time: '2h' },
    ],
    commentsCount: 12,
    shares: 5,
    time: '2h',
    hashtags: ['#JDM', '#Turbo'],
  },
  {
    id: 2,
    user: { id: 3, name: 'Fernanda Costa', username: 'fernandacosta', avatar: 'https://i.pravatar.cc/150?u=3' },
    content: 'Track day no Velocitta ontem! Melhor tempo da vida: 1:48.3 🏁 Quem mais curte pista?',
    images: [
      'https://images.unsplash.com/photo-1549524570-0eb7910e588e?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1470&auto=format&fit=crop',
    ],
    likes: 89,
    liked: true,
    saved: false,
    comments: [],
    commentsCount: 5,
    shares: 2,
    time: '5h',
    hashtags: ['#TrackDay', '#Motorsport'],
  },
  {
    id: 3,
    user: { id: 4, name: 'Rafael Turbo', username: 'rafaelturbo', avatar: 'https://i.pravatar.cc/150?u=4' },
    content: 'Finalmente meu Supra A90 chegou! 😱🚀 3 meses de espera mas valeu cada segundo.',
    images: ['https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=1470&auto=format&fit=crop'],
    likes: 312,
    liked: false,
    saved: true,
    comments: [],
    commentsCount: 45,
    shares: 28,
    time: '1d',
    hashtags: ['#Supra', '#Toyota'],
  },
];

const usePostsStore = create((set, get) => ({
  posts: INITIAL_POSTS,

  addPost: (postData) => {
    const newPost = {
      id: Date.now(),
      user: { id: 1, name: 'Vinícius Ogasawara', username: 'vini.ogasawara', avatar: 'https://i.pravatar.cc/150?u=vini' },
      content: postData.content,
      images: postData.images || [],
      likes: 0,
      liked: false,
      saved: false,
      comments: [],
      commentsCount: 0,
      shares: 0,
      time: 'agora',
      hashtags: [],
    };
    set((state) => ({ posts: [newPost, ...state.posts] }));
  },

  toggleLike: (postId) => {
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    }));
  },

  toggleSave: (postId) => {
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, saved: !p.saved } : p
      ),
    }));
  },

  addComment: (postId, text, user) => {
    const newComment = { id: Date.now(), user, text, time: 'agora' };
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, comments: [...p.comments, newComment], commentsCount: p.commentsCount + 1 }
          : p
      ),
    }));
  },

  deletePost: (postId) => {
    set((state) => ({ posts: state.posts.filter((p) => p.id !== postId) }));
  },
}));

export default usePostsStore;
