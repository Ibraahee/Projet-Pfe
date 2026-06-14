import React from 'react';
import { statusConfig, formatCurrency, formatDate } from '../utils/helpers';
import styles from './TransactionTable.module.css';

export default function TransactionTable({ data, loading, search, onSearch }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Transactions Récentes</div>
        <input
          className={styles.search}
          placeholder="🔍 Rechercher…"
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Commande</th>
              <th>Client</th>
              <th>Date</th>
              <th>Montant</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 5 }).map((__, j) => (
                    <td key={j}><div className="skeleton" style={{ height: 14, borderRadius: 4 }} /></td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr><td colSpan={5} className={styles.empty}>Aucun résultat trouvé.</td></tr>
            ) : (
              data.map(t => {
                const s = statusConfig[t.status];
                return (
                  <tr key={t.id}>
                    <td className={styles.orderId}>{t.id}</td>
                    <td>{t.client}</td>
                    <td className={styles.date}>{formatDate(t.date)}</td>
                    <td className={styles.amount}>{formatCurrency(t.amount)}</td>
                    <td>
                      <span className={styles.badge} style={{ color: s.color, background: s.bg }}>
                        {s.label}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
