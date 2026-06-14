import React from 'react';
import KPICard from '../components/KPICard';
import SalesChart from '../components/SalesChart';
import CategoryDonut from '../components/CategoryDonut';
import PredictionPanel from '../components/PredictionPanel';
import TransactionTable from '../components/TransactionTable';
import TopProducts from '../components/TopProducts';
import AlertBanner from '../components/AlertBanner';
import {
  useKPIs, useMonthlySales, usePredictions,
  useCategories, useTransactions, useTopProducts
} from '../hooks/useData';
import styles from './Dashboard.module.css';

const ALERTS = [
  { type: 'info',    title: 'Tendance positive',   text: 'CA en hausse de +18.4% par rapport au mois précédent.' },
  { type: 'warning', title: 'Stock faible',         text: '3 produits sous le seuil critique. Réapprovisionnement recommandé.' },
  { type: 'success', title: 'Modèle ML prêt',       text: 'Prédiction ARIMA — précision R² = 0.91 pour T3 2024.' },
];

export default function Dashboard() {
  const kpis        = useKPIs();
  const monthly     = useMonthlySales();
  const predictions = usePredictions();
  const categories  = useCategories();
  const transactions= useTransactions();
  const topProducts = useTopProducts();

  const KPIs = [
    { key: 'revenue',   label: 'Chiffre d\'affaires', icon: '💰', color: 'blue',   unit: 'MAD' },
    { key: 'orders',    label: 'Commandes totales',    icon: '🛒', color: 'green',  unit: '' },
    { key: 'customers', label: 'Clients actifs',       icon: '👥', color: 'amber',  unit: '' },
    { key: 'avgBasket', label: 'Panier moyen',         icon: '📦', color: 'purple', unit: 'MAD' },
  ];

  return (
    <div className={styles.page + ' fade-in'}>

      {/* Alerts */}
      <div className={styles.alerts}>
        {ALERTS.map(a => <AlertBanner key={a.title} {...a} />)}
      </div>

      {/* KPI cards */}
      <div className={styles.sectionLabel}>Indicateurs Clés de Performance</div>
      <div className={styles.kpiGrid}>
        {KPIs.map(k => (
          <KPICard
            key={k.key}
            label={k.label}
            icon={k.icon}
            color={k.color}
            unit={k.unit}
            value={kpis.data?.[k.key]?.value}
            trend={kpis.data?.[k.key]?.trend}
            loading={kpis.loading}
          />
        ))}
      </div>

      {/* Charts row */}
      <div className={styles.chartsRow}>
        <SalesChart data={monthly.data} loading={monthly.loading} />
        <CategoryDonut data={categories.data} loading={categories.loading} />
      </div>

      {/* Prediction */}
      <PredictionPanel data={predictions.data} loading={predictions.loading} />

      {/* Bottom grid */}
      <div className={styles.bottomGrid}>
        <TransactionTable
          data={transactions.data}
          loading={transactions.loading}
          search={transactions.search}
          onSearch={transactions.setSearch}
        />
        <TopProducts data={topProducts.data} loading={topProducts.loading} />
      </div>

    </div>
  );
}
