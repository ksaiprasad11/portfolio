import React, { useState, useRef, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  RotateCw,
  Wind,
  Sliders,
  Sparkles,
  Layers,
  Sun,
  Moon,
} from 'lucide-react';
import { setSoundMuted, isSoundMuted } from '../utils/audio';

export default function PhysicsControls({
  activePreset,
  onSelectPreset,
  studioTheme,
  onToggleTheme,
  physicsParams,
  onChangePhysics,
  onApplyImpulse,
  onToggleFlip,
  isFlipped,
  onOpenEditor,
  isMobileView = false,
}) {
  const [muted, setMutedState] = useState(isSoundMuted());
  const [showSliders, setShowSliders] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const controlsRef = useRef(null);

  useEffect(() => {
    if (!showSliders && !showProjects) return;
    const handleOutsidePointerDown = (e) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target)) {
        setShowSliders(false);
        setShowProjects(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, [showSliders, showProjects]);

  const toggleMute = () => {
    const next = !muted;
    setMutedState(next);
    setSoundMuted(next);
  };

  const presets = [
    { id: 'speaker', label: 'About me' },
  ];

  const projectCards = [
    { id: 'vip', label: 'Return Manager' },
    { id: 'cyber', label: 'Valkey' },
    { id: 'titanium', label: 'AI Scholarship Agent' },
  ];

  return (
    <aside ref={controlsRef} className="physics-controls-bar" aria-label="Interactive Controls">
      {/* 1. Main Action Floating Pill */}
      <div className="controls-main-pill">
        {!isMobileView && (
          <>
            {/* Preset Selector */}
            <div className="pill-group presets-group">
              {presets.map((p) => (
                <button
                  key={p.id}
                  className={`preset-btn ${activePreset === p.id ? 'active' : ''}`}
                  onClick={() => onSelectPreset(p.id)}
                  title={`Switch to ${p.label}`}
                >
                  <span className="preset-name">{p.label}</span>
                </button>
              ))}
            </div>

            <div className="pill-divider" />

            {/* Projects Hover Bar (3 separate ID cards) */}
            <div
              className="projects-hover-wrap"
              onMouseEnter={() => setShowProjects(true)}
              onMouseLeave={() => setShowProjects(false)}
            >
              <button
                type="button"
                className={`pill-action-btn ${projectCards.some((c) => c.id === activePreset) ? 'active' : ''}`}
                title="Select a project ID card"
              >
                <Layers size={17} />
                <span className="btn-label">Projects</span>
              </button>

              <div
                className={`projects-hover-bar ${showProjects ? 'open' : ''}`}
                role="menu"
                aria-label="Project ID Cards"
                aria-hidden={!showProjects}
              >
                {projectCards.map((card, index) => (
                  <React.Fragment key={card.id}>
                    <button
                      type="button"
                      className={`preset-btn ${activePreset === card.id ? 'active' : ''}`}
                      onClick={() => {
                        onSelectPreset(card.id);
                        setShowProjects(false);
                      }}
                    >
                      <span className="preset-name">{card.label}</span>
                    </button>
                    {index < projectCards.length - 1 && <div className="projects-divider" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Flip 3D Card Button */}
        <button
          className={`pill-action-btn ${isFlipped ? 'active' : ''}`}
          onClick={onToggleFlip}
          title="Flip badge to see QR code, barcode, and schedule (Double-click badge also works)"
        >
          <RotateCw size={17} className={isFlipped ? 'spin-icon' : ''} />
          <span className="btn-label">{isFlipped ? 'Front' : 'Flip Back'}</span>
        </button>

        {/* Theme Switcher: Light Gallery vs Dark Studio */}
        <button
          className="pill-action-btn"
          onClick={onToggleTheme}
          title="Toggle Studio Lighting (Editorial Light vs Obsidian Dark)"
        >
          {studioTheme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        {/* Audio Mute/Unmute */}
        <button
          className={`pill-action-btn ${muted ? 'muted' : ''}`}
          onClick={toggleMute}
          title={muted ? 'Unmute Physical Sound Effects' : 'Mute Sound Effects'}
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>

        {/* Physics Sliders Toggle */}
        <button
          className={`pill-action-btn ${showSliders ? 'active' : ''}`}
          onClick={() => setShowSliders(!showSliders)}
          title="Adjust Gravity, Wind, and Ribbon Physics"
        >
          <Sliders size={17} />
        </button>
      </div>

      {/* 2. Physics Parameter Sliders Drawer */}
      <div className={`physics-drawer ${showSliders ? 'open' : ''}`} aria-hidden={!showSliders}>
        <div className="drawer-header">
          <h4>Real Physics Parameters</h4>
        </div>

        <div className="slider-row">
          <div className="slider-label">
            <span className="name">Ambient Wind</span>
            <span className="val">{(physicsParams.wind * 10).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="2.5"
            step="0.1"
            value={physicsParams.wind}
            onChange={(e) =>
              onChangePhysics({ ...physicsParams, wind: parseFloat(e.target.value) })
            }
          />
        </div>

        <div className="slider-row">
          <div className="slider-label">
            <span className="name">Gravity Pull</span>
            <span className="val">{physicsParams.gravity.toFixed(2)}g</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.2"
            step="0.05"
            value={physicsParams.gravity}
            onChange={(e) =>
              onChangePhysics({ ...physicsParams, gravity: parseFloat(e.target.value) })
            }
          />
        </div>

        <div className="slider-row">
          <div className="slider-label">
            <span className="name">Air Damping (Friction)</span>
            <span className="val">{physicsParams.damping.toFixed(3)}</span>
          </div>
          <input
            type="range"
            min="0.94"
            max="0.995"
            step="0.002"
            value={physicsParams.damping}
            onChange={(e) =>
              onChangePhysics({ ...physicsParams, damping: parseFloat(e.target.value) })
            }
          />
        </div>

        <div className="slider-row">
          <div className="slider-label">
            <span className="name">Ribbon Stiffness</span>
            <span className="val">{physicsParams.stiffness} iters</span>
          </div>
          <input
            type="range"
            min="4"
            max="24"
            step="2"
            value={physicsParams.stiffness}
            onChange={(e) =>
              onChangePhysics({ ...physicsParams, stiffness: parseInt(e.target.value, 10) })
            }
          />
        </div>
      </div>
    </aside>
  );
}
