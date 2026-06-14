import React, { useRef, useEffect } from 'react';
import { Chart, DoughnutController, ArcElement, Tooltip } from 'chart.js';
import styles from './ChartCard.module.css';

Chart.register(DoughnutController, ArcElement, Tooltip);

export default function CategoryDonut({ data, loading }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!data || loading) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: data.map(d => d.name),
        datasets: [{
          data: data.map(d => d.value),
          backgroundColor: data.map(d => d.color),
          borderWidth: 0,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2235',
            borderColor: '#1e3a5f',
            borderWidth: 1,
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            callbacks: { label: ctx => ` ${ctx.label} : ${ctx.raw}%` },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [data, loading]);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Ventes par Catégorie</div>
        <span className={styles.badge}>Répartition</span>
      </div>
      {loading ? (
        <>
          <div className="skeleton" style={{ height: 200, width: 200, borderRadius: '50%', margin: '0 auto 16px' }} />
        </>
      ) : (
        <>
          <div style={{ position: 'relative', height: 200 }}>
            <canvas ref={canvasRef} />
          </div>
          <div style={{ marginTop: 14 }}>
            {data.map(d => (
              <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text2)' }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color, display: 'inline-block' }} />
                  {d.name}
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
