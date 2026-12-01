import { useState } from 'react';
import { Play, Film } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveMediaUrl, getEmbedVideoUrl } from '../services/apiConfig';
import { VideoShowcaseModal } from './VideoShowcaseModal';

export const MediaShowcase = () => {
  const { getSection } = useSiteContent();
  const showcase = getSection('media_showcase');
  const [modalOpen, setModalOpen] = useState(false);

  if (!showcase?.enabled && !showcase?.featured_video_url) {
    return null;
  }

  const videoUrl = showcase.featured_video_url;
  const posterUrl = resolveMediaUrl(showcase.featured_poster_url || '/laptop-3d.jpg');
  const embedInfo = videoUrl ? getEmbedVideoUrl(videoUrl) : null;

  return (
    <section
      id="video-showcase"
      style={{
        padding: '90px 0',
        background: 'linear-gradient(180deg, #ffffff 0%, #f4f7fc 100%)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: '44px' }}>
          <div className="section-tag">
            <Film size={14} color="var(--accent-mint)" /> {showcase.tag || 'Product Walkthroughs'}
          </div>
          <h2 className="section-title">
            {showcase.title_prefix || 'See Our Solutions'}{' '}
            <span className="gradient-text">{showcase.title_highlight || 'In Action'}</span>
          </h2>
          {showcase.subtitle && <p className="section-subtitle">{showcase.subtitle}</p>}
        </div>

        <div
          className="glass-card"
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '24px',
            background: '#ffffff',
            borderRadius: '28px',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 24px 50px -12px rgba(15, 23, 42, 0.12)'
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: '20px',
              overflow: 'hidden',
              background: '#0f172a'
            }}
          >
            {embedInfo?.type === 'video' ? (
              <video
                src={embedInfo.src}
                poster={posterUrl || undefined}
                controls
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <>
                {posterUrl && (
                  <img
                    src={posterUrl}
                    alt={showcase.featured_video_title || 'Video Showcase'}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.78 }}
                  />
                )}
                {videoUrl && (
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-label="Play showcase video"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '78px',
                      height: '78px',
                      borderRadius: '50%',
                      background: 'var(--gradient-primary)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 16px 36px rgba(3, 188, 201, 0.45)',
                      cursor: 'pointer'
                    }}
                  >
                    <Play size={30} fill="#ffffff" style={{ marginLeft: '4px' }} />
                  </button>
                )}
              </>
            )}
          </div>

          {(showcase.featured_video_title || showcase.featured_video_description) && (
            <div style={{ paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {showcase.featured_video_title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {showcase.featured_video_description}
                </p>
              </div>
              {videoUrl && (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn btn-primary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  <Play size={15} /> Fullscreen Demo
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <VideoShowcaseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        videoUrl={videoUrl}
        title={showcase.featured_video_title}
        posterUrl={posterUrl}
      />
    </section>
  );
};
