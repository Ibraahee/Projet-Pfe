import React from 'react';
import { trendIcon, trendColor, formatCurrency, formatNumber } from '../utils/helpers';
import styles from './KPICard.module.css';

const COLORS = {
  blue:   { accent: 'var(--accent)',  bg: 'rgba(59,130,246,0.12)' },
  green:  { accent: 'var(--green)',   bg: 'rgba(16,185,129,0.12)' },
  amber:  { accent: 'var(--amber)',   bg: 'rgba(245,158,11,0.12)' },
  purple: { accent: 'var(--purple)',  bg: 'rgba(139,92,246,0.12)' },
};

export default function KPICard({ label, value, trend, unit = '', icon, color = 'blue', loading }) {
  const c = COLORS[color];

  if (loading) {
    return (
      <div className={styles.card}>
        <div className="skeleton" style={{ height: 12, width: '60%', marginBottom: 16 }} />
        <div className="skeleton" style={{ height: 32, width: '80%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 12, width: '50%' }} />
      </div>
    );
  }

  const display = unit === 'MAD' ? formatCurrency(value, 'MAD') : formatNumber(value) + (unit ? ` ${unit}` : '');

  return (
    <div className={styles.card}>
      <div className={styles.iconWrap} style={{ background: c.bg, color: c.accent }}>
        {icon}
      </div>
      <div className={styles.label}>{label}</div>
      <div className={styles.value} style={{ color: c.accent }}>{display}</div>
      {trend !== undefined && (
        <div className={styles.trend} style={{ color: trendColor(trend) }}>
          {trendIcon(trend)} {Math.abs(trend)}% vs mois précédent
        </div>
      )}
    </div>
  );
}
