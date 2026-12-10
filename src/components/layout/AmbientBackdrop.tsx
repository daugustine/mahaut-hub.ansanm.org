import React from 'react';

export function AmbientBackdrop({ isDark }: { isDark: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div
        className={`ansanm-dot-grid absolute inset-0 ${
          isDark ? 'text-white/15' : 'text-[#5B4BCC]/15'
        }`}
      />
      <div
        className={`blob-a absolute -top-36 -left-36 w-[55vw] h-[55vw] rounded-full blur-[90px] ${
          isDark ? 'bg-[#5B4BCC]/20' : 'bg-[#5B4BCC]/10'
        }`}
      />
      <div
        className={`blob-b absolute -bottom-40 -right-32 w-[55vw] h-[55vw] rounded-full blur-[95px] ${
          isDark ? 'bg-[#3B82F6]/15' : 'bg-[#FF8E72]/15'
        }`}
      />
    </div>
  );
}
