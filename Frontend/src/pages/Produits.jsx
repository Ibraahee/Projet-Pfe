import React from 'react';
import { useTopProducts } from '../hooks/useData';
import { formatCurrency } from '../utils/helpers';
import cardStyles from '../components/ChartCard.module.css';
import styles from './Produits.module.css';

const CATS = { Électronique: '#3b82f6', Vêtements: '#8b5cf6', Alimentation: '#10b981', Autres: '#f59e0b' };

export default function Produits() {
  const { data, loading } = useTopProducts();

  return (
    <div className={'fade-in'}>
      <div className={cardStyles.card}>
        <div className={cardStyles.header}>
          <div className={cardStyles.title}>Catalogue Produits — Top performances</div>
        </div>
        <div className={styles.grid}>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={styles.productCard}>
                  <div className="skeleton" style={{ height: 80, borderRadius: 8, marginBottom: 14 }} />
                  <div className="skeleton" style={{ height: 14, marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 12, width: '60%' }} />
                </div>
              ))
            : data?.map(p => (
                <div key={p.rank} className={styles.productCard}>
                  <div className={styles.rank} style={{ background: CATS[p.category] + '22', color: CATS[p.category] }}>
                    #{p.rank}
                  </div>
                  <div className={styles.productName}>{p.name}</div>
                  <div className={styles.catBadge} style={{ color: CATS[p.category] }}>
                    {p.category}
                  </div>
                  <div className={styles.barWrap}>
                    <div className={styles.bar} style={{ width: `${p.pct}%`, background: CATS[p.category] }} />
                  </div>
                  <div className={styles.revenue}>{formatCurrency(p.revenue)}</div>
                </div>
              ))
          }
        </div>
      </div>
    </div>
  );
}
