import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../services/api';
import { CATS } from '../components/BlogCard';
import { Alert, Spinner } from '../components/ui';
export default function BlogForm() {
  const { id } = useParams(), nav = useNavigate();
  const [f, setF] = useState({ title: '', description: '', category: 'General', coverImage: '', content: '' });
  const [loading, setLoading] = useState(!!id), [busy, setBusy] = useState(false), [error, setError] = useState('');
  useEffect(() => {
    if (id) api.get(`/blogs/${id}`).then((r) => { const { title, description, category, coverImage, content } = r.data; setF({ title, description, category, coverImage, content }); })
      .catch((e) => setError(errMsg(e))).finally(() => setLoading(false));
  }, [id]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const wrap = (a, b = a) => { const t = document.getElementById('editor'), s = t.selectionStart, e = t.selectionEnd;
    setF({ ...f, content: f.content.slice(0, s) + a + f.content.slice(s, e) + b + f.content.slice(e) }); };
  const upload = (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (file.size > 1024 * 1024) return setError('Image must be under 1 MB');
    const r = new FileReader(); r.onload = () => setF({ ...f, coverImage: r.result }); r.readAsDataURL(file);
  };
  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (!f.title.trim() || !f.content.trim()) return setError('Title and content are required');
    setBusy(true);
    try { const r = id ? await api.put(`/blogs/${id}`, f) : await api.post('/blogs', f); nav(`/blogs/${r.data._id}`); }
    catch (err) { setError(errMsg(err)); setBusy(false); }
  };
  if (loading) return <Spinner />;
  return (
    <form onSubmit={submit} className="card mx-auto my-10 max-w-3xl space-y-5 p-8">
      <h1 className="text-3xl font-extrabold text-navy">{id ? '✏️ Edit post' : '✍️ Create a new post'}</h1>
      <Alert>{error}</Alert>
      <input className="input text-lg font-bold" placeholder="Blog title" value={f.title} onChange={set('title')} maxLength={150} />
      <input className="input" placeholder="Short description" value={f.description} onChange={set('description')} maxLength={300} />
      <select className="input" value={f.category} onChange={set('category')}>{Object.keys(CATS).map((c) => <option key={c}>{c}</option>)}</select>
      <div className="space-y-2">
        <input className="input" placeholder="Cover image URL (or upload below)" value={f.coverImage.startsWith('data:') ? '' : f.coverImage} onChange={set('coverImage')} />
        <input type="file" accept="image/*" onChange={upload} className="text-sm" />
        {f.coverImage && <img src={f.coverImage} alt="Cover preview" className="h-40 w-full rounded-xl object-cover" />}
      </div>
      <div>
        <div className="mb-2 flex gap-2">
          <button type="button" className="btn-ghost !py-1 font-bold" onClick={() => wrap('**')}>B</button>
          <button type="button" className="btn-ghost !py-1 italic" onClick={() => wrap('_')}>I</button>
          <button type="button" className="btn-ghost !py-1" onClick={() => wrap('\n## ', '\n')}>H</button>
        </div>
        <textarea id="editor" rows={12} className="input" placeholder="Write your story… (**bold**, _italic_, ## heading)" value={f.content} onChange={set('content')} />
      </div>
      <button className="btn-primary w-full" disabled={busy}>{busy ? 'Saving…' : id ? 'Save changes' : '🚀 Publish'}</button>
    </form>
  );
}
