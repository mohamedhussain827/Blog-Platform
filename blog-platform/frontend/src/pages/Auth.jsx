import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../services/api';
import { Alert } from '../components/ui';
function AuthForm({ register }) {
  const { login, register: reg } = useAuth(), nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '' }), [error, setError] = useState(''), [ok, setOk] = useState(''), [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (register && f.name.trim().length < 2) return setError('Name must be at least 2 characters');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setError('Enter a valid email address');
    if (f.password.length < 6) return setError('Password must be at least 6 characters');
    setBusy(true);
    try {
      await (register ? reg(f) : login(f));
      setOk(register ? 'Account created! Redirecting…' : 'Welcome back!');
      setTimeout(() => nav('/dashboard'), 700);
    } catch (err) { setError(errMsg(err)); setBusy(false); }
  };
  return (
    <div className="grid min-h-[80vh] place-items-center bg-gradient-to-br from-blue-50 via-white to-teal-50 px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8 shadow-xl">
        <div className="text-center"><p className="text-4xl">{register ? '🚀' : '👋'}</p>
          <h1 className="text-2xl font-extrabold text-navy">{register ? 'Create your account' : 'Welcome back'}</h1></div>
        <Alert>{error}</Alert><Alert type="ok">{ok}</Alert>
        {register && <input className="input" placeholder="Full name" value={f.name} onChange={set('name')} />}
        <input className="input" type="email" placeholder="Email address" value={f.email} onChange={set('email')} />
        <input className="input" type="password" placeholder="Password (min 6 characters)" value={f.password} onChange={set('password')} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Please wait…' : register ? 'Sign up' : 'Log in'}</button>
        <p className="text-center text-sm text-slate-500">{register ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link className="font-bold text-royal" to={register ? '/login' : '/register'}>{register ? 'Log in' : 'Register'}</Link></p>
      </form>
    </div>
  );
}
export const Login = () => <AuthForm />;
export const Register = () => <AuthForm register />;
