import React, { useState } from 'react';
import { X, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BadgeEditorModal({ isOpen, onClose, currentBadge, onSave }) {
  const [formData, setFormData] = useState({ ...currentBadge });

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave(formData);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // Ignore if confetti blocked
    }
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Customize Hanging Badge</h3>
            <p className="modal-subtitle">Personalize your credentials, lanyard, and finish</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSave} className="modal-form">
          <div className="form-grid">
            {/* Role / Access */}
            <div className="form-group">
              <label>Role / Badge Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="e.g. Speaker, VIP, Judge"
                required
              />
            </div>

            {/* Subtitle / Access Level */}
            <div className="form-group">
              <label>Access Level</label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => handleChange('subtitle', e.target.value)}
                placeholder="e.g. STAGE ACCESS, ALL AREAS"
              />
            </div>

            {/* Attendee Name */}
            <div className="form-group">
              <label>Attendee Name</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g. Sarah Jenkins"
              />
            </div>

            {/* Company / Affiliation */}
            <div className="form-group">
              <label>Company / Org</label>
              <input
                type="text"
                value={formData.company || ''}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="e.g. Neural Dynamics"
              />
            </div>

            {/* Event Name */}
            <div className="form-group full-width">
              <label>Event Headline (multi-line supported)</label>
              <textarea
                rows={2}
                value={formData.event || ''}
                onChange={(e) => handleChange('event', e.target.value)}
                placeholder="e.g. 10th International&#10;Digital Business Days 2019"
              />
            </div>

            {/* Dates */}
            <div className="form-group">
              <label>Event Dates</label>
              <input
                type="text"
                value={formData.dates || ''}
                onChange={(e) => handleChange('dates', e.target.value)}
                placeholder="e.g. 13. - 15. November"
              />
            </div>

            {/* Lanyard Strap Text */}
            <div className="form-group">
              <label>Lanyard Strap Text</label>
              <input
                type="text"
                value={formData.lanyardText || ''}
                onChange={(e) => handleChange('lanyardText', e.target.value)}
                placeholder="e.g. twnty international business days 2019."
              />
            </div>

            {/* Theme Selector */}
            <div className="form-group full-width">
              <label>Finish & Material</label>
              <div className="theme-options">
                {[
                  { id: 'obsidian', label: 'Matte Obsidian', desc: 'Sleek black (Reference style)' },
                  { id: 'holo', label: 'Holographic VIP', desc: 'Iridescent foil reflection' },
                  { id: 'cyber', label: 'Cyberpunk Neon', desc: 'Electric blue matrix accents' },
                  { id: 'titanium', label: 'Titanium Gray', desc: 'Brushed metal luxury' },
                ].map((th) => (
                  <div
                    key={th.id}
                    className={`theme-chip ${formData.theme === th.id ? 'active' : ''}`}
                    onClick={() => handleChange('theme', th.id)}
                  >
                    <div className={`chip-preview preview-${th.id}`} />
                    <div className="chip-info">
                      <span className="chip-title">{th.label}</span>
                      <span className="chip-desc">{th.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Check size={18} />
              Save Badge Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
