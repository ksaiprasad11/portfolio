import React from 'react';
import { GraduationCap, Database, Zap } from 'lucide-react';
import laptopIcon from '../assets/laptop-icon.png';

/**
 * BadgeCard component:
 * Renders the high-fidelity badge with front/back 3D flip,
 * top punch hole cutout, dynamic specular light glare, and authentic conference layout.
 */
export default function BadgeCard({
  badge = {
    id: 'speaker',
    title: 'Speaker',
    subtitle: 'STAGE ACCESS',
    org: 'twnty.',
    event: '10th International\nDigital Business Days 2019',
    dates: '13. - 15. November',
    url: 'twnty.de',
    number: '1.',
    name: 'Sarah Jenkins',
    company: 'Neural Dynamics',
    theme: 'obsidian',
  },
  isFlipped = false,
  glare = { x: 50, y: 50, opacity: 0.15 },
  cardWidth = 270,
  cardHeight = 450,
}) {
  const isHolo = badge.theme === 'holo';
  const isCyber = badge.theme === 'cyber';
  const isTitanium = badge.theme === 'titanium';
  const isCreatorBadge = badge.layout === 'creator';
  const isHackathonBadge = badge.layout === 'hackathon';

  return (
    <div
      className={`badge-3d-wrapper ${isFlipped ? 'flipped' : ''}`}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        transformStyle: 'preserve-3d',
        position: 'relative',
        userSelect: 'none',
      }}
    >
      {/* ================= FRONT FACE ================= */}
      <div
        className={`badge-face badge-front theme-${badge.theme || 'obsidian'}`}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '18px',
          position: 'absolute',
          top: 0,
          left: 0,
          backfaceVisibility: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '24px 22px 20px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Dynamic Specular Light Glare (Only active when hovered or dragged) */}
        <div
          className="badge-specular-glare"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              glare && glare.opacity > 0
                ? `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity * 1.5}) 0%, rgba(255,255,255,${glare.opacity * 0.3}) 35%, transparent 70%)`
                : 'none',
            opacity: glare && glare.opacity > 0 ? 1 : 0,
            transition: 'opacity 0.25s ease',
            mixBlendMode: 'overlay',
            zIndex: 10,
          }}
        />

        {/* Holographic Iridescent Shimmer for Holo theme */}
        {isHolo && (
          <div
            className="holo-sheen"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(${glare.x * 2.5}deg, rgba(255,0,128,0.12), rgba(0,255,200,0.15), rgba(255,230,0,0.12), rgba(0,180,255,0.15))`,
              mixBlendMode: 'color-dodge',
              opacity: 0.8,
              zIndex: 9,
            }}
          />
        )}

        {/* 1. Punch Hole Cutout at Top Center */}
        <div
          className="badge-punch-hole"
          style={{
            position: 'absolute',
            top: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: 'rgba(0, 0, 0, 0.45)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.9), 0 1px 2px rgba(255,255,255,0.25)',
            zIndex: 14,
            border: '2px solid rgba(220, 225, 235, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Inner eyelet rim */}
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.85)',
            }}
          />
        </div>

        {isHackathonBadge ? (
          <div className="hackathon-copy">
            <div className="hackathon-header">
              <div className="hackathon-brand">
                {badge.icon === 'cap' ? (
                  <GraduationCap size={24} className="hackathon-cube-svg" aria-hidden="true" />
                ) : badge.icon === 'database' ? (
                  <Database size={22} className="hackathon-cube-svg" aria-hidden="true" />
                ) : (
                  <svg
                    className="hackathon-cube-svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 21.5V12M12 12L20 7M12 12L4 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <div className="hackathon-org">
                  {(badge.org || 'CUBE\nHACKATHON').split('\n').map((line, i) => (
                    <span key={i}>{line}</span>
                  ))}
                </div>
              </div>
              <div className="hackathon-meta">
                <span className="hackathon-duration">{badge.duration || '24h'}</span>
                <span className="hackathon-tagline">{badge.tagline || 'Build. Innovate. Ship.'}</span>
              </div>
            </div>

            <div className="hackathon-main">
              <h1 className="hackathon-title">{badge.title}</h1>
              <div className="hackathon-subtitle">{badge.subtitle}</div>
              <div className="hackathon-pill">
                <span className="hackathon-pill-star">{badge.pillIcon || '✦'}</span>
                <span>{badge.pill || 'Hackathon Project'}</span>
              </div>
            </div>

            <div className="hackathon-rule" />

            <div className="hackathon-person">
              <div className="hackathon-name">{badge.name}</div>
              <div className="hackathon-institution">
                {(badge.institution || '').split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>

            <div className="hackathon-footer">
              <div className="hackathon-footer-text">
                <div>{badge.footerTitle || 'Cube Hackathon'}</div>
                <div>{badge.footerYear || '2026'}</div>
              </div>
              <div className="hackathon-corner-glow" aria-hidden="true">
                {badge.icon === 'cap' ? (
                  <GraduationCap size={32} className="hackathon-corner-cap" />
                ) : badge.icon === 'database' ? (
                  <div className="hackathon-corner-bolt">
                    <Zap size={18} fill="currentColor" />
                  </div>
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
                      stroke="#34d399"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 21.5V12M12 12L20 7M12 12L4 7"
                      stroke="#34d399"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>
        ) : isCreatorBadge ? (
          <div className="creator-copy">
            <div className="creator-copy-header">
              <span className="creator-mark">{badge.org || '</>'}</span>
              <span className="badge-pass-id">{badge.passId || "Double Clicks for ID's Links"}</span>
            </div>
            <div className="creator-person">
              <div className="creator-name">{badge.name}</div>
              <div className="creator-course">{badge.company}</div>
            </div>
            <div className="creator-rule" />
            <div className="creator-institution-label">INSTITUTION</div>
            <div className="creator-institution">{badge.institution}</div>
            <div className="creator-specialism">
              <img
                src={laptopIcon}
                alt="Developer & AI Enthusiast"
                className="creator-specialism-icon"
              />
              <div>
                <div className="creator-role">{badge.role}</div>
                <div className="creator-skills">{badge.skills}</div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* 2. Top Header Section: Logo */}
            <div style={{ marginTop: '12px' }}>
              <div className="badge-logo-row">
                <span className="badge-logo-twnty">{badge.org || 'twnty.'}</span>
                {badge.name && <span className="badge-pass-id">ID #{Math.abs(badge.title.charCodeAt(0) * 137).toString().slice(0, 4)}</span>}
              </div>
              <div className="badge-event-block">
                {badge.event?.split('\n').map((line, idx) => <div key={idx} className="badge-event-line">{line}</div>)}
                <div className="badge-dates-line">{badge.dates || '13. - 15. November'}</div>
                <div className="badge-divider-rule" />
              </div>
            </div>
            <div className="badge-middle-section">
              {badge.name && <div className="badge-attendee-name"><span className="name-text">{badge.name}</span>{badge.company && <span className="company-text">{badge.company}</span>}</div>}
              <div className="badge-role-block"><h1 className="badge-role-title">{badge.title}</h1><div className="badge-role-subtitle">{badge.subtitle}</div></div>
            </div>
            <div className="badge-footer-row"><span className="badge-footer-url">{badge.url || 'twnty.de'}</span><span className="badge-footer-num">{badge.number || '1.'}</span></div>
          </>
        )}
      </div>

      {/* ================= BACK FACE ================= */}
      <div
        className={`badge-face badge-back theme-${badge.theme || 'obsidian'}`}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '18px',
          position: 'absolute',
          top: 0,
          left: 0,
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '24px 22px 20px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Punch Hole from back side */}
        <div
          className="badge-punch-hole"
          style={{
            position: 'absolute',
            top: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: 'rgba(0, 0, 0, 0.45)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.9), 0 1px 2px rgba(255,255,255,0.25)',
            zIndex: 14,
            border: '2px solid rgba(220, 225, 235, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.85)',
            }}
          />
        </div>

        {/* Back Header */}
        <div style={{ marginTop: '20px' }}>
          <div className="back-badge-header">
            <span className="badge-logo-twnty">{badge.org || 'twnty.'}</span>
          </div>
          <div className="back-magnetic-strip" />
        </div>

        {/* Back Middle: QR Code & Access Schedule */}
        <div className="back-middle-body">
          <div className="back-qr-box">
            {/* SVG Crisp QR Code Representation */}
            <svg width="108" height="108" viewBox="0 0 100 100" fill="none">
              <rect width="100" height="100" rx="6" fill="#ffffff" />
              {/* QR Pattern elements */}
              <rect x="10" y="10" width="26" height="26" rx="3" fill="#111" />
              <rect x="15" y="15" width="16" height="16" rx="2" fill="#fff" />
              <rect x="19" y="19" width="8" height="8" fill="#111" />

              <rect x="64" y="10" width="26" height="26" rx="3" fill="#111" />
              <rect x="69" y="15" width="16" height="16" rx="2" fill="#fff" />
              <rect x="73" y="19" width="8" height="8" fill="#111" />

              <rect x="10" y="64" width="26" height="26" rx="3" fill="#111" />
              <rect x="15" y="69" width="16" height="16" rx="2" fill="#fff" />
              <rect x="19" y="73" width="8" height="8" fill="#111" />

              {/* Data dots */}
              <circle cx="48" cy="20" r="3" fill="#111" />
              <circle cx="42" cy="30" r="3" fill="#111" />
              <circle cx="54" cy="32" r="3" fill="#111" />
              <circle cx="48" cy="50" r="4" fill="#111" />
              <circle cx="68" cy="48" r="3" fill="#111" />
              <circle cx="82" cy="54" r="3" fill="#111" />
              <circle cx="50" cy="70" r="3" fill="#111" />
              <circle cx="64" cy="74" r="3" fill="#111" />
              <circle cx="78" cy="80" r="3" fill="#111" />
              <circle cx="88" cy="70" r="3" fill="#111" />
            </svg>
            <span className="qr-scan-label">Scan to know About me</span>
          </div>

          <div className="back-info-list">
            <div className="back-info-item">
              <span className="lbl">LINKEDIN:</span>
              <a
                className="val"
                href="https://www.linkedin.com/in/k-saiprasad11"
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
              >
                www.linkedin.com/in/k-saiprasad11
              </a>
            </div>
            <div className="back-info-item">
              <span className="lbl">GITHUB:</span>
              <a
                className="val"
                href="https://github.com/ksaiprasad11"
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
              >
                https://github.com/ksaiprasad11
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
