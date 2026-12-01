import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Layers,
  Cpu,
  ShieldCheck,
  GitBranch,
  Briefcase,
  TrendingUp,
  ShoppingBag,
  MessageSquare,
  Mail,
  Users,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Lock,
  Loader2,
  Menu,
  X
} from 'lucide-react';
import { adminApi, getAdminToken, getStoredAdminUser, clearAdminSession } from '../services/adminService';
import { useSiteContent } from '../context/SiteContentContext';
import { InquiriesManager } from '../components/admin/InquiriesManager';
import { SectionEditors } from '../components/admin/SectionEditors';
import { ResourceManager } from '../components/admin/ResourceManager';
import { MediaLibraryManager } from '../components/admin/MediaLibraryManager';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, group: 'Main' },
  { id: 'inquiries', label: 'Contact Inquiries', icon: Mail, group: 'Enquiries' },
  { id: 'leads', label: 'Business Leads', icon: Users, group: 'Enquiries' },
  { id: 'sections', label: 'Texts, Images & Videos', icon: FileText, group: 'Site Content' },
  { id: 'media-posts', label: 'Posts & Video Feed', icon: ImageIcon, group: 'Site Content' },
  { id: 'media', label: 'Media Library', icon: ImageIcon, group: 'Site Content' },
  { id: 'services', label: 'Core Services', icon: Layers, group: 'Collections' },
  { id: 'technologies', label: 'Technology Stack', icon: Cpu, group: 'Collections' },
  { id: 'why-us', label: 'Why Choose Us', icon: ShieldCheck, group: 'Collections' },
  { id: 'process-steps', label: 'Process Steps', icon: GitBranch, group: 'Collections' },
  { id: 'projects', label: 'Projects & Clients', icon: Briefcase, group: 'Collections' },
  { id: 'stats', label: 'Track Record Stats', icon: TrendingUp, group: 'Collections' },
  { id: 'ecommerce-systems', label: '13 Enterprise Systems', icon: ShoppingBag, group: 'Collections' },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare, group: 'Collections' },
  { id: 'account', label: 'Admin Account', icon: Settings, group: 'System' }
];

export const AdminPage = () => {
  const { refreshContent } = useSiteContent();
  const [user, setUser] = useState(getStoredAdminUser());
  const [checkingAuth, setCheckingAuth] = useState(Boolean(getAdminToken()));
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Login Form
  const [loginForm, setLoginForm] = useState({ email: 'admin@archenterprises.co.in', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard stats
  const [dashboard, setDashboard] = useState(null);

  // Account settings
  const [accountForm, setAccountForm] = useState({
    name: '',
    email: '',
    current_password: '',
    new_password: '',
    new_password_confirmation: ''
  });
  const [accountMsg, setAccountMsg] = useState({ type: '', text: '' });
  const [accountSaving, setAccountSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      const res = await adminApi.getDashboard();
      setDashboard(res.data);
    } catch {
      // ignore if token expired
    }
  }, []);

  useEffect(() => {
    const verify = async () => {
      if (!getAdminToken()) {
        setCheckingAuth(false);
        return;
      }
      try {
        const res = await adminApi.me();
        setUser(res.user);
        setAccountForm((prev) => ({ ...prev, name: res.user.name, email: res.user.email }));
        await loadDashboard();
      } catch {
        clearAdminSession();
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    };
    verify();
  }, [loadDashboard]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await adminApi.login(loginForm.email, loginForm.password);
      setUser(res.user);
      setAccountForm((prev) => ({ ...prev, name: res.user.name, email: res.user.email }));
      await loadDashboard();
    } catch (err) {
      setLoginError(err.message || 'Invalid credentials');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setUser(null);
    setDashboard(null);
  };

  const handleAccountSubmit = async (e) => {
    e.preventDefault();
    setAccountSaving(true);
    setAccountMsg({ type: '', text: '' });
    try {
      const res = await adminApi.updateAccount(accountForm);
      setUser(res.user);
      setAccountForm((prev) => ({
        ...prev,
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
      }));
      setAccountMsg({ type: 'success', text: res.message || 'Account updated!' });
    } catch (err) {
      setAccountMsg({ type: 'error', text: err.message || 'Update failed' });
    } finally {
      setAccountSaving(false);
    }
  };

  if (checkingAuth) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>
        <Loader2 size={32} color="#2563eb" className="animate-spin-slow" />
      </div>
    );
  }

  // Login Gate
  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #1e1b4b 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            background: '#ffffff',
            borderRadius: '24px',
            padding: '36px 32px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lock size={22} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Arch IT Admin Panel</h1>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>Sign in to manage website content &amp; enquiries</p>
            </div>
          </div>

          {loginError && (
            <div style={{ padding: '10px 14px', borderRadius: '10px', background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.84rem', marginBottom: '16px' }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter admin password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                marginTop: '6px',
                padding: '12px',
                borderRadius: '10px',
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {loginLoading ? <Loader2 size={18} className="animate-spin-slow" /> : 'Sign In to Admin'}
            </button>
          </form>

          <div style={{ marginTop: '18px', textAlign: 'center' }}>
            <Link to="/" style={{ fontSize: '0.84rem', color: '#2563eb', fontWeight: 600 }}>
              ← Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
  const counts = dashboard?.counts || {};

  const isResourceTab = [
    'media-posts',
    'services',
    'technologies',
    'why-us',
    'process-steps',
    'projects',
    'stats',
    'ecommerce-systems',
    'testimonials'
  ].includes(activeTab);

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex' }}>
      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{
          width: '270px',
          background: '#0f172a',
          color: '#e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          zIndex: 200
        }}
      >
        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logo.png" alt="Arch IT" style={{ height: '28px', background: '#fff', padding: '3px 6px', borderRadius: '6px' }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ffffff' }}>ARCH IT CMS</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Dynamic Admin Panel</div>
            </div>
          </div>
          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setSidebarOpen(false)}
            style={{ color: '#94a3b8', display: 'none' }}
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const badge =
              item.id === 'inquiries' && counts.new_contact_inquiries > 0
                ? counts.new_contact_inquiries
                : item.id === 'leads' && counts.new_business_leads > 0
                  ? counts.new_business_leads
                  : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: active ? '#2563eb' : 'transparent',
                  color: active ? '#ffffff' : '#cbd5e1',
                  fontSize: '0.85rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} /> {item.label}
                </span>
                {badge !== null && (
                  <span style={{ background: '#ef4444', color: '#ffffff', fontSize: '0.7rem', fontWeight: 800, padding: '1px 7px', borderRadius: '999px' }}>
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div style={{ padding: '14px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '9px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: 600
            }}
          >
            <ExternalLink size={14} /> View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '9px',
              borderRadius: '10px',
              background: 'rgba(239,68,68,0.15)',
              color: '#fca5a5',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <header
          style={{
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '14px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              style={{ display: 'none', padding: '6px', borderRadius: '8px', background: '#f1f5f9' }}
            >
              <Menu size={20} />
            </button>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{activeNav.label}</h2>
          </div>

          <div style={{ fontSize: '0.84rem', color: '#475569' }}>
            Signed in as <strong style={{ color: '#0f172a' }}>{user.name}</strong>
          </div>
        </header>

        {/* Body */}
        <main style={{ padding: '24px', maxWidth: '1320px', width: '100%' }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
                {[
                  { label: 'Contact Inquiries', value: counts.contact_inquiries ?? 0, sub: `${counts.new_contact_inquiries ?? 0} new`, color: '#2563eb', tab: 'inquiries' },
                  { label: 'Business Leads', value: counts.business_leads ?? 0, sub: `${counts.new_business_leads ?? 0} new`, color: '#0d9488', tab: 'leads' },
                  { label: 'Services & Systems', value: (counts.services ?? 0) + (counts.ecommerce_systems ?? 0), sub: `${counts.services ?? 0} services, ${counts.ecommerce_systems ?? 0} systems`, color: '#8b5cf6', tab: 'ecommerce-systems' },
                  { label: 'Media Assets', value: counts.media_assets ?? 0, sub: 'Images & Videos', color: '#ea580c', tab: 'media' }
                ].map((card, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveTab(card.tab)}
                    style={{
                      textAlign: 'left',
                      background: '#ffffff',
                      borderRadius: '16px',
                      padding: '20px',
                      border: '1px solid #e2e8f0',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '6px' }}>{card.label}</div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: card.color, lineHeight: 1.1 }}>{card.value}</div>
                    <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '6px' }}>{card.sub}</div>
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Recent Contact Inquiries</h3>
                    <button type="button" onClick={() => setActiveTab('inquiries')} style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}>
                      View All →
                    </button>
                  </div>
                  {(dashboard?.recent_inquiries || []).length === 0 ? (
                    <div style={{ color: '#64748b', fontSize: '0.86rem' }}>No contact inquiries yet.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {dashboard.recent_inquiries.map((inq) => (
                        <div key={inq.id} style={{ padding: '10px 12px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', color: '#0f172a' }}>
                            <span>{inq.name}</span>
                            <span style={{ fontSize: '0.72rem', color: '#2563eb', textTransform: 'capitalize' }}>{inq.status}</span>
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{inq.email} • {inq.service}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Recent Business Leads</h3>
                    <button type="button" onClick={() => setActiveTab('leads')} style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}>
                      View All →
                    </button>
                  </div>
                  {(dashboard?.recent_leads || []).length === 0 ? (
                    <div style={{ color: '#64748b', fontSize: '0.86rem' }}>No business leads yet.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {dashboard.recent_leads.map((lead) => (
                        <div key={lead.id} style={{ padding: '10px 12px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', color: '#0f172a' }}>
                            <span>{lead.name} ({lead.company})</span>
                            <span style={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'capitalize' }}>{lead.status}</span>
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{lead.service} • {lead.budget}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && <InquiriesManager mode="inquiries" onUpdated={loadDashboard} />}
          {activeTab === 'leads' && <InquiriesManager mode="leads" onUpdated={loadDashboard} />}
          {activeTab === 'sections' && <SectionEditors onContentSaved={refreshContent} />}
          {activeTab === 'media' && <MediaLibraryManager />}
          {isResourceTab && (
            <ResourceManager
              key={activeTab}
              resourceKey={activeTab}
              onContentSaved={() => {
                refreshContent();
                loadDashboard();
              }}
            />
          )}

          {activeTab === 'account' && (
            <form
              onSubmit={handleAccountSubmit}
              style={{ maxWidth: '520px', background: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Admin Account &amp; Security</h3>
              {accountMsg.text && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: accountMsg.type === 'error' ? '#fef2f2' : '#ecfdf5',
                    border: `1px solid ${accountMsg.type === 'error' ? '#fecaca' : '#a7f3d0'}`,
                    color: accountMsg.type === 'error' ? '#dc2626' : '#047857',
                    fontSize: '0.85rem'
                  }}
                >
                  {accountMsg.text}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Name</label>
                <input
                  type="text"
                  required
                  value={accountForm.name}
                  onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Admin Email</label>
                <input
                  type="email"
                  required
                  value={accountForm.email}
                  onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Current Password *</label>
                <input
                  type="password"
                  required
                  value={accountForm.current_password}
                  onChange={(e) => setAccountForm({ ...accountForm, current_password: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>New Password (optional, min 8 chars)</label>
                <input
                  type="password"
                  value={accountForm.new_password}
                  onChange={(e) => setAccountForm({ ...accountForm, new_password: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Confirm New Password</label>
                <input
                  type="password"
                  value={accountForm.new_password_confirmation}
                  onChange={(e) => setAccountForm({ ...accountForm, new_password_confirmation: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <button
                type="submit"
                disabled={accountSaving}
                style={{ padding: '11px 18px', borderRadius: '10px', background: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
              >
                {accountSaving ? 'Saving...' : 'Update Credentials'}
              </button>
            </form>
          )}
        </main>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .admin-sidebar {
            position: fixed !important;
            left: -290px;
            transition: left 0.25s ease;
          }
          .admin-sidebar.open {
            left: 0;
          }
          .admin-mobile-toggle,
          .admin-mobile-close {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
};
