import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Marketplace from './pages/Marketplace';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications';
import useAuthStore from './store/authStore';

// Layout para páginas autenticadas (com Navbar + Sidebar)
function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-dark-900 text-white flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden pt-16">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

// Layout para páginas públicas (sem Navbar + Sidebar)
function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {children}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas públicas (sem navbar/sidebar) */}
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />

        {/* Rotas autenticadas */}
        <Route path="/" element={<AuthLayout><Home /></AuthLayout>} />
        <Route path="/explore" element={<AuthLayout><Explore /></AuthLayout>} />
        <Route path="/profile/:id" element={<AuthLayout><Profile /></AuthLayout>} />
        <Route path="/messages" element={<AuthLayout><Messages /></AuthLayout>} />
        <Route path="/marketplace" element={<AuthLayout><Marketplace /></AuthLayout>} />
        <Route path="/notifications" element={<AuthLayout><Notifications /></AuthLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
