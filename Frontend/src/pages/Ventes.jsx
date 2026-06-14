import React, { useRef, useEffect } from 'react';
import { Chart, BarController, BarElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';
import { useMonthlySales, useRegionalSales } from '../hooks/useData';
import { formatCurrency } from '../utils/helpers';
import styles from './Ventes.module.css';
import cardStyles from '../components/ChartCard.module.css';

Chart.register(BarController, BarElement, LinearScale, CategoryScale, Tooltip, Legend);

function BarChart({ data, loading }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!data || loading) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: data.map(d => d.month),
        datasets: [
          { label: 'Objectif',  data: data.map(d => d.target),    backgroundColor: 'rgba(71,85,105,0.5)',  borderRadius: 4 },
          { label: 'Réalisé',   data: data.map(d => d.actual),    backgroundColor: '#3b82f6',              borderRadius: 4 },
          { label: 'Prédit',    data: data.map(d => d.predicted), backgroundColor: 'rgba(139,92,246,0.65)',borderRadius: 4 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#94a3b8', font: { family: 'DM Sans', size: 12 }, usePointStyle: true } },
          tooltip: {
            backgroundColor: '#1a2235', borderColor: '#1e3a5f', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8',
            callbacks: { label: ctx => ctx.raw !== null ? ` ${ctx.dataset.label} : ${ctx.raw?.toLocaleString('fr-MA')} MAD` : '—' },
          },
        },
        scales: {
          x: { grid: { display: false },               ticks: { color: '#94a3b8', font: { size: 11 } } },
          y: { grid: { color: 'rgba(30,58,95,0.4)' }, ticks: { color: '#94a3b8', font: { size: 11 }, callback: v => v/1000 + 'k' } },
        },
        barPercentage: 0.7, categoryPercentage: 0.85,
      },
    });
    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [data, loading]);

  return (
    <div className={cardStyles.card} style={{ marginBottom: 24 }}>
      <div className={cardStyles.header}>
        <div className={cardStyles.title}>Comparaison Mensuelle — Objectif vs Réalisé vs Prédit</div>
        <span className={cardStyles.badge}>S1 2024</span>
      </div>
      {loading ? <div className="skeleton" style={{ height: 280, borderRadius: 8 }} />
               : <div style={{ position: 'relative', height: 280 }}><canvas ref={canvasRef} /></div>}
    </div>
  );
}

export default function Ventes() {
  const monthly  = useMonthlySales();
  const regional = useRegionalSales();

  const totalActual    = monthly.data?.filter(d => d.actual).reduce((s, d) => s + d.actual, 0) ?? 0;
  const totalPredicted = monthly.data?.map(d => d.predicted).reduce((s, d) => s + (d ?? 0), 0) ?? 0;

  return (
    <div className={'fade-in'}>
      {/* Summary cards */}
      <div className={styles.summary}>
        {[
          { label: 'CA Réalisé (S1)',   value: formatCurrency(totalActual),    color: 'var(--accent)' },
          { label: 'CA Prédit (total)', value: formatCurrency(totalPredicted),  color: 'var(--purple)' },
          { label: 'Meilleur mois',     value: 'Juin 2024',                    color: 'var(--green)'  },
          { label: 'Croissance moy.',   value: '+12.8% / mois',                color: 'var(--amber)'  },
        ].map(c => (
          <div key={c.label} className={styles.summaryCard}>
            <div className={styles.summaryLabel}>{c.label}</div>
            <div className={styles.summaryValue} style={{ color: c.color }}>{c.value}</div>
          </div>
        ))}
      </div>

      <BarChart data={monthly.data} loading={monthly.loading} />

      {/* Regional */}
      <div className={cardStyles.card}>
        <div className={cardStyles.header}>
          <div className={cardStyles.title}>Ventes par Région</div>
        </div>
        {regional.loading ? <div className="skeleton" style={{ height: 180, borderRadius: 8 }} />
          : regional.data?.map(r => (
          <div key={r.region} className={styles.regionRow}>
            <span className={styles.regionName}>{r.region}</span>
            <div className={styles.regionBarWrap}>
              <div className={styles.regionBar} style={{ width: `${(r.value / 280000) * 100}%` }} />
            </div>
            <span className={styles.regionVal}>{formatCurrency(r.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
