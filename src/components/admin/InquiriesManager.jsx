import { useState, useEffect } from 'react';
import { Search, Trash2, Eye, X, Save, Loader2, Mail, Phone, Building2, Calendar } from 'lucide-react';
import { adminApi } from '../../services/adminService';

const INQUIRY_STATUSES = ['new', 'contacted', 'in_discussion', 'resolved', 'archived'];
const LEAD_STATUSES = ['new', 'contacted', 'in_discussion', 'proposal_sent', 'closed'];

const STATUS_BADGE = {
  new: { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  contacted: { bg: '#fefce8', color: '#a16207', border: '#fef08a' },
  in_discussion: { bg: '#f5f3ff', color: '#6d28d9', border: '#ddd6fe' },
  proposal_sent: { bg: '#ecfeff', color: '#0e7490', border: '#a5f3fc' },
  resolved: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
  closed: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
  archived: { bg: '#f1f5f9', color: '#475569', border: '#cbd5e1' }
};

export const InquiriesManager = ({ mode = 'inquiries', onUpdated }) => {
  const isLeads = mode === 'leads';
  const statuses = isLeads ? LEAD_STATUSES : INQUIRY_STATUSES;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState('');
  const [itemStatus, setItemStatus] = useState('new');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const params = {};
        if (statusFilter !== 'all') params.status = statusFilter;
        if (search.trim()) params.search = search.trim();

        const res = isLeads
          ? await adminApi.getBusinessLeads(params)
          : await adminApi.getInquiries(params);

        if (!cancelled) {
          const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
          setItems(list);
        }
      } catch (err) {
        if (!cancelled) {
          setFeedback(err.message || 'Failed to load inquiries');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [isLeads, statusFilter, search]);

  const openDetail = (item) => {
    setSelected(item);
    setItemStatus(item.status || 'new');
    setNotes(item.admin_notes || '');
  };

  const handleSaveDetail = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const payload = { status: itemStatus, admin_notes: notes };
      const res = isLeads
        ? await adminApi.updateBusinessLead(selected.id, payload)
        : await adminApi.updateInquiry(selected.id, payload);

      setItems((prev) => prev.map((it) => (it.id === selected.id ? res.data : it)));
      setSelected(res.data);
      setFeedback('Saved status & notes.');
      onUpdated?.();
      setTimeout(() => setFeedback(''), 2500);
    } catch (err) {
      setFeedback(err.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    try {
      if (isLeads) {
        await adminApi.deleteBusinessLead(id);
      } else {
        await adminApi.deleteInquiry(id);
      }
      setItems((prev) => prev.filter((it) => it.id !== id));
      if (selected?.id === id) setSelected(null);
      onUpdated?.();
    } catch (err) {
      setFeedback(err.message || 'Delete failed');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {feedback && (
        <div style={{ padding: '10px 14px', borderRadius: '10px', background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#047857', fontSize: '0.86rem', fontWeight: 600 }}>
          {feedback}
        </div>
      )}

      {/* Search & Status Filter */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '400px' }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, company, ref ID..."
            style={{
              width: '100%',
              padding: '10px 12px 10px 36px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.88rem'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['all', ...statuses].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                fontSize: '0.78rem',
                fontWeight: 600,
                textTransform: 'capitalize',
                background: statusFilter === st ? '#2563eb' : '#ffffff',
                color: statusFilter === st ? '#ffffff' : '#475569',
                border: '1px solid #cbd5e1',
                cursor: 'pointer'
              }}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', overflowX: 'auto' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading records...</div>
        ) : items.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
            No {isLeads ? 'business leads' : 'contact inquiries'} found.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                <th style={{ padding: '12px 14px' }}>Ref ID</th>
                <th style={{ padding: '12px 14px' }}>Client</th>
                <th style={{ padding: '12px 14px' }}>Service / Scope</th>
                {isLeads && <th style={{ padding: '12px 14px' }}>Budget</th>}
                <th style={{ padding: '12px 14px' }}>Status</th>
                <th style={{ padding: '12px 14px' }}>Date</th>
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const badge = STATUS_BADGE[item.status] || STATUS_BADGE.new;
                return (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#475569' }}>
                      {item.reference_id}
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a' }}>{item.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        {item.email} {item.company ? `• ${item.company}` : ''}
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', color: '#334155' }}>
                      <div style={{ fontWeight: 600 }}>{item.service || 'General'}</div>
                      {!isLeads && item.source && (
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.source}</div>
                      )}
                    </td>
                    {isLeads && (
                      <td style={{ padding: '12px 14px', fontWeight: 600, color: '#0f172a' }}>
                        {item.budget}
                      </td>
                    )}
                    <td style={{ padding: '12px 14px' }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'capitalize',
                          background: badge.bg,
                          color: badge.color,
                          border: `1px solid ${badge.border}`
                        }}
                      >
                        {(item.status || 'new').replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#64748b' }}>
                      {item.created_at ? new Date(item.created_at).toLocaleDateString() : '-'}
                    </td>
                    <td style={{ padding: '12px 14px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        type="button"
                        onClick={() => openDetail(item)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: '#eff6ff',
                          color: '#1d4ed8',
                          marginRight: '6px',
                          cursor: 'pointer'
                        }}
                        title="View & Manage"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: '#fef2f2',
                          color: '#dc2626',
                          cursor: 'pointer'
                        }}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3500,
            background: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '640px',
              maxHeight: '88vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 25px 50px rgba(15, 23, 42, 0.25)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#2563eb', fontWeight: 700 }}>
                  {selected.reference_id}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                style={{ padding: '6px', borderRadius: '8px', background: '#f1f5f9', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginBottom: '18px', fontSize: '0.86rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                <Mail size={15} color="#2563eb" /> {selected.email}
              </div>
              {selected.phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                  <Phone size={15} color="#10b981" /> {selected.phone}
                </div>
              )}
              {selected.company && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                  <Building2 size={15} color="#8b5cf6" /> {selected.company}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                <Calendar size={15} /> {selected.created_at ? new Date(selected.created_at).toLocaleString() : ''}
              </div>
            </div>

            <div style={{ background: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #e2e8f0', marginBottom: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div><strong>Service:</strong> {selected.service}</div>
              {isLeads && (
                <>
                  <div><strong>Company Size:</strong> {selected.company_size || 'N/A'}</div>
                  <div><strong>Budget:</strong> {selected.budget}</div>
                  <div><strong>Timeline:</strong> {selected.timeline || 'N/A'}</div>
                  {Array.isArray(selected.features) && selected.features.length > 0 && (
                    <div>
                      <strong>Requested Features:</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                        {selected.features.map((f, i) => (
                          <span key={i} style={{ padding: '3px 9px', borderRadius: '999px', background: '#e0f2fe', color: '#0369a1', fontSize: '0.74rem', fontWeight: 600 }}>
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
              <div>
                <strong>Project Details:</strong>
                <p style={{ marginTop: '4px', color: '#334155', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
                  {selected.project_details || 'No additional notes provided.'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                  Pipeline Status
                </label>
                <select
                  value={itemStatus}
                  onChange={(e) => setItemStatus(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', textTransform: 'capitalize' }}
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>{st.replace('_', ' ')}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add follow-up notes, call summary, or proposal status..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  style={{ padding: '10px 16px', borderRadius: '10px', background: '#f1f5f9', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveDetail}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    background: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {saving ? <Loader2 size={15} className="animate-spin-slow" /> : <Save size={15} />}
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
