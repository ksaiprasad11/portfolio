import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const PROJECT_ITEMS = [
  { id: 'vip', label: 'Return Manager' },
  { id: 'cyber', label: 'Valkey' },
  { id: 'titanium', label: 'AI Scholarship Agent' },
];

const ALL_ITEMS = [{ id: 'speaker', label: 'About Me' }, ...PROJECT_ITEMS];

export default function MobileMenu({ activePreset, onSelectPreset, isMobileView }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isMobileView) return null;

  const activeItem = ALL_ITEMS.find((item) => item.id === activePreset) || ALL_ITEMS[0];

  const handleSelectItem = (presetId) => {
    onSelectPreset(presetId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="mobile-top-bar">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle mobile menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="mobile-active-pill" aria-live="polite">
          {activeItem.label}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setIsOpen(false)}
          role="presentation"
        />
      )}

      {/* Mobile Menu Drawer */}
      <nav
        className={`mobile-menu-drawer ${isOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <h2>Portfolio</h2>
            <button
              type="button"
              className="mobile-menu-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <ul className="mobile-menu-list">
            <li>
              <button
                type="button"
                className={`mobile-menu-item ${
                  activePreset === 'speaker' ? 'active' : ''
                }`}
                onClick={() => handleSelectItem('speaker')}
              >
                <span>About Me</span>
              </button>
            </li>

            <li className="mobile-menu-subheading" aria-hidden="true">
              Projects
            </li>

            {PROJECT_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`mobile-menu-item ${
                    activePreset === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleSelectItem(item.id)}
                >
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
