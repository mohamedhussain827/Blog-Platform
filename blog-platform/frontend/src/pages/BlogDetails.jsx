import { Fragment, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api, { errMsg, fmtDate } from '../services/api';
import useFetch from '../hooks/useFetch';
import { Badge, cover } from '../components/BlogCard';
import { Alert, Spinner } from '../components/ui';

const inline = (t) => t.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((p, i) =>
  p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('_') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p);
const render = (txt) => txt.split('\n').map((l, i) => l.startsWith('## ')
  ? <h2 key={i} className="mt-6 text-2xl font-extrabold text-navy">{inline(l.slice(3))}</h2> : <p key={i} className="min-h-[1rem]">{inline(l)}</p>);

export default function BlogDetails() {
  const { id } = useParams(), { user } = useAuth(), nav = useNavigate();
  const { data: blog, loading, error } = useFetch(`/blogs/${id}`);
  const { data: comments, setData: setComments } = useFetch(`/blogs/${id}/comments`);
  const [text, setText] = useState(''), [editId, setEditId] = useState(null), [editText, setEditText] = useState(''), [err, setErr] = useState('');
  if (loading) return <Spinner />;
  if (error) return <div className="mx-auto max-w-xl py-20"><Alert>{error}</Alert><Link to="/" className="btn-primary mt-4">← Back home</Link></div>;
  const mine = user && blog.author._id === user.id;
  const run = async (fn) => { setErr(''); try { await fn(); } catch (e) { setErr(errMsg(e)); } };
  const delPost = () => window.confirm('Delete this post?') && run(async () => { await api.delete(`/blogs/${id}`); nav('/dashboard'); });
  const add = (e) => { e.preventDefault(); if (!text.trim()) return setErr('Write something first');
    run(async () => { const r = await api.post(`/blogs/${id}/comments`, { content: text }); setComments([r.data, ...(comments || [])]); setText(''); }); };
  const save = (cid) => run(async () => { const r = await api.put(`/comments/${cid}`, { content: editText });
    setComments(comments.map((c) => (c._id === cid ? r.data : c))); setEditId(null); });
  const del = (cid) => window.confirm('Delete this comment?') && run(async () => { await api.delete(`/comments/${cid}`); setComments(comments.filter((c) => c._id !== cid)); });
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <img src={cover(blog)} alt="" className="h-72 w-full rounded-3xl object-cover shadow-lg" />
      <div className="space-y-4">
        <Badge c={blog.category} />
        <h1 className="text-4xl font-extrabold leading-tight text-navy">{blog.title}</h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-royal to-teal font-bold text-white">{blog.author.name[0].toUpperCase()}</span>
          <div><p className="font-bold text-slate-ink">{blog.author.name}</p><p>{fmtDate(blog.createdAt)}</p></div>
          {mine && <div className="ml-auto flex gap-2"><Link to={`/edit/${id}`} className="btn-ghost !py-1.5">✏️ Edit</Link><button onClick={delPost} className="btn-danger !py-1.5">🗑 Delete</button></div>}
        </div>
      </div>
      <div className="card space-y-2 p-8 leading-relaxed">{render(blog.content)}</div>
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-navy">💬 Comments ({comments?.length || 0})</h2>
        <Alert>{err}</Alert>
        {user ? (
          <form onSubmit={add} className="card space-y-3 p-5">
            <textarea className="input" rows={3} placeholder="Share your thoughts…" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} />
            <button className="btn-teal">Post comment</button>
          </form>
        ) : <p className="card p-5 text-slate-500"><Link to="/login" className="font-bold text-royal">Log in</Link> to join the conversation.</p>}
        {!comments?.length ? <p className="py-6 text-center text-slate-400">No comments yet — be the first to comment! 🌱</p> : comments.map((c) => (
          <div key={c._id} className="card space-y-2 p-5">
            <div className="flex items-center gap-2 text-sm">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-teal font-bold text-white">{c.author.name[0].toUpperCase()}</span>
              <b>{c.author.name}</b><span className="text-slate-400">· {fmtDate(c.createdAt)}{c.updatedAt !== c.createdAt && ' (edited)'}</span>
              {user?.id === c.author._id && editId !== c._id && (<span className="ml-auto flex gap-3 font-semibold">
                <button className="text-royal" onClick={() => { setEditId(c._id); setEditText(c.content); }}>Edit</button>
                <button className="text-red-500" onClick={() => del(c._id)}>Delete</button></span>)}
            </div>
            {editId === c._id ? (<Fragment>
              <textarea className="input" rows={2} value={editText} onChange={(e) => setEditText(e.target.value)} />
              <div className="flex gap-2"><button className="btn-primary !py-1.5" onClick={() => save(c._id)}>Save</button><button className="btn-ghost !py-1.5" onClick={() => setEditId(null)}>Cancel</button></div>
            </Fragment>) : <p className="whitespace-pre-wrap text-slate-600">{c.content}</p>}
          </div>))}
      </section>
    </article>
  );
}
