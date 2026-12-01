import { useRef, useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Sparkles, Film, Image as ImageIcon, ExternalLink, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveMediaUrl, getEmbedVideoUrl } from '../services/apiConfig';
import { VideoShowcaseModal } from './VideoShowcaseModal';

const getYoutubeThumb = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
};

export const MediaFeedStrip = () => {
  const { content, getSection } = useSiteContent();
  const header = getSection('media_posts_header');
  const posts = content.mediaPosts || [];

  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [autoScrollOn, setAutoScrollOn] = useState(true);
  const [videoModal, setVideoModal] = useState(null);
  const [imageModal, setImageModal] = useState(null);

  const shouldAutoScroll = header.auto_scroll !== false && autoScrollOn && !isPaused && !videoModal && !imageModal;

  useEffect(() => {
    if (!shouldAutoScroll || posts.length <= 1) return;
    const container = trackRef.current;
    if (!container) return;

    let animId;
    const step = () => {
      if (container.scrollWidth > container.clientWidth) {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 2) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += 0.75;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [shouldAutoScroll, posts.length]);

  if (header.enabled === false || posts.length === 0) {
    return null;
  }

  const scrollByAmount = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * 380,
      behavior: 'smooth'
    });
  };

  const handleCardClick = (post) => {
    if (post.media_type === 'video') {
      setVideoModal({
        url: post.media_url,
        title: post.title || 'Featured Video',
        poster: post.thumbnail_url
      });
    } else {
      setImageModal({
        url: resolveMediaUrl(post.media_url),
        title: post.title,
        description: post.description,
        link_url: post.link_url
      });
    }
  };

  return (
    <section
      id="media-feed"
      style={{
        padding: '84px 0 70px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f8fafd 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '34px'
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div
              className="section-tag"
              style={{
                background: 'rgba(13, 148, 136, 0.08)',
                color: '#0d9488',
                borderColor: 'rgba(13, 148, 136, 0.25)',
                marginBottom: '12px'
              }}
            >
              <Sparkles size={14} color="#0d9488" /> {header.tag || 'Latest Highlights & Reels'}
            </div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '10px' }}>
              {header.title_prefix || 'Featured Posts &'}{' '}
              <span className="gradient-text">{header.title_highlight || 'Product Reels'}</span>
            </h2>
            {header.subtitle && (
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {header.subtitle}
              </p>
            )}
          </div>

          {/* Scroll Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {header.auto_scroll !== false && posts.length > 1 && (
              <button
                type="button"
                onClick={() => setAutoScrollOn((prev) => !prev)}
                title={autoScrollOn ? 'Pause auto-scroll' : 'Resume auto-scroll'}
                style={{
                  height: '40px',
                  padding: '0 14px',
                  borderRadius: '999px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {autoScrollOn ? <Pause size={14} /> : <Play size={14} />}
                {autoScrollOn ? 'Auto' : 'Paused'}
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll left"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll right"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="media-feed-track"
          style={{
            display: 'flex',
            gap: '22px',
            overflowX: 'auto',
            paddingBottom: '14px',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(148, 163, 184, 0.5) transparent'
          }}
        >
          {posts.map((post, idx) => {
            const isVideo = post.media_type === 'video';
            const embedInfo = isVideo ? getEmbedVideoUrl(post.media_url) : null;
            const thumb = post.thumbnail_url
              ? resolveMediaUrl(post.thumbnail_url)
              : isVideo
                ? getYoutubeThumb(post.media_url)
                : resolveMediaUrl(post.media_url);

            return (
              <article
                key={post.id || idx}
                onClick={() => handleCardClick(post)}
                className="interactive-card"
                style={{
                  flex: '0 0 340px',
                  maxWidth: '86vw',
                  background: '#ffffff',
                  borderRadius: '22px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 14px 34px -10px rgba(15, 23, 42, 0.08)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                }}
              >
                {/* Media Preview Box */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '210px',
                    background: '#0f172a',
                    overflow: 'hidden'
                  }}
                >
                  {isVideo && embedInfo?.type === 'video' ? (
                    <video
                      src={embedInfo.src}
                      poster={thumb || undefined}
                      muted
                      loop
                      playsInline
                      autoPlay
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : thumb ? (
                    <img
                      src={thumb}
                      alt={post.title || 'Post media'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg, #1e293b 0%, #312e81 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Film size={38} color="#38bdf8" />
                    </div>
                  )}

                  {/* Top Badges */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      right: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pointerEvents: 'none'
                    }}
                  >
                    {post.badge ? (
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(15, 23, 42, 0.78)',
                          backdropFilter: 'blur(8px)',
                          color: '#ffffff',
                          fontSize: '0.72rem',
                          fontWeight: 700
                        }}
                      >
                        {post.badge}
                      </span>
                    ) : (
                      <span />
                    )}

                    <span
                      style={{
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: isVideo ? 'rgba(37, 99, 235, 0.9)' : 'rgba(15, 23, 42, 0.72)',
                        color: '#ffffff',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {isVideo ? <Film size={11} /> : <ImageIcon size={11} />}
                      {isVideo ? 'VIDEO' : 'POST'}
                    </span>
                  </div>

                  {/* Center Play Icon for Video */}
                  {isVideo && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '54px',
                        height: '54px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.92)',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)'
                      }}
                    >
                      <Play size={22} fill="#2563eb" style={{ marginLeft: '2px' }} />
                    </div>
                  )}
                </div>

                {/* Card Copy */}
                <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  {post.title && (
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.3, margin: 0 }}>
                      {post.title}
                    </h3>
                  )}
                  {post.description && (
                    <p
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {post.description}
                    </p>
                  )}

                  {post.link_url && (
                    <a
                      href={post.link_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        marginTop: 'auto',
                        paddingTop: '8px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: '#2563eb',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      View Link <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      <VideoShowcaseModal
        isOpen={Boolean(videoModal)}
        onClose={() => setVideoModal(null)}
        videoUrl={videoModal?.url}
        title={videoModal?.title}
        posterUrl={videoModal?.poster}
      />

      {/* Image Lightbox Modal */}
      {imageModal && (
        <div
          onClick={() => setImageModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(10px)',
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
              maxWidth: '860px',
              background: '#ffffff',
              borderRadius: '22px',
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.45)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                {imageModal.title || 'Post Preview'}
              </h3>
              <button
                type="button"
                onClick={() => setImageModal(null)}
                style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#f1f5f9', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ background: '#0f172a', maxHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src={imageModal.url} alt={imageModal.title || 'Post'} style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }} />
            </div>
            {(imageModal.description || imageModal.link_url) && (
              <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, flex: 1 }}>{imageModal.description}</p>
                {imageModal.link_url && (
                  <a href={imageModal.link_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
                    Open Link <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
