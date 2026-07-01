import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Home, User, LogOut, Compass, Users, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/explore', label: 'Explore', icon: Compass },
    { to: '/community', label: 'Community', icon: Users },
    { to: '/create', label: 'Create', icon: Plus },
  ];

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-500 text-xl font-bold text-white">
            S
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">SocialHub</p>
            <p className="text-xs text-slate-500">Creator-first social space</p>
          </div>
        </Link>

        {user && (
          <div className="hidden items-center gap-2 md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition ${isActive || (to === '/' && location.pathname === '/') ? 'bg-violet-600 text-white shadow' : 'text-slate-600 hover:bg-violet-50 hover:text-violet-600'}`}
              >
                <Icon size={16} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 md:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 font-semibold text-white">
                  {user.fullName?.charAt(0).toUpperCase() || user.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{user.username}</p>
                  <p className="text-xs text-slate-500">Connected</p>
                </div>
              </div>
              <button onClick={handleLogout} className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-rose-500" title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-semibold text-slate-700">Login</Link>
              <Link to="/register" className="btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
