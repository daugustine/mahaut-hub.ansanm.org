import React from 'react';

// ============================================================================
// Official Ansanm Brand Vector Asset Component
// Uses verified official SVG files (/images/ansanm-logo-full*.svg)
// ============================================================================
export function AnsanmLogo({ variant = 'horizontal', isDark = true, size = 36 }) {
  const src = isDark
    ? '/images/ansanm-logo-full-white-text.svg'
    : '/images/ansanm-logo-full.svg';

  if (variant === 'stacked' || variant === 'stacked-org') {
    return (
      <div className="inline-flex flex-col items-center select-none" aria-label="Ansanm.org">
        <img
          src={src}
          alt="Ansanm"
          style={{ height: Math.max(28, Math.round(size * 0.62)), width: 'auto' }}
          className="object-contain"
        />
        {variant === 'stacked-org' && (
          <span
            className={`ansanm-heading font-bold tracking-wider mt-1 ${
              isDark ? 'text-[#CBD5E1]' : 'text-[#475569]'
            }`}
            style={{ fontSize: Math.max(11, Math.round(size * 0.22)) }}
          >
            ansanm.org
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center select-none">
      <img
        src={src}
        alt="Ansanm"
        style={{ height: size, width: 'auto' }}
        className="object-contain"
      />
    </div>
  );
}
