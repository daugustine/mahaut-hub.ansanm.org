import React from 'react';

// ============================================================================
// Official CDFA (Caribbean Digital Finance Alliance) Vector Asset Component
// Uses verified official /images/cdfa-logo.svg
// ============================================================================
export function CdfaLogo({ variant = 'secondary', isDark = false, size = 30 }) {
  return (
    <div
      className={`inline-flex items-center select-none ${
        isDark ? 'px-2 py-1 rounded-lg bg-white' : ''
      }`}
    >
      <img
        src="/images/cdfa-logo.svg"
        alt="Caribbean Digital Finance Alliance (CDFA)"
        style={{ height: variant === 'main' ? Math.round(size * 1.1) : size, width: 'auto' }}
        className="object-contain"
      />
    </div>
  );
}
