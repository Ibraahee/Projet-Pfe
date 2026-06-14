import React from 'react';
import { useKPIs, useRegionalSales } from '../hooks/useData';
import { formatCurrency } from '../utils/helpers';
import cardStyles from '../components/ChartCard.module.css';
import styles from './Rapports.module.css';

export default function Rapports() {
  const kpis     = useKPIs();
  const regional = useRegionalSales();

  const reports = [
    { title: 'Rapport Mensuel — Juin 2024',   type: 'PDF',   date: '01/07/2024', status: 'Disponible' },
    { title: 'Rapport Trimestriel — Q2 2024', type: 'Excel', date: '30/06/2024', status: 'Disponible' },
    { title: 'Analyse Clients S1 2024',        type: 'PDF',   date: '28/06/2024', status: 'Disponible' },
    { title: 'Prévisions T3 2024 (ML)',        type: 'PDF',   date: '25/06/2024', status: 'Disponible' },
  ];

  return (
    <div className={'fade-in'}>
      {/* KPI summary */}
      <div className={styles.kpiRow}>
        {[
          { label: 'CA Total S1',      value: formatCurrency(394000), color: 'var(--accent)' },
          { label: 'Croissance YoY',   value: '+22.3%',               color: 'var(--green)'  },
          { label: 'Taux satisfaction',value: '87%',                  color: 'var(--purple)' },
          { label: 'Taux conversion',  value: '31.2%',                color: 'var(--amber)'  },
        ].map(k => (
          <div key={k.label} className={styles.kpiCard}>
            <div className={styles.kpiLabel}>{k.label}</div>
            <div className={styles.kpiValue} style={{ color: k.color }}>{kpis.loading ? '…' : k.value}</div>
          </div>
        ))}
      </div>

      {/* Rapports disponibles */}
      <div className={`${cardStyles.card}`} style={{ marginBottom: 24 }}>
        <div className={cardStyles.header}>
          <div className={cardStyles.title}>Rapports Disponibles</div>
          <button className={styles.exportBtn}>⬇ Exporter tout</button>
        </div>
        <div className={styles.reportList}>
          {reports.map(r => (
            <div key={r.title} className={styles.reportItem}>
              <span className={styles.reportIcon}>{r.type === 'PDF' ? '📄' : '📊'}</span>
              <div className={styles.reportInfo}>
                <div className={styles.reportTitle}>{r.title}</div>
                <div className={styles.reportMeta}>{r.type} — Généré le {r.date}</div>
              </div>
              <span className={styles.statusBadge}>{r.status}</span>
              <button className={styles.downloadBtn}>⬇</button>
            </div>
          ))}
        </div>
      </div>

      {/* Synthèse régionale */}
      <div className={cardStyles.card}>
        <div className={cardStyles.header}>
          <div className={cardStyles.title}>Synthèse Régionale</div>
        </div>
        <div className={styles.regionTable}>
          <table className={styles.table}>
            <thead>
              <tr><th>Région</th><th>CA</th><th>Part du total</th><th>Évolution</th></tr>
            </thead>
            <tbody>
              {regional.loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}>{[1,2,3,4].map(j => <td key={j}><div className="skeleton" style={{ height: 14 }} /></td>)}</tr>
                  ))
                : regional.data?.map((r, i) => {
                    const total = regional.data.reduce((s, x) => s + x.value, 0);
                    const pct   = ((r.value / total) * 100).toFixed(1);
                    const evolutions = ['+14.2%', '+8.7%', '+21.4%', '-3.1%', '+6.8%'];
                    const evoColors  = ['var(--green)', 'var(--green)', 'var(--green)', 'var(--red)', 'var(--green)'];
                    return (
                      <tr key={r.region}>
                        <td style={{ fontWeight: 600 }}>{r.region}</td>
                        <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{formatCurrency(r.value)}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ flex: 1, height: 4, background: 'var(--surface3)', borderRadius: 2 }}>
                              <div style={{ height: 4, borderRadius: 2, width: `${pct}%`, background: 'var(--accent)' }} />
                            </div>
                            <span style={{ fontSize: 12, minWidth: 35 }}>{pct}%</span>
                          </div>
                        </td>
                        <td style={{ color: evoColors[i], fontWeight: 600 }}>{evolutions[i]}</td>
                      </tr>
                    );
                  })
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
