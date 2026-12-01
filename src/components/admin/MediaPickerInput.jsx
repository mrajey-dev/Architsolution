import { useState } from 'react';
import { Upload, FolderOpen, X, Film, Image as ImageIcon, Loader2 } from 'lucide-react';
import { adminApi } from '../../services/adminService';
import { resolveMediaUrl } from '../../services/apiConfig';

const detectUrlType = (url) => {
  if (!url) return 'image';
  const lower = url.toLowerCase();
  if (
    lower.includes('youtube.com') ||
    lower.includes('youtu.be') ||
    lower.includes('vimeo.com') ||
    /\.(mp4|webm|mov|ogg)(\?.*)?$/.test(lower)
  ) {
    return 'video';
  }
  return 'image';
};

export const MediaPickerInput = ({
  label,
  value,
  onChange,
  mediaType = 'image',
  onMediaDetected,
  placeholder = 'https://... or /logo.png'
}) => {
  const [uploading, setUploading] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [assets, setAssets] = useState([]);
  const [loadingLib, setLoadingLib] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await adminApi.uploadMediaFile(file, file.name);
      if (res?.data?.url) {
        onChange(res.data.url);
        if (res.data.type && onMediaDetected) {
          onMediaDetected(res.data.type);
        }
      }
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const openLibrary = async () => {
    setLibraryOpen(true);
    setLoadingLib(true);
    try {
      const res = await adminApi.getMedia(mediaType === 'any' ? 'all' : mediaType);
      setAssets(res.data || []);
    } catch (err) {
      setError(err.message || 'Could not load media library');
    } finally {
      setLoadingLib(false);
    }
  };

  const resolved = resolveMediaUrl(value);
  const effectivePreviewType = mediaType === 'any' ? detectUrlType(value) : mediaType;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {label && (
        <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155' }}>
          {label}
        </label>
      )}

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={value || ''}
          onChange={(e) => {
            const nextVal = e.target.value;
            onChange(nextVal);
            if (mediaType === 'any' && onMediaDetected && nextVal.trim()) {
              onMediaDetected(detectUrlType(nextVal));
            }
          }}
          placeholder={placeholder}
          style={{
            flex: '1 1 220px',
            padding: '10px 12px',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            background: '#ffffff',
            fontSize: '0.88rem',
            color: '#0f172a',
            outline: 'none'
          }}
        />

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 14px',
            borderRadius: '10px',
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#1d4ed8',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: uploading ? 'wait' : 'pointer'
          }}
        >
          {uploading ? <Loader2 size={14} className="animate-spin-slow" /> : <Upload size={14} />}
          {uploading ? 'Uploading...' : 'Upload'}
          <input
            type="file"
            accept={
              mediaType === 'video'
                ? 'video/mp4,video/webm,video/ogg,video/quicktime'
                : mediaType === 'any'
                  ? 'image/*,video/mp4,video/webm,video/ogg,video/quicktime'
                  : 'image/*'
            }
            onChange={handleFileUpload}
            style={{ display: 'none' }}
            disabled={uploading}
          />
        </label>

        <button
          type="button"
          onClick={openLibrary}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 14px',
            borderRadius: '10px',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            color: '#334155',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <FolderOpen size={14} /> Library
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            title="Clear"
            style={{
              padding: '9px 10px',
              borderRadius: '10px',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              cursor: 'pointer'
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {error && <span style={{ fontSize: '0.78rem', color: '#dc2626' }}>{error}</span>}

      {resolved && effectivePreviewType === 'image' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '2px' }}>
          <img
            src={resolved}
            alt="Preview"
            style={{
              width: '72px',
              height: '46px',
              objectFit: 'cover',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              background: '#f8fafc'
            }}
          />
          <span style={{ fontSize: '0.75rem', color: '#64748b', wordBreak: 'break-all' }}>{value}</span>
        </div>
      )}

      {resolved && effectivePreviewType === 'video' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#0d9488' }}>
          <Film size={14} /> Video linked: <span style={{ color: '#475569', wordBreak: 'break-all' }}>{value}</span>
        </div>
      )}

      {libraryOpen && (
        <div
          onClick={() => setLibraryOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 4000,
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
              maxWidth: '720px',
              maxHeight: '80vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 25px 50px rgba(15, 23, 42, 0.25)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>
                Select {mediaType === 'video' ? 'Video' : mediaType === 'any' ? 'Image or Video' : 'Image'} from Media Library
              </h4>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                style={{ padding: '6px', borderRadius: '8px', background: '#f1f5f9', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            {loadingLib ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading media...</div>
            ) : assets.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                No {mediaType}s in Media Library yet. Use Upload above or add them in the Media Library tab.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
                {assets.map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange(asset.url);
                      if (asset.type && onMediaDetected) {
                        onMediaDetected(asset.type);
                      }
                      setLibraryOpen(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '8px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                      cursor: 'pointer'
                    }}
                  >
                    <div
                      style={{
                        height: '90px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        background: '#0f172a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '8px'
                      }}
                    >
                      {asset.type === 'video' ? (
                        <Film size={28} color="#38bdf8" />
                      ) : (
                        <img
                          src={resolveMediaUrl(asset.url)}
                          alt={asset.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      )}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {asset.title}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {asset.type === 'video' ? <Film size={10} /> : <ImageIcon size={10} />} {asset.source_type}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
