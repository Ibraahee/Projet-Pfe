import React from 'react';
import styles from './AlertBanner.module.css';

const TYPES = {
  info:    { border: 'var(--accent)', icon: '📈' },
  warning: { border: 'var(--amber)',  icon: '⚠️' },
  success: { border: 'var(--green)',  icon: '✅' },
};

export default function AlertBanner({ type = 'info', title, text }) {
  const t = TYPES[type];
  return (
    <div className={styles.alert} style={{ borderLeftColor: t.border }}>
      <div className={styles.title}>{t.icon} {title}</div>
      <div className={styles.text}>{text}</div>
    </div>
  );
}
