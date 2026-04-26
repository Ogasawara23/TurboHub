import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background with abstract shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-turbo/20 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="glass w-full max-w-md p-8 rounded-3xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold turbo-text mb-2">TurboHub</h1>
          <p className="text-gray-400">Onde a paixão acelera.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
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

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-medium text-gray-300">Senha</label>
              <a href="#" className="text-xs text-neon hover:underline">Esqueceu a senha?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-dark-800 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          <button className="w-full bg-turbo hover:bg-red-600 text-white font-bold py-3 rounded-2xl transition-colors shadow-[0_0_20px_rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.5)] flex items-center justify-center gap-2 group">
            Acelerar <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-8 text-gray-400 text-sm">
          Ainda não tem garagem? <Link to="/register" className="text-white font-bold hover:text-turbo transition-colors">Criar conta</Link>
        </p>
      </div>
    </div>
  );
}
