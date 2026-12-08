import { useState, useEffect, useCallback } from 'react';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * ProjectGalleryMenu renders a compact hamburger trigger that opens on hover (desktop > 1024px)
 * or click-to-open / click-to-close (mobile <= 1024px) into a blurred glassmorphic grid
 * of project screenshots, with a lightbox and prev/next navigation.
 */
export default function ProjectGalleryMenu({ images = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null || images.length === 0 ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null || images.length === 0 ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const isDesktopHover = () =>
    typeof window !== 'undefined' && window.innerWidth > 1024;

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <>
      <div
        className={`project-gallery-wrap ${isOpen ? 'is-open' : ''}`}
        onMouseEnter={() => {
          if (isDesktopHover()) setIsOpen(true);
        }}
        onMouseLeave={() => {
          if (isDesktopHover()) setIsOpen(false);
        }}
      >
        <button
          type="button"
          className="project-gallery-trigger"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Project screenshots menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="project-gallery-panel" aria-hidden={!isOpen}>
          <div className="project-gallery-grid">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                className="project-gallery-item"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Enlarge project preview ${index + 1}`}
              >
                <img
                  src={src}
                  alt={`Project preview ${index + 1}`}
                  loading="lazy"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="project-lightbox-backdrop"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project screenshot"
        >
          <div
            className="project-lightbox-frame"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close enlarged image"
              title="Close"
            >
              <X size={18} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="project-lightbox-nav prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  title="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="project-lightbox-nav next"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  title="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <img
              src={selectedImage}
              alt={`Enlarged project preview ${selectedIndex + 1}`}
              className="project-lightbox-img"
              draggable={false}
            />
          </div>
        </div>
      )}
    </>
  );
}
