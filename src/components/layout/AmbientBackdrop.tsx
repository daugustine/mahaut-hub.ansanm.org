import React from 'react';

export function AmbientBackdrop({ isDark }: { isDark: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div
        className={`ansanm-dot-grid absolute inset-0 ${
          isDark ? 'text-white/[0.06]' : 'text-[#5B4BCC]/[0.05]'
        }`}
      />
      <div
        className={`blob-a absolute -top-40 -left-40 w-[50vw] h-[50vw] rounded-full blur-[110px] ${
          isDark ? 'bg-[#5B4BCC]/16' : 'bg-[#5B4BCC]/[0.05]'
        }`}
      />
      <div
        className={`blob-b absolute -bottom-44 -right-36 w-[50vw] h-[50vw] rounded-full blur-[115px] ${
          isDark ? 'bg-[#3B82F6]/12' : 'bg-[#FF8E72]/[0.06]'
        }`}
      />
    </div>
  );
}
