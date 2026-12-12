import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { PrivateRoute } from './components/ui';
import Home from './pages/Home';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import BlogForm from './pages/BlogForm';
import BlogDetails from './pages/BlogDetails';
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><BlogForm /></PrivateRoute>} />
        <Route path="/edit/:id" element={<PrivateRoute><BlogForm /></PrivateRoute>} />
        <Route path="*" element={<p className="py-24 text-center text-xl font-bold">404 — Page not found</p>} />
      </Route>
    </Routes>
  );
}
