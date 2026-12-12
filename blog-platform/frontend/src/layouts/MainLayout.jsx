import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <footer className="bg-navy py-8 text-center text-sm text-white/70">
        <p className="font-bold text-white">✒ Inkwell</p>© {new Date().getFullYear()} Inkwell Blog Platform. Share your stories with the world.
      </footer>
    </div>
  );
}
