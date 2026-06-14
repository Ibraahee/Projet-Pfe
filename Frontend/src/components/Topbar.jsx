import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Topbar.module.css';

const PAGE_TITLES = {
  '/dashboard':   'Tableau de Bord — Vue Générale',
  '/ventes':      'Analyse des Ventes',
  '/clients':     'Gestion des Clients',
  '/produits':    'Catalogue Produits',
  '/rapports':    'Rapports Business Intelligence',
  '/predictions': 'Prédictions ML des Ventes',
};

export default function Topbar() {
  const location = useLocation();
  const [period, setPeriod] = useState('S1 2024');

  const title = PAGE_TITLES[location.pathname] || 'Dashboard BI';

  return (
    <header className={styles.topbar}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.right}>
        <select
          className={styles.select}
          value={period}
          onChange={e => setPeriod(e.target.value)}
        >
          <option>S1 2024</option>
          <option>S2 2023</option>
          <option>Année 2023</option>
          <option>Année 2022</option>
        </select>
        <div className={styles.liveBadge}>
          <div className={styles.dot} />
          Données en direct
        </div>
        <button className={styles.refreshBtn} title="Actualiser">↺</button>
      </div>
    </header>
  );
}
