import { useState, useEffect, useCallback } from 'react';
import { Plus, Edit2, Trash2, X, Save, Loader2, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../../services/adminService';
import { ICON_NAMES } from '../../utils/iconMap';
import { MediaPickerInput } from './MediaPickerInput';

const RESOURCE_CONFIGS = {
  services: {
    title: 'Core Services',
    columns: [
      { key: 'number', label: '#' },
      { key: 'title', label: 'Title' },
      { key: 'subtitle', label: 'Subtitle' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      step: 'OPTION 01',
      number: '01',
      title: '',
      subtitle: '',
      description: '',
      icon_name: 'Monitor',
      color: '#4f46e5',
      glow_color: 'rgba(79, 70, 229, 0.25)',
      features: [],
      tech_stack: [],
      image_url: '',
      video_url: '',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'step', label: 'Step Tag (e.g. OPTION 01)', type: 'text' },
      { name: 'number', label: 'Number (e.g. 01)', type: 'text' },
      { name: 'title', label: 'Service Title', type: 'text', required: true },
      { name: 'subtitle', label: 'Subtitle', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'icon_name', label: 'Icon', type: 'icon' },
      { name: 'color', label: 'Accent Color Hex', type: 'text' },
      { name: 'features', label: 'Features (one per line)', type: 'lines' },
      { name: 'tech_stack', label: 'Tech Stack (comma separated)', type: 'csv' },
      { name: 'image_url', label: 'Service Image (Optional)', type: 'image' },
      { name: 'video_url', label: 'Service Demo Video (Optional)', type: 'video' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  technologies: {
    title: 'Technology Stack Layers',
    columns: [
      { key: 'step', label: 'Step' },
      { key: 'name', label: 'Layer Name' },
      { key: 'subtitle', label: 'Subtitle' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      step: '01',
      name: '',
      subtitle: '',
      description: '',
      icon_name: 'Layout',
      techs: [],
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'step', label: 'Step (01, 02...)', type: 'text' },
      { name: 'name', label: 'Layer Name', type: 'text', required: true },
      { name: 'subtitle', label: 'Subtitle', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'icon_name', label: 'Icon', type: 'icon' },
      { name: 'techs', label: 'Technologies (comma separated)', type: 'csv' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  'why-us': {
    title: 'Why Choose Us Cards',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'icon_name', label: 'Icon' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      title: '',
      description: '',
      icon_name: 'ShieldCheck',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'icon_name', label: 'Icon', type: 'icon' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  'process-steps': {
    title: 'Delivery Process Steps',
    columns: [
      { key: 'number', label: 'Step #' },
      { key: 'title', label: 'Title' },
      { key: 'icon_name', label: 'Icon' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      number: '01',
      title: '',
      description: '',
      icon_name: 'Compass',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'number', label: 'Step Number (01..04)', type: 'text' },
      { name: 'title', label: 'Step Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'icon_name', label: 'Icon', type: 'icon' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  projects: {
    title: 'Client Portfolio & Projects',
    columns: [
      { key: 'name', label: 'Client Name' },
      { key: 'project_title', label: 'Project' },
      { key: 'group_type', label: 'Stack Group' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      group_type: 'active',
      name: '',
      role: '',
      url: '',
      avatar: '',
      image_url: '',
      video_url: '',
      tag: 'Closed Won',
      status_label: 'Enterprise Client',
      project_title: '',
      metrics: '',
      impact: '',
      tech: [],
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'group_type', label: 'Portfolio Stack', type: 'select', options: [{ value: 'active', label: 'Active Client Stack' }, { value: 'prospect', label: 'Prospect / Pipeline Stack' }] },
      { name: 'name', label: 'Client Name', type: 'text', required: true },
      { name: 'role', label: 'Role & Company', type: 'text' },
      { name: 'url', label: 'Website URL', type: 'text' },
      { name: 'project_title', label: 'Project Title', type: 'text', required: true },
      { name: 'tag', label: 'Badge Tag (e.g. Closed Won)', type: 'text' },
      { name: 'metrics', label: 'Key Metric (e.g. +340% Efficiency)', type: 'text' },
      { name: 'impact', label: 'Impact Summary', type: 'textarea' },
      { name: 'avatar', label: 'Client Avatar Image', type: 'image' },
      { name: 'image_url', label: 'Project Screenshot Image', type: 'image' },
      { name: 'video_url', label: 'Project Video Demo (Optional)', type: 'video' },
      { name: 'tech', label: 'Tech Tags (comma separated)', type: 'csv' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  stats: {
    title: 'Track Record Numbers',
    columns: [
      { key: 'value', label: 'Number' },
      { key: 'suffix', label: 'Suffix' },
      { key: 'label', label: 'Label' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      value: 50,
      suffix: '+',
      label: '',
      description: '',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'value', label: 'Numeric Value (e.g. 50 or 99.9)', type: 'number', required: true },
      { name: 'suffix', label: 'Suffix (e.g. +, %, /7)', type: 'text' },
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'description', label: 'Short Description', type: 'text' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  'ecommerce-systems': {
    title: '13 Enterprise & E-Commerce Systems',
    columns: [
      { key: 'title', label: 'System Name' },
      { key: 'category', label: 'Category' },
      { key: 'metrics', label: 'Metrics' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      slug: '',
      title: '',
      category: 'Commerce & Web',
      icon_name: 'ShoppingBag',
      short_desc: '',
      full_desc: '',
      features: [],
      tech_stack: [],
      metrics: '',
      ideal_for: '',
      image_url: '',
      video_url: '',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'title', label: 'System Title', type: 'text', required: true },
      { name: 'slug', label: 'URL Slug (auto if empty)', type: 'text' },
      { name: 'category', label: 'Category', type: 'text', required: true },
      { name: 'icon_name', label: 'Icon', type: 'icon' },
      { name: 'short_desc', label: 'Short Card Description', type: 'textarea', required: true },
      { name: 'full_desc', label: 'Full Modal Description', type: 'textarea', required: true },
      { name: 'features', label: 'Features (one per line)', type: 'lines' },
      { name: 'tech_stack', label: 'Tech Stack (comma separated)', type: 'csv' },
      { name: 'metrics', label: 'Metric Highlight', type: 'text' },
      { name: 'ideal_for', label: 'Ideal For', type: 'text' },
      { name: 'image_url', label: 'System Preview Image', type: 'image' },
      { name: 'video_url', label: 'System Video Demo', type: 'video' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  },
  testimonials: {
    title: 'Client Testimonials & Thoughts',
    columns: [
      { key: 'author', label: 'Author' },
      { key: 'company', label: 'Company' },
      { key: 'rating', label: 'Rating' },
      { key: 'verified', label: 'Verified', type: 'bool' }
    ],
    defaults: {
      author: '',
      role: '',
      company: '',
      category: 'Enterprise',
      quote: '',
      rating: 5,
      verified: true,
      avatar: ''
    },
    fields: [
      { name: 'author', label: 'Author Name', type: 'text', required: true },
      { name: 'role', label: 'Role / Title', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'category', label: 'Category', type: 'text' },
      { name: 'rating', label: 'Rating (1 to 5)', type: 'number', required: true },
      { name: 'quote', label: 'Review Quote', type: 'textarea', required: true },
      { name: 'avatar', label: 'Author Avatar Image', type: 'image' },
      { name: 'verified', label: 'Verified Review Badge', type: 'boolean' }
    ]
  },
  'media-posts': {
    title: 'Posts & Video Feed (Above Business Growth)',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'media_type', label: 'Type' },
      { key: 'badge', label: 'Badge' },
      { key: 'is_active', label: 'Active', type: 'bool' }
    ],
    defaults: {
      title: '',
      description: '',
      media_type: 'image',
      media_url: '',
      thumbnail_url: '',
      badge: '',
      link_url: '',
      sort_order: 0,
      is_active: true
    },
    fields: [
      { name: 'media_type', label: 'Post Type (Image or Video)', type: 'select', options: [{ value: 'image', label: 'Image Post' }, { value: 'video', label: 'Video Post' }] },
      { name: 'media_url', label: 'Upload Image/Video or Paste URL (MP4 / YouTube / Vimeo / Image URL)', type: 'any-media', required: true },
      { name: 'thumbnail_url', label: 'Video Thumbnail / Poster Image (Optional)', type: 'image' },
      { name: 'title', label: 'Post Title', type: 'text' },
      { name: 'badge', label: 'Badge Label (e.g. New Launch, Demo, Update)', type: 'text' },
      { name: 'description', label: 'Short Caption / Description', type: 'textarea' },
      { name: 'link_url', label: 'Optional Link URL', type: 'text' },
      { name: 'sort_order', label: 'Sort Order', type: 'number' },
      { name: 'is_active', label: 'Visible on Website', type: 'boolean' }
    ]
  }
};

export const ResourceManager = ({ resourceKey, onContentSaved }) => {
  const config = RESOURCE_CONFIGS[resourceKey];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadItems = useCallback(async () => {
    try {
      const res = await adminApi.getResource(resourceKey);
      setItems(res.data || []);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [resourceKey]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const res = await adminApi.getResource(resourceKey);
        if (!cancelled) setItems(res.data || []);
      } catch (err) {
        if (!cancelled) setFeedback({ type: 'error', text: err.message });
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [resourceKey]);

  const openCreate = () => {
    setEditingId(null);
    setFormData({ ...config.defaults });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setFormData({ ...config.defaults, ...item });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      if (editingId) {
        await adminApi.updateResource(resourceKey, editingId, formData);
        setFeedback({ type: 'success', text: 'Updated successfully and live on site!' });
      } else {
        await adminApi.createResource(resourceKey, formData);
        setFeedback({ type: 'success', text: 'Created successfully and live on site!' });
      }
      setModalOpen(false);
      await loadItems();
      onContentSaved?.();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item permanently?')) return;
    try {
      await adminApi.deleteResource(resourceKey, id);
      setItems((prev) => prev.filter((it) => it.id !== id));
      setFeedback({ type: 'success', text: 'Item deleted.' });
      onContentSaved?.();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  if (!config) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{config.title}</h3>
          <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
            Add, edit, reorder, or hide items shown on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          style={{
            padding: '10px 16px',
            borderRadius: '10px',
            background: '#2563eb',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '0.86rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer'
          }}
        >
          <Plus size={16} /> Add New
        </button>
      </div>

      {feedback.text && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: feedback.type === 'error' ? '#fef2f2' : '#ecfdf5',
            border: `1px solid ${feedback.type === 'error' ? '#fecaca' : '#a7f3d0'}`,
            color: feedback.type === 'error' ? '#dc2626' : '#047857',
            fontSize: '0.85rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          {feedback.type !== 'error' && <CheckCircle2 size={15} />}
          {feedback.text}
        </div>
      )}

      <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', overflowX: 'auto' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading items...</div>
        ) : items.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No items yet. Click Add New to create one.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#475569' }}>
                {config.columns.map((col) => (
                  <th key={col.key} style={{ padding: '12px 14px' }}>{col.label}</th>
                ))}
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  {config.columns.map((col) => (
                    <td key={col.key} style={{ padding: '12px 14px', color: '#0f172a' }}>
                      {col.type === 'bool' ? (
                        <span
                          style={{
                            padding: '3px 9px',
                            borderRadius: '999px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: item[col.key] ? '#ecfdf5' : '#f1f5f9',
                            color: item[col.key] ? '#047857' : '#64748b'
                          }}
                        >
                          {item[col.key] ? 'Yes' : 'Hidden'}
                        </span>
                      ) : (
                        <span style={{ fontWeight: col.key === 'title' || col.key === 'name' || col.key === 'author' ? 700 : 500 }}>
                          {item[col.key] ?? '-'}
                        </span>
                      )}
                    </td>
                  ))}
                  <td style={{ padding: '12px 14px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      style={{
                        padding: '6px 10px',
                        borderRadius: '8px',
                        background: '#eff6ff',
                        color: '#1d4ed8',
                        marginRight: '6px',
                        cursor: 'pointer'
                      }}
                      title="Edit"
                    >
                      <Edit2 size={14} />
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
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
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
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSave}
            style={{
              width: '100%',
              maxWidth: '660px',
              maxHeight: '88vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 25px 50px rgba(15, 23, 42, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {editingId ? 'Edit Item' : 'Add New Item'} — {config.title}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ padding: '6px', borderRadius: '8px', background: '#f1f5f9', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            {config.fields.map((field) => {
              const val = formData[field.name];

              if (field.type === 'boolean') {
                return (
                  <label key={field.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(val)}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.checked })}
                      style={{ width: '18px', height: '18px' }}
                    />
                    {field.label}
                  </label>
                );
              }

              if (field.type === 'image' || field.type === 'video' || field.type === 'any-media') {
                return (
                  <MediaPickerInput
                    key={field.name}
                    label={field.label}
                    value={val || ''}
                    onChange={(next) => setFormData((prev) => ({ ...prev, [field.name]: next }))}
                    mediaType={field.type === 'any-media' ? 'any' : field.type}
                    placeholder={field.type === 'any-media' ? 'Paste image/video/YouTube URL or click Upload...' : undefined}
                    onMediaDetected={
                      field.type === 'any-media'
                        ? (detectedType) =>
                            setFormData((prev) => ({
                              ...prev,
                              media_type: detectedType
                            }))
                        : undefined
                    }
                  />
                );
              }

              if (field.type === 'icon') {
                return (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <select
                      value={val || ICON_NAMES[0]}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    >
                      {ICON_NAMES.map((icon) => (
                        <option key={icon} value={icon}>{icon}</option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (field.type === 'select') {
                return (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <select
                      value={val || ''}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (field.type === 'lines') {
                const textVal = Array.isArray(val) ? val.join('\n') : '';
                return (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <textarea
                      rows={4}
                      value={textVal}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                        })
                      }
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                    />
                  </div>
                );
              }

              if (field.type === 'csv') {
                const csvVal = Array.isArray(val) ? val.join(', ') : '';
                return (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={csvVal}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        })
                      }
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                    />
                  </div>
                );
              }

              if (field.type === 'textarea') {
                return (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                      {field.label}
                    </label>
                    <textarea
                      rows={3}
                      required={field.required}
                      value={val || ''}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    />
                  </div>
                );
              }

              return (
                <div key={field.name}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type === 'number' ? 'number' : 'text'}
                    step={field.type === 'number' ? 'any' : undefined}
                    required={field.required}
                    value={val ?? ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        [field.name]: field.type === 'number' ? Number(e.target.value) : e.target.value
                      })
                    }
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  />
                </div>
              );
            })}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ padding: '10px 16px', borderRadius: '10px', background: '#f1f5f9', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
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
                {editingId ? 'Save Changes' : 'Create Item'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
