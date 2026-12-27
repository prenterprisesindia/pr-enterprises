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
  Award,
  Plus,
  Trash2,
  Save,
  Copy,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Link, useRouter } from '../lib/router';

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'products'
  | 'faqs'
  | 'locations'
  | 'certifications'
  | 'media'
  | 'settings';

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

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
}

interface FaqRow {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_active: boolean;
}

interface LocationRow {
  id: string;
  city: string;
  state: string;
  hub_type: string;
  focus: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  map_query: string;
  is_verified: boolean;
  is_active: boolean;
}

interface CertificationRow {
  id: string;
  code: string;
  label: string;
  status: string;
  document_url: string | null;
  is_verified: boolean;
}

interface GalleryRow {
  id: string;
  title: string;
  category: string;
  image_url: string;
  alt_text: string;
  is_active: boolean;
}

export const AdminPage: React.FC = () => {
  const [authLoading, setAuthLoading] = useState(true);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);
  const { path, navigate } = useRouter();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [faqs, setFaqs] = useState<FaqRow[]>([]);
  const [locations, setLocations] = useState<LocationRow[]>([]);
  const [certifications, setCertifications] = useState<CertificationRow[]>([]);
  const [gallery, setGallery] = useState<GalleryRow[]>([]);

  const [expandedEnquiry, setExpandedEnquiry] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Add FAQ form
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'General' });

  // Add Gallery item form
  const [newGallery, setNewGallery] = useState({
    title: '',
    category: 'Products',
    image_url: '',
    alt_text: '',
  });

  // Site Settings drafts
  const [contactSettings, setContactSettings] = useState({
    phone: '',
    email: '',
    whatsapp: '',
    registered_office: '',
    factory_address: '',
  });
  const [socialSettings, setSocialSettings] = useState({
    instagram: '',
    linkedin: '',
    facebook: '',
    youtube: '',
  });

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
    const {
      data: { session },
    } = await supabase.auth.getSession();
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
    const [enqRes, prodRes, faqRes, locRes, certRes, galRes, setRes] = await Promise.all([
      supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('created_at', { ascending: true }),
      supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
      supabase.from('business_locations').select('*').order('sort_order', { ascending: true }),
      supabase.from('certifications').select('*').order('sort_order', { ascending: true }),
      supabase.from('gallery_items').select('*').order('sort_order', { ascending: true }),
      supabase.from('site_settings').select('*'),
    ]);

    if (enqRes.data) {
      const rows = enqRes.data as EnquiryRow[];
      setEnquiries(rows);
      const drafts: Record<string, string> = {};
      rows.forEach((r) => {
        drafts[r.id] = r.internal_notes || '';
      });
      setNotesDraft(drafts);
    }
    if (prodRes.data) setProducts(prodRes.data as ProductRow[]);
    if (faqRes.data) setFaqs(faqRes.data as FaqRow[]);
    if (locRes.data) setLocations(locRes.data as LocationRow[]);
    if (certRes.data) setCertifications(certRes.data as CertificationRow[]);
    if (galRes.data) setGallery(galRes.data as GalleryRow[]);
    if (setRes.data) {
      setRes.data.forEach((row: { setting_key: string; setting_value: Record<string, string> }) => {
        if (row.setting_key === 'contact_info' && row.setting_value) {
          setContactSettings((prev) => ({ ...prev, ...row.setting_value }));
        }
        if (row.setting_key === 'social_links' && row.setting_value) {
          setSocialSettings((prev) => ({ ...prev, ...row.setting_value }));
        }
      });
    }
    setLoadingData(false);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      loadData();
      if (path === '/login') {
        navigate('/admin');
      }
    }
  }, [isAdmin, loadData, path, navigate]);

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
    } else {
      showToast(`Error: ${error.message}`);
    }
  };

  const handleSaveNotes = async (id: string) => {
    if (!supabase) return;
    const notes = notesDraft[id] ?? '';
    const { error } = await supabase
      .from('enquiries')
      .update({ internal_notes: notes })
      .eq('id', id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, internal_notes: notes } : row))
      );
      showToast('Internal notes saved');
    } else {
      showToast(`Error: ${error.message}`);
    }
  };

  const handleSaveProduct = async (product: ProductRow) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('products')
      .update({
        headline: product.headline,
        description: product.description,
        image_url: product.image_url,
        is_active: product.is_active,
        is_featured: product.is_featured,
        updated_at: new Date().toISOString(),
      })
      .eq('id', product.id);
    if (!error) {
      showToast(`Saved ${product.name}`);
    } else {
      showToast(`Error: ${error.message}`);
    }
  };

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !newFaq.question.trim() || !newFaq.answer.trim()) return;
    const { data, error } = await supabase
      .from('faqs')
      .insert({
        question: newFaq.question.trim(),
        answer: newFaq.answer.trim(),
        category: newFaq.category,
        sort_order: faqs.length + 1,
        is_active: true,
      })
      .select()
      .single();
    if (!error && data) {
      setFaqs((prev) => [...prev, data as FaqRow]);
      setNewFaq({ question: '', answer: '', category: 'General' });
      showToast('FAQ added');
    } else if (error) {
      showToast(`Error: ${error.message}`);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (!error) {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      showToast('FAQ removed');
    }
  };

  const handleSaveLocation = async (loc: LocationRow) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('business_locations')
      .update({
        focus: loc.focus,
        address: loc.address,
        phone: loc.phone,
        email: loc.email,
        is_verified: loc.is_verified,
      })
      .eq('id', loc.id);
    if (!error) showToast(`Updated ${loc.city}`);
    else showToast(`Error: ${error.message}`);
  };

  const handleSaveCert = async (cert: CertificationRow) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('certifications')
      .update({
        status: cert.status,
        document_url: cert.document_url,
        is_verified: cert.is_verified,
      })
      .eq('id', cert.id);
    if (!error) showToast(`Updated ${cert.code}`);
    else showToast(`Error: ${error.message}`);
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !newGallery.title.trim() || !newGallery.image_url.trim()) return;
    const { data, error } = await supabase
      .from('gallery_items')
      .insert({
        title: newGallery.title.trim(),
        category: newGallery.category,
        image_url: newGallery.image_url.trim(),
        alt_text: newGallery.alt_text.trim() || newGallery.title.trim(),
        sort_order: gallery.length + 1,
        is_active: true,
      })
      .select()
      .single();
    if (!error && data) {
      setGallery((prev) => [...prev, data as GalleryRow]);
      setNewGallery({ title: '', category: 'Products', image_url: '', alt_text: '' });
      showToast('Gallery item added');
    } else if (error) {
      showToast(`Error: ${error.message}`);
    }
  };

  const handleSaveSettings = async () => {
    if (!supabase) return;
    const { error: err1 } = await supabase.from('site_settings').upsert({
      setting_key: 'contact_info',
      setting_value: contactSettings,
      updated_at: new Date().toISOString(),
    });
    const { error: err2 } = await supabase.from('site_settings').upsert({
      setting_key: 'social_links',
      setting_value: socialSettings,
      updated_at: new Date().toISOString(),
    });
    if (!err1 && !err2) showToast('Site settings saved');
    else showToast(`Error saving settings`);
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Country',
      'Buyer Type',
      'Product',
      'Quantity',
      'Status',
      'Notes',
      'Created',
    ];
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
      e.internal_notes || '',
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
    showToast('File uploaded to Supabase Storage');
  };

  const filteredEnquiries = enquiries.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.reference_code.toLowerCase().includes(q) ||
      row.full_name.toLowerCase().includes(q) ||
      row.company_name.toLowerCase().includes(q) ||
      row.product_required.toLowerCase().includes(q) ||
      row.country.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FFFFFF] px-5">
        <div className="max-w-md rounded-xl border border-[#111111]/12 p-8 text-center">
          <ShieldAlert className="w-8 h-8 text-[#C51E28] mx-auto mb-3" />
          <h1 className="font-display text-[24px] font-bold">Supabase Not Configured</h1>
          <p className="mt-2 text-[14px] text-[#525852]">
            Set <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in <code>.env.local</code> to
            enable the admin dashboard.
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
      <div className="min-h-[calc(100vh-70px)] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand & Security Panel */}
        <div className="lg:col-span-6 relative bg-[#142D20] text-white overflow-hidden flex flex-col justify-between p-8 sm:p-12 lg:p-16">
          <img
            src="/images/hero-vineyard.jpg"
            alt="PR Enterprises agricultural export operations"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-10 w-12 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src="/images/pr-logo.png"
                  alt="PR Enterprises Logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-[16px] font-bold tracking-[0.06em] uppercase text-white">
                PR Enterprises India
              </span>
            </div>

            <div className="mt-12 lg:mt-20 max-w-[460px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E4EBDD]/75 mb-3">
                Internal Operations &amp; CMS
              </p>
              <h2 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                Export Trade &amp; Content Management Portal.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#E4EBDD]/85">
                Centralized workspace for managing B2B quotation enquiries, five-product
                specifications, regional hubs, compliance records, and media assets.
              </p>

              <div className="mt-8 space-y-3.5 border-t border-white/15 pt-6 text-[13.5px] text-[#E4EBDD]/90">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E4EBDD] shrink-0" />
                  <span>Live B2B Enquiry Pipeline &amp; CSV Export</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E4EBDD] shrink-0" />
                  <span>Products, FAQs, Locations &amp; Compliance Control</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E4EBDD] shrink-0" />
                  <span>Protected by Supabase Auth &amp; Row Level Security</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#E4EBDD]/70">
            <span>Maharashtra, India · B2B Agricultural Export</span>
            <span>Authorized Personnel Only</span>
          </div>
        </div>

        {/* Right Sign-In Form Panel */}
        <div className="lg:col-span-6 flex items-center justify-center px-6 py-12 sm:px-12 bg-[#FFFFFF]">
          <div className="w-full max-w-[420px]">
            <div className="flex items-center justify-between mb-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
                <span className="h-1.5 w-5 bg-[#C51E28] inline-block" />
                Secure Sign In
              </div>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#525852] hover:text-[#142D20] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Website</span>
              </Link>
            </div>

            <h1 className="font-display text-[32px] font-bold tracking-[-0.02em] text-[#111111]">
              Admin Portal Login
            </h1>
            <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
              Enter your registered administrator credentials to access the PR
              Enterprises dashboard.
            </p>

            {sessionEmail && !isAdmin && (
              <div className="mt-5 rounded-lg bg-[#C51E28]/5 border border-[#C51E28]/30 p-3.5 text-[13px] text-[#C51E28]">
                Signed in as <strong>{sessionEmail}</strong>, which is not yet listed
                in <code>public.admin_users</code>.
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
              <div className="mt-5 rounded-lg bg-[#C51E28]/5 border border-[#C51E28]/30 p-3.5 text-[13px] text-[#C51E28]">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-[12.5px] font-semibold text-[#111111] mb-1.5"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@prenterprises.in"
                  className="w-full rounded-lg border border-[#111111]/18 bg-[#FFFFFF] px-4 py-3 text-[14.5px] text-[#111111] focus:border-[#142D20] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-[12.5px] font-semibold text-[#111111] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-[#111111]/18 bg-[#FFFFFF] px-4 py-3 pr-11 text-[14.5px] text-[#111111] focus:border-[#142D20] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#525852] hover:text-[#111111] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-lg bg-[#142D20] hover:bg-[#1e422f] px-5 py-3.5 text-[14.5px] font-semibold text-white cursor-pointer disabled:opacity-70 transition-colors"
              >
                {loggingIn ? 'Signing in...' : 'Sign In to Admin Dashboard'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#111111]/10 flex items-center justify-between text-[12.5px] text-[#525852]">
              <span>Need buyer quotation?</span>
              <Link
                to="/quote"
                className="font-semibold text-[#142D20] hover:underline"
              >
                Request a Quote →
              </Link>
            </div>
          </div>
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
    {
      id: 'certifications',
      label: `Compliance & Gallery`,
      Icon: Award,
    },
    { id: 'media', label: 'Media Upload', Icon: Upload },
    { id: 'settings', label: 'Site Settings', Icon: Settings },
  ];

  return (
    <div className="min-h-[82vh] bg-[#FFFFFF] text-[#111111]">
      {toast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-2 rounded-lg bg-[#142D20] text-white px-4 py-2.5 text-[13px] shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-[#E4EBDD]" />
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#111111]/10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#142D20]">
              PR Enterprises CMS
            </p>
            <h1 className="font-display text-[30px] font-bold text-[#111111]">
              Admin Dashboard
            </h1>
            <p className="text-[13px] text-[#525852] mt-0.5">
              Signed in as {sessionEmail}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#111111]/18 px-3.5 py-2 text-[13px] font-semibold cursor-pointer hover:bg-[#E4EBDD]/50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer hover:bg-[#1e422f]"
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
                  : 'bg-[#E4EBDD]/65 text-[#111111] hover:bg-[#E4EBDD]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {/* 1. Overview */}
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: 'Total Enquiries', value: enquiries.length },
                  {
                    label: 'New Enquiries',
                    value: enquiries.filter((e) => e.status === 'New').length,
                  },
                  { label: 'Products Live', value: products.length },
                  { label: 'FAQs Published', value: faqs.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#142D20]/10 bg-[#E4EBDD]/45 p-6"
                  >
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#525852]">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-[36px] font-bold text-[#111111]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#111111]/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-[20px] font-bold">
                    Recent Commercial Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab('enquiries')}
                    className="text-[13px] font-semibold text-[#142D20] hover:underline cursor-pointer"
                  >
                    Manage All Enquiries →
                  </button>
                </div>
                {enquiries.length === 0 ? (
                  <p className="text-[14px] text-[#525852]">
                    No enquiries recorded yet. Submissions from the homepage and Request
                    a Quote page appear here automatically.
                  </p>
                ) : (
                  <div className="divide-y divide-[#111111]/10">
                    {enquiries.slice(0, 5).map((e) => (
                      <div
                        key={e.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-2 text-[13.5px]"
                      >
                        <div>
                          <span className="font-mono text-[12px] font-bold text-[#142D20] mr-2">
                            {e.reference_code}
                          </span>
                          <strong>{e.company_name}</strong> ({e.full_name}) —{' '}
                          {e.product_required}
                        </div>
                        <span className="rounded-full bg-[#E4EBDD] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#142D20]">
                          {e.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. Enquiries Management */}
          {tab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-wrap gap-2.5 flex-1">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-[#525852] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ref, buyer, company, product, country..."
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

              <div className="overflow-x-auto rounded-xl border border-[#111111]/12">
                <table className="w-full text-left text-[13.5px]">
                  <thead className="bg-[#E4EBDD]/65 border-b border-[#111111]/12 text-[11.5px] uppercase tracking-[0.08em]">
                    <tr>
                      <th className="p-3.5">Ref</th>
                      <th className="p-3.5">Buyer / Company</th>
                      <th className="p-3.5">Product / Qty</th>
                      <th className="p-3.5">Country</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111111]/8">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#525852]">
                          No enquiries found.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((row) => {
                        const isOpen = expandedEnquiry === row.id;
                        return (
                          <React.Fragment key={row.id}>
                            <tr className="hover:bg-[#E4EBDD]/20">
                              <td className="p-3.5 font-mono text-[12px] font-semibold">
                                {row.reference_code}
                              </td>
                              <td className="p-3.5">
                                <p className="font-semibold">{row.full_name}</p>
                                <p className="text-[12px] text-[#525852]">
                                  {row.company_name} · {row.business_email}
                                </p>
                              </td>
                              <td className="p-3.5">
                                <p className="font-semibold">{row.product_required}</p>
                                <p className="text-[12px] text-[#525852]">
                                  {row.required_quantity}
                                </p>
                              </td>
                              <td className="p-3.5">{row.country}</td>
                              <td className="p-3.5">
                                <select
                                  value={row.status}
                                  onChange={(e) =>
                                    handleStatusChange(row.id, e.target.value)
                                  }
                                  className="rounded border border-[#111111]/20 px-2 py-1 text-[12.5px] bg-white"
                                >
                                  {STATUS_OPTIONS.map((s) => (
                                    <option key={s}>{s}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-3.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedEnquiry(isOpen ? null : row.id)
                                  }
                                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#142D20] cursor-pointer"
                                >
                                  {isOpen ? (
                                    <>
                                      Hide <ChevronUp className="w-3.5 h-3.5" />
                                    </>
                                  ) : (
                                    <>
                                      Notes <ChevronDown className="w-3.5 h-3.5" />
                                    </>
                                  )}
                                </button>
                              </td>
                            </tr>
                            {isOpen && (
                              <tr className="bg-[#E4EBDD]/25">
                                <td colSpan={6} className="p-4 space-y-3">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                                    <div>
                                      <p className="font-bold text-[#142D20]">
                                        Buyer Requirements &amp; Contact
                                      </p>
                                      <p className="mt-1 text-[#525852]">
                                        Phone: {row.phone} · Type: {row.buyer_type}
                                      </p>
                                      <p className="mt-1 text-[#111111] whitespace-pre-line">
                                        {row.additional_requirements ||
                                          'No additional message provided.'}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="font-bold text-[#142D20] mb-1">
                                        Internal Notes
                                      </p>
                                      <textarea
                                        rows={2}
                                        value={notesDraft[row.id] ?? ''}
                                        onChange={(e) =>
                                          setNotesDraft((prev) => ({
                                            ...prev,
                                            [row.id]: e.target.value,
                                          }))
                                        }
                                        placeholder="Add internal follow-up notes..."
                                        className="w-full rounded border border-[#111111]/18 bg-white p-2 text-[13px]"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleSaveNotes(row.id)}
                                        className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#142D20] px-3 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
                                      >
                                        <Save className="w-3.5 h-3.5" />
                                        Save Note
                                      </button>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. Products Editor */}
          {tab === 'products' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-[#111111]/12 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]">
                      {p.category} · /{p.slug}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-[12px] font-semibold">
                      <input
                        type="checkbox"
                        checked={p.is_active}
                        onChange={(e) =>
                          setProducts((prev) =>
                            prev.map((item) =>
                              item.id === p.id
                                ? { ...item, is_active: e.target.checked }
                                : item
                            )
                          )
                        }
                      />
                      Active
                    </label>
                  </div>

                  <h3 className="font-display text-[20px] font-bold">{p.name}</h3>

                  <div>
                    <label className="block text-[11.5px] font-semibold text-[#525852] mb-1">
                      Headline
                    </label>
                    <input
                      value={p.headline}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((item) =>
                            item.id === p.id
                              ? { ...item, headline: e.target.value }
                              : item
                          )
                        )
                      }
                      className="w-full rounded border border-[#111111]/18 px-3 py-1.5 text-[13.5px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-semibold text-[#525852] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={p.description}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((item) =>
                            item.id === p.id
                              ? { ...item, description: e.target.value }
                              : item
                          )
                        )
                      }
                      className="w-full rounded border border-[#111111]/18 px-3 py-1.5 text-[13.5px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-semibold text-[#525852] mb-1">
                      Image URL
                    </label>
                    <input
                      value={p.image_url || ''}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((item) =>
                            item.id === p.id
                              ? { ...item, image_url: e.target.value }
                              : item
                          )
                        )
                      }
                      className="w-full rounded border border-[#111111]/18 px-3 py-1.5 text-[13px]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSaveProduct(p)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2 text-[12.5px] font-semibold text-white cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Changes
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 4. FAQs Management */}
          {tab === 'faqs' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddFaq}
                className="rounded-xl bg-[#E4EBDD]/45 border border-[#142D20]/15 p-6 space-y-4"
              >
                <h2 className="font-display text-[19px] font-bold">Add New FAQ</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    required
                    value={newFaq.question}
                    onChange={(e) =>
                      setNewFaq((prev) => ({ ...prev, question: e.target.value }))
                    }
                    placeholder="Question"
                    className="md:col-span-2 rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    value={newFaq.category}
                    onChange={(e) =>
                      setNewFaq((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="Category (e.g., Export, Packaging)"
                    className="rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13.5px]"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  value={newFaq.answer}
                  onChange={(e) =>
                    setNewFaq((prev) => ({ ...prev, answer: e.target.value }))
                  }
                  placeholder="Clear, verified answer..."
                  className="w-full rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13.5px]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add FAQ
                </button>
              </form>

              <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
                {faqs.map((f) => (
                  <div
                    key={f.id}
                    className="py-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]">
                        {f.category}
                      </span>
                      <p className="font-semibold text-[15px] mt-0.5">{f.question}</p>
                      <p className="text-[13.5px] text-[#525852] mt-1">{f.answer}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(f.id)}
                      className="text-[#C51E28] hover:bg-[#C51E28]/10 p-2 rounded cursor-pointer shrink-0"
                      aria-label="Delete FAQ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Locations Management */}
          {tab === 'locations' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-xl border border-[#142D20]/15 bg-[#E4EBDD]/30 p-5 space-y-3"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#525852]">
                    {loc.hub_type}
                  </p>
                  <h3 className="font-display text-[20px] font-bold">
                    {loc.city}, {loc.state}
                  </h3>
                  <input
                    value={loc.focus || ''}
                    onChange={(e) =>
                      setLocations((prev) =>
                        prev.map((l) =>
                          l.id === loc.id ? { ...l, focus: e.target.value } : l
                        )
                      )
                    }
                    placeholder="Focus crops"
                    className="w-full rounded border border-[#111111]/18 bg-white px-3 py-1.5 text-[13px]"
                  />
                  <input
                    value={loc.address || ''}
                    onChange={(e) =>
                      setLocations((prev) =>
                        prev.map((l) =>
                          l.id === loc.id ? { ...l, address: e.target.value } : l
                        )
                      )
                    }
                    placeholder="Verified street address"
                    className="w-full rounded border border-[#111111]/18 bg-white px-3 py-1.5 text-[13px]"
                  />
                  <input
                    value={loc.phone || ''}
                    onChange={(e) =>
                      setLocations((prev) =>
                        prev.map((l) =>
                          l.id === loc.id ? { ...l, phone: e.target.value } : l
                        )
                      )
                    }
                    placeholder="Hub phone"
                    className="w-full rounded border border-[#111111]/18 bg-white px-3 py-1.5 text-[13px]"
                  />
                  <label className="flex items-center gap-2 text-[12.5px] font-semibold">
                    <input
                      type="checkbox"
                      checked={loc.is_verified}
                      onChange={(e) =>
                        setLocations((prev) =>
                          prev.map((l) =>
                            l.id === loc.id
                              ? { ...l, is_verified: e.target.checked }
                              : l
                          )
                        )
                      }
                    />
                    Verified Address
                  </label>
                  <button
                    type="button"
                    onClick={() => handleSaveLocation(loc)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#142D20] px-3.5 py-2 text-[12.5px] font-semibold text-white cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Hub
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 6. Certifications & Gallery */}
          {tab === 'certifications' && (
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-[22px] font-bold mb-4">
                  Certifications &amp; Compliance Documents
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl border border-[#111111]/12 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <strong className="font-display text-[18px]">
                          {cert.code}
                        </strong>
                        <label className="text-[12px] font-semibold flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={cert.is_verified}
                            onChange={(e) =>
                              setCertifications((prev) =>
                                prev.map((c) =>
                                  c.id === cert.id
                                    ? { ...c, is_verified: e.target.checked }
                                    : c
                                )
                              )
                            }
                          />
                          Verified
                        </label>
                      </div>
                      <p className="text-[13px] text-[#525852]">{cert.label}</p>
                      <input
                        value={cert.status}
                        onChange={(e) =>
                          setCertifications((prev) =>
                            prev.map((c) =>
                              c.id === cert.id
                                ? { ...c, status: e.target.value }
                                : c
                            )
                          )
                        }
                        placeholder="Status"
                        className="w-full rounded border border-[#111111]/18 px-3 py-1.5 text-[13px]"
                      />
                      <input
                        value={cert.document_url || ''}
                        onChange={(e) =>
                          setCertifications((prev) =>
                            prev.map((c) =>
                              c.id === cert.id
                                ? { ...c, document_url: e.target.value }
                                : c
                            )
                          )
                        }
                        placeholder="Public PDF / image URL"
                        className="w-full rounded border border-[#111111]/18 px-3 py-1.5 text-[13px]"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded bg-[#142D20] px-3.5 py-1.5 text-[12.5px] font-semibold text-white cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Save
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-[#111111]/10">
                <h2 className="font-display text-[22px] font-bold mb-4">
                  Gallery Manager
                </h2>
                <form
                  onSubmit={handleAddGallery}
                  className="rounded-xl bg-[#E4EBDD]/45 border border-[#142D20]/15 p-5 grid grid-cols-1 md:grid-cols-4 gap-3 mb-6"
                >
                  <input
                    required
                    value={newGallery.title}
                    onChange={(e) =>
                      setNewGallery((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="Title"
                    className="rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13px]"
                  />
                  <input
                    value={newGallery.category}
                    onChange={(e) =>
                      setNewGallery((p) => ({ ...p, category: e.target.value }))
                    }
                    placeholder="Category (Fruits, Spices, Factory...)"
                    className="rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13px]"
                  />
                  <input
                    required
                    value={newGallery.image_url}
                    onChange={(e) =>
                      setNewGallery((p) => ({ ...p, image_url: e.target.value }))
                    }
                    placeholder="Image URL (from Media Upload)"
                    className="rounded border border-[#111111]/18 bg-white px-3 py-2 text-[13px]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded bg-[#142D20] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4" />
                    Add to Gallery
                  </button>
                </form>

                {gallery.length === 0 ? (
                  <p className="text-[13.5px] text-[#525852]">
                    No custom gallery entries in Supabase yet. Upload an image in Media
                    Upload and paste its URL above.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {gallery.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-lg border border-[#111111]/12 overflow-hidden"
                      >
                        <img
                          src={g.image_url}
                          alt={g.alt_text}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-2.5">
                          <p className="text-[10.5px] font-bold uppercase text-[#142D20]">
                            {g.category}
                          </p>
                          <p className="text-[13px] font-semibold truncate">
                            {g.title}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 7. Media Upload */}
          {tab === 'media' && (
            <div className="max-w-xl rounded-xl border border-[#111111]/12 p-7 space-y-4">
              <h2 className="font-display text-[20px] font-bold">
                Upload to Supabase Storage (<code>site-media</code>)
              </h2>
              <p className="text-[13.5px] text-[#525852]">
                Upload verified company facility, product, or certification PDFs/images.
                Admin-only write access is enforced via Row Level Security.
              </p>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleUpload}
                disabled={uploading}
                className="block w-full text-[13.5px]"
              />
              {uploading && (
                <p className="text-[13px] text-[#142D20]">Uploading...</p>
              )}
              {uploadedUrl && (
                <div className="rounded-lg bg-[#E4EBDD]/60 p-3.5 text-[12px] break-all flex items-center justify-between gap-3">
                  <div>
                    <strong>Public URL:</strong> {uploadedUrl}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(uploadedUrl);
                      showToast('Copied URL');
                    }}
                    className="inline-flex items-center gap-1 rounded bg-[#142D20] px-2.5 py-1 text-white shrink-0 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    Copy
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 8. Site Settings */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-xl border border-[#111111]/12 p-6 space-y-4">
                <h2 className="font-display text-[20px] font-bold">
                  Official Contact Information
                </h2>
                <input
                  value={contactSettings.phone}
                  onChange={(e) =>
                    setContactSettings((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder="Business Phone (e.g., +91 ...)"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={contactSettings.email}
                  onChange={(e) =>
                    setContactSettings((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="Official Email (e.g., exports@prenterprises.in)"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={contactSettings.whatsapp}
                  onChange={(e) =>
                    setContactSettings((p) => ({ ...p, whatsapp: e.target.value }))
                  }
                  placeholder="WhatsApp Number (with country code)"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={contactSettings.registered_office}
                  onChange={(e) =>
                    setContactSettings((p) => ({
                      ...p,
                      registered_office: e.target.value,
                    }))
                  }
                  placeholder="Registered Office Address"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
              </div>

              <div className="rounded-xl border border-[#111111]/12 p-6 space-y-4">
                <h2 className="font-display text-[20px] font-bold">
                  Social Media &amp; Email Service
                </h2>
                <input
                  value={socialSettings.linkedin}
                  onChange={(e) =>
                    setSocialSettings((p) => ({ ...p, linkedin: e.target.value }))
                  }
                  placeholder="LinkedIn URL"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={socialSettings.instagram}
                  onChange={(e) =>
                    setSocialSettings((p) => ({ ...p, instagram: e.target.value }))
                  }
                  placeholder="Instagram URL"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={socialSettings.facebook}
                  onChange={(e) =>
                    setSocialSettings((p) => ({ ...p, facebook: e.target.value }))
                  }
                  placeholder="Facebook URL"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <input
                  value={socialSettings.youtube}
                  onChange={(e) =>
                    setSocialSettings((p) => ({ ...p, youtube: e.target.value }))
                  }
                  placeholder="YouTube URL"
                  className="w-full rounded border border-[#111111]/18 px-3.5 py-2 text-[13.5px]"
                />
                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Site Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
