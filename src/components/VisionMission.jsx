import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Target,
  Sparkles,
  TrendingUp,
  Cpu,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  HeartHandshake
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { getIconComponent } from '../utils/iconMap';

export const VisionMission = () => {
  const { getSection } = useSiteContent();
  const vm = getSection('vision_mission');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'vision' | 'mission'

  const defaultPillars = [
    {
      icon: 'Cpu',
      title: 'Intelligent Innovation',
      desc: 'Developing smart, automated, and future-ready systems tailored to modern demands.',
      color: '#2563eb'
    },
    {
      icon: 'ShieldCheck',
      title: 'Reliability & Quality',
      desc: 'Delivering bank-grade stability and resilient architecture you can count on 24/7.',
      color: '#10b981'
    },
    {
      icon: 'Zap',
      title: 'Operational Simplicity',
      desc: 'Eliminating workflow friction with intuitive, user-friendly digital tools.',
      color: '#f59e0b'
    },
    {
      icon: 'TrendingUp',
      title: 'Scalable Growth',
      desc: 'Architectures engineered to expand smoothly as your customer base and operations scale.',
      color: '#0584ba'
    }
  ];

  const pillars = Array.isArray(vm.pillars) && vm.pillars.length > 0 ? vm.pillars : defaultPillars;
  const visionPoints = Array.isArray(vm.vision_points) && vm.vision_points.length > 0
    ? vm.vision_points
    : [
        { label: 'Trusted Partnership', desc: 'Long-term strategic collaboration focused on mutual success' },
        { label: 'Intelligent Digital Solutions', desc: 'Harnessing modern architecture & intelligent automation' },
        { label: 'Scalable Growth', desc: 'Systems designed to expand seamlessly as your operations multiply' }
      ];
  const missionPoints = Array.isArray(vm.mission_points) && vm.mission_points.length > 0
    ? vm.mission_points
    : [
        { label: 'Reliable & Customized Tech', desc: 'Engineered precisely to solve exact operational pain points' },
        { label: 'Operational Efficiency', desc: 'Simplifying complex workflows to unlock team productivity' },
        { label: 'Customer-Focused Service', desc: 'High quality, transparent communication, and dedicated care' }
      ];

  return (
    <section
      id="vision-mission"
      style={{
        padding: '110px 0 100px',
        position: 'relative',
        background: 'linear-gradient(180deg, #edf3f8 0%, #f8fafd 45%, #ffffff 100%)',
        overflow: 'hidden'
      }}
    >
      {/* Background Ambient Glows */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(248, 250, 253, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(248, 250, 253, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '40px' }}>
          <div
            className="section-tag"
            style={{
              background: 'rgba(37, 99, 235, 0.08)',
              color: '#2563eb',
              borderColor: 'rgba(37, 99, 235, 0.25)'
            }}
          >
            <Target size={14} color="#2563eb" /> {vm.tag || 'Our Purpose & Direction'}
          </div>
          <h2 className="section-title">
            {vm.title_prefix || 'Guided by Vision, Driven by'} <span className="gradient-text">{vm.title_highlight || 'Our Mission'}</span>
          </h2>
          <p className="section-subtitle">
            {vm.subtitle || 'Our strategic compass and relentless commitment to building high-impact technology solutions that empower enterprises worldwide.'}
          </p>

          {/* Interactive View Toggle */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.9)',
              padding: '6px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(226, 232, 240, 0.9)',
              boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)',
              marginTop: '28px'
            }}
          >
            {[
              { id: 'all', label: 'All Perspectives' },
              { id: 'vision', label: 'Our Vision' },
              { id: 'mission', label: 'Our Mission' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
                  background: activeTab === tab.id ? 'var(--color-royal-blue)' : 'transparent',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: activeTab === tab.id ? '0 4px 12px rgba(37, 99, 235, 0.25)' : 'none'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dual Cards Showcase Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              activeTab === 'all'
                ? 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))'
                : '1fr',
            maxWidth: activeTab === 'all' ? '1180px' : '820px',
            margin: '0 auto',
            gap: '32px',
            alignItems: 'stretch'
          }}
        >
          {/* ============================================================== */}
          {/* VISION CARD                                                    */}
          {/* ============================================================== */}
          <AnimatePresence mode="popLayout">
            {(activeTab === 'all' || activeTab === 'vision') && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                style={{
                  position: 'relative',
                  background: 'linear-gradient(145deg, #ffffff 0%, #f7faff 100%)',
                  borderRadius: '32px',
                  padding: '44px 38px',
                  border: '1px solid rgba(200, 215, 235, 0.85)',
                  boxShadow: '0 24px 50px -12px rgba(37, 99, 235, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden'
                }}
              >
                {/* Decorative Top Accent Gradient Bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '6px',
                    background: 'linear-gradient(90deg, #2563eb 0%, #06b6d4 100%)'
                  }}
                />

                {/* Ambient Watermark Icon */}
                <div
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    opacity: 0.05,
                    pointerEvents: 'none'
                  }}
                >
                  <Compass size={170} color="#2563eb" />
                </div>

                <div>
                  {/* Top Badge & Icon Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '28px'
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(6, 182, 212, 0.18) 100%)',
                        border: '1px solid rgba(37, 99, 235, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563eb',
                        boxShadow: '0 8px 20px rgba(37, 99, 235, 0.15)'
                      }}
                    >
                      <Compass size={32} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#2563eb',
                        background: 'rgba(37, 99, 235, 0.08)',
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid rgba(37, 99, 235, 0.2)'
                      }}
                    >
                      {vm.vision_badge || 'Long-Term Horizon'}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div style={{ marginBottom: '22px' }}>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: '#2563eb',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '4px'
                      }}
                    >
                      {vm.vision_kicker || 'Strategic Vision'}
                    </div>
                    <h3
                      style={{
                        fontSize: '2rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2
                      }}
                    >
                      {vm.vision_title_line1 || 'Shaping a Smarter'} <br />
                      <span
                        style={{
                          background: 'linear-gradient(135deg, #2563eb 0%, #0284c7 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent'
                        }}
                      >
                        {vm.vision_title_highlight || 'Digital Future'}
                      </span>
                    </h3>
                  </div>

                  {/* The Main Vision Statement Box */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.85)',
                      backdropFilter: 'blur(16px)',
                      borderRadius: '20px',
                      padding: '24px 26px',
                      border: '1px solid rgba(219, 234, 254, 0.9)',
                      boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.06)',
                      marginBottom: '28px',
                      position: 'relative'
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: '-12px',
                        left: '22px',
                        background: '#2563eb',
                        color: '#ffffff',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '2px 10px',
                        borderRadius: '6px',
                        letterSpacing: '0.06em'
                      }}
                    >
                      VISION
                    </div>

                    <p
                      style={{
                        fontSize: '1.05rem',
                        lineHeight: 1.75,
                        color: '#1e293b',
                        fontWeight: 500,
                        fontStyle: 'normal'
                      }}
                    >
                      &ldquo;{vm.vision_statement || 'To become a trusted technology partner for businesses by delivering innovative, intelligent, and scalable digital solutions that simplify operations, drive growth, and shape a smarter digital future.'}&rdquo;
                    </p>
                  </div>

                  {/* Bullet Pillars */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                    {visionPoints.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px'
                        }}
                      >
                        <div
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            background: 'rgba(37, 99, 235, 0.12)',
                            color: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px'
                          }}
                        >
                          <CheckCircle2 size={14} />
                        </div>
                        <div>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {item.label}:{' '}
                          </span>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            {item.desc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Micro-Badge */}
                <div
                  style={{
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(226, 232, 240, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={16} color="#2563eb" />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>
                      {vm.vision_footer_badge || '100% Future-Ready Engineering'}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: '#64748b'
                    }}
                  >
                    {vm.vision_footer_code || 'HORIZON 2030+'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* MISSION CARD                                                   */}
          {/* ============================================================== */}
          <AnimatePresence mode="popLayout">
            {(activeTab === 'all' || activeTab === 'mission') && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                style={{
                  position: 'relative',
                  background: 'linear-gradient(145deg, #ffffff 0%, #f6fcf9 100%)',
                  borderRadius: '32px',
                  padding: '44px 38px',
                  border: '1px solid rgba(187, 247, 208, 0.85)',
                  boxShadow: '0 24px 50px -12px rgba(16, 185, 129, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden'
                }}
              >
                {/* Decorative Top Accent Gradient Bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '6px',
                    background: 'linear-gradient(90deg, #10b981 0%, #059669 50%, #03bcc9 100%)'
                  }}
                />

                {/* Ambient Watermark Icon */}
                <div
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    opacity: 0.05,
                    pointerEvents: 'none'
                  }}
                >
                  <Target size={170} color="#10b981" />
                </div>

                <div>
                  {/* Top Badge & Icon Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '28px'
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14) 0%, rgba(3, 188, 201, 0.18) 100%)',
                        border: '1px solid rgba(16, 185, 129, 0.28)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#059669',
                        boxShadow: '0 8px 20px rgba(16, 185, 129, 0.15)'
                      }}
                    >
                      <Target size={32} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#059669',
                        background: 'rgba(16, 185, 129, 0.08)',
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid rgba(16, 185, 129, 0.2)'
                      }}
                    >
                      {vm.mission_badge || 'Daily Execution'}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div style={{ marginBottom: '22px' }}>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: '#059669',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '4px'
                      }}
                    >
                      {vm.mission_kicker || 'Action & Purpose'}
                    </div>
                    <h3
                      style={{
                        fontSize: '2rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2
                      }}
                    >
                      {vm.mission_title_line1 || 'Empowering Real-World'} <br />
                      <span
                        style={{
                          background: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent'
                        }}
                      >
                        {vm.mission_title_highlight || 'Business Success'}
                      </span>
                    </h3>
                  </div>

                  {/* The Main Mission Statement Box */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.85)',
                      backdropFilter: 'blur(16px)',
                      borderRadius: '20px',
                      padding: '24px 26px',
                      border: '1px solid rgba(187, 247, 208, 0.9)',
                      boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.06)',
                      marginBottom: '28px',
                      position: 'relative'
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: '-12px',
                        left: '22px',
                        background: '#059669',
                        color: '#ffffff',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '2px 10px',
                        borderRadius: '6px',
                        letterSpacing: '0.06em'
                      }}
                    >
                      MISSION
                    </div>

                    <p
                      style={{
                        fontSize: '1.05rem',
                        lineHeight: 1.75,
                        color: '#1e293b',
                        fontWeight: 500,
                        fontStyle: 'normal'
                      }}
                    >
                      &ldquo;{vm.mission_statement || 'Our mission is to empower businesses with reliable, user-friendly, and customized technology solutions that solve real-world challenges and improve operational efficiency. Through innovation, quality, and customer-focused service, we aim to simplify business processes and help organizations grow in an increasingly digital world.'}&rdquo;
                    </p>
                  </div>

                  {/* Bullet Pillars */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                    {missionPoints.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px'
                        }}
                      >
                        <div
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            background: 'rgba(16, 185, 129, 0.12)',
                            color: '#059669',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px'
                          }}
                        >
                          <CheckCircle2 size={14} />
                        </div>
                        <div>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {item.label}:{' '}
                          </span>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            {item.desc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Micro-Badge */}
                <div
                  style={{
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(226, 232, 240, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HeartHandshake size={16} color="#059669" />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>
                      {vm.mission_footer_badge || 'Client-Centric Dedication'}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: '#64748b'
                    }}
                  >
                    {vm.mission_footer_code || 'OPERATIONAL EXCELLENCE'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ============================================================== */}
        {/* FOUR STRATEGIC FOUNDATIONS BAR                                */}
        {/* ============================================================== */}
        <div
          style={{
            marginTop: '56px',
            background: '#ffffff',
            borderRadius: '28px',
            padding: '36px 32px',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.06)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '28px',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--color-royal-blue)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                {vm.foundations_kicker || 'Core Foundations'}
              </span>
              <h4
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginTop: '4px'
                }}
              >
                {vm.foundations_title || 'How We Turn Vision & Mission Into Tangible Results'}
              </h4>
            </div>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.875rem',
                fontWeight: 700,
                color: 'var(--color-royal-blue)',
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(37, 99, 235, 0.08)',
                transition: 'all 0.2s ease'
              }}
            >
              {vm.foundations_cta_text || 'Collaborate With Us'} <ArrowRight size={15} />
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '24px'
            }}
          >
            {pillars.map((item, idx) => {
              const IconComp = typeof item.icon === 'string' ? getIconComponent(item.icon, Cpu) : (item.icon || Cpu);
              return (
                <div
                  key={idx}
                  style={{
                    padding: '22px',
                    borderRadius: '20px',
                    background: 'var(--bg-primary)',
                    border: '1px solid rgba(226, 232, 240, 0.75)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 24px -8px rgba(15, 23, 42, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: `${item.color}15`,
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '14px'
                    }}
                  >
                    <IconComp size={20} />
                  </div>
                  <h5
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: '6px'
                    }}
                  >
                    {item.title}
                  </h5>
                  <p
                    style={{
                      fontSize: '0.825rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
