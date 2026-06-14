import React from 'react';
import { formatCurrency } from '../utils/helpers';
import styles from './TopProducts.module.css';
import cardStyles from './ChartCard.module.css';

export default function TopProducts({ data, loading }) {
  return (
    <div className={cardStyles.card}>
      <div className={cardStyles.header}>
        <div className={cardStyles.title}>Top Produits</div>
        <span className={cardStyles.badge}>Par CA</span>
      </div>
      <div className={styles.list}>
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={styles.item}>
                <div className="skeleton" style={{ width: 28, height: 28, borderRadius: 6 }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: 12, width: '70%', marginBottom: 6 }} />
                  <div className="skeleton" style={{ height: 10, width: '40%' }} />
                </div>
              </div>
            ))
          : data?.map(p => (
              <div key={p.rank} className={styles.item}>
                <div className={styles.rank}>{p.rank}</div>
                <div className={styles.info}>
                  <div className={styles.name}>{p.name}</div>
                  <div className={styles.cat}>{p.category}</div>
                </div>
                <div className={styles.barWrap}>
                  <div className={styles.bar} style={{ width: `${p.pct}%` }} />
                </div>
                <div className={styles.value}>{formatCurrency(p.revenue)}</div>
              </div>
            ))}
      </div>
    </div>
  );
}
