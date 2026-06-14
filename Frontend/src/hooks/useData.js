import { useState, useEffect, useCallback } from 'react';
import { salesService } from '../services/salesService';

// ── Generic fetch hook ────────────────────────────────────────────────────────
export function useFetch(fetchFn, deps = []) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message || 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { load(); }, [load]);

  return { data, loading, error, refetch: load };
}

// ── KPIs ──────────────────────────────────────────────────────────────────────
export function useKPIs() {
  return useFetch(() => salesService.getKPIs());
}

// ── Monthly sales ─────────────────────────────────────────────────────────────
export function useMonthlySales() {
  return useFetch(() => salesService.getMonthlySales());
}

// ── Predictions ───────────────────────────────────────────────────────────────
export function usePredictions() {
  return useFetch(() => salesService.getPredictions());
}

// ── Top products ──────────────────────────────────────────────────────────────
export function useTopProducts() {
  return useFetch(() => salesService.getTopProducts());
}

// ── Transactions with search ──────────────────────────────────────────────────
export function useTransactions() {
  const [search, setSearch]   = useState('');
  const [result, setResult]   = useState({ data: [], total: 0 });
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await salesService.getTransactions(1, search);
      setResult(res);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  return { ...result, loading, search, setSearch, refetch: load };
}

// ── Categories ────────────────────────────────────────────────────────────────
export function useCategories() {
  return useFetch(() => salesService.getCategories());
}

// ── Clients ───────────────────────────────────────────────────────────────────
export function useClients() {
  return useFetch(() => salesService.getClients());
}

// ── Regional sales ────────────────────────────────────────────────────────────
export function useRegionalSales() {
  return useFetch(() => salesService.getRegionalSales());
}
