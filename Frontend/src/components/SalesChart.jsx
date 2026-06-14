import React, { useRef, useEffect } from 'react';
import {
  Chart, LineController, LineElement, PointElement, LinearScale,
  CategoryScale, Filler, Tooltip, Legend
} from 'chart.js';
import styles from './ChartCard.module.css';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip, Legend);

const MONTHS = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];

export default function SalesChart({ data, loading }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!data || loading) return;
    if (chartRef.current) { chartRef.current.destroy(); }

    const actual    = data.map(d => d.actual);
    const predicted = data.map(d => d.predicted);
    const target    = data.map(d => d.target);
    const labels    = data.map(d => d.month);

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Ventes réelles',
            data: actual,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.1)',
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#3b82f6',
            fill: true,
            spanGaps: false,
          },
          {
            label: 'Prédiction ML',
            data: predicted,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139,92,246,0.06)',
            borderWidth: 2.5,
            borderDash: [6, 3],
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#8b5cf6',
            fill: false,
            spanGaps: false,
          },
          {
            label: 'Objectif',
            data: target,
            borderColor: 'rgba(245,158,11,0.5)',
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderDash: [3, 3],
            tension: 0.4,
            pointRadius: 2,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: '#94a3b8', font: { family: 'DM Sans', size: 12 }, boxWidth: 14, usePointStyle: true },
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#1a2235',
            borderColor: '#1e3a5f',
            borderWidth: 1,
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            callbacks: {
              label: ctx => {
                if (ctx.raw === null) return ` ${ctx.dataset.label} : —`;
                return ` ${ctx.dataset.label} : ${ctx.raw.toLocaleString('fr-MA')} MAD`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(30,58,95,0.4)' },
            ticks: { color: '#94a3b8', font: { size: 11 } },
          },
          y: {
            grid: { color: 'rgba(30,58,95,0.4)' },
            ticks: {
              color: '#94a3b8',
              font: { size: 11 },
              callback: v => (v / 1000).toFixed(0) + 'k MAD',
            },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [data, loading]);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Évolution des Ventes & Prédictions ARIMA</div>
        <span className={styles.badge}>Jan – Sep 2024</span>
      </div>
      {loading ? (
        <div className="skeleton" style={{ height: 260, borderRadius: 8 }} />
      ) : (
        <div style={{ position: 'relative', height: 260 }}>
          <canvas ref={canvasRef} />
        </div>
      )}
    </div>
  );
}
