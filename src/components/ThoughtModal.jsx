import { useState, useEffect, useRef } from 'react';
import { X, Star, Upload, Trash2, Loader2, Sparkles, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { createThought, updateThought } from '../services/testimonialService';
import '../styles/testimonials.css';

export const ThoughtModal = ({ isOpen, onClose, onSuccess, editItem = null }) => {
  const [formData, setFormData] = useState({
    author: '',
    role: '',
    company: '',
    quote: '',
    rating: 5
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (editItem) {
      setFormData({
        author: editItem.author || '',
        role: editItem.role || '',
        company: editItem.company || '',
        quote: editItem.quote || '',
        rating: editItem.rating || 5
      });
      setAvatarPreview(editItem.avatar || null);
      setAvatarFile(null);
      setRemoveAvatar(false);
    } else {
      setFormData({
        author: '',
        role: '',
        company: '',
        quote: '',
        rating: 5
      });
      setAvatarFile(null);
      setAvatarPreview(null);
      setRemoveAvatar(false);
    }
    setError('');
  }, [editItem, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  if (!isOpen) return null;


  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image file size must be less than 5MB.');
      return;
    }

    setError('');
    setAvatarFile(file);
    setRemoveAvatar(false);
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);
  };

  const handleRemoveImage = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
    setRemoveAvatar(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.author.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.role.trim()) {
      setError('Please enter your profession or title.');
      return;
    }
    if (!formData.quote.trim() || formData.quote.trim().length < 5) {
      setError('Please share your thoughts or review (at least 5 characters).');
      return;
    }

    setLoading(true);

    try {
      if (editItem) {
        await updateThought(editItem.id, {
          ...formData,
          avatarFile,
          removeAvatar
        });
      } else {
        await createThought({
          ...formData,
          avatarFile
        });
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99990,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        background: 'rgba(7, 11, 20, 0.75)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.2s ease-out',
        cursor: 'default'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card thought-modal-card">
        {/* Header */}
        <div className="thought-modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--accent-mint)',
                  background: 'rgba(13, 148, 136, 0.1)',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}
              >
                <Sparkles size={12} /> {editItem ? 'Edit Your Post' : 'Client Thought'}
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'var(--text-primary)', fontWeight: 700 }}>
              {editItem ? 'Update Your Thoughts' : 'Share Your Visionary Thoughts'}
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 15-Minute Policy Notice */}
        <div className="thought-modal-notice">
          <Clock size={15} style={{ flexShrink: 0 }} />
          <span>
            <strong>15-Minute Window:</strong> You can add, edit, and delete your thoughts within <strong>15 minutes</strong>. After 15 minutes, editing is permanently disabled.
          </span>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="thought-modal-form">
          {error && (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#dc2626',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          {/* Author Name & Profession */}
          <div className="thought-modal-name-role-grid">
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Your Name <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Marcus Vance"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Profession / Role <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. CTO, Tech Lead"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          </div>

          {/* Company Name (Optional) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Company Name <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 400 }}>(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Fintech Cloud or Startup Inc."
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Rating */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Review Rating <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {[1, 2, 3, 4, 5].map((star) => {
                const active = (hoverRating || formData.rating) >= star;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex'
                    }}
                  >
                    <Star
                      size={24}
                      fill={active ? 'var(--accent-amber)' : 'none'}
                      color={active ? 'var(--accent-amber)' : '#cbd5e1'}
                      style={{ transition: 'transform 0.15s ease' }}
                    />
                  </button>
                );
              })}
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-amber)', marginLeft: '6px' }}>
                {formData.rating} / 5 Stars
              </span>
            </div>
          </div>

          {/* Thoughts / Review Quote */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Your Thoughts / Review <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <textarea
              rows={3}
              placeholder="Describe your experience collaborating with Arch IT Solution..."
              value={formData.quote}
              onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
                resize: 'vertical',
                fontFamily: 'inherit',
                lineHeight: 1.5
              }}
            />
          </div>

          {/* Avatar Image Upload (Optional) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Profile Photo <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 400 }}>(Optional)</span>
            </label>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {avatarPreview ? (
                <div style={{ position: 'relative' }}>
                  <img
                    src={avatarPreview}
                    alt="Preview"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--accent-mint)',
                      boxShadow: '0 2px 8px rgba(13, 148, 136, 0.2)'
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    title="Remove Photo"
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      background: '#ef4444',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '50%',
                      width: '22px',
                      height: '22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '2px dashed #cbd5e1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    background: '#f8fafc',
                    transition: 'all 0.2s'
                  }}
                >
                  <Upload size={18} />
                </div>
              )}

              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    padding: '8px 14px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: 'var(--text-primary)',
                    cursor: 'pointer'
                  }}
                >
                  {avatarPreview ? 'Change Photo' : 'Upload Photo'}
                </button>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  JPG, PNG or WebP up to 5MB
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="thought-modal-footer">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: 'transparent',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '10px 24px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, var(--accent-mint), var(--accent-cyan, #0ea5e9))',
                color: '#ffffff',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(13, 148, 136, 0.25)'
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="spin-animation" /> Saving...
                </>
              ) : editItem ? (
                <>
                  <CheckCircle size={16} /> Save Changes
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Publish Thought
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
