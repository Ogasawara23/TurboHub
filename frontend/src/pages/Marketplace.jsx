import { useState } from 'react';
import { Search, Filter, Heart, MapPin, Calendar, Gauge, Plus } from 'lucide-react';

const BRANDS = ['Todos', 'Porsche', 'BMW', 'Nissan', 'Toyota', 'Ferrari', 'McLaren', 'Lamborghini', 'Honda'];

const CARS = [
  { id: 1, brand: 'Porsche', model: '911 GT3 RS', year: 2023, price: 2500000, km: 5000, city: 'São Paulo', state: 'SP', image: 'https://images.unsplash.com/photo-1503376712351-1c4392e666f2?q=80&w=800&auto=format&fit=crop', color: 'Branco', favorited: false, seller: { name: 'Paulo Machado', avatar: 'https://i.pravatar.cc/150?u=10' } },
  { id: 2, brand: 'Nissan', model: 'GT-R R35', year: 2020, price: 1200000, km: 22000, city: 'Curitiba', state: 'PR', image: 'https://images.unsplash.com/photo-1621255554619-a681c2069fae?q=80&w=800&auto=format&fit=crop', color: 'Preto', favorited: true, seller: { name: 'Rodrigo Silva', avatar: 'https://i.pravatar.cc/150?u=11' } },
  { id: 3, brand: 'Toyota', model: 'GR Supra', year: 2022, price: 680000, km: 18000, city: 'Rio de Janeiro', state: 'RJ', image: 'https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=800&auto=format&fit=crop', color: 'Amarelo', favorited: false, seller: { name: 'Felipe Gomes', avatar: 'https://i.pravatar.cc/150?u=12' } },
  { id: 4, brand: 'BMW', model: 'M4 Competition', year: 2023, price: 920000, km: 8000, city: 'Belo Horizonte', state: 'MG', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop', color: 'Azul', favorited: false, seller: { name: 'Lucas Carvalho', avatar: 'https://i.pravatar.cc/150?u=13' } },
  { id: 5, brand: 'Honda', model: 'Civic Type R', year: 2023, price: 350000, km: 12000, city: 'Campinas', state: 'SP', image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=800&auto=format&fit=crop', color: 'Vermelho', favorited: false, seller: { name: 'Gustavo Torres', avatar: 'https://i.pravatar.cc/150?u=14' } },
  { id: 6, brand: 'Ferrari', model: '488 Pista', year: 2019, price: 3800000, km: 7500, city: 'São Paulo', state: 'SP', image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?q=80&w=800&auto=format&fit=crop', color: 'Vermelho', favorited: false, seller: { name: 'André Ferreira', avatar: 'https://i.pravatar.cc/150?u=15' } },
];

function formatPrice(price) {
  return `R$ ${price.toLocaleString('pt-BR')}`;
}

export default function Marketplace() {
  const [brandFilter, setBrandFilter] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cars, setCars] = useState(CARS);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = cars.filter((c) => {
    const matchesBrand = brandFilter === 'Todos' || c.brand === brandFilter;
    const matchesSearch = !searchQuery || `${c.brand} ${c.model}`.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  const toggleFavorite = (id) => {
    setCars((prev) => prev.map((c) => c.id === id ? { ...c, favorited: !c.favorited } : c));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 pb-20 lg:pb-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black">Marketplace 🚗</h1>
          <p className="text-sm text-gray-400">{filtered.length} anúncios disponíveis</p>
        </div>
        <button className="flex items-center gap-2 bg-turbo hover:bg-red-600 text-white font-bold px-5 py-2.5 rounded-xl transition-all shadow-[0_0_14px_rgba(255,0,60,0.3)] hover:scale-[1.02] active:scale-[0.98]">
          <Plus className="w-4 h-4" /> Anunciar Carro
        </button>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar por marca, modelo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-dark-800 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-neon/50 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 glass border border-white/10 px-4 py-2.5 rounded-full hover:bg-white/10 transition-colors text-sm font-semibold"
        >
          <Filter className="w-4 h-4" /> Filtros
        </button>
      </div>

      {/* Brand Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {BRANDS.map((brand) => (
          <button
            key={brand}
            onClick={() => setBrandFilter(brand)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
              brandFilter === brand
                ? 'bg-turbo text-white shadow-[0_0_12px_rgba(255,0,60,0.4)]'
                : 'bg-dark-800 border border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Car Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-16">Nenhum carro encontrado. Tente outro filtro.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((car) => (
            <div key={car.id} className="bg-dark-800 border border-white/5 rounded-2xl overflow-hidden hover:border-white/15 hover:shadow-xl transition-all duration-300 group cursor-pointer">
              {/* Car Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent opacity-60" />
                
                {/* Favorite button */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(car.id); }}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm border transition-all ${
                    car.favorited
                      ? 'bg-turbo/80 border-turbo text-white'
                      : 'bg-dark-900/60 border-white/20 text-white hover:bg-turbo/60'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${car.favorited ? 'fill-current' : ''}`} />
                </button>

                {/* Year badge */}
                <div className="absolute bottom-3 left-3 bg-dark-900/80 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-full border border-white/10">
                  {car.year}
                </div>
              </div>

              {/* Car Details */}
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{car.brand}</p>
                  <h3 className="text-lg font-black mt-0.5">{car.model}</h3>
                </div>

                <div className="flex gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5" />
                    {car.km.toLocaleString()} km
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {car.city}, {car.state}
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-gray-600">Valor</p>
                    <p className="text-xl font-black text-turbo">{formatPrice(car.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src={car.seller.avatar} alt={car.seller.name} className="w-7 h-7 rounded-full object-cover" />
                  </div>
                </div>

                <button className="w-full bg-dark-700 hover:bg-dark-600 border border-white/10 hover:border-white/20 text-sm font-semibold py-2 rounded-xl transition-all">
                  Ver Detalhes →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
