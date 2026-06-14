import React from 'react';
import PredictionPanel from '../components/PredictionPanel';
import { usePredictions } from '../hooks/useData';
import { formatCurrency } from '../utils/helpers';
import cardStyles from '../components/ChartCard.module.css';
import styles from './Predictions.module.css';

export default function Predictions() {
  const { data, loading } = usePredictions();

  return (
    <div className={'fade-in'}>
      {/* Model info */}
      <div className={styles.infoGrid}>
        {[
          { label: 'Modèle utilisé',    value: data?.model ?? '—',         color: 'var(--purple)' },
          { label: 'Précision R²',       value: data?.r2?.toFixed(2) ?? '—', color: 'var(--green)'  },
          { label: 'RMSE',               value: formatCurrency(data?.rmse),  color: 'var(--amber)'  },
          { label: 'Prévision T3 total', value: formatCurrency(data?.totalQ3),color: 'var(--accent)' },
        ].map(i => (
          <div key={i.label} className={styles.infoCard}>
            <div className={styles.infoLabel}>{i.label}</div>
            <div className={styles.infoValue} style={{ color: i.color }}>{loading ? '…' : i.value}</div>
          </div>
        ))}
      </div>

      <PredictionPanel data={data} loading={loading} />

      {/* Detail table */}
      <div className={cardStyles.card}>
        <div className={cardStyles.header}>
          <div className={cardStyles.title}>Détail des Prévisions — T3 2024</div>
        </div>
        <table className={styles.table}>
          <thead>
            <tr><th>Mois</th><th>Valeur Prédite</th><th>IC Bas (95%)</th><th>IC Haut (95%)</th><th>Valeur Réelle</th></tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i}>{Array.from({ length: 5 }).map((__, j) => (
                    <td key={j}><div className="skeleton" style={{ height: 14 }} /></td>
                  ))}</tr>
                ))
              : data?.forecasts.map(f => (
                  <tr key={f.month}>
                    <td style={{ fontWeight: 600 }}>{f.month}</td>
                    <td style={{ color: 'var(--purple)', fontWeight: 600 }}>{formatCurrency(f.predicted)}</td>
                    <td style={{ color: 'var(--text2)' }}>{formatCurrency(f.low)}</td>
                    <td style={{ color: 'var(--text2)' }}>{formatCurrency(f.high)}</td>
                    <td style={{ color: f.actual ? 'var(--blue)' : 'var(--text3)' }}>
                      {f.actual ? formatCurrency(f.actual) : 'En attente'}
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
