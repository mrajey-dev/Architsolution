import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  MessageSquare,
  Star,
  Plus,
  Edit2,
  Trash2,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  TrendingUp,
  Award,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchTestimonials, deleteThought } from '../services/testimonialService';
import { ThoughtModal } from './ThoughtModal';
import { useSiteContent } from '../context/SiteContentContext';
import '../styles/testimonials.css';

gsap.registerPlugin(ScrollTrigger);

export const Testimonials = () => {
  const { getSection } = useSiteContent();
  const header = getSection('testimonials_header');
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedReviews, setExpandedReviews] = useState({});

  // Load testimonials from database / fallback
  const loadData = useCallback(async () => {
    try {
      const data = await fetchTestimonials();
      setTestimonials(data);
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Live 1-second countdown ticker for 15-minute edit/delete window
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonials((prev) =>
        prev.map((item) => {
          if (item.is_owner && item.time_remaining_seconds > 0) {
            const nextRemaining = item.time_remaining_seconds - 1;
            return {
              ...item,
              time_remaining_seconds: nextRemaining,
              can_modify: nextRemaining > 0,
              is_expired: nextRemaining <= 0
            };
          }
          return item;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // GSAP animation when testimonials change or load
  useEffect(() => {
    if (testimonials.length === 0) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.testimonial-card-item');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 88%',
              once: true
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [testimonials.length, selectedCategory]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    if (!item.can_modify || item.time_remaining_seconds <= 0) {
      showToast('15-minute window expired. Modification is permanently disabled.');
      return;
    }
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    setDeleteLoading(true);
    try {
      await deleteThought(id);
      showToast('Your thought has been deleted.');
      setDeleteConfirmId(null);
      loadData();
    } catch (err) {
      showToast(err.message || 'Failed to delete thought.');
    } finally {
      setDeleteLoading(false);
    }
  };

  const toggleExpandReview = (id) => {
    setExpandedReviews((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const formatCountdown = (seconds) => {
    if (seconds <= 0) return '00:00 (Locked)';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  // Find active user thought currently within 15-minute modification window
  const activeUserThought = testimonials.find(
    (item) => item.is_owner && item.can_modify && item.time_remaining_seconds > 0
  );

  // Categories extraction for filtering
  const categories = useMemo(() => {
    const set = new Set();
    testimonials.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return ['All', ...Array.from(set)];
  }, [testimonials]);

  // Filtered list based on selected category tab
  const filteredTestimonials = useMemo(() => {
    if (selectedCategory === 'All') return testimonials;
    return testimonials.filter(
      (item) => item.category === selectedCategory || item.is_owner
    );
  }, [testimonials, selectedCategory]);

  return (
    <section id="testimonials" ref={sectionRef} className="testimonials-section">
      {/* Background radial glow */}
      <div className="testimonials-ambient-glow" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="testimonials-header">
          <div className="section-tag">
            <MessageSquare size={14} color="#0d9488" /> {header.tag || 'Client Endorsements'}
          </div>

          <h2 className="testimonials-title">
            {header.title_prefix || 'Trusted by Visionary'} <span className="gradient-text">{header.title_highlight || 'Tech Leaders'}</span>
          </h2>

          <p className="testimonials-subtitle">
            {header.subtitle || 'Here is what CTOs, product managers, and founders say about building mission-critical platforms with Arch IT Solution.'}
          </p>

          {/* Trust Metrics Bar */}
          <div className="testimonials-trust-bar">
            <div className="trust-item">
              <Star size={15} fill="var(--accent-amber)" color="var(--accent-amber)" />
              <span className="trust-item-highlight">{header.rating_text || '4.9 / 5.0'}</span> Rating
            </div>
            <span className="trust-separator">•</span>
            <div className="trust-item">
              <ShieldCheck size={16} color="#0d9488" />
              <span>Verified Client Reviews</span>
            </div>
            <span className="trust-separator">•</span>
            <div className="trust-item">
              <TrendingUp size={15} color="#0284c7" />
              <span>100% On-Time Delivery</span>
            </div>
            <span className="trust-separator">•</span>
            <div className="trust-item">
              <Award size={15} color="#8b5cf6" />
              <span>{testimonials.length} Endorsements</span>
            </div>
          </div>

          {/* Action Trigger Button */}
          <div className="testimonials-action-wrap">
            <button
              onClick={handleOpenAdd}
              className="testimonials-cta-btn"
              aria-label="Share your review or thought"
            >
              <Plus size={18} /> Share Your Thoughts
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 2 && (
          <div className="testimonials-filter-tabs" role="tablist">
            {categories.map((cat) => {
              const count =
                cat === 'All'
                  ? testimonials.length
                  : testimonials.filter((t) => t.category === cat || t.is_owner).length;

              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`testimonial-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat === 'All' ? 'All Reviews' : cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Toast Alert */}
        {toastMessage && (
          <div className="testimonials-toast" role="alert">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} color="#2dd4bf" />
              <span>{toastMessage}</span>
            </div>
            <button
              onClick={() => setToastMessage('')}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px', fontSize: '1.2rem', lineHeight: 1 }}
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        {/* 15-Minute Live Edit/Delete Banner for Active Author */}
        {activeUserThought && (
          <div className="testimonial-countdown-banner">
            <div className="testimonial-countdown-left">
              <div className="testimonial-countdown-icon">
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Your thought is currently editable ({formatCountdown(activeUserThought.time_remaining_seconds)})
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  You can edit or delete your review under 15 minutes. Once time expires, it is permanently locked.
                </div>
              </div>
            </div>

            <div className="testimonial-countdown-actions">
              <button
                onClick={() => handleOpenEdit(activeUserThought)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                  color: '#b45309',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
                }}
              >
                <Edit2 size={14} /> Edit
              </button>
              <button
                onClick={() => setDeleteConfirmId(activeUserThought.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#dc2626',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        )}

        {/* Responsive Grid of All Reviews */}
        {loading ? (
          <div className="testimonials-empty">Loading client testimonials...</div>
        ) : filteredTestimonials.length === 0 ? (
          <div className="testimonials-empty">No reviews in this category yet. Be the first to share your thoughts!</div>
        ) : (
          <div ref={gridRef} className="testimonials-grid">
            {filteredTestimonials.map((item) => {
              const hasInitial = item.author ? item.author.charAt(0).toUpperCase() : '?';
              const isExpanded = Boolean(expandedReviews[item.id]);
              const isLongQuote = item.quote && item.quote.length > 180;
              const displayQuote =
                isLongQuote && !isExpanded
                  ? `${item.quote.slice(0, 175)}...`
                  : item.quote;

              return (
                <div
                  key={item.id}
                  className={`testimonial-card-item ${item.is_owner && item.can_modify ? 'is-owner-active' : ''}`}
                >
                  {/* Decorative Background Quote Symbol */}
                  <div className="testimonial-bg-quote">&ldquo;</div>

                  <div>
                    {/* Top Row: Stars + Owner Badges / Controls */}
                    <div className="testimonial-card-top">
                      <div className="testimonial-stars-wrap">
                        {[...Array(item.rating || 5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            fill="var(--accent-amber)"
                            color="var(--accent-amber)"
                          />
                        ))}
                      </div>

                      {/* Owner Status Indicator & Actions */}
                      {item.is_owner ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {item.can_modify && item.time_remaining_seconds > 0 ? (
                            <>
                              <span
                                className="testimonial-badge-pill badge-owner-timer"
                                title="Time left to edit or delete your review"
                              >
                                <Clock size={11} /> {formatCountdown(item.time_remaining_seconds)}
                              </span>
                              <div className="testimonial-card-actions">
                                <button
                                  onClick={() => handleOpenEdit(item)}
                                  className="testimonial-action-icon-btn edit-btn"
                                  title="Edit Thought"
                                  aria-label="Edit review"
                                >
                                  <Edit2 size={14} />
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(item.id)}
                                  className="testimonial-action-icon-btn delete-btn"
                                  title="Delete Thought"
                                  aria-label="Delete review"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </>
                          ) : (
                            <span
                              className="testimonial-badge-pill badge-locked"
                              title="15-minute window has expired. Modification is permanently locked."
                            >
                              Locked
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="testimonial-badge-pill badge-verified">
                          <CheckCircle2 size={11} /> Verified
                        </span>
                      )}
                    </div>

                    {/* Review Quote Body */}
                    <p className="testimonial-quote-text">
                      <span className="quote-mark">&ldquo;</span>
                      {displayQuote}
                      <span className="quote-mark">&rdquo;</span>
                      {isLongQuote && (
                        <button
                          onClick={() => toggleExpandReview(item.id)}
                          className="testimonial-read-more-btn"
                        >
                          {isExpanded ? ' Show less' : ' Read full review'}
                        </button>
                      )}
                    </p>
                  </div>

                  {/* Bottom Row: Avatar & Author details */}
                  <div className="testimonial-card-bottom">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.author}
                        className="testimonial-avatar-img"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.nextSibling;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                    ) : null}

                    {/* Fallback avatar initials */}
                    <div
                      className="testimonial-avatar-initials"
                      style={{ display: item.avatar ? 'none' : 'flex' }}
                    >
                      {hasInitial}
                    </div>

                    <div className="testimonial-author-info">
                      <h4 className="testimonial-author-name">
                        {item.author}
                      </h4>
                      <div className="testimonial-author-role">
                        {item.role} {item.company ? `• ${item.company}` : ''}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Thought Add/Edit Modal */}
      <ThoughtModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          showToast(editingItem ? 'Thought updated successfully.' : 'Your thought has been added!');
          loadData();
        }}
        editItem={editingItem}
      />

      {/* Delete Confirmation Dialog */}
      {deleteConfirmId && (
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
            padding: '20px',
            background: 'rgba(7, 11, 20, 0.75)',
            backdropFilter: 'blur(8px)',
            cursor: 'default'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleteLoading) setDeleteConfirmId(null);
          }}
        >
          <div
            className="modal-card"
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '16px',
              padding: '28px 24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              textAlign: 'center',
              cursor: 'auto'
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#dc2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}
            >
              <AlertTriangle size={26} />
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Delete Your Thought?
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '24px' }}>
              Are you sure you want to delete your thought? This action will remove it permanently.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                disabled={deleteLoading}
                style={{
                  padding: '10px 20px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                disabled={deleteLoading}
                style={{
                  padding: '10px 22px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: deleteLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {deleteLoading ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
