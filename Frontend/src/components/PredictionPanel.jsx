import React, { useRef, useEffect } from 'react';
import { Chart, BarController, BarElement, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip } from 'chart.js';
import { formatCurrency } from '../utils/helpers';
import styles from './PredictionPanel.module.css';
import cardStyles from './ChartCard.module.css';

Chart.register(BarController, BarElement, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip);

export default function PredictionPanel({ data, loading }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!data || loading) return;
    if (chartRef.current) chartRef.current.destroy();

    const labels    = data.forecasts.map(f => f.month);
    const predicted = data.forecasts.map(f => f.predicted);
    const actual    = data.forecasts.map(f => f.actual);
    const low       = data.forecasts.map(f => f.low);
    const high      = data.forecasts.map(f => f.high);

    chartRef.current = new Chart(canvasRef.current, {
      data: {
        labels,
        datasets: [
          {
            type: 'bar',
            label: 'Réel',
            data: actual,
            backgroundColor: 'rgba(59,130,246,0.8)',
            borderRadius: 6,
          },
          {
            type: 'bar',
            label: 'Prédit',
            data: predicted,
            backgroundColor: 'rgba(139,92,246,0.7)',
            borderRadius: 6,
          },
          {
            type: 'line',
            label: 'IC Bas',
            data: low,
            borderColor: 'rgba(139,92,246,0.5)',
            borderWidth: 1.5,
            borderDash: [4, 3],
            pointRadius: 3,
            fill: false,
          },
          {
            type: 'line',
            label: 'IC Haut',
            data: high,
            borderColor: 'rgba(139,92,246,0.5)',
            borderWidth: 1.5,
            borderDash: [4, 3],
            pointRadius: 3,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2235',
            borderColor: '#1e3a5f',
            borderWidth: 1,
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            callbacks: {
              label: ctx => ctx.raw !== null ? ` ${ctx.dataset.label} : ${ctx.raw.toLocaleString('fr-MA')} MAD` : ` ${ctx.dataset.label} : —`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
          y: {
            grid: { color: 'rgba(30,58,95,0.4)' },
            ticks: { color: '#94a3b8', font: { size: 11 }, callback: v => (v / 1000) + 'k MAD' },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [data, loading]);

  return (
    <div className={`${cardStyles.card} ${styles.panel}`}>
      <div className={cardStyles.header}>
        <div>
          <div className={cardStyles.title}>🤖 Modèle de Prédiction des Ventes — {data?.model}</div>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
            Prévisions T3 2024 (Juillet–Septembre) — données API Python Flask
          </p>
        </div>
        <span className={styles.mlBadge}>ML Prêt</span>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: 180, borderRadius: 8 }} />
      ) : (
        <div style={{ position: 'relative', height: 180, marginBottom: 16 }}>
          <canvas ref={canvasRef} />
        </div>
      )}

      <div className={styles.metrics}>
        {[
          { label: 'Précision R²',      value: data?.r2,      color: 'var(--green)',  format: v => v?.toFixed(2) },
          { label: 'RMSE',              value: data?.rmse,    color: 'var(--amber)',  format: v => formatCurrency(v, 'MAD') },
          { label: 'Prévision T3 total',value: data?.totalQ3, color: 'var(--accent)', format: v => formatCurrency(v, 'MAD') },
        ].map(m => (
          <div key={m.label} className={styles.metric}>
            <div className={styles.metricLabel}>{m.label}</div>
            <div className={styles.metricValue} style={{ color: m.color }}>
              {loading ? '—' : m.format(m.value)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
