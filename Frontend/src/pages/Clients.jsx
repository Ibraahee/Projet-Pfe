import React, { useState } from 'react';
import { useClients } from '../hooks/useData';
import { formatCurrency } from '../utils/helpers';
import styles from './Clients.module.css';

const SEGMENTS = { Entreprise: '#3b82f6', PME: '#8b5cf6', Particulier: '#10b981' };

export default function Clients() {
  const { data, loading } = useClients();
  const [search, setSearch] = useState('');

  const filtered = data?.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  return (
    <div className={'fade-in'}>
      {/* Stats */}
      <div className={styles.stats}>
        {[
          { label: 'Total clients', value: data?.length ?? '—',   color: 'var(--accent)'  },
          { label: 'Entreprises',   value: data?.filter(c => c.segment === 'Entreprise').length ?? '—', color: 'var(--blue)'   },
          { label: 'PME',           value: data?.filter(c => c.segment === 'PME').length ?? '—',        color: 'var(--purple)' },
          { label: 'Particuliers',  value: data?.filter(c => c.segment === 'Particulier').length ?? '—',color: 'var(--green)'  },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statValue} style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.title}>Liste des Clients</div>
          <input
            className={styles.search}
            placeholder="🔍 Rechercher…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Client</th>
                <th>Ville</th>
                <th>Segment</th>
                <th>Commandes</th>
                <th>CA Total</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>{Array.from({ length: 5 }).map((__, j) => (
                    <td key={j}><div className="skeleton" style={{ height: 14, borderRadius: 4 }} /></td>
                  ))}</tr>
                ))
              ) : filtered.map(c => (
                <tr key={c.id}>
                  <td className={styles.clientName}>{c.name}</td>
                  <td style={{ color: 'var(--text2)' }}>{c.city}</td>
                  <td>
                    <span className={styles.segBadge} style={{ background: SEGMENTS[c.segment] + '22', color: SEGMENTS[c.segment] }}>
                      {c.segment}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{c.orders}</td>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{formatCurrency(c.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
