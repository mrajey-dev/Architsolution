import { useState } from 'react';
import {
  Users,
  Search,
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveMediaUrl } from '../services/apiConfig';
import { getIconComponent } from '../utils/iconMap';
import { VideoShowcaseModal } from './VideoShowcaseModal';

export const Projects = () => {
  const { content, getSection } = useSiteContent();
  const header = getSection('projects_header');
  const [activeIdx, setActiveIdx] = useState(0);
  const [prospectIdx, setProspectIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [videoModal, setVideoModal] = useState(null);

  const allProjects = content.projects || [];
  const q = searchQuery.trim().toLowerCase();

  const matchesSearch = (p) =>
    !q ||
    (p.name || '').toLowerCase().includes(q) ||
    (p.project_title || '').toLowerCase().includes(q) ||
    (p.role || '').toLowerCase().includes(q) ||
    (p.status_label || '').toLowerCase().includes(q);

  const activeList = allProjects.filter((p) => (p.group_type || 'active') === 'active' && matchesSearch(p));
  const prospectList = allProjects.filter((p) => p.group_type === 'prospect' && matchesSearch(p));

  const safeActiveList = activeList.length > 0 ? activeList : allProjects.filter((p) => (p.group_type || 'active') === 'active');
  const safeProspectList = prospectList.length > 0 ? prospectList : allProjects.filter((p) => p.group_type === 'prospect');

  const currentActive = safeActiveList[activeIdx % Math.max(safeActiveList.length, 1)] || allProjects[0];
  const nextActive = safeActiveList[(activeIdx + 1) % Math.max(safeActiveList.length, 1)] || currentActive;

  const currentProspect = safeProspectList[prospectIdx % Math.max(safeProspectList.length, 1)] || allProjects[0];
  const nextProspect = safeProspectList[(prospectIdx + 1) % Math.max(safeProspectList.length, 1)] || currentProspect;

  const summaryMetrics = Array.isArray(header.summary_metrics) && header.summary_metrics.length > 0
    ? header.summary_metrics
    : [
        { value: '100%', label: 'On-Time Product Delivery', color: '#ea580c', icon: 'TrendingUp' },
        { value: '99.99%', label: 'Enterprise Cloud Reliability', color: '#2563eb', icon: 'ShieldCheck' },
        { value: '40M+', label: 'Global API Invocations', color: '#10b981', icon: 'Globe' }
      ];

  return (
    <section
      id="projects"
      style={{
        padding: '110px 0 120px',
        position: 'relative',
        background: '#ffffff',
        overflow: 'hidden'
      }}
    >
      {/* Background Studio Glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '500px',
          background: 'radial-gradient(ellipse at center, rgba(241, 245, 249, 0.9) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '50px' }}>
          <div className="section-tag" style={{ background: 'rgba(234, 88, 12, 0.08)', color: '#ea580c', borderColor: 'rgba(234, 88, 12, 0.25)' }}>
            <Users size={14} color="#ea580c" /> {header.tag || 'Client Portfolio & Relationships'}
          </div>
          <h2 className="section-title">
            {header.title_prefix || 'Proven Results with'} <span className="gradient-text">{header.title_highlight || 'High-Growth Clients'}</span>
          </h2>
          <p className="section-subtitle">
            {header.subtitle || 'From initial CRM onboarding to enterprise deployment — see how we deliver measurable value to world-class founders.'}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* CRM PIPELINE CASE STUDIES SHOWCASE (MATCHING REFERENCE UI/UX)             */}
        {/* ========================================================================= */}
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            position: 'relative',
            minHeight: '480px',
            padding: '20px 0'
          }}
        >
          {/* Animated SVG Connecting Pipeline Path */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 960 440"
            fill="none"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 1
            }}
          >
            {/* Top horizontal dashed pipeline with orange beads */}
            <path
              d="M 230 45 L 515 45 Q 535 45, 535 65 L 535 220"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
            />
            {/* Connector into bottom right card */}
            <path
              d="M 535 220 L 535 260 Q 535 280, 555 280 L 610 280"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
            />
          </svg>

          {/* ----------------------------------------------------------------------- */}
          {/* TOP-LEFT CLIENT CARD STACK                                              */}
          {/* ----------------------------------------------------------------------- */}
          <div style={{ position: 'relative', zIndex: 10, maxWidth: '420px' }}>
            {/* Top Indicator Header: Ready to buy + Status Beads */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div
                style={{
                  background: '#ea580c',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  padding: '6px 16px',
                  borderRadius: '12px',
                  boxShadow: '0 8px 18px rgba(234, 88, 12, 0.3)',
                  letterSpacing: '-0.01em'
                }}
              >
                {currentActive.tag}
              </div>

              {/* Dotted Status Indicators */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ea580c', boxShadow: '0 0 8px rgba(234, 88, 12, 0.6)' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ea580c' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ea580c' }} />
              </div>
            </div>

            {/* Stacked Cards Container */}
            <div style={{ position: 'relative', minHeight: '190px' }}>
              {/* Background Stacked Card Preview */}
              <div
                onClick={() => setActiveIdx((prev) => (prev + 1) % Math.max(safeActiveList.length, 1))}
                style={{
                  position: 'absolute',
                  top: '40px',
                  left: '12px',
                  right: '-12px',
                  height: '135px',
                  background: '#f8fafc',
                  borderRadius: '24px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 10px 25px rgba(15, 23, 42, 0.04)',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  opacity: 0.7,
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    filter: 'grayscale(60%)',
                    background: '#e2e8f0',
                    flexShrink: 0
                  }}
                >
                  <img src={resolveMediaUrl(nextActive?.avatar)} alt={nextActive?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>{nextActive?.url}</span>
                </div>
              </div>

              {/* Foreground Active Profile Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentActive?.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setActiveIdx((prev) => (prev + 1) % Math.max(safeActiveList.length, 1))}
                  style={{
                    position: 'relative',
                    zIndex: 5,
                    background: '#ffffff',
                    borderRadius: '24px',
                    padding: '22px 24px',
                    border: '1px solid rgba(226, 232, 240, 0.9)',
                    boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                    <div
                      style={{
                        width: '68px',
                        height: '68px',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                        flexShrink: 0
                      }}
                    >
                      <img src={resolveMediaUrl(currentActive?.avatar)} alt={currentActive?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px', letterSpacing: '-0.02em' }}>
                        {currentActive?.name}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '6px' }}>
                        {currentActive?.role}
                      </p>
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                        {currentActive?.url}
                      </span>
                    </div>
                  </div>

                  {/* Impact Tag Strip */}
                  <div style={{ borderTop: '1px solid rgba(241, 245, 249, 1)', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ea580c', background: 'rgba(234, 88, 12, 0.08)', padding: '3px 8px', borderRadius: '6px' }}>
                      {currentActive?.project_title || currentActive?.projectTitle}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {currentActive?.video_url && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setVideoModal({ url: currentActive.video_url, title: currentActive.project_title || currentActive.name, poster: currentActive.image_url });
                          }}
                          style={{ fontSize: '0.72rem', fontWeight: 700, color: '#2563eb', background: 'rgba(37, 99, 235, 0.1)', padding: '3px 8px', borderRadius: '6px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Play size={11} /> Demo
                        </button>
                      )}
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Zap size={12} /> {currentActive?.metrics}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* CENTER CRM PIPELINE HUB & PROSPECTS FILTER BAR                          */}
          {/* ----------------------------------------------------------------------- */}
          <div
            style={{
              position: 'absolute',
              left: '46%',
              top: '42%',
              transform: 'translate(-50%, -50%)',
              zIndex: 15,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            {/* Center Blue CRM Badge */}
            <div
              style={{
                background: '#2563eb',
                color: '#ffffff',
                fontSize: '0.9rem',
                fontWeight: 900,
                padding: '6px 20px',
                borderRadius: '12px',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.35)',
                letterSpacing: '0.04em'
              }}
            >
              CRM
            </div>

            {/* Interactive Search / Filter Bar */}
            <div
              style={{
                background: '#f8fafc',
                borderRadius: '14px',
                border: '1px solid rgba(226, 232, 240, 0.95)',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
                width: '180px'
              }}
            >
              <Search size={15} color="#94a3b8" />
              <input
                type="text"
                placeholder="New prospects"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '0.8rem',
                  color: 'var(--text-primary)',
                  width: '100%',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* BOTTOM-RIGHT PROSPECT / CLIENT CARD STACK                               */}
          {/* ----------------------------------------------------------------------- */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '420px',
              marginLeft: 'auto',
              marginTop: '40px'
            }}
          >
            {/* Stacked Cards Container */}
            <div style={{ position: 'relative', minHeight: '190px' }}>
              {/* Background Stacked Card Preview */}
              <div
                onClick={() => setProspectIdx((prev) => (prev + 1) % Math.max(safeProspectList.length, 1))}
                style={{
                  position: 'absolute',
                  top: '40px',
                  left: '12px',
                  right: '-12px',
                  height: '135px',
                  background: '#f8fafc',
                  borderRadius: '24px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 10px 25px rgba(15, 23, 42, 0.04)',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  opacity: 0.7,
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    filter: 'grayscale(60%)',
                    background: '#e2e8f0',
                    flexShrink: 0
                  }}
                >
                  <img src={resolveMediaUrl(nextProspect?.avatar)} alt={nextProspect?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>{nextProspect?.url}</span>
                </div>
              </div>

              {/* Foreground Active Prospect Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProspect?.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setProspectIdx((prev) => (prev + 1) % Math.max(safeProspectList.length, 1))}
                  style={{
                    position: 'relative',
                    zIndex: 5,
                    background: '#ffffff',
                    borderRadius: '24px',
                    padding: '22px 24px',
                    border: '1px solid rgba(226, 232, 240, 0.9)',
                    boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                    <div
                      style={{
                        width: '68px',
                        height: '68px',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                        flexShrink: 0
                      }}
                    >
                      <img src={resolveMediaUrl(currentProspect?.avatar)} alt={currentProspect?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px', letterSpacing: '-0.02em' }}>
                        {currentProspect?.name}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '6px' }}>
                        {currentProspect?.role}
                      </p>
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                        {currentProspect?.url}
                      </span>
                    </div>
                  </div>

                  {/* Impact Tag Strip */}
                  <div style={{ borderTop: '1px solid rgba(241, 245, 249, 1)', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563eb', background: 'rgba(37, 99, 235, 0.08)', padding: '3px 8px', borderRadius: '6px' }}>
                      {currentProspect?.project_title || currentProspect?.projectTitle}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {currentProspect?.video_url && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setVideoModal({ url: currentProspect.video_url, title: currentProspect.project_title || currentProspect.name, poster: currentProspect.image_url });
                          }}
                          style={{ fontSize: '0.72rem', fontWeight: 700, color: '#2563eb', background: 'rgba(37, 99, 235, 0.1)', padding: '3px 8px', borderRadius: '6px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Play size={11} /> Demo
                        </button>
                      )}
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Zap size={12} /> {currentProspect?.metrics}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Global Impact Summary Badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginTop: '60px'
          }}
        >
          {summaryMetrics.map((metric, mIdx) => {
            const IconComp = getIconComponent(metric.icon, TrendingUp);
            return (
              <div
                key={mIdx}
                className="glass-widget"
                style={{
                  padding: '20px 24px',
                  background: '#ffffff',
                  borderRadius: '20px',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}
              >
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: `${metric.color || '#2563eb'}18`, color: metric.color || '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IconComp size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-primary)' }}>{metric.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{metric.label}</div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <VideoShowcaseModal
        isOpen={Boolean(videoModal)}
        onClose={() => setVideoModal(null)}
        videoUrl={videoModal?.url}
        title={videoModal?.title}
        posterUrl={videoModal?.poster}
      />
    </section>
  );
};

