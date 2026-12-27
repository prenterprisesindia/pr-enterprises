import React, { useState, useEffect, useCallback } from 'react';
import {
  LogOut,
  Inbox,
  Package,
  HelpCircle,
  MapPin,
  Settings,
  Upload,
  Download,
  RefreshCw,
  ShieldAlert,
  Loader2,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

type AdminTab = 'overview' | 'enquiries' | 'products' | 'faqs' | 'locations' | 'media' | 'settings';

const STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Under Discussion',
  'Quotation Sent',
  'Converted',
  'Closed',
];

interface EnquiryRow {
  id: string;
  reference_code: string;
  full_name: string;
  company_name: string;
  business_email: string;
  phone: string;
  country: string;
  buyer_type: string;
  product_required: string;
  required_quantity: string;
  status: string;
  internal_notes: string | null;
  additional_requirements: string | null;
  created_at: string;
}

export const AdminPage: React.FC = () => {
  const [authLoading, setAuthLoading] = useState(true);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [products, setProducts] = useState<Array<Record<string, unknown>>>([]);
  const [faqs, setFaqs] = useState<Array<Record<string, unknown>>>([]);
  const [locations, setLocations] = useState<Array<Record<string, unknown>>>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const verifyAdmin = useCallback(async () => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setSessionEmail(null);
      setIsAdmin(false);
      setAuthLoading(false);
      return;
    }
    setSessionEmail(session.user.email ?? 'Signed in');
    const { data } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', session.user.id)
      .maybeSingle();
    setIsAdmin(Boolean(data));
    setAuthLoading(false);
  }, []);

  useEffect(() => {
    verifyAdmin();
    if (!supabase) return;
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      verifyAdmin();
    });
    return () => listener.subscription.unsubscribe();
  }, [verifyAdmin]);

  const loadData = useCallback(async () => {
    if (!supabase || !isAdmin) return;
    setLoadingData(true);
    const [enqRes, prodRes, faqRes, locRes] = await Promise.all([
      supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('created_at', { ascending: true }),
      supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
      supabase.from('business_locations').select('*').order('sort_order', { ascending: true }),
    ]);
    if (enqRes.data) setEnquiries(enqRes.data as EnquiryRow[]);
    if (prodRes.data) setProducts(prodRes.data);
    if (faqRes.data) setFaqs(faqRes.data);
    if (locRes.data) setLocations(locRes.data);
    setLoadingData(false);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) loadData();
  }, [isAdmin, loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginError(null);
    setLoggingIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoggingIn(false);
    if (error) {
      setLoginError(error.message);
    } else {
      verifyAdmin();
    }
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    setSessionEmail(null);
    setIsAdmin(false);
  };

  const handleStatusChange = async (id: string, nextStatus: string) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('enquiries')
      .update({ status: nextStatus })
      .eq('id', id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row))
      );
      showToast(`Updated enquiry status to ${nextStatus}`);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Reference', 'Name', 'Company', 'Email', 'Phone', 'Country', 'Buyer Type', 'Product', 'Quantity', 'Status', 'Created'];
    const rows = enquiries.map((e) => [
      e.reference_code,
      e.full_name,
      e.company_name,
      e.business_email,
      e.phone,
      e.country,
      e.buyer_type,
      e.product_required,
      e.required_quantity,
      e.status,
      new Date(e.created_at).toISOString(),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pr-enterprises-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !supabase) return;
    setUploading(true);
    setUploadedUrl(null);
    const path = `uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file);
    setUploading(false);
    if (error) {
      showToast(`Upload failed: ${error.message}`);
      return;
    }
    const { data } = supabase.storage.from('site-media').getPublicUrl(path);
    setUploadedUrl(data.publicUrl);
    showToast('Image uploaded to Supabase Storage');
  };

  const filteredEnquiries = enquiries.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.reference_code.toLowerCase().includes(q) ||
      row.full_name.toLowerCase().includes(q) ||
      row.company_name.toLowerCase().includes(q) ||
      row.product_required.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FFFFFF] px-5">
        <div className="max-w-md border border-[#111111]/12 p-8 text-center">
          <ShieldAlert className="w-8 h-8 text-[#C51E28] mx-auto mb-3" />
          <h1 className="font-display text-[24px] font-bold">Supabase Not Configured</h1>
          <p className="mt-2 text-[14px] text-[#525852]">
            Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` to enable
            the admin dashboard.
          </p>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FFFFFF]">
        <Loader2 className="w-6 h-6 animate-spin text-[#142D20]" />
      </div>
    );
  }

  if (!sessionEmail || !isAdmin) {
    return (
      <div className="min-h-[70vh] bg-[#E4EBDD]/55 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-[420px] bg-[#FFFFFF] border border-[#111111]/10 p-8 sm:p-10">
          <p className="eyebrow mb-2">Secure Access</p>
          <h1 className="font-display text-[28px] font-bold text-[#111111]">
            Admin Sign In
          </h1>
          <p className="mt-2 text-[14px] text-[#525852]">
            Authorized PR Enterprises administrators only.
          </p>

          {sessionEmail && !isAdmin && (
            <div className="mt-5 rounded-md bg-red-50 border border-[#C51E28]/30 p-3.5 text-[13px] text-[#C51E28]">
              Signed in as <strong>{sessionEmail}</strong>, which is not listed in{' '}
              <code>public.admin_users</code>.
              <button
                type="button"
                onClick={handleLogout}
                className="block mt-2 font-semibold underline cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}

          {loginError && (
            <div className="mt-5 rounded-md bg-red-50 border border-[#C51E28]/30 p-3 text-[13px] text-[#C51E28]">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-[12px] font-semibold mb-1.5">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-[#111111]/18 px-3.5 py-2.5 text-[14px]"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-[12px] font-semibold mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-[#111111]/18 px-3.5 py-2.5 text-[14px]"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-md bg-[#142D20] hover:bg-[#0e2017] px-5 py-3 text-[14px] font-semibold text-white cursor-pointer disabled:opacity-70"
            >
              {loggingIn ? 'Signing in...' : 'Sign In to /admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; Icon: typeof Inbox }> = [
    { id: 'overview', label: 'Overview', Icon: Inbox },
    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, Icon: Inbox },
    { id: 'products', label: `Products (${products.length})`, Icon: Package },
    { id: 'faqs', label: `FAQs (${faqs.length})`, Icon: HelpCircle },
    { id: 'locations', label: `Locations (${locations.length})`, Icon: MapPin },
    { id: 'media', label: 'Media Upload', Icon: Upload },
    { id: 'settings', label: 'Settings & Email', Icon: Settings },
  ];

  return (
    <div className="min-h-[80vh] bg-[#FFFFFF] text-[#111111]">
      {toast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-2 rounded-md bg-[#142D20] text-white px-4 py-2.5 text-[13px] shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-[#E4EBDD]" />
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#111111]/10">
          <div>
            <p className="eyebrow">PR Enterprises CMS</p>
            <h1 className="font-display text-[30px] font-bold">Admin Dashboard</h1>
            <p className="text-[13px] text-[#525852] mt-0.5">Signed in as {sessionEmail}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#111111]/18 px-3.5 py-2 text-[13px] font-semibold cursor-pointer hover:bg-[#E4EBDD]/50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 py-5 border-b border-[#111111]/10">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-semibold cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-[#142D20] text-white'
                  : 'bg-[#E4EBDD]/55 text-[#111111] hover:bg-[#E4EBDD]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {tab === 'overview' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: 'Total Enquiries', value: enquiries.length },
                { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'New').length },
                { label: 'Products Live', value: products.length },
                { label: 'FAQs Published', value: faqs.length },
              ].map((stat) => (
                <div key={stat.label} className="border-t-2 border-[#142D20] bg-[#E4EBDD]/40 p-6">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#525852]">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-[36px] font-bold text-[#111111]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-wrap gap-2.5 flex-1">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 text-[#525852] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ref, buyer, company, product..."
                      className="w-full rounded-md border border-[#111111]/18 pl-9 pr-3 py-2 text-[13.5px]"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-md border border-[#111111]/18 px-3 py-2 text-[13.5px]"
                  >
                    <option>All</option>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>

              <div className="overflow-x-auto border border-[#111111]/12">
                <table className="w-full text-left text-[13.5px]">
                  <thead className="bg-[#E4EBDD]/60 border-b border-[#111111]/12 text-[11.5px] uppercase tracking-[0.08em]">
                    <tr>
                      <th className="p-3.5">Ref</th>
                      <th className="p-3.5">Buyer / Company</th>
                      <th className="p-3.5">Product / Qty</th>
                      <th className="p-3.5">Country</th>
                      <th className="p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111111]/8">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-[#525852]">
                          No enquiries found.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((row) => (
                        <tr key={row.id} className="hover:bg-[#E4EBDD]/20">
                          <td className="p-3.5 font-mono text-[12px] font-semibold">{row.reference_code}</td>
                          <td className="p-3.5">
                            <p className="font-semibold">{row.full_name}</p>
                            <p className="text-[12px] text-[#525852]">{row.company_name} · {row.business_email}</p>
                          </td>
                          <td className="p-3.5">
                            <p className="font-semibold">{row.product_required}</p>
                            <p className="text-[12px] text-[#525852]">{row.required_quantity}</p>
                          </td>
                          <td className="p-3.5">{row.country}</td>
                          <td className="p-3.5">
                            <select
                              value={row.status}
                              onChange={(e) => handleStatusChange(row.id, e.target.value)}
                              className="rounded border border-[#111111]/20 px-2 py-1 text-[12.5px] bg-white"
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'products' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p) => (
                <div key={String(p.id)} className="border border-[#111111]/12 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#525852]">
                    {String(p.category)}
                  </p>
                  <h3 className="font-display text-[19px] font-bold mt-1">{String(p.name)}</h3>
                  <p className="text-[13.5px] text-[#525852] mt-1.5">{String(p.description)}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'faqs' && (
            <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
              {faqs.map((f) => (
                <div key={String(f.id)} className="py-4">
                  <p className="font-semibold text-[15px]">{String(f.question)}</p>
                  <p className="text-[13.5px] text-[#525852] mt-1">{String(f.answer)}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'locations' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {locations.map((l) => (
                <div key={String(l.id)} className="border-t-2 border-[#142D20] bg-[#E4EBDD]/35 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#525852]">
                    {String(l.hub_type)}
                  </p>
                  <h3 className="font-display text-[20px] font-bold mt-1">
                    {String(l.city)}, {String(l.state)}
                  </h3>
                  <p className="text-[13px] text-[#525852] mt-1">{String(l.focus)}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'media' && (
            <div className="max-w-lg border border-[#111111]/12 p-7 space-y-4">
              <h2 className="font-display text-[20px] font-bold">Upload to Supabase Storage (`site-media`)</h2>
              <p className="text-[13.5px] text-[#525852]">
                Upload verified company facility, product, or certification images. Admin-only
                write policy is enforced via Row Level Security.
              </p>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleUpload}
                disabled={uploading}
                className="block w-full text-[13.5px]"
              />
              {uploading && <p className="text-[13px] text-[#142D20]">Uploading...</p>}
              {uploadedUrl && (
                <div className="rounded bg-[#E4EBDD]/60 p-3 text-[12px] break-all">
                  <strong>Public URL:</strong> {uploadedUrl}
                </div>
              )}
            </div>
          )}

          {tab === 'settings' && (
            <div className="max-w-2xl space-y-4 border border-[#111111]/12 p-7">
              <h2 className="font-display text-[20px] font-bold">Email Notifications &amp; Settings</h2>
              <p className="text-[14px] leading-relaxed text-[#525852]">
                All enquiries submitted on the website are now written directly to{' '}
                <code>public.enquiries</code> in Supabase (project{' '}
                <code>votubktllhmwpuidtuwr</code>) with unique reference codes (`PR-YYYY-XXXXX`).
              </p>
              <p className="text-[14px] leading-relaxed text-[#525852]">
                To activate live email notifications, deploy a Supabase Edge Function using a
                server-side secret (e.g. <code>RESEND_API_KEY</code>) — never store private API
                keys in frontend code.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
