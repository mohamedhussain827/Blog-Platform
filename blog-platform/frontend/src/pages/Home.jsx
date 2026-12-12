import { useEffect, useState } from 'react';
import api, { errMsg } from '../services/api';
import BlogCard, { CATS } from '../components/BlogCard';
import { Alert, Spinner } from '../components/ui';
export default function Home() {
  const [blogs, setBlogs] = useState([]), [q, setQ] = useState(''), [cat, setCat] = useState(''), [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true), [error, setError] = useState('');
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => api.get('/blogs', { params: { q, category: cat, sort } })
      .then((r) => { setBlogs(r.data); setError(''); }).catch((e) => setError(errMsg(e))).finally(() => setLoading(false)), 300);
    return () => clearTimeout(t);
  }, [q, cat, sort]);
  const plain = !q && !cat && sort === 'newest';
  const featured = plain ? blogs.slice(0, 3) : [], rest = plain ? blogs.slice(3) : blogs;
  const grid = (list) => <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((b) => <BlogCard key={b._id} blog={b} />)}</div>;
  return (<>
    <section className="bg-gradient-to-br from-navy via-[#1e3a8a] to-royal px-4 py-20 text-center text-white">
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Where great ideas find <span className="text-teal">their readers</span></h1>
      <p className="mx-auto mt-4 max-w-xl text-white/80">Read stories from creators around the world, share your own, and join the conversation.</p>
      <div className="mx-auto mt-8 flex max-w-xl rounded-2xl bg-white p-2 shadow-xl">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍  Search by title or content…" className="w-full rounded-xl px-4 py-2 text-slate-ink outline-none" />
      </div>
    </section>
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <div className="flex flex-wrap items-center gap-2">
        {['', ...Object.keys(CATS)].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${cat === c ? 'bg-royal text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-blue-50'}`}>{c || 'All'}</button>))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input ml-auto !w-auto">
          <option value="newest">Newest first</option><option value="oldest">Oldest first</option>
        </select>
      </div>
      <Alert>{error}</Alert>
      {loading ? <Spinner /> : !blogs.length ? (
        <div className="card p-14 text-center"><p className="text-5xl">📭</p><h3 className="mt-3 text-xl font-bold text-navy">No posts found</h3><p className="text-slate-500">Try a different search or category.</p></div>
      ) : (<>
        {featured.length > 0 && <section><h2 className="mb-4 text-2xl font-extrabold text-navy">⭐ Featured Posts</h2>{grid(featured)}</section>}
        {rest.length > 0 && <section><h2 className="mb-4 text-2xl font-extrabold text-navy">{plain ? '🆕 Latest Posts' : 'Results'}</h2>{grid(rest)}</section>}
      </>)}
    </div>
  </>);
}
