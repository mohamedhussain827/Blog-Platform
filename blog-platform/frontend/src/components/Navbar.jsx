import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth(), nav = useNavigate();
  const link = ({ isActive }) => `font-semibold transition hover:text-teal ${isActive ? 'text-teal' : 'text-white/90'}`;
  return (
    <header className="sticky top-0 z-30 bg-navy shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-royal to-teal">✒</span>Inkwell
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <NavLink to="/" className={link}>Home</NavLink>
          {user ? (<>
            <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
            <Link to="/create" className="btn-teal !py-2">+ Write</Link>
            <button onClick={() => { logout(); nav('/'); }} className="font-semibold text-white/70 hover:text-white">Logout</button>
          </>) : (<>
            <NavLink to="/login" className={link}>Login</NavLink>
            <Link to="/register" className="btn-teal !py-2">Sign up</Link>
          </>)}
        </nav>
      </div>
    </header>
  );
}
