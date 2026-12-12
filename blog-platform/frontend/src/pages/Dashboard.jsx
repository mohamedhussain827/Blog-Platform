import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api, { errMsg, fmtDate } from '../services/api';
import BlogCard from '../components/BlogCard';
import { Alert, Spinner } from '../components/ui';
export default function Dashboard() {
  const { user } = useAuth(), [blogs, setBlogs] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('');
  useEffect(() => {
    api.get('/blogs', { params: { author: user.id } }).then((r) => setBlogs(r.data)).catch((e) => setError(errMsg(e))).finally(() => setLoading(false));
  }, [user.id]);
  const del = async (id) => {
    if (!window.confirm('Delete this post and its comments?')) return;
    try { await api.delete(`/blogs/${id}`); setBlogs(blogs.filter((b) => b._id !== id)); } catch (e) { setError(errMsg(e)); }
  };
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy to-royal p-8 text-white shadow-lg">
        <div className="flex items-center gap-5">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal text-3xl font-extrabold">{user.name[0].toUpperCase()}</span>
          <div><h1 className="text-2xl font-extrabold">Welcome, {user.name}! 👋</h1>
            <p className="text-white/80">{user.email} · Member since {fmtDate(user.createdAt)}</p></div>
        </div>
        <div className="text-center"><p className="text-4xl font-extrabold text-teal">{blogs.length}</p><p className="text-sm text-white/80">Posts published</p></div>
      </div>
      <div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold text-navy">My Blog Posts</h2>
        <Link to="/create" className="btn-primary">+ Create new post</Link></div>
      <Alert>{error}</Alert>
      {loading ? <Spinner /> : !blogs.length ? (
        <div className="card p-14 text-center"><p className="text-5xl">✍️</p><p className="mt-2 text-slate-500">You haven't written anything yet.</p></div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <BlogCard key={b._id} blog={b}>
              <div className="flex gap-2 pt-2">
                <Link to={`/edit/${b._id}`} className="btn-ghost flex-1 !py-1.5 text-sm">✏️ Edit</Link>
                <button onClick={() => del(b._id)} className="btn-danger flex-1 !py-1.5 text-sm">🗑 Delete</button>
              </div>
            </BlogCard>))}
        </div>)}
    </div>
  );
}
