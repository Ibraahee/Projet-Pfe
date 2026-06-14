import api from './api';

// ── Mock data (used when API not connected) ──────────────────────────────────
const MOCK_KPIS = {
  revenue:    { value: 842500, trend: +18.4, label: 'Chiffre d\'affaires', unit: 'MAD' },
  orders:     { value: 1247,   trend: +9.2,  label: 'Commandes totales',   unit: '' },
  customers:  { value: 389,    trend: +34,   label: 'Clients actifs',      unit: '' },
  avgBasket:  { value: 675,    trend: -2.1,  label: 'Panier moyen',        unit: 'MAD' },
};

const MOCK_MONTHLY = [
  { month: 'Jan', actual: 58000,  predicted: 59000, target: 60000 },
  { month: 'Fév', actual: 62000,  predicted: 64000, target: 65000 },
  { month: 'Mar', actual: 55000,  predicted: 58000, target: 60000 },
  { month: 'Avr', actual: 71000,  predicted: 69000, target: 70000 },
  { month: 'Mai', actual: 68000,  predicted: 71000, target: 72000 },
  { month: 'Jun', actual: 80000,  predicted: 82000, target: 78000 },
  { month: 'Jul', actual: null,   predicted: 84000, target: 82000 },
  { month: 'Aoû', actual: null,   predicted: 89000, target: 86000 },
  { month: 'Sep', actual: null,   predicted: 94800, target: 90000 },
];

const MOCK_PREDICTIONS = {
  model:    'ARIMA + Random Forest',
  r2:       0.91,
  rmse:     12340,
  totalQ3:  267800,
  forecasts: [
    { month: 'Juillet 2024',    predicted: 84000, low: 76000, high: 92000, actual: 80000 },
    { month: 'Août 2024',       predicted: 89000, low: 81000, high: 97000, actual: null  },
    { month: 'Septembre 2024',  predicted: 94800, low: 86000, high: 103000,actual: null  },
  ],
};

const MOCK_CATEGORIES = [
  { name: 'Électronique', value: 38, color: '#3b82f6' },
  { name: 'Vêtements',    value: 24, color: '#8b5cf6' },
  { name: 'Alimentation', value: 21, color: '#10b981' },
  { name: 'Autres',       value: 17, color: '#f59e0b' },
];

const MOCK_TRANSACTIONS = [
  { id: '#CMD-2401', client: 'Société Atlas',      amount: 12400, status: 'completed', date: '2024-06-01' },
  { id: '#CMD-2402', client: 'Maroc Tech SARL',    amount: 8750,  status: 'pending',   date: '2024-06-02' },
  { id: '#CMD-2403', client: 'Fatima Zahra B.',    amount: 3200,  status: 'completed', date: '2024-06-03' },
  { id: '#CMD-2404', client: 'Ahmed Benali',        amount: 5600,  status: 'cancelled', date: '2024-06-04' },
  { id: '#CMD-2405', client: 'InnovaTech Tanger',  amount: 21000, status: 'completed', date: '2024-06-05' },
  { id: '#CMD-2406', client: 'Sara El Idrissi',    amount: 1800,  status: 'pending',   date: '2024-06-06' },
  { id: '#CMD-2407', client: 'Al Manar SARL',      amount: 9400,  status: 'completed', date: '2024-06-07' },
  { id: '#CMD-2408', client: 'Karim Ouazzi',       amount: 2300,  status: 'completed', date: '2024-06-08' },
];

const MOCK_PRODUCTS = [
  { rank: 1, name: 'Laptop Pro 15"',   category: 'Électronique', revenue: 185000, pct: 92 },
  { rank: 2, name: 'Smartphone X12',   category: 'Électronique', revenue: 142000, pct: 71 },
  { rank: 3, name: 'Veste Premium',    category: 'Vêtements',    revenue: 98500,  pct: 49 },
  { rank: 4, name: 'Écran 4K 27"',    category: 'Électronique', revenue: 76200,  pct: 38 },
  { rank: 5, name: 'Café Premium Bio', category: 'Alimentation', revenue: 54800,  pct: 27 },
];

const MOCK_CLIENTS = [
  { id: 1, name: 'Société Atlas',     city: 'Tanger',     segment: 'Entreprise', orders: 24, revenue: 98400 },
  { id: 2, name: 'Maroc Tech SARL',  city: 'Casablanca', segment: 'PME',        orders: 18, revenue: 72100 },
  { id: 3, name: 'Fatima Zahra B.',  city: 'Rabat',      segment: 'Particulier',orders: 9,  revenue: 28800 },
  { id: 4, name: 'Ahmed Benali',     city: 'Fès',        segment: 'Particulier',orders: 6,  revenue: 16800 },
  { id: 5, name: 'InnovaTech',       city: 'Tanger',     segment: 'Entreprise', orders: 31, revenue: 134700 },
  { id: 6, name: 'Sara El Idrissi', city: 'Marrakech',  segment: 'Particulier',orders: 4,  revenue: 9200 },
];

// ── Service functions ──────────────────────────────────────────────────────────
const delay = (ms = 400) => new Promise(r => setTimeout(r, ms));

export const salesService = {
  async getKPIs() {
    try {
      const { data } = await api.get('/kpis');
      return data;
    } catch {
      await delay();
      return MOCK_KPIS;
    }
  },

  async getMonthlySales() {
    try {
      const { data } = await api.get('/sales/monthly');
      return data;
    } catch {
      await delay();
      return MOCK_MONTHLY;
    }
  },

  async getPredictions() {
    try {
      const { data } = await api.get('/predictions');
      return data;
    } catch {
      await delay();
      return MOCK_PREDICTIONS;
    }
  },

  async getCategories() {
    try {
      const { data } = await api.get('/sales/categories');
      return data;
    } catch {
      await delay();
      return MOCK_CATEGORIES;
    }
  },

  async getTransactions(page = 1, search = '') {
    try {
      const { data } = await api.get(`/transactions?page=${page}&search=${search}`);
      return data;
    } catch {
      await delay();
      const filtered = MOCK_TRANSACTIONS.filter(t =>
        t.client.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase())
      );
      return { data: filtered, total: filtered.length };
    }
  },

  async getTopProducts() {
    try {
      const { data } = await api.get('/products/top');
      return data;
    } catch {
      await delay();
      return MOCK_PRODUCTS;
    }
  },

  async getClients() {
    try {
      const { data } = await api.get('/clients');
      return data;
    } catch {
      await delay();
      return MOCK_CLIENTS;
    }
  },

  async getRegionalSales() {
    try {
      const { data } = await api.get('/sales/regional');
      return data;
    } catch {
      await delay();
      return [
        { region: 'Tanger',     value: 280000 },
        { region: 'Casablanca', value: 230000 },
        { region: 'Rabat',      value: 160000 },
        { region: 'Fès',        value: 95000  },
        { region: 'Marrakech',  value: 77500  },
      ];
    }
  },
};
