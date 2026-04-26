import { Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-turbo/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon/20 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="glass w-full max-w-md p-8 rounded-3xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Criar Garagem</h1>
          <p className="text-gray-400">Junte-se à maior comunidade automotiva.</p>
        </div>

        <form className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300 ml-1">Nome Completo</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="text" 
                placeholder="Ayrton Senna" 
                className="w-full bg-dark-800 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300 ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="email" 
                placeholder="piloto@turbohub.com" 
                className="w-full bg-dark-800 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-dark-800 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <button className="w-full mt-6 bg-neon text-dark-900 font-bold py-3 rounded-2xl transition-colors shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.5)] hover:bg-cyan-400 flex items-center justify-center gap-2 group">
            Dar a partida <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-6 text-gray-400 text-sm">
          Já tem uma conta? <Link to="/login" className="text-white font-bold hover:text-neon transition-colors">Fazer login</Link>
        </p>
      </div>
    </div>
  );
}
