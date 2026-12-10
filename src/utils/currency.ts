// ============================================================================
// Fixed Currency Peg & Dual-Currency Formatting Helper
// ============================================================================
export const XCD_PEG = 2.7;

export function formatMoney(usdAmount, mode = 'DUAL', compact = false) {
  const safeUsd = Math.round(usdAmount);
  const xcdAmount = Math.round(safeUsd * XCD_PEG);

  const fmtNum = (val) => {
    if (compact && Math.abs(val) >= 1000) {
      const k = val / 1000;
      return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
    }
    return val.toLocaleString('en-US');
  };

  if (mode === 'USD') return `USD ${fmtNum(safeUsd)}`;
  if (mode === 'XCD') return `XCD ${fmtNum(xcdAmount)}`;
  return `USD ${fmtNum(safeUsd)} (XCD ${fmtNum(xcdAmount)})`;
}
