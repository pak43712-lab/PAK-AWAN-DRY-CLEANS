import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Box, CheckCircle2,
  ChevronDown, ClipboardList, Clock3, LayoutDashboard, LogOut,
  Menu, Package, Search, Settings, Shirt, Users, Wallet, X
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  total_amount: number;
  status: 'received' | 'processing' | 'ready' | 'delivered' | 'cancelled';
  created_at: string;
};

const statusStyles: Record<Order['status'], string> = {
  received: 'bg-blue-50 text-blue-700',
  processing: 'bg-amber-50 text-amber-700',
  ready: 'bg-emerald-50 text-emerald-700',
  delivered: 'bg-slate-100 text-slate-600',
  cancelled: 'bg-rose-50 text-rose-700',
};

const money = (value: number) => new Intl.NumberFormat('en-PK', {
  style: 'currency', currency: 'PKR', maximumFractionDigits: 0,
}).format(value);

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeSection, setActiveSection] = useState<'overview'|'orders'|'customers'|'services'|'reports'>('overview');
  const [loading, setLoading] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) return;
    let active = true;
    const loadOrders = async () => {
      const { data, error: queryError } = await supabase
        .from('orders')
        .select('id, order_number, customer_name, phone, total_amount, status, created_at')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!active) return;
      if (queryError) setError(queryError.message);
      else setOrders((data ?? []) as Order[]);
    };
    loadOrders();
    return () => { active = false; };
  }, [session]);

  const filteredOrders = useMemo(() => orders.filter(order =>
    [order.order_number, order.customer_name, order.phone]
      .some(value => value?.toLowerCase().includes(search.toLowerCase()))
  ), [orders, search]);

  const todayOrders = orders.filter(order =>
    new Date(order.created_at).toDateString() === new Date().toDateString()
  );
  const revenue = orders
    .filter(order => order.status !== 'cancelled')
    .reduce((sum, order) => sum + Number(order.total_amount || 0), 0);
  const pending = orders.filter(order =>
    ['received', 'processing'].includes(order.status)
  ).length;

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setLoginLoading(true);
    setError('');
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) setError(loginError.message);
    setLoginLoading(false);
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    setOrders([]);
  };

  if (loading) return <div className="min-h-screen grid place-items-center bg-slate-50 text-slate-500">Loading secure dashboard…</div>;

  if (!isSupabaseConfigured) return (
    <div className="min-h-screen grid place-items-center bg-slate-50 p-6">
      <div className="max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900">Supabase configuration missing</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your Vercel project environment variables, then redeploy.</p>
      </div>
    </div>
  );

  if (!session) return (
    <div className="min-h-screen bg-[#071b36] px-5 py-12 flex items-center justify-center">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 shadow-2xl sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0b4c83] text-white"><Shirt size={23} /></div>
          <div><p className="font-bold tracking-wide text-slate-900">PAK AWAN</p><p className="text-xs tracking-[.2em] text-slate-500">DRY CLEANS</p></div>
        </div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Private workspace</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Manager sign in</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in with your authorized manager account.</p>
        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <label className="block text-sm font-semibold text-slate-700">Email
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="manager@example.com" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">Password
            <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Your password" />
          </label>
          {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
          <button disabled={loginLoading} className="w-full rounded-xl bg-[#0b4c83] px-4 py-3.5 font-bold text-white transition hover:bg-[#083b68] disabled:opacity-60">{loginLoading ? 'Signing in…' : 'Sign in securely'}</button>
        </form>
        <a href="/" className="mt-6 block text-center text-sm text-slate-500 hover:text-blue-700">← Back to website</a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-800">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#071b36] text-white transition-transform lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div><p className="font-bold tracking-wider">PAK AWAN</p><p className="text-[10px] tracking-[.25em] text-blue-200">MANAGER PORTAL</p></div>
          <button className="lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">Workspace</p>
          <button onClick={() => setActiveSection('overview')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${activeSection === 'overview' ? 'bg-blue-500/20 font-semibold text-white' : 'text-slate-300 hover:bg-white/10'}`}><LayoutDashboard size={18} /> Overview</button>
          <button onClick={() => setActiveSection('orders')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${activeSection === 'orders' ? 'bg-blue-500/20 font-semibold text-white' : 'text-slate-300 hover:bg-white/10'}`}><ClipboardList size={18} /> Orders</button>
          <button onClick={() => setActiveSection('customers')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${activeSection === 'customers' ? 'bg-blue-500/20 font-semibold text-white' : 'text-slate-300 hover:bg-white/10'}`}><Users size={18} /> Customers</button>
          <button onClick={() => setActiveSection('services')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${activeSection === 'services' ? 'bg-blue-500/20 font-semibold text-white' : 'text-slate-300 hover:bg-white/10'}`}><Package size={18} /> Services & pricing</button>
          <button onClick={() => setActiveSection('reports')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${activeSection === 'reports' ? 'bg-blue-500/20 font-semibold text-white' : 'text-slate-300 hover:bg-white/10'}`}><Activity size={18} /> Reports</button>
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-400/20 text-sm font-bold">{session.user.email?.[0]?.toUpperCase()}</div><div className="min-w-0"><p className="truncate text-xs font-semibold">{session.user.email}</p><p className="text-[10px] text-slate-400">Manager</p></div></div>
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/10"><LogOut size={17} /> Sign out</button>
        </div>
      </aside>
      {mobileNav && <button className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close navigation overlay" />}
      <main className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3"><button className="lg:hidden" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu /></button><div><p className="text-xs text-slate-500">PAK AWAN / WORKSPACE</p><h1 className="text-lg font-bold text-slate-900">Dashboard overview</h1></div></div>
          <div className="flex items-center gap-3"><span className="hidden text-sm text-slate-500 sm:block">{new Date().toLocaleDateString('en-PK',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</span><button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600"><Bell size={18} /></button></div>
        </header>
        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-blue-700">Business snapshot</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Good to see you.</h2><p className="mt-1 text-sm text-slate-500">Here’s what’s happening at your shop.</p></div><div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">Live database</div></div>
          {error && <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {label:'Orders today',value:String(todayOrders.length),hint:'Received today',icon:ClipboardList},
              {label:'Pending orders',value:String(pending),hint:'Needs attention',icon:Clock3},
              {label:'Recorded revenue',value:money(revenue),hint:'Non-cancelled orders',icon:Wallet},
              {label:'Total orders',value:String(orders.length),hint:'Latest 100 records',icon:Box},
            ].map((card,index) => <div key={card.label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{card.label}</span><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><card.icon size={19}/></span></div><p className="mt-4 text-2xl font-bold tracking-tight text-slate-950">{card.value}</p><p className="mt-1 text-xs text-slate-400">{card.hint}</p></div>)}
          </section>
          <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 sm:px-6"><div><h3 className="font-bold text-slate-900">Recent orders</h3><p className="mt-1 text-xs text-slate-500">Latest activity from your order register</p></div><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orders…" className="w-52 rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"/></div></div>
            {orders.length === 0 ? <div className="px-6 py-16 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500"><Shirt /></div><h4 className="mt-4 font-semibold text-slate-900">No orders yet</h4><p className="mt-1 text-sm text-slate-500">Once your database is connected and orders are added, they’ll appear here.</p></div> : <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500"><tr><th className="px-6 py-4">Order</th><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Phone</th><th className="px-6 py-4">Date</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{filteredOrders.map(order=><tr key={order.id} className="hover:bg-slate-50/70"><td className="px-6 py-4 font-semibold text-slate-900">{order.order_number}</td><td className="px-6 py-4">{order.customer_name}</td><td className="px-6 py-4 text-slate-500">{order.phone}</td><td className="px-6 py-4 text-slate-500">{new Date(order.created_at).toLocaleDateString('en-PK')}</td><td className="px-6 py-4 font-semibold">{money(order.total_amount)}</td><td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[order.status]}`}>{order.status}</span></td></tr>)}</tbody></table></div>}
          </section>
          <p className="mt-6 text-center text-xs text-slate-400">PAK AWAN DRY CLEANS · Private Manager Portal</p>
        </div>
      </main>
    </div>
  );
}
