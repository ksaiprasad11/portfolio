import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function MobileMenu({ activePreset, onSelectPreset, isMobileView }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isMobileView) return null;

  const menuItems = [
    { id: 'speaker', label: 'About Me' },
    { id: 'vip', label: 'Return Manager' },
    { id: 'cyber', label: 'Valkey Dashboard' },
    { id: 'titanium', label: 'AI Scholarship' },
  ];

  const handleSelectItem = (presetId) => {
    onSelectPreset(presetId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button (Hamburger) */}
      <button
        className="mobile-menu-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle mobile menu"
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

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
      >
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <h2>Navigation</h2>
            <button
              className="mobile-menu-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <ul className="mobile-menu-list">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`mobile-menu-item ${
                    activePreset === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleSelectItem(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
