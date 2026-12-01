import { useState, useEffect } from 'react';
import { Save, Loader2, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { adminApi } from '../../services/adminService';
import { MediaPickerInput } from './MediaPickerInput';

const SECTION_SCHEMA = [
  {
    key: 'branding',
    label: 'Branding & Navbar',
    fields: [
      { name: 'brand_prefix', label: 'Brand Prefix', type: 'text' },
      { name: 'brand_highlight', label: 'Brand Highlight', type: 'text' },
      { name: 'full_name', label: 'Full Company Name', type: 'text' },
      { name: 'logo_url', label: 'Site Logo Image', type: 'image' },
      { name: 'systems_nav_label', label: 'Systems Nav Label', type: 'text' },
      { name: 'systems_badge_text', label: 'Systems Nav Badge', type: 'text' },
      { name: 'cta_button_text', label: 'Navbar CTA Button Text', type: 'text' }
    ]
  },
  {
    key: 'hero',
    label: 'Hero Section & Promo Video',
    fields: [
      { name: 'screen_brand_letter', label: 'Mockup Screen Logo Letter', type: 'text' },
      { name: 'screen_brand_name', label: 'Mockup Screen Brand Name', type: 'text' },
      { name: 'desktop_title_line1', label: 'Desktop Headline Line 1', type: 'text' },
      { name: 'desktop_title_highlight', label: 'Desktop Headline Highlight', type: 'text' },
      { name: 'desktop_description', label: 'Desktop Description', type: 'textarea' },
      { name: 'desktop_primary_btn', label: 'Primary Button Text', type: 'text' },
      { name: 'desktop_secondary_btn', label: 'Secondary / Video Button Text', type: 'text' },
      { name: 'hero_video_url', label: 'Hero Showcase Video (MP4 / YouTube / Vimeo)', type: 'video' },
      { name: 'hero_video_title', label: 'Hero Video Modal Title', type: 'text' },
      { name: 'hero_video_poster', label: 'Hero Video Poster Image', type: 'image' },
      { name: 'tablet_title_line1', label: 'Tablet Headline Line 1', type: 'text' },
      { name: 'tablet_title_highlight', label: 'Tablet Headline Highlight', type: 'text' },
      { name: 'tablet_description', label: 'Tablet Description', type: 'textarea' },
      { name: 'mobile_title_line1', label: 'Mobile Headline Line 1', type: 'text' },
      { name: 'mobile_title_highlight', label: 'Mobile Headline Highlight', type: 'text' },
      { name: 'mobile_description', label: 'Mobile Description', type: 'text' },
      { name: 'happy_customers_count', label: 'Customers Count (e.g. 18K+)', type: 'text' },
      { name: 'happy_customers_label', label: 'Customers Label', type: 'text' },
      { name: 'satisfaction_rate', label: 'Satisfaction Rate', type: 'text' },
      { name: 'satisfaction_label', label: 'Satisfaction Label', type: 'text' },
      { name: 'support_badge', label: 'Support Metric', type: 'text' },
      { name: 'support_label', label: 'Support Label', type: 'text' },
      { name: 'growth_label', label: 'Growth Card Label', type: 'text' },
      { name: 'growth_value', label: 'Growth Card Value', type: 'text' },
      { name: 'likes_count', label: 'Heart Badge Count', type: 'text' },
      { name: 'toast_title', label: 'Notification Toast Title', type: 'text' },
      { name: 'toast_subtitle', label: 'Notification Toast Subtitle', type: 'text' },
      { name: 'avatars', label: 'Customer Avatar Images', type: 'image-list' }
    ]
  },
  {
    key: 'media_posts_header',
    label: 'Posts & Video Feed Header',
    fields: [
      { name: 'enabled', label: 'Show Posts & Video Scrolling Section Above Business Growth', type: 'boolean' },
      { name: 'auto_scroll', label: 'Enable Smooth Auto-Scrolling', type: 'boolean' },
      { name: 'tag', label: 'Section Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'about',
    label: 'About & Business Analytics',
    fields: [
      { name: 'tag', label: 'Section Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Section Description', type: 'textarea' },
      { name: 'pie_badge', label: 'Pie Card Tag', type: 'text' },
      { name: 'sales_card_title', label: 'Sales Card Title', type: 'text' },
      { name: 'kpi_title', label: 'KPI Card Title', type: 'text' },
      { name: 'kpi_growth', label: 'KPI Growth Text', type: 'text' },
      { name: 'showcase_image_url', label: 'Showcase Poster Image', type: 'image' },
      { name: 'showcase_video_url', label: 'Architecture Showcase Video (Optional)', type: 'video' },
      { name: 'showcase_video_title', label: 'Video Button / Modal Title', type: 'text' }
    ]
  },
  {
    key: 'vision_mission',
    label: 'Vision & Mission',
    fields: [
      { name: 'tag', label: 'Section Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'vision_badge', label: 'Vision Badge', type: 'text' },
      { name: 'vision_kicker', label: 'Vision Kicker', type: 'text' },
      { name: 'vision_title_line1', label: 'Vision Title Line 1', type: 'text' },
      { name: 'vision_title_highlight', label: 'Vision Title Highlight', type: 'text' },
      { name: 'vision_statement', label: 'Vision Statement', type: 'textarea' },
      { name: 'vision_footer_badge', label: 'Vision Footer Badge', type: 'text' },
      { name: 'vision_footer_code', label: 'Vision Footer Code', type: 'text' },
      { name: 'vision_points', label: 'Vision Bullet Points', type: 'kv-list', kLabel: 'Label', vLabel: 'Description' },
      { name: 'mission_badge', label: 'Mission Badge', type: 'text' },
      { name: 'mission_kicker', label: 'Mission Kicker', type: 'text' },
      { name: 'mission_title_line1', label: 'Mission Title Line 1', type: 'text' },
      { name: 'mission_title_highlight', label: 'Mission Title Highlight', type: 'text' },
      { name: 'mission_statement', label: 'Mission Statement', type: 'textarea' },
      { name: 'mission_footer_badge', label: 'Mission Footer Badge', type: 'text' },
      { name: 'mission_footer_code', label: 'Mission Footer Code', type: 'text' },
      { name: 'mission_points', label: 'Mission Bullet Points', type: 'kv-list', kLabel: 'Label', vLabel: 'Description' },
      { name: 'foundations_kicker', label: 'Foundations Kicker', type: 'text' },
      { name: 'foundations_title', label: 'Foundations Title', type: 'text' },
      { name: 'foundations_cta_text', label: 'Foundations Link Text', type: 'text' },
      { name: 'pillars', label: '4 Foundation Pillars', type: 'pillar-list' }
    ]
  },
  {
    key: 'media_showcase',
    label: 'Video Showcase Section',
    fields: [
      { name: 'enabled', label: 'Show Dedicated Video Showcase Section on Homepage', type: 'boolean' },
      { name: 'tag', label: 'Section Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
      { name: 'featured_video_url', label: 'Featured Video (Upload MP4/WebM or YouTube/Vimeo URL)', type: 'video' },
      { name: 'featured_poster_url', label: 'Video Poster Thumbnail Image', type: 'image' },
      { name: 'featured_video_title', label: 'Video Title', type: 'text' },
      { name: 'featured_video_description', label: 'Video Description', type: 'textarea' }
    ]
  },
  {
    key: 'services_header',
    label: 'Services Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'technology_header',
    label: 'Technology Stack Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'why_us_header',
    label: 'Why Choose Us Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'process_header',
    label: 'Process Section Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'projects_header',
    label: 'Projects Section Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
    ]
  },
  {
    key: 'stats_header',
    label: 'Stats Section Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' }
    ]
  },
  {
    key: 'testimonials_header',
    label: 'Testimonials Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'rating_text', label: 'Rating Summary (e.g. 4.9 / 5.0)', type: 'text' }
    ]
  },
  {
    key: 'cta',
    label: 'CTA Banner',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'button_text', label: 'Button Text', type: 'text' },
      { name: 'video_url', label: 'Optional Intro Video', type: 'video' }
    ]
  },
  {
    key: 'contact',
    label: 'Contact Section & Info',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'card_title', label: 'Contact Info Card Title', type: 'text' },
      { name: 'card_description', label: 'Contact Info Card Description', type: 'textarea' },
      { name: 'email', label: 'Contact Email', type: 'text' },
      { name: 'phone', label: 'Contact Phone', type: 'text' },
      { name: 'address', label: 'Office Address', type: 'textarea' },
      { name: 'submit_button_text', label: 'Form Submit Button Text', type: 'text' }
    ]
  },
  {
    key: 'footer',
    label: 'Footer & Social Links',
    fields: [
      { name: 'description', label: 'Footer Description', type: 'textarea' },
      { name: 'status_badge', label: 'Status Badge Text', type: 'text' },
      { name: 'copyright_text', label: 'Copyright Text', type: 'text' },
      { name: 'github_url', label: 'GitHub / Website URL', type: 'text' },
      { name: 'linkedin_url', label: 'LinkedIn / Social URL', type: 'text' },
      { name: 'email', label: 'Footer Email', type: 'text' }
    ]
  },
  {
    key: 'ecommerce_page',
    label: '13 Systems Page Header',
    fields: [
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'title_prefix', label: 'Title Prefix', type: 'text' },
      { name: 'title_highlight', label: 'Title Highlight', type: 'text' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'promo_video_url', label: 'Systems Walkthrough Video', type: 'video' },
      { name: 'promo_video_title', label: 'Video Button Title', type: 'text' }
    ]
  }
];

export const SectionEditors = ({ onContentSaved }) => {
  const [sectionsMap, setSectionsMap] = useState({});
  const [activeKey, setActiveKey] = useState('hero');
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await adminApi.getSections();
        const map = {};
        (res.data || []).forEach((s) => {
          map[s.section_key] = s.content || {};
        });
        setSectionsMap(map);
        setFormData(map['hero'] || {});
      } catch (err) {
        setMessage({ type: 'error', text: err.message });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSelectSection = (key) => {
    setActiveKey(key);
    setFormData(sectionsMap[key] || {});
    setMessage({ type: '', text: '' });
  };

  const handleFieldChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const schema = SECTION_SCHEMA.find((s) => s.key === activeKey);
      const res = await adminApi.updateSection(activeKey, formData, schema?.label);
      setSectionsMap((prev) => ({ ...prev, [activeKey]: res.data?.content || formData }));
      setMessage({ type: 'success', text: `${schema?.label || activeKey} updated and live on website!` });
      onContentSaved?.();
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to save section' });
    } finally {
      setSaving(false);
    }
  };

  const currentSchema = SECTION_SCHEMA.find((s) => s.key === activeKey) || SECTION_SCHEMA[0];

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading site sections...</div>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(220px, 260px) 1fr', gap: '20px', alignItems: 'start' }} className="admin-sections-grid">
      {/* Left Section Selector */}
      <div style={{ background: '#ffffff', borderRadius: '16px', padding: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {SECTION_SCHEMA.map((sec) => (
          <button
            key={sec.key}
            type="button"
            onClick={() => handleSelectSection(sec.key)}
            style={{
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: '10px',
              fontSize: '0.84rem',
              fontWeight: activeKey === sec.key ? 700 : 500,
              background: activeKey === sec.key ? '#eff6ff' : 'transparent',
              color: activeKey === sec.key ? '#1d4ed8' : '#334155',
              cursor: 'pointer'
            }}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Right Form */}
      <form
        onSubmit={handleSave}
        style={{ background: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{currentSchema.label}</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
              Edit texts, descriptions, images, and videos for this section.
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            style={{
              padding: '10px 18px',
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
            {saving ? <Loader2 size={15} className="animate-spin-slow" /> : <Save size={15} />}
            Save Section
          </button>
        </div>

        {message.text && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              background: message.type === 'error' ? '#fef2f2' : '#ecfdf5',
              border: `1px solid ${message.type === 'error' ? '#fecaca' : '#a7f3d0'}`,
              color: message.type === 'error' ? '#dc2626' : '#047857',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {message.type !== 'error' && <CheckCircle2 size={16} />}
            {message.text}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {currentSchema.fields.map((field) => {
            const val = formData[field.name];

            if (field.type === 'boolean') {
              return (
                <label key={field.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', fontWeight: 600, color: '#0f172a', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={Boolean(val)}
                    onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                    style={{ width: '18px', height: '18px' }}
                  />
                  {field.label}
                </label>
              );
            }

            if (field.type === 'image' || field.type === 'video') {
              return (
                <MediaPickerInput
                  key={field.name}
                  label={field.label}
                  value={val || ''}
                  onChange={(next) => handleFieldChange(field.name, next)}
                  mediaType={field.type}
                />
              );
            }

            if (field.type === 'image-list') {
              const list = Array.isArray(val) ? val : [];
              return (
                <div key={field.name} style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#334155' }}>{field.label}</span>
                    <button
                      type="button"
                      onClick={() => handleFieldChange(field.name, [...list, ''])}
                      style={{ padding: '5px 10px', borderRadius: '8px', background: '#eff6ff', color: '#1d4ed8', fontSize: '0.78rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                    >
                      <Plus size={13} /> Add Image
                    </button>
                  </div>
                  {list.map((imgUrl, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <MediaPickerInput
                          value={imgUrl}
                          onChange={(next) => {
                            const updated = [...list];
                            updated[idx] = next;
                            handleFieldChange(field.name, updated);
                          }}
                          mediaType="image"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleFieldChange(field.name, list.filter((_, i) => i !== idx))}
                        style={{ padding: '10px', borderRadius: '8px', background: '#fef2f2', color: '#dc2626', cursor: 'pointer' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              );
            }

            if (field.type === 'kv-list') {
              const list = Array.isArray(val) ? val : [];
              return (
                <div key={field.name} style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#334155' }}>{field.label}</span>
                    <button
                      type="button"
                      onClick={() => handleFieldChange(field.name, [...list, { label: '', desc: '' }])}
                      style={{ padding: '5px 10px', borderRadius: '8px', background: '#eff6ff', color: '#1d4ed8', fontSize: '0.78rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                    >
                      <Plus size={13} /> Add Point
                    </button>
                  </div>
                  {list.map((row, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr auto', gap: '8px', alignItems: 'center' }}>
                      <input
                        type="text"
                        placeholder={field.kLabel}
                        value={row.label || ''}
                        onChange={(e) => {
                          const updated = [...list];
                          updated[idx] = { ...row, label: e.target.value };
                          handleFieldChange(field.name, updated);
                        }}
                        style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                      />
                      <input
                        type="text"
                        placeholder={field.vLabel}
                        value={row.desc || ''}
                        onChange={(e) => {
                          const updated = [...list];
                          updated[idx] = { ...row, desc: e.target.value };
                          handleFieldChange(field.name, updated);
                        }}
                        style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                      />
                      <button
                        type="button"
                        onClick={() => handleFieldChange(field.name, list.filter((_, i) => i !== idx))}
                        style={{ padding: '8px', borderRadius: '8px', background: '#fef2f2', color: '#dc2626', cursor: 'pointer' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              );
            }

            if (field.type === 'pillar-list') {
              const list = Array.isArray(val) ? val : [];
              return (
                <div key={field.name} style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#334155' }}>{field.label}</span>
                  {list.map((row, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '8px' }}>
                      <input
                        type="text"
                        placeholder="Pillar Title"
                        value={row.title || ''}
                        onChange={(e) => {
                          const updated = [...list];
                          updated[idx] = { ...row, title: e.target.value };
                          handleFieldChange(field.name, updated);
                        }}
                        style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                      />
                      <input
                        type="text"
                        placeholder="Pillar Description"
                        value={row.desc || ''}
                        onChange={(e) => {
                          const updated = [...list];
                          updated[idx] = { ...row, desc: e.target.value };
                          handleFieldChange(field.name, updated);
                        }}
                        style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                      />
                    </div>
                  ))}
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
                    value={val || ''}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.88rem',
                      resize: 'vertical'
                    }}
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
                  type="text"
                  value={val || ''}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.88rem'
                  }}
                />
              </div>
            );
          })}
        </div>
      </form>

      <style>{`
        @media (max-width: 900px) {
          .admin-sections-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
