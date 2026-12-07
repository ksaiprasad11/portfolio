import React from 'react';

/**
 * TopRail:
 * Renders an extruded brushed aluminum suspension rail at the ceiling/top of the screen,
 * with steel anchor brackets, sliding strap clamps, and ambient spotlight cones.
 */
export default function TopRail({ anchors = [200] }) {
  return (
    <div className="top-rail-container">
      {/* Ambient ceiling soft spotlight glow */}
      <div className="ceiling-spotlight-glow" />

      {/* Main Aluminum Bar */}
      <div className="aluminum-rail">
        <div className="rail-sheen" />
        <div className="rail-groove" />
      </div>

      {/* Mounting Brackets at each strap anchor */}
      {anchors.map((x, idx) => (
        <div
          key={idx}
          className="rail-anchor-bracket"
          style={{
            left: `${x}px`,
            transform: 'translateX(-50%)',
          }}
        >
          {/* Steel clamp collar */}
          <div className="bracket-collar">
            <div className="bracket-bolt left" />
            <div className="bracket-bolt right" />
          </div>
          {/* Suspension ring / loop */}
          <div className="bracket-loop" />
        </div>
      ))}
    </div>
  );
}
