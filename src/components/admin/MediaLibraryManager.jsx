import { useState, useEffect, useCallback } from 'react';
import { Upload, Link as LinkIcon, Trash2, Copy, Check, Film, Image as ImageIcon, Loader2 } from 'lucide-react';
import { adminApi } from '../../services/adminService';
import { resolveMediaUrl } from '../../services/apiConfig';

export const MediaLibraryManager = () => {
  const [assets, setAssets] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [urlForm, setUrlForm] = useState({
    title: '',
    type: 'image',
    url: '',
    alt_text: ''
  });

  const loadAssets = useCallback(async () => {
    try {
      const res = await adminApi.getMedia(filter);
      setAssets(res.data || []);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const res = await adminApi.getMedia(filter);
        if (!cancelled) setAssets(res.data || []);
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
  }, [filter]);

  const handleUploadFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setFeedback({ type: '', text: '' });
    try {
      for (const file of files) {
        await adminApi.uploadMediaFile(file, file.name, file.name);
      }
      setFeedback({ type: 'success', text: `Uploaded ${files.length} file(s) successfully.` });
      await loadAssets();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddUrl = async (e) => {
    e.preventDefault();
    if (!urlForm.title || !urlForm.url) return;
    setUploading(true);
    setFeedback({ type: '', text: '' });
    try {
      await adminApi.addMediaUrl(urlForm);
      setUrlForm({ title: '', type: 'image', url: '', alt_text: '' });
      setFeedback({ type: 'success', text: 'External media URL added to library.' });
      await loadAssets();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this media asset permanently?')) return;
    try {
      await adminApi.deleteMedia(id);
      setAssets((prev) => prev.filter((a) => a.id !== id));
      setFeedback({ type: 'success', text: 'Media asset deleted.' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  const copyUrl = (id, url) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {feedback.text && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '12px',
            background: feedback.type === 'error' ? '#fef2f2' : '#ecfdf5',
            border: `1px solid ${feedback.type === 'error' ? '#fecaca' : '#a7f3d0'}`,
            color: feedback.type === 'error' ? '#dc2626' : '#047857',
            fontSize: '0.88rem',
            fontWeight: 600
          }}
        >
          {feedback.text}
        </div>
      )}

      {/* Upload + Add External URL Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
            Upload Images or Videos
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '16px' }}>
            Supports JPG, PNG, WebP, SVG, GIF, and MP4/WebM/MOV videos (up to 100MB).
          </p>
          <label
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '28px 16px',
              borderRadius: '14px',
              border: '2px dashed #93c5fd',
              background: '#f8fafc',
              color: '#1d4ed8',
              cursor: uploading ? 'wait' : 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            {uploading ? <Loader2 size={24} className="animate-spin-slow" /> : <Upload size={24} />}
            <span>{uploading ? 'Uploading files...' : 'Click to select image or video files'}</span>
            <input
              type="file"
              multiple
              accept="image/*,video/mp4,video/webm,video/ogg,video/quicktime"
              onChange={handleUploadFiles}
              style={{ display: 'none' }}
              disabled={uploading}
            />
          </label>
        </div>

        <form
          onSubmit={handleAddUrl}
          style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
            Add External Image / Video Link
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: '10px' }}>
            <input
              type="text"
              placeholder="Title (e.g. Product Demo Video)"
              value={urlForm.title}
              onChange={(e) => setUrlForm({ ...urlForm, title: e.target.value })}
              required
              style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
            />
            <select
              value={urlForm.type}
              onChange={(e) => setUrlForm({ ...urlForm, type: e.target.value })}
              style={{ padding: '10px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="URL (YouTube, Vimeo, MP4, or Image URL)"
            value={urlForm.url}
            onChange={(e) => setUrlForm({ ...urlForm, url: e.target.value })}
            required
            style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
          />
          <button
            type="submit"
            disabled={uploading}
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              background: '#0f172a',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <LinkIcon size={15} /> Save Media URL
          </button>
        </form>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'all', label: 'All Media' },
            { id: 'image', label: 'Images' },
            { id: 'video', label: 'Videos' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 600,
                background: filter === tab.id ? '#2563eb' : '#ffffff',
                color: filter === tab.id ? '#ffffff' : '#475569',
                border: '1px solid #cbd5e1',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{assets.length} asset(s)</span>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading media library...</div>
      ) : assets.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', color: '#64748b' }}>
          No media assets found. Upload files or save an external URL above.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '16px' }}>
          {assets.map((asset) => {
            const resolved = resolveMediaUrl(asset.url);
            const isDirectVideo = asset.type === 'video' && !asset.url.includes('youtube.com') && !asset.url.includes('youtu.be') && !asset.url.includes('vimeo.com');

            return (
              <div
                key={asset.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ height: '140px', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                  {asset.type === 'video' ? (
                    isDirectVideo ? (
                      <video src={resolved} controls style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ textAlign: 'center', color: '#e2e8f0', padding: '12px' }}>
                        <Film size={30} color="#38bdf8" style={{ margin: '0 auto 6px' }} />
                        <div style={{ fontSize: '0.72rem' }}>External Video Link</div>
                      </div>
                    )
                  ) : (
                    <img src={resolved} alt={asset.alt_text || asset.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}

                  <span
                    style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#ffffff',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {asset.type === 'video' ? <Film size={10} /> : <ImageIcon size={10} />}
                    {asset.type.toUpperCase()}
                  </span>
                </div>

                <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {asset.title}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', wordBreak: 'break-all', maxHeight: '34px', overflow: 'hidden' }}>
                    {asset.url}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '6px' }}>
                    <button
                      type="button"
                      onClick={() => copyUrl(asset.id, asset.url)}
                      style={{
                        flex: 1,
                        padding: '7px 10px',
                        borderRadius: '8px',
                        background: '#f1f5f9',
                        color: '#0f172a',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      {copiedId === asset.id ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                      {copiedId === asset.id ? 'Copied' : 'Copy URL'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(asset.id)}
                      style={{
                        padding: '7px 10px',
                        borderRadius: '8px',
                        background: '#fef2f2',
                        color: '#dc2626',
                        border: '1px solid #fecaca',
                        cursor: 'pointer'
                      }}
                      title="Delete asset"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
