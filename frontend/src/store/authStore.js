import { create } from 'zustand';

// Dados mock de usuário logado para simular autenticação
const MOCK_USER = {
  id: 1,
  name: 'Vinícius Ogasawara',
  username: 'vini.ogasawara',
  avatar: 'https://i.pravatar.cc/150?u=vini',
  bio: 'Apaixonado por carros e código. 🚗💻',
  location: 'Curitiba, PR',
  favoriteCar: 'Porsche 911 GT3',
  verified: true,
  stats: { posts: 42, followers: 1200, following: 340 },
};

const useAuthStore = create((set) => ({
  user: MOCK_USER, // Simula usuário logado
  isAuthenticated: true,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export default useAuthStore;
