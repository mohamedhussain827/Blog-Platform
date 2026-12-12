import { Link } from 'react-router-dom';
import { fmtDate } from '../services/api';
export const CATS = {
  Technology: 'bg-blue-100 text-blue-700', Lifestyle: 'bg-pink-100 text-pink-700', Travel: 'bg-teal-100 text-teal-700',
  Food: 'bg-orange-100 text-orange-700', Business: 'bg-indigo-100 text-indigo-700', Health: 'bg-green-100 text-green-700',
  Education: 'bg-purple-100 text-purple-700', General: 'bg-slate-100 text-slate-700',
};
export const Badge = ({ c }) => <span className={`rounded-full px-3 py-1 text-xs font-bold ${CATS[c] || CATS.General}`}>{c}</span>;
export const cover = (b) => b.coverImage || `https://picsum.photos/seed/${b._id}/800/450`;
export default function BlogCard({ blog, children }) {
  return (
    <div className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/blogs/${blog._id}`} className="block overflow-hidden">
        <img src={cover(blog)} alt="" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Badge c={blog.category} />
        <Link to={`/blogs/${blog._id}`} className="line-clamp-2 text-lg font-bold text-navy hover:text-royal">{blog.title}</Link>
        <p className="line-clamp-2 text-sm text-slate-500">{blog.description || blog.content}</p>
        <div className="mt-auto flex items-center gap-2 pt-3 text-xs text-slate-500">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-royal font-bold text-white">{blog.author?.name?.[0]?.toUpperCase()}</span>
          <span className="font-semibold text-slate-ink">{blog.author?.name}</span>· {fmtDate(blog.createdAt)}
        </div>
        {children}
      </div>
    </div>
  );
}
