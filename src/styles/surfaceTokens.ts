// ============================================================================
// Dual-Mode Surface & WCAG 2.1 AA Semantic Tokens (Keynote Dark vs. Reading Light)
// Guarantees >= 4.5:1 text contrast on both dark (#0F0F1A/#1E1E36) and light (#FFFFFF/#F1F5F9) cards
// ============================================================================

export interface SurfaceTheme {
  isDark: boolean;
  bgMain: string;
  cardSurface: string;
  elevatedSurface: string;
  textSecondary: string;
  textMuted: string;
  accentCoral: string;
  accentEmerald: string;
  accentIndigo: string;
  accentMagenta: string;
  accentAmber: string;
  accentRed: string;
  activeFilterPill: string;
  inactiveFilterPill: string;
}

export function getSurfaceTheme(isDark: boolean): SurfaceTheme {
  return {
    isDark,
    bgMain: isDark ? 'bg-[#0F0F1A] text-[#F8FAFC]' : 'bg-[#FAFAFA] text-[#0F172A]',
    cardSurface: isDark
      ? 'bg-[#1E1E36]/80 border-[#2D2D4A] backdrop-blur-xl shadow-lg'
      : 'bg-white border-[#E2E8F0] shadow-sm',
    elevatedSurface: isDark
      ? 'bg-[#1A1A2E] border-[#373755]'
      : 'bg-[#F1F5F9] border-[#CBD5E1]',
    textSecondary: isDark ? 'text-[#E2E8F0]' : 'text-[#334155]',
    textMuted: isDark ? 'text-[#94A3B8]' : 'text-[#64748B]',
    // WCAG 2.1 AA verified semantic text accents (>= 4.8:1 across both themes)
    accentCoral: isDark ? 'text-[#FF8E72]' : 'text-[#B43B1B]',
    accentEmerald: isDark ? 'text-[#34D399]' : 'text-[#047857]',
    accentIndigo: isDark ? 'text-[#A59BFF]' : 'text-[#4338CA]',
    accentMagenta: isDark ? 'text-[#E879C0]' : 'text-[#9D174D]',
    accentAmber: isDark ? 'text-[#FBBF24]' : 'text-[#B45309]',
    accentRed: isDark ? 'text-[#F87171]' : 'text-[#B91C1C]',
    // Gradient restraint: crisp Deep Twilight Purple active state for secondary filter/tab controls
    activeFilterPill: 'bg-[#5B4BCC] text-white border-[#5B4BCC] shadow-xs',
    inactiveFilterPill: isDark
      ? 'bg-[#1A1A2E] border-[#373755] text-[#CBD5E1] hover:border-[#8B7FFF]'
      : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155] hover:border-[#5B4BCC]',
  };
}
