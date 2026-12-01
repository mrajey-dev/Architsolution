import { X } from 'lucide-react';
import { resolveMediaUrl, getEmbedVideoUrl } from '../services/apiConfig';

export const VideoShowcaseModal = ({ isOpen, onClose, videoUrl, title, posterUrl }) => {
  if (!isOpen || !videoUrl) return null;

  const media = getEmbedVideoUrl(videoUrl);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(15, 23, 42, 0.78)',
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
          maxWidth: '920px',
          background: '#0f172a',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 22px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
            {title || 'Video Showcase'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#000' }}>
          {media.type === 'iframe' ? (
            <iframe
              src={media.src}
              title={title || 'Video Showcase'}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={media.src}
              poster={posterUrl ? resolveMediaUrl(posterUrl) : undefined}
              controls
              autoPlay
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
