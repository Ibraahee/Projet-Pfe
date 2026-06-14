// ── Format currency ──────────────────────────────────────────────────────────
export const formatCurrency = (value, currency = 'MAD') => {
  if (value === null || value === undefined) return '—';
  return new Intl.NumberFormat('fr-MA', { maximumFractionDigits: 0 }).format(value) + ' ' + currency;
};

// ── Format number ─────────────────────────────────────────────────────────────
export const formatNumber = (value) => {
  if (value === null || value === undefined) return '—';
  return new Intl.NumberFormat('fr-MA').format(value);
};

// ── Format date ───────────────────────────────────────────────────────────────
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
};

// ── Trend arrow ───────────────────────────────────────────────────────────────
export const trendIcon = (value) => (value >= 0 ? '▲' : '▼');
export const trendColor = (value) => (value >= 0 ? 'var(--green)' : 'var(--red)');

// ── Status label ──────────────────────────────────────────────────────────────
export const statusConfig = {
  completed: { label: 'Complété',   color: 'var(--green)',  bg: 'rgba(16,185,129,0.15)' },
  pending:   { label: 'En attente', color: 'var(--amber)',  bg: 'rgba(245,158,11,0.15)' },
  cancelled: { label: 'Annulé',     color: 'var(--red)',    bg: 'rgba(239,68,68,0.15)'  },
};

// ── Clamp ─────────────────────────────────────────────────────────────────────
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

// ── Chart defaults (Chart.js) ────────────────────────────────────────────────
export const chartDefaults = {
  color: '#94a3b8',
  gridColor: 'rgba(30,58,95,0.4)',
  fontFamily: 'DM Sans',
};
