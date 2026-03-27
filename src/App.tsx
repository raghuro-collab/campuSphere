import { useEffect, useState } from 'react';
import {
  Wallet, Heart, BookOpen, ShoppingBag, Plus, Trash2,
  Star, MapPin, Bookmark, ExternalLink, X, Check, Bot,
  Brain, Wind, Phone, Sun, Sparkles, Feather, Leaf, BookHeart,
  Headphones, Timer, TrendingUp, AlertCircle, CheckCircle2, Play, Pause, RotateCcw, AlertTriangle,
  Clock
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  note: string;
  date: string;
}

interface MoodEntry {
  date: string;
  mood: string;
  note: string;
}

interface BikeListings {
  id: number;
  name: string;
  type: 'buy' | 'rent';
  price: number;
  period: string;
  dealer: string;
  distance: string;
  rating: number;
  brand: string;
  tags: string[];
  mileage: string;
  image: string;
  engine?: string;
  weight?: string;
  fuelTank?: string;
  transmission?: string;
}

type ActivePage = 'home' | 'dashboard' | 'tracker' | 'wellness' | 'academic' | 'marketplace';

// ─── Seed data ────────────────────────────────────────────────────────────────
const SEED_MOODS: MoodEntry[] = [
  { date: '2026-03-17', mood: 'happy', note: 'Weekend vibes, relaxed.' },
  { date: '2026-03-16', mood: 'calm', note: 'Caught up on readings, feeling peaceful.' },
  { date: '2026-03-15', mood: 'stressed', note: 'Too many deadlines piling up.' },
  { date: '2026-03-14', mood: 'anxious', note: 'Presentation tomorrow, nervous.' },
  { date: '2026-03-13', mood: 'sad', note: 'Missing home a bit today.' },
  { date: '2026-03-12', mood: 'neutral', note: 'Regular day, nothing special.' },
  { date: '2026-03-11', mood: 'happy', note: 'Great session with friends.' },
  { date: '2026-03-10', mood: 'calm', note: 'Finished assignments early.' },
];

const SEED_TRANSACTIONS: Transaction[] = [
  { id: 1, type: 'income',  amount: 15000, category: 'Scholarship', note: 'Monthly scholarship', date: '2026-03-01' },
  { id: 2, type: 'income',  amount: 3000,  category: 'Part-time',   note: 'Tuition work',        date: '2026-03-03' },
  { id: 3, type: 'expense', amount: 1800,  category: 'Food',        note: 'Mess fee March',      date: '2026-03-05' },
  { id: 4, type: 'expense', amount: 450,   category: 'Transport',   note: 'Auto to city',        date: '2026-03-07' },
  { id: 5, type: 'expense', amount: 600,   category: 'Stationery',  note: 'Notebooks + pen',     date: '2026-03-09' },
  { id: 6, type: 'expense', amount: 299,   category: 'Subscription',note: 'Spotify',             date: '2026-03-10' },
];

const CATEGORIES_EXPENSE = ['Food', 'Transport', 'Stationery', 'Subscription', 'Rent', 'Entertainment', 'Medical', 'Other'];
const CATEGORIES_INCOME  = ['Scholarship', 'Part-time', 'Family', 'Freelance', 'Other'];

const MOODS = [
  { key: 'happy',   emoji: '😊', label: 'Happy',    color: '#86EFAC', desc: 'Joyful, positive energy' },
  { key: 'neutral', emoji: '😐', label: 'Neutral',  color: '#A78BFA', desc: 'Balanced, steady' },
  { key: 'sad',     emoji: '😔', label: 'Sad',      color: '#93C5FD', desc: 'Feeling low or down' },
  { key: 'anxious', emoji: '😰', label: 'Anxious',  color: '#FED7AA', desc: 'Nervous, worried' },
  { key: 'stressed', emoji: '😡', label: 'Stressed', color: '#F87171', desc: 'Overwhelmed, tense' },
  { key: 'calm',    emoji: '😌', label: 'Calm',     color: '#34D399', desc: 'Peaceful, relaxed' },
];

const OPPORTUNITIES = [
  { title: 'Summer Analyst Internship', org: 'Goldman Sachs', deadline: 'Mar 28, 2026', type: 'Paid', tags: ['Finance', 'Remote'], link: '#' },
  { title: 'Google Summer of Code 2026', org: 'Google', deadline: 'Apr 3, 2026', type: 'Remote', tags: ['Open Source', 'Tech'], link: '#' },
  { title: 'UX Research Fellowship', org: 'Microsoft Research', deadline: 'Apr 15, 2026', type: 'Paid', tags: ['Design', 'Research'], link: '#' },
  { title: 'Campus Startup Accelerator', org: 'IIT Delhi', deadline: 'Apr 20, 2026', type: 'Funded', tags: ['Startup', 'Equity'], link: '#' },
];

const BIKE_LISTINGS: BikeListings[] = [
  // === BIKES FOR BUY ===
  {
    id: 1,
    name: 'Jawa Bobber 42',
    type: 'buy',
    price: 195307,
    period: '',
    dealer: 'Jawa Yezdi Showroom',
    distance: '2.3 km',
    rating: 4.8,
    brand: 'Jawa',
    tags: ['Bobber', 'Classic', 'Cruiser'],
    mileage: '30 kmpl',
    engine: '334cc',
    weight: '185 kg',
    fuelTank: '12.5L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike01.jpg',
  },
  {
    id: 2,
    name: 'Jawa Perak',
    type: 'buy',
    price: 201939,
    period: '',
    dealer: 'Jawa Yezdi Showroom',
    distance: '2.3 km',
    rating: 4.7,
    brand: 'Jawa',
    tags: ['Bobber', 'Cafe Racer', 'Classic'],
    mileage: '30 kmpl',
    engine: '334cc',
    weight: '185 kg',
    fuelTank: '13.2L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike02.jpg',
  },
  {
    id: 3,
    name: 'Continental GT 650',
    type: 'buy',
    price: 348000,
    period: '',
    dealer: 'RE Experience',
    distance: '3.5 km',
    rating: 4.9,
    brand: 'Royal Enfield',
    tags: ['Cafe Racer', 'Performance', 'Classic'],
    mileage: '25 kmpl',
    engine: '648cc',
    weight: '211 kg',
    fuelTank: '12.5L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike03.jpg',
  },
  {
    id: 4,
    name: 'Royal Enfield Himalayan 450',
    type: 'buy',
    price: 305932,
    period: '',
    dealer: 'RE Experience',
    distance: '3.5 km',
    rating: 4.8,
    brand: 'Royal Enfield',
    tags: ['Adventure', 'Touring', 'Off-Road'],
    mileage: '29 kmpl',
    engine: '451.65cc',
    weight: '196 kg',
    fuelTank: '17L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike04.jpg',
  },
  {
    id: 5,
    name: 'TVS Apache RR 310',
    type: 'buy',
    price: 259548,
    period: '',
    dealer: 'TVS Performance',
    distance: '1.8 km',
    rating: 4.7,
    brand: 'TVS',
    tags: ['Sports', 'Track', 'Performance'],
    mileage: '34.7 kmpl',
    engine: '312.2cc',
    weight: '174 kg',
    fuelTank: '11L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike05.jpg',
  },
  {
    id: 6,
    name: 'TVS Apache RTR 160',
    type: 'buy',
    price: 116491,
    period: '',
    dealer: 'TVS Showroom',
    distance: '1.8 km',
    rating: 4.6,
    brand: 'TVS',
    tags: ['Sports', 'Naked', 'Entry Level'],
    mileage: '41.4 kmpl',
    engine: '159.7cc',
    weight: '145 kg',
    fuelTank: '12L',
    transmission: '5-Speed Manual',
    image: '/bikes/bike06.jpg',
  },
  {
    id: 7,
    name: 'Bajaj Pulsar RS200',
    type: 'buy',
    price: 172850,
    period: '',
    dealer: 'Pulsar World',
    distance: '2.5 km',
    rating: 4.5,
    brand: 'Bajaj',
    tags: ['Sports', 'Fairing', 'Performance'],
    mileage: '35 kmpl',
    engine: '199.5cc',
    weight: '179 kg',
    fuelTank: '13L',
    transmission: '6-Speed Manual',
    image: '/bikes/bike07.jpg',
  },
  
  // === BIKES FOR RENT ===
  {
    id: 8,
    name: 'Honda Activa 6G',
    type: 'rent',
    price: 350,
    period: '/day',
    dealer: 'City Scooter Rentals',
    distance: '0.8 km',
    rating: 4.6,
    brand: 'Honda',
    tags: ['Scooter', 'Commuter', 'Automatic'],
    mileage: '50 kmpl',
    engine: '109.51cc',
    weight: '107 kg',
    fuelTank: '5.3L',
    transmission: 'Automatic',
    image: '/bikes/rent01.jpg',
  },
  {
    id: 9,
    name: 'Royal Enfield Classic 350',
    type: 'rent',
    price: 1200,
    period: '/day',
    dealer: 'Heritage Bike Rentals',
    distance: '1.5 km',
    rating: 4.8,
    brand: 'Royal Enfield',
    tags: ['Classic', 'Touring', 'Cruiser'],
    mileage: '35 kmpl',
    engine: '349cc',
    weight: '195 kg',
    fuelTank: '13L',
    transmission: '5-Speed Manual',
    image: '/bikes/rent02.jpg',
  },
  {
    id: 10,
    name: 'KTM Duke 200',
    type: 'rent',
    price: 1500,
    period: '/day',
    dealer: 'Adrenaline Rentals',
    distance: '2.1 km',
    rating: 4.7,
    brand: 'KTM',
    tags: ['Naked', 'Sports', 'Performance'],
    mileage: '35 kmpl',
    engine: '199.5cc',
    weight: '159 kg',
    fuelTank: '13.4L',
    transmission: '6-Speed Manual',
    image: '/bikes/rent03.jpg',
  },
  {
    id: 11,
    name: 'Bajaj Avenger 220',
    type: 'rent',
    price: 1000,
    period: '/day',
    dealer: 'Cruise & Ride Co.',
    distance: '1.2 km',
    rating: 4.5,
    brand: 'Bajaj',
    tags: ['Cruiser', 'Touring', 'Comfort'],
    mileage: '40 kmpl',
    engine: '220cc',
    weight: '155 kg',
    fuelTank: '14L',
    transmission: '5-Speed Manual',
    image: '/bikes/rent04.jpg',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
const today = () => new Date().toISOString().split('T')[0];

function pct(value: number, total: number) {
  if (!total) return 0;
  return Math.min(100, Math.round((value / total) * 100));
}

function progressColor(p: number) {
  if (p >= 100) return '#f87171';
  if (p >= 80)  return '#fb923c';
  return '#34d399';
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent: string }) {
  return (
    <div className="glass-card p-5 flex flex-col gap-1">
      <div className="section-label">{label}</div>
      <div className="text-2xl font-semibold tabular-nums" style={{ color: accent }}>{value}</div>
      {sub && <div className="text-xs text-white/40">{sub}</div>}
    </div>
  );
}

// ─── EXPENSE TRACKER PAGE ─────────────────────────────────────────────────────
interface SavingsGoal {
  id: number;
  name: string;
  emoji: string;
  target: number;
  saved: number;
  color: string;
}

const INITIAL_GOALS: SavingsGoal[] = [
  { id: 1, name: 'New Bike', emoji: '🚲', target: 45000, saved: 18500, color: '#86EFAC' },
  { id: 2, name: 'Guitar', emoji: '🎸', target: 8000, saved: 5200, color: '#A78BFA' },
  { id: 3, name: 'Laptop Fund', emoji: '💻', target: 50000, saved: 22000, color: '#93C5FD' },
];

function ExpenseTracker() {
  const [transactions, setTransactions] = useState<Transaction[]>(SEED_TRANSACTIONS);
  const [budget, setBudget] = useState(12000);
  const [editBudget, setEditBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState('12000');
  const [txType, setTxType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [toast, setToast] = useState('');
  const activeCategories = txType === 'income' ? CATEGORIES_INCOME : CATEGORIES_EXPENSE;

  // Savings Goals
  const [goals, setGoals] = useState<SavingsGoal[]>(INITIAL_GOALS);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [newGoalEmoji, setNewGoalEmoji] = useState('🎯');
  const [savingGoalId, setSavingGoalId] = useState<number | null>(null);
  const [savingAmount, setSavingAmount] = useState('');

  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance      = totalIncome - totalExpense;
  const dayOfMonth   = new Date().getDate() || 12;
  const dailyAvg     = Math.round(totalExpense / dayOfMonth);
  const projection   = dailyAvg * 30;
  const budgetPct    = pct(totalExpense, budget);
  const budgetColor  = progressColor(budgetPct);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  function addTransaction() {
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt <= 0) { setError('Enter a valid positive amount.'); return; }
    if (!category) { setError('Please select a category.'); return; }
    setError('');
    const t: Transaction = { id: Date.now(), type: txType, amount: amt, category, note, date: today() };
    setTransactions(prev => [t, ...prev]);
    setAmount(''); setCategory(''); setNote('');
    showToast(`${txType === 'income' ? 'Income' : 'Expense'} of ${inr(amt)} logged!`);
  }

  function removeTransaction(id: number) {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast('Transaction removed.');
  }

  function saveBudget() {
    const b = parseFloat(budgetInput);
    if (!isNaN(b) && b > 0) setBudget(b);
    setEditBudget(false);
  }

  const filteredTxs = filterType === 'all' ? transactions : transactions.filter(t => t.type === filterType);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="section-label">Finance</div>
          <h1 className="text-4xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>
            Expense Tracker
          </h1>
          <p className="text-sm text-white/55 mt-3 max-w-2xl leading-relaxed">
            Track your income and expenses. Set a monthly budget and stay on top of your spending.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Balance" value={inr(balance)} sub="Available" accent="#86EFAC" />
        <StatCard label="Income" value={inr(totalIncome)} sub="This month" accent="#34D399" />
        <StatCard label="Spent" value={inr(totalExpense)} sub={`${budgetPct}% of budget`} accent={budgetColor} />
        <StatCard label="Daily Avg" value={inr(dailyAvg)} sub={`Projected: ${inr(projection)}`} accent="#A78BFA" />
      </div>

      {/* Add transaction */}
      <div className="glass-card p-6 space-y-5">
        <div className="section-label">Add Transaction</div>
        
        {/* Type selector */}
        <div className="flex gap-3">
          <button
            onClick={() => { setTxType('expense'); setCategory(''); }}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
              txType === 'expense' 
                ? 'bg-rose-500/20 border border-rose-400/40 text-rose-200' 
                : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
            }`}
          >
            Expense
          </button>
          <button
            onClick={() => { setTxType('income'); setCategory(''); }}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
              txType === 'income' 
                ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200' 
                : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
            }`}
          >
            Income
          </button>
        </div>

        {/* Amount & Note */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-white/50 mb-2 block">Amount</label>
            <input
              type="number"
              className="cs-input"
              placeholder="0"
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-2 block">Reason</label>
            <div className="flex flex-wrap gap-2">
              {activeCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs transition-all ${
                    category === cat
                      ? 'bg-white/20 border border-white/40 text-white'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-2 block">Note (optional)</label>
            <input
              type="text"
              className="cs-input"
              placeholder="Add a note..."
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="text-rose-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        <button
          onClick={addTransaction}
          className="w-full py-3.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/20 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add {txType === 'income' ? 'Income' : 'Expense'}
        </button>
      </div>

      {/* Budget bar */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="section-label">Monthly Budget</div>
            {editBudget ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="cs-input w-28 text-sm py-2"
                  value={budgetInput}
                  onChange={e => setBudgetInput(e.target.value)}
                />
                <button onClick={saveBudget} className="p-2 hover:bg-white/10 rounded"><Check className="w-4 h-4 text-emerald-400" /></button>
                <button onClick={() => setEditBudget(false)} className="p-2 hover:bg-white/10 rounded"><X className="w-4 h-4 text-rose-400" /></button>
              </div>
            ) : (
              <button onClick={() => setEditBudget(true)} className="text-xs text-white/40 hover:text-white/60 transition-colors">
                Edit budget
              </button>
            )}
          </div>
          <div className="text-sm font-medium" style={{ color: budgetColor }}>
            {budgetPct}% used
          </div>
        </div>
        <div className="h-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${Math.min(100, budgetPct)}%`, 
              backgroundColor: budgetColor 
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/40 mt-2">
          <span>Spent: {inr(totalExpense)}</span>
          <span>Remaining: {inr(Math.max(0, budget - totalExpense))}</span>
        </div>
      </div>

      {/* Transactions list */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="section-label">Recent Transactions</div>
          <div className="flex gap-2">
            {(['all', 'income', 'expense'] as const).map(t => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs capitalize transition-colors ${
                  filterType === t ? 'bg-white/20 text-white' : 'text-white/50 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filteredTxs.slice(0, 15).map(t => (
            <div key={t.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                t.type === 'income' ? 'bg-emerald-500/15' : 'bg-rose-500/15'
              }`}>
                {t.type === 'income' ? <Plus className="w-5 h-5 text-emerald-400" /> : <Trash2 className="w-5 h-5 text-rose-400" />}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white/90">{t.category}</div>
                <div className="text-xs text-white/40">{t.note || '—'} · {t.date}</div>
              </div>
              <div className={`text-sm font-medium ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {t.type === 'income' ? '+' : '-'}{inr(t.amount)}
              </div>
              <button
                onClick={() => removeTransaction(t.id)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/30 hover:text-rose-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          {filteredTxs.length === 0 && (
            <div className="text-center py-10 text-white/40">No transactions yet</div>
          )}
        </div>
      </div>

      {/* Savings Goals */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="section-label">Long-Term Savings</div>
            <div className="text-lg font-medium mt-1">What you're saving for</div>
          </div>
          <button
            onClick={() => setShowAddGoal(!showAddGoal)}
            className="px-4 py-2 rounded-full text-xs bg-violet-500/20 border border-violet-400/30 text-violet-200 hover:bg-violet-500/30 transition-all flex items-center gap-2"
          >
            <Plus className="w-3 h-3" /> Add Goal
          </button>
        </div>

        {/* Add Goal Form */}
        {showAddGoal && (
          <div className="mb-5 p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-white/50 mb-1 block">Emoji</label>
                <div className="flex gap-2">
                  {['🎯', '🚲', '🎸', '💻', '📱', '✈️', '🏠', '📚'].map(e => (
                    <button
                      key={e}
                      onClick={() => setNewGoalEmoji(e)}
                      className={`text-lg p-1 rounded ${newGoalEmoji === e ? 'bg-white/20' : 'hover:bg-white/10'}`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Goal Name</label>
                <input
                  type="text"
                  className="cs-input"
                  placeholder="e.g., New Bike"
                  value={newGoalName}
                  onChange={e => setNewGoalName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Target Amount</label>
                <input
                  type="number"
                  className="cs-input"
                  placeholder="₹0"
                  value={newGoalTarget}
                  onChange={e => setNewGoalTarget(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!newGoalName || !newGoalTarget) return;
                  const colors = ['#86EFAC', '#A78BFA', '#93C5FD', '#FED7AA', '#F87171', '#FBBF24'];
                  const newGoal: SavingsGoal = {
                    id: Date.now(),
                    name: newGoalName,
                    emoji: newGoalEmoji,
                    target: parseFloat(newGoalTarget),
                    saved: 0,
                    color: colors[Math.floor(Math.random() * colors.length)],
                  };
                  setGoals(prev => [...prev, newGoal]);
                  setNewGoalName('');
                  setNewGoalTarget('');
                  setShowAddGoal(false);
                  showToast(`Goal "${newGoalName}" added!`);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm hover:bg-emerald-500/30 transition-colors"
              >
                Save Goal
              </button>
              <button
                onClick={() => setShowAddGoal(false)}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Goals List */}
        <div className="space-y-4">
          {goals.map(goal => {
            const pctSaved = Math.min(100, Math.round((goal.saved / goal.target) * 100));
            const isAddingToThis = savingGoalId === goal.id;
            return (
              <div key={goal.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{goal.emoji}</span>
                    <div>
                      <div className="text-sm font-medium">{goal.name}</div>
                      <div className="text-xs text-white/40">{inr(goal.saved)} of {inr(goal.target)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium" style={{ color: goal.color }}>{pctSaved}%</div>
                    <button
                      onClick={() => {
                        setSavingGoalId(isAddingToThis ? null : goal.id);
                        setSavingAmount('');
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setGoals(prev => prev.filter(g => g.id !== goal.id));
                        showToast('Goal removed.');
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-white/40 hover:text-rose-400 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pctSaved}%`, backgroundColor: goal.color }}
                  />
                </div>
                <div className="flex justify-between text-xs text-white/40 mt-2">
                  <span>{inr(goal.target - goal.saved)} remaining</span>
                  <span>~{Math.ceil((goal.target - goal.saved) / 2000)} months at ₹2k/mo</span>
                </div>

                {/* Add savings inline */}
                {isAddingToThis && (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="number"
                      className="cs-input flex-1"
                      placeholder="Amount to add..."
                      value={savingAmount}
                      onChange={e => setSavingAmount(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        const amt = parseFloat(savingAmount);
                        if (!amt || amt <= 0) return;
                        setGoals(prev => prev.map(g =>
                          g.id === goal.id ? { ...g, saved: Math.min(g.target, g.saved + amt) } : g
                        ));
                        setSavingGoalId(null);
                        setSavingAmount('');
                        showToast(`Added ${inr(amt)} to ${goal.name}!`);
                      }}
                      className="px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm hover:bg-emerald-500/30 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm animate-fade-rise">
          {toast}
        </div>
      )}
    </div>
  );
}

// ─── WELLNESS PAGE ─────────────────────────────────────────────────────────────
function WellnessPage() {
  // Mood tracking
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState('');
  const [journalNote, setJournalNote] = useState('');
  const [saved, setSaved] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [activeTab, setActiveTab] = useState<'mood' | 'stress' | 'tools'>('mood');
  
  // Stress self-assessment quiz
  const [quizAnswers, setQuizAnswers] = useState<number[]>(Array(10).fill(0));
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  
  // Breathing exercise
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathingCount, setBreathingCount] = useState(0);
  const [breathingCycle, setBreathingCycle] = useState(0);
  
  // Grounding exercise
  const [groundingActive, setGroundingActive] = useState(false);
  const [groundingStep, setGroundingStep] = useState(0);
  
  // Affirmations
  const [affirmation, setAffirmation] = useState('');
  
  // Journal prompts
  const [journalPrompt, setJournalPrompt] = useState(0);
  const journalPrompts = [
    "What three things are you grateful for today?",
    "What is one thing you learned about yourself this week?",
    "Describe a moment today that made you smile.",
    "What's something that's been on your mind lately?",
    "If you could tell your past self one thing, what would it be?",
    "What's a small win you're proud of?",
    "What does peace feel like to you right now?",
    "What's one thing you want to let go of?"
  ];

  // Daily quotes
  const quotes = [
    { text: "You do not have to solve the whole week tonight.", author: "Unknown" },
    { text: "Small steps still move you forward.", author: "Unknown" },
    { text: "Rest is not falling behind. It is part of the journey.", author: "Unknown" },
    { text: "Your feelings are valid, even the uncomfortable ones.", author: "Unknown" },
    { text: "One breath at a time. One moment at a time.", author: "Unknown" },
    { text: "You are stronger than you think.", author: "Unknown" },
    { text: "It's okay to take things one day at a time.", author: "Unknown" },
  ];
  const [dailyQuote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);

  // Affirmations list
  const affirmationsList = [
    "I am worthy of good things.",
    "My feelings are valid.",
    "I am capable of amazing things.",
    "I choose to focus on what I can control.",
    "I am enough, exactly as I am.",
    "Every day is a fresh start.",
    "I deserve peace and happiness.",
    "I am stronger than my challenges.",
    "My potential is limitless.",
    "I radiate positivity and calm."
  ];

  // Quiz questions
  const quizQuestions = [
    'I feel overwhelmed by my daily responsibilities.',
    'I have difficulty relaxing, even when I have free time.',
    'I experience headaches, body tension, or fatigue without a clear reason.',
    'I have trouble sleeping or staying asleep.',
    'I feel irritable or easily frustrated.',
    'I struggle to concentrate on tasks or studies.',
    'I feel anxious about the future or upcoming responsibilities.',
    'I avoid certain tasks because they feel too stressful.',
    'I feel emotionally drained at the end of the day.',
    'I feel like I am not managing things as well as I should.',
  ];

  // Breathing timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathingCycle(prev => {
          const newCycle = (prev + 1) % 14;
          if (newCycle === 0) setBreathingCount(c => c + 1);
          if (newCycle < 4) setBreathingPhase('inhale');
          else if (newCycle < 8) setBreathingPhase('hold');
          else setBreathingPhase('exhale');
          return newCycle;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [breathingActive]);

  // Grounding timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (groundingActive) {
      interval = setInterval(() => {
        setGroundingStep(prev => {
          if (prev < 4) return prev + 1;
          setGroundingActive(false);
          return 0;
        });
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [groundingActive]);

  const groundingSteps = [
    { count: 5, sense: 'see', items: 'things you can see around you' },
    { count: 4, sense: 'touch', items: 'things you can physically touch' },
    { count: 3, sense: 'hear', items: 'sounds you can hear' },
    { count: 2, sense: 'smell', items: 'smells you can detect' },
    { count: 1, sense: 'taste', items: 'a taste in your mouth' },
  ];

  function calculateScore() {
    return quizAnswers.reduce((a, b) => a + b, 0);
  }

  function getStressLevel(score: number) {
    if (score <= 7) return { level: 'Low Stress', color: '#86EFAC', advice: 'You seem to be managing stress well. Continue maintaining healthy habits and self-care routines.', icon: Leaf };
    if (score <= 15) return { level: 'Mild to Moderate', color: '#FED7AA', advice: 'You may be experiencing manageable stress. Consider using relaxation techniques and time-management strategies.', icon: Sun };
    if (score <= 23) return { level: 'High Stress', color: '#FBBF24', advice: 'Your stress levels appear elevated. It may help to incorporate daily mindfulness practices and talk to someone you trust.', icon: AlertTriangle };
    return { level: 'Very High Stress', color: '#F87171', advice: 'You may be experiencing significant stress. Please consider reaching out to a counselor or mental health professional for support.', icon: AlertCircle };
  }

  function logMood() {
    if (!selectedMood) return;
    const entry = { date: today(), mood: selectedMood, note: journalNote.trim() };
    setMoods(prev => [entry, ...prev]);
    setJournalNote('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  }

  function generateAffirmation() {
    setAffirmation(affirmationsList[Math.floor(Math.random() * affirmationsList.length)]);
  }

  function nextPrompt() {
    setJournalPrompt(prev => (prev + 1) % journalPrompts.length);
  }

  // Emergency resources (India-specific)
  const emergencyResources = [
    { label: 'iCall (TISS)', number: '9152987821', detail: 'Mental health helpline - Mon-Sat, 8am-10pm' },
    { label: 'Vandrevala Foundation', number: '1860-2662-345', detail: '24/7 emotional support' },
    { label: 'AASRA', number: '+91 22 2754 6669', detail: 'Crisis support line - 24/7' },
    { label: 'Sneha Foundation', number: '044-24640050', detail: 'Suicide prevention - 24/7' },
    { label: 'NIMHANS', number: '080-46110007', detail: 'Emergency mental health - 24/7' },
  ];

  // Get mood color for chart
  const getMoodHeight = (mood: string) => {
    if (mood === 'happy' || mood === 'calm') return 'h-24';
    if (mood === 'neutral') return 'h-20';
    if (mood === 'sad' || mood === 'anxious') return 'h-16';
    return 'h-12';
  };

  // Generate weekly data (last 7 days)
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const entry = moods.find(m => m.date === dateStr);
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      mood: entry?.mood || 'neutral',
      date: dateStr
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Hero Header */}
      <div className="text-center space-y-4">
        <div className="section-label">Mental Wellness</div>
        <h1 className="text-4xl md:text-5xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>
          Your calm corner in the chaos
        </h1>
        <p className="text-white/55 text-lg max-w-2xl mx-auto">
          Mental health matters. Track your mood, manage stress, and find your balance.
        </p>
      </div>

      {/* Quick Actions Bar */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => setActiveTab('mood')}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'mood' ? 'bg-violet-500/20 border border-violet-400/40 text-violet-200' : 'glass-card text-white/70 hover:text-white'
          }`}
        >
          <Heart className="w-4 h-4 inline mr-2" /> Mood Check
        </button>
        <button
          onClick={() => setActiveTab('stress')}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'stress' ? 'bg-amber-500/20 border border-amber-400/40 text-amber-200' : 'glass-card text-white/70 hover:text-white'
          }`}
        >
          <Brain className="w-4 h-4 inline mr-2" /> Stress Assessment
        </button>
        <button
          onClick={() => setActiveTab('tools')}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'tools' ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200' : 'glass-card text-white/70 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 inline mr-2" /> Self-Care Tools
        </button>
        <button
          onClick={() => setShowEmergency(true)}
          className="px-6 py-3 rounded-full text-sm font-medium bg-rose-500/10 border border-rose-400/30 text-rose-200 hover:bg-rose-500/20 transition-all flex items-center gap-2"
        >
          <Phone className="w-4 h-4" /> Need Help Now
        </button>
      </div>

      {/* MOOD TRACKER TAB */}
      {activeTab === 'mood' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Mood Check-in */}
          <div className="glass-card p-6 space-y-6">
            <div>
              <div className="section-label">Daily Mood Check-in</div>
              <h3 className="text-2xl font-medium text-white/90">How are you feeling today?</h3>
            </div>

            {/* Mood Selector - Large Interactive Cards */}
            <div className="grid grid-cols-3 gap-4">
              {MOODS.slice(0, 6).map((m) => {
                const active = selectedMood === m.key;
                return (
                  <button
                    key={m.key}
                    onClick={() => setSelectedMood(m.key)}
                    className={`rounded-2xl p-6 text-center transition-all duration-300 ${
                      active
                        ? 'bg-white/15 border-2 scale-105 shadow-lg'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                    }`}
                    style={{ borderColor: active ? m.color : undefined }}
                  >
                    <div className="text-4xl mb-3">{m.emoji}</div>
                    <div className="text-sm font-medium" style={{ color: active ? m.color : 'white/70' }}>
                      {m.label}
                    </div>
                    <div className="text-xs text-white/40 mt-1">{m.desc}</div>
                  </button>
                );
              })}
            </div>

            {/* Journal Note */}
            <textarea
              className="cs-input resize-none min-h-[120px]"
              placeholder="What's contributing to this mood? (optional)"
              value={journalNote}
              onChange={(e) => setJournalNote(e.target.value)}
            />

            {/* Log Button */}
            <button
              onClick={logMood}
              disabled={!selectedMood}
              className={`w-full py-4 rounded-2xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                selectedMood
                  ? 'bg-violet-500/20 border border-violet-400/40 text-violet-200 hover:bg-violet-500/30'
                  : 'bg-white/5 text-white/30 cursor-not-allowed'
              }`}
            >
              {saved ? <><Check className="w-5 h-5" /> Check-in saved!</> : 'Log Today\'s Mood'}
            </button>
          </div>

          {/* Mood History & Trends */}
          <div className="glass-card p-6 space-y-6">
            <div>
              <div className="section-label">Weekly Mood Trend</div>
              <h3 className="text-xl font-medium text-white/90">Your emotional journey</h3>
            </div>

            {/* Weekly Graph */}
            <div className="flex items-end justify-between h-40 gap-2 px-4">
              {weeklyData.map((item, idx) => {
                const moodObj = MOODS.find(m => m.key === item.mood);
                return (
                  <div key={idx} className="flex flex-col items-center flex-1">
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 ${getMoodHeight(item.mood)}`}
                      style={{ backgroundColor: (moodObj?.color || '#A78BFA') + '40' }}
                    />
                    <div className="text-xs text-white/50 mt-2">{item.day}</div>
                    <div className="text-xl">{moodObj?.emoji}</div>
                  </div>
                );
              })}
            </div>

            {/* Recent Check-ins */}
            <div className="space-y-3">
              <div className="section-label">Recent Check-ins</div>
              {moods.length > 0 ? moods.slice(0, 5).map((entry, idx) => {
                const moodObj = MOODS.find(m => m.key === entry.mood);
                return (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-2xl">{moodObj?.emoji}</div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white/85">{moodObj?.label}</div>
                      <div className="text-xs text-white/40">{entry.date} · {entry.note || 'No note'}</div>
                    </div>
                  </div>
                );
              }) : (
                <div className="text-center py-8 text-white/40">
                  No mood logs yet. Start your first check-in!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STRESS ASSESSMENT TAB */}
      {activeTab === 'stress' && (
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-6 md:p-8 space-y-6">
            <div className="text-center">
              <div className="section-label">MindSpace</div>
              <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>
                Quick Stress Self-Assessment
              </h3>
              <p className="text-white/55 mt-2">
                For each statement, select how often it applies to you in the past 2 weeks.
              </p>
              <div className="mt-3 inline-block px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-400/20 text-amber-200 text-xs">
                ⚠️ This is for self-awareness only, not a medical diagnosis
              </div>
            </div>

            {/* Quiz Questions */}
            <div className="space-y-6">
              {quizQuestions.map((q, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="text-sm text-white/80 font-medium">{idx + 1}. {q}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { val: 0, label: 'Never' },
                      { val: 1, label: 'Sometimes' },
                      { val: 2, label: 'Often' },
                      { val: 3, label: 'Almost Always' }
                    ].map(opt => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          const newAnswers = [...quizAnswers];
                          newAnswers[idx] = opt.val;
                          setQuizAnswers(newAnswers);
                        }}
                        className={`py-3 rounded-xl text-xs transition-all ${
                          quizAnswers[idx] === opt.val
                            ? 'bg-white/20 border border-white/40 text-white'
                            : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <button
              onClick={() => setQuizSubmitted(true)}
              className="w-full py-4 rounded-2xl text-sm font-medium bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 transition-all"
            >
              View My Results
            </button>

            {/* Results */}
            {quizSubmitted && (() => {
              const score = calculateScore();
              const result = getStressLevel(score);
              const ResultIcon = result.icon;
              return (
                <div className="mt-8 p-6 rounded-2xl border" style={{ backgroundColor: result.color + '10', borderColor: result.color + '30' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: result.color + '20' }}>
                        <ResultIcon className="w-6 h-6" style={{ color: result.color }} />
                      </div>
                      <div>
                        <div className="text-lg font-medium" style={{ color: result.color }}>{result.level}</div>
                        <div className="text-xs text-white/50">Score: {score} / 30</div>
                      </div>
                    </div>
                    <CheckCircle2 className="w-8 h-8" style={{ color: result.color }} />
                  </div>
                  <p className="text-white/80 leading-relaxed">{result.advice}</p>
                  
                  {/* Dynamic Suggestions */}
                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {score > 15 && (
                      <button
                        onClick={() => { setActiveTab('tools'); setBreathingActive(true); }}
                        className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-200 text-left hover:bg-emerald-500/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 font-medium">
                          <Wind className="w-4 h-4" /> Try Breathing Exercise
                        </div>
                        <div className="text-xs text-white/50 mt-1">60 seconds of calm</div>
                      </button>
                    )}
                    {score > 10 && (
                      <button
                        onClick={() => setActiveTab('tools')}
                        className="p-4 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-200 text-left hover:bg-violet-500/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 font-medium">
                          <Feather className="w-4 h-4" /> Start Journaling
                        </div>
                        <div className="text-xs text-white/50 mt-1">Process your thoughts</div>
                      </button>
                    )}
                    {score > 20 && (
                      <button
                        onClick={() => setShowEmergency(true)}
                        className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/20 text-rose-200 text-left hover:bg-rose-500/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 font-medium">
                          <Phone className="w-4 h-4" /> Talk to Someone
                        </div>
                        <div className="text-xs text-white/50 mt-1">Professional support available</div>
                      </button>
                    )}
                  </div>
                  
                  <button
                    onClick={() => { setQuizSubmitted(false); setQuizAnswers(Array(10).fill(0)); }}
                    className="mt-4 text-xs text-white/40 hover:text-white/60"
                  >
                    Retake Assessment
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* SELF-CARE TOOLS TAB */}
      {activeTab === 'tools' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Breathing Exercise */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center">
                <Wind className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="section-label">Calming Breath</div>
                <div className="text-lg font-medium">60-Second Breathing</div>
              </div>
            </div>

            {/* Breathing Circle Animation */}
            <div className="flex flex-col items-center py-6">
              <div 
                className="relative w-40 h-40 flex items-center justify-center"
              >
                <div 
                  className={`absolute rounded-full transition-all duration-[4000ms] ease-in-out ${
                    breathingActive 
                      ? (breathingPhase === 'inhale' ? 'scale-110' : breathingPhase === 'hold' ? 'scale-110' : 'scale-75')
                      : 'scale-75'
                  }`}
                  style={{
                    width: '160px',
                    height: '160px',
                    backgroundColor: breathingPhase === 'inhale' ? '#86EFAC30' : breathingPhase === 'hold' ? '#FBBF2430' : '#93C5FD30',
                    border: `3px solid ${breathingPhase === 'inhale' ? '#86EFAC' : breathingPhase === 'hold' ? '#FBBF24' : '#93C5FD'}`,
                  }}
                />
                <div className="relative z-10 text-center">
                  <div className="text-3xl mb-2">
                    {breathingPhase === 'inhale' ? '🌿' : breathingPhase === 'hold' ? '⏸️' : '🌀'}
                  </div>
                  <div className="text-sm font-medium" style={{ color: breathingPhase === 'inhale' ? '#86EFAC' : breathingPhase === 'hold' ? '#FBBF24' : '#93C5FD' }}>
                    {breathingActive ? breathingPhase.toUpperCase() : 'READY'}
                  </div>
                </div>
              </div>
              <div className="text-xs text-white/40 mt-2">
                {breathingActive ? (breathingPhase === 'inhale' ? 'Breathe in slowly' : breathingPhase === 'hold' ? 'Hold your breath' : 'Let it out') : 'Press Start to begin'}
              </div>
              {breathingActive && (
                <div className="text-xs text-white/50 mt-1">
                  Cycle {breathingCount + 1} · {breathingCycle % 14}s
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setBreathingActive(!breathingActive)}
                className={`py-3 rounded-xl text-sm font-medium transition-all ${
                  breathingActive 
                    ? 'bg-rose-500/20 border border-rose-400/30 text-rose-200'
                    : 'bg-emerald-500/20 border border-emerald-400/30 text-emerald-200'
                }`}
              >
                {breathingActive ? <Pause className="w-4 h-4 mx-auto" /> : <Play className="w-4 h-4 mx-auto" />}
              </button>
              <button
                onClick={() => { setBreathingActive(false); setBreathingCount(0); setBreathingCycle(0); }}
                className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setBreathingActive(true)}
                className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all"
              >
                Restart
              </button>
            </div>

            {/* Instructions */}
            <div className="text-xs text-white/50 text-center space-y-1">
              <div>Inhale 4s · Hold 4s · Exhale 6s</div>
              <div>Repeat for 60 seconds</div>
            </div>
          </div>

          {/* 2. Grounding Exercise */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center">
                <Feather className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="section-label">5-4-3-2-1</div>
                <div className="text-lg font-medium">Grounding Exercise</div>
              </div>
            </div>

            <div className="text-center py-4">
              <div className="text-5xl font-light text-white/20 mb-2">{groundingSteps[groundingStep].count}</div>
              <div className="text-lg text-white/80">{groundingSteps[groundingStep].sense}</div>
              <div className="text-sm text-white/50 mt-2">{groundingSteps[groundingStep].items}</div>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2">
              {groundingSteps.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === groundingStep ? 'bg-amber-400 scale-125' : idx < groundingStep ? 'bg-emerald-400' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setGroundingActive(!groundingActive); if (!groundingActive) setGroundingStep(0); }}
                className={`py-3 rounded-xl text-sm font-medium transition-all ${
                  groundingActive 
                    ? 'bg-rose-500/20 border border-rose-400/30 text-rose-200'
                    : 'bg-amber-500/20 border border-amber-400/30 text-amber-200'
                }`}
              >
                {groundingActive ? 'Stop' : 'Start'}
              </button>
              <button
                onClick={() => { setGroundingActive(false); setGroundingStep(0); }}
                className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>

            <div className="text-xs text-white/40 text-center">
              Engaging your senses brings you back to the present moment
            </div>
          </div>

          {/* 3. Journaling */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/15 flex items-center justify-center">
                <BookHeart className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <div className="section-label">Reflection</div>
                <div className="text-lg font-medium">Journal Prompt</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-400/20">
              <div className="text-lg text-white/90 italic" style={{ fontFamily: 'Instrument Serif, serif' }}>
                "{journalPrompts[journalPrompt]}"
              </div>
            </div>

            <textarea
              className="cs-input resize-none min-h-[100px] text-sm"
              placeholder="Write your thoughts here..."
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={nextPrompt}
                className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all"
              >
                New Prompt
              </button>
              <button
                className="py-3 rounded-xl text-sm font-medium bg-violet-500/20 border border-violet-400/30 text-violet-200 hover:bg-violet-500/30 transition-all"
              >
                Save Entry
              </button>
            </div>
          </div>

          {/* 4. Positive Affirmations */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/15 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-pink-400" />
              </div>
              <div>
                <div className="section-label">Daily Boost</div>
                <div className="text-lg font-medium">Affirmations</div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-pink-500/10 to-violet-500/10 border border-pink-400/20 min-h-[120px] flex items-center justify-center">
              <div className="text-lg text-center text-white/90 italic" style={{ fontFamily: 'Instrument Serif, serif' }}>
                {affirmation || 'Tap below to receive a positive affirmation'}
              </div>
            </div>

            <button
              onClick={generateAffirmation}
              className="w-full py-3 rounded-xl text-sm font-medium bg-pink-500/20 border border-pink-400/30 text-pink-200 hover:bg-pink-500/30 transition-all"
            >
              Generate Affirmation ✨
            </button>
          </div>

          {/* 5. Relaxing Sounds */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 flex items-center justify-center">
                <Headphones className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <div className="section-label">Relaxation</div>
                <div className="text-lg font-medium">Calming Sounds</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🌧️', label: 'Rain Sounds', color: '#93C5FD' },
                { icon: '🌊', label: 'Ocean Waves', color: '#67E8F9' },
                { icon: '🍃', label: 'Forest', color: '#86EFAC' },
                { icon: '🔥', label: 'Campfire', color: '#FDBA74' },
              ].map(sound => (
                <button
                  key={sound.label}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-center"
                >
                  <div className="text-2xl mb-1">{sound.icon}</div>
                  <div className="text-xs text-white/70">{sound.label}</div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 p-4 rounded-xl bg-white/5">
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Play className="w-5 h-5 text-white/70" />
              </button>
              <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-1/3 bg-white/40 rounded-full" />
              </div>
              <div className="text-xs text-white/40">2:34 / 10:00</div>
            </div>
          </div>

          {/* 6. Timer Pomodoro */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/15 flex items-center justify-center">
                <Timer className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <div className="section-label">Focus</div>
                <div className="text-lg font-medium">Pomodoro Timer</div>
              </div>
            </div>

            <div className="text-center py-6">
              <div className="text-5xl font-light text-white/90" style={{ fontFamily: 'Instrument Serif, serif' }}>
                25:00
              </div>
              <div className="text-sm text-white/40 mt-2">Focus time · 5 min break after</div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button className="py-3 rounded-xl text-sm font-medium bg-orange-500/20 border border-orange-400/30 text-orange-200 hover:bg-orange-500/30 transition-all">
                Start
              </button>
              <button className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all">
                Pause
              </button>
              <button className="py-3 rounded-xl text-sm font-medium bg-white/10 border border-white/20 text-white/70 hover:bg-white/20 transition-all flex items-center justify-center">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex justify-center gap-2">
              {[15, 25, 45].map(m => (
                <button
                  key={m}
                  className="px-3 py-1 rounded-full text-xs bg-white/5 hover:bg-white/10 text-white/50 transition-colors"
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Daily Quote Footer */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 to-pink-500/10 p-8 text-center">
        <div className="text-3xl mb-3">💭</div>
        <div className="text-xl text-white/90 italic mb-2" style={{ fontFamily: 'Instrument Serif, serif' }}>
          "{dailyQuote.text}"
        </div>
        <div className="text-sm text-white/40">— Today's reminder</div>
      </div>

      {/* Emergency Modal - Fixed blur & overflow */}
      {showEmergency && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Strong blur backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl"
            onClick={() => setShowEmergency(false)}
          />
          {/* Modal content */}
          <div className="relative w-full max-w-md mx-auto bg-slate-800/95 border border-rose-400/30 rounded-2xl shadow-2xl overflow-hidden">
            {/* Close button */}
            <button
              onClick={() => setShowEmergency(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Header */}
            <div className="p-6 pb-4 text-center bg-gradient-to-b from-rose-500/20 to-transparent">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-rose-500/30 flex items-center justify-center">
                <Heart className="w-7 h-7 text-rose-300" />
              </div>
              <h3 className="text-2xl text-rose-100" style={{ fontFamily: 'Instrument Serif, serif' }}>
                You are not alone.
              </h3>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                If you're in crisis, please reach out. Help is available.
              </p>
            </div>

            {/* Helplines - Scrollable */}
            <div className="px-4 py-2 max-h-[280px] overflow-y-auto space-y-2">
              {emergencyResources.map(resource => (
                <a
                  key={resource.label}
                  href={`tel:${resource.number}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/20 transition-all"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-rose-100">{resource.label}</div>
                    <div className="text-xs text-white/50 truncate">{resource.detail}</div>
                  </div>
                  <span className="ml-2 px-3 py-1.5 rounded-lg bg-rose-500/40 text-rose-100 text-sm font-semibold whitespace-nowrap">
                    {resource.number}
                  </span>
                </a>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 pt-3 text-center border-t border-rose-400/15">
              <p className="text-[10px] text-white/40">
                Emergency? Call 112 or visit nearest hospital
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── DASHBOARD PAGE ────────────────────────────────────────────────────────────
function DashboardPage({ navigate }: { navigate: (page: ActivePage) => void }) {
  const [transactions] = useState<Transaction[]>(SEED_TRANSACTIONS);
  const [moods] = useState<MoodEntry[]>(SEED_MOODS);
  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance      = totalIncome - totalExpense;
  const budget       = 12000;
  const budgetPct    = pct(totalExpense, budget);

  const latestMood = moods[0];
  const moodObj = MOODS.find(m => m.key === latestMood?.mood);
  const time = new Date();
  const hour = time.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  // Wellness streak (count consecutive days with mood logs)
  const wellnessStreak = 5;

  // Savings goals
  const savingsGoals = [
    { name: 'New Bike', target: 45000, saved: 18500, emoji: '🚲', color: '#86EFAC' },
    { name: 'Guitar', target: 8000, saved: 5200, emoji: '🎸', color: '#A78BFA' },
    { name: 'Laptop Fund', target: 50000, saved: 22000, emoji: '💻', color: '#93C5FD' },
  ];

  // Upcoming deadlines
  const upcomingDeadlines = [
    { title: 'Google Summer of Code', days: 12, type: 'Academic' },
    { title: 'Mess Fee Payment', days: 3, type: 'Expense' },
    { title: 'Mood Check-in', days: 0, type: 'Wellness' },
  ];

  // Category spending
  const categorySpending = [
    { name: 'Food', amount: 1800, pct: 35, color: '#86EFAC' },
    { name: 'Transport', amount: 450, pct: 9, color: '#93C5FD' },
    { name: 'Stationery', amount: 600, pct: 12, color: '#A78BFA' },
    { name: 'Subscription', amount: 299, pct: 6, color: '#FED7AA' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Greeting Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-sm text-white/40">{greeting}, you're doing great ✨</div>
          <h1 className="text-4xl font-semibold mt-1" style={{ fontFamily: 'Instrument Serif, serif' }}>
            Command Center
          </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-white/60">All systems active</span>
        </div>
      </div>

      {/* Hero Snapshot Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 group hover:border-emerald-400/30 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="section-label">Balance</div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="text-3xl font-semibold text-emerald-400">₹{balance.toLocaleString()}</div>
          <div className="text-xs text-white/40 mt-1">Available to spend</div>
        </div>

        <div className="glass-card p-5 group hover:border-rose-400/30 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="section-label">Spent</div>
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-rose-400" />
            </div>
          </div>
          <div className="text-3xl font-semibold text-rose-400">₹{totalExpense.toLocaleString()}</div>
          <div className="text-xs text-white/40 mt-1">{budgetPct}% of ₹{budget.toLocaleString()} budget</div>
        </div>

        <div className="glass-card p-5 group hover:border-amber-400/30 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="section-label">Wellness</div>
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
              <Heart className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl">{moodObj?.emoji || '—'}</span>
            <span className="text-sm text-white/60 capitalize">{latestMood?.mood || 'No log'}</span>
          </div>
          <div className="text-xs text-white/40 mt-1">{wellnessStreak}-day check-in streak 🔥</div>
        </div>

        <div className="glass-card p-5 group hover:border-violet-400/30 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="section-label">Opportunities</div>
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-violet-400" />
            </div>
          </div>
          <div className="text-3xl font-semibold text-violet-400">{OPPORTUNITIES.length}</div>
          <div className="text-xs text-white/40 mt-1">Open for applications</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Savings Goals */}
        <div className="glass-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-label">Savings Goals</div>
              <div className="text-lg font-medium mt-1">What you're saving for</div>
            </div>
            <button onClick={() => navigate('tracker')} className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
              Manage →
            </button>
          </div>
          <div className="space-y-4">
            {savingsGoals.map(goal => {
              const pctSaved = Math.min(100, Math.round((goal.saved / goal.target) * 100));
              return (
                <div key={goal.name} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{goal.emoji}</span>
                      <div>
                        <div className="text-sm font-medium">{goal.name}</div>
                        <div className="text-xs text-white/40">{inr(goal.saved)} of {inr(goal.target)}</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium" style={{ color: goal.color }}>{pctSaved}%</div>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pctSaved}%`, backgroundColor: goal.color }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-white/40 mt-2">
                    <span>{inr(goal.target - goal.saved)} remaining</span>
                    <span>~{Math.ceil((goal.target - goal.saved) / 2000)} months at ₹2k/mo</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <div className="glass-card p-5">
            <div className="section-label mb-4">Upcoming</div>
            <div className="space-y-3">
              {upcomingDeadlines.map((d, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <div className="text-sm font-medium">{d.title}</div>
                    <div className="text-xs text-white/40">{d.type}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    d.days === 0 ? 'bg-rose-500/20 text-rose-300' :
                    d.days <= 5 ? 'bg-amber-500/20 text-amber-300' :
                    'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {d.days === 0 ? 'Today' : `${d.days}d`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Companion */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <div className="text-sm font-medium">AI Companion</div>
                <div className="text-xs text-white/40">Smart insights</div>
              </div>
            </div>
            <div className="space-y-2">
              {budgetPct > 80 && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/15 text-sm text-amber-100">
                  ⚠️ You've used {budgetPct}% of your budget. Consider reviewing subscriptions.
                </div>
              )}
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/15 text-sm text-emerald-100">
                💚 You're ₹{(balance - 5000).toLocaleString()} ahead of last month's savings.
              </div>
              <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-400/15 text-sm text-violet-100">
                🚲 Honda Activa 6G available for ₹149/day — within your budget.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spending Breakdown & Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category Spending */}
        <div className="glass-card p-5">
          <div className="section-label mb-4">Spending Breakdown</div>
          <div className="space-y-3">
            {categorySpending.map(cat => (
              <div key={cat.name} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white/80">{cat.name}</span>
                    <span className="text-sm font-medium" style={{ color: cat.color }}>{inr(cat.amount)}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${cat.pct}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-5">
          <div className="section-label mb-4">Quick Actions</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <Plus className="w-5 h-5 text-emerald-400" />, label: 'Add Expense', sub: 'Log spending', page: 'tracker' as ActivePage, bg: 'bg-emerald-500/15' },
              { icon: <Heart className="w-5 h-5 text-amber-400" />, label: 'Mood Check', sub: 'How are you?', page: 'wellness' as ActivePage, bg: 'bg-amber-500/15' },
              { icon: <BookOpen className="w-5 h-5 text-violet-400" />, label: 'Opportunities', sub: 'Find internships', page: 'academic' as ActivePage, bg: 'bg-violet-500/15' },
              { icon: <ShoppingBag className="w-5 h-5 text-blue-400" />, label: 'Marketplace', sub: 'Bikes & deals', page: 'marketplace' as ActivePage, bg: 'bg-blue-500/15' },
            ].map(action => (
              <button
                key={action.label}
                onClick={() => navigate(action.page)}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all text-left group"
              >
                <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center mb-2`}>
                  {action.icon}
                </div>
                <div className="text-sm font-medium group-hover:text-white transition-colors">{action.label}</div>
                <div className="text-xs text-white/40">{action.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ACADEMIC HUB PAGE ──────────────────────────────────────────────────────────
function AcademicHubPage() {
  const [savedOpps, setSavedOpps] = useState<number[]>([]);
  const [remindedOpps, setRemindedOpps] = useState<number[]>([]);
  const [filter, setFilter] = useState<'all' | 'paid' | 'remote'>('all');
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  const filteredOpps = filter === 'all' 
    ? OPPORTUNITIES 
    : OPPORTUNITIES.filter(o => o.type.toLowerCase() === filter || o.tags.includes(filter === 'remote' ? 'Remote' : 'Paid'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <div className="section-label">Opportunities</div>
        <h1 className="text-4xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>
          Academic Hub
        </h1>
        <p className="text-sm text-white/55 mt-3 max-w-2xl leading-relaxed">
          Discover internships, fellowships, and opportunities tailored for you.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-violet-400">{OPPORTUNITIES.length}</div>
          <div className="text-xs text-white/40">Open</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-amber-400">{savedOpps.length}</div>
          <div className="text-xs text-white/40">Saved</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-emerald-400">{OPPORTUNITIES.filter(o => o.type === 'Paid').length}</div>
          <div className="text-xs text-white/40">Paid</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        {(['all', 'paid', 'remote'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              filter === f 
                ? 'bg-violet-500/20 border border-violet-400/40 text-violet-200' 
                : 'glass-card text-white/70 hover:text-white'
            }`}
          >
            {f === 'all' ? 'All' : f === 'paid' ? '💰 Paid' : '🌍 Remote'}
          </button>
        ))}
      </div>

      {/* Opportunities Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {filteredOpps.map((opp, idx) => (
          <div key={idx} className="glass-card p-6 hover:border-violet-400/30 transition-all group">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-medium group-hover:text-white transition-colors">{opp.title}</h3>
                <div className="text-sm text-white/60 mt-1">{opp.org}</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                opp.type === 'Paid' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-violet-500/15 text-violet-300'
              }`}>
                {opp.type}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {opp.tags.map(tag => (
                <span key={tag} className="px-2 py-1 rounded-md text-xs bg-white/5 text-white/60">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
              <div className="text-sm text-white/50 flex items-center gap-2">
                <Clock className="w-4 h-4" /> {opp.deadline}
              </div>
              <div className="flex gap-2">
                {/* Save / Bookmark Button */}
                <button 
                  onClick={() => {
                    const newSaved = savedOpps.includes(idx) 
                      ? savedOpps.filter(i => i !== idx) 
                      : [...savedOpps, idx];
                    setSavedOpps(newSaved);
                    showToast(savedOpps.includes(idx) ? 'Removed from saved' : 'Saved opportunity!');
                  }}
                  className={`p-2 rounded-lg transition-all ${
                    savedOpps.includes(idx) 
                      ? 'bg-amber-500/20 text-amber-400' 
                      : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                  }`}
                  title="Save"
                >
                  <Bookmark className={`w-4 h-4 ${savedOpps.includes(idx) ? 'fill-current' : ''}`} />
                </button>

                {/* Remind Button */}
                <button 
                  onClick={() => {
                    const newReminded = remindedOpps.includes(idx)
                      ? remindedOpps.filter(i => i !== idx)
                      : [...remindedOpps, idx];
                    setRemindedOpps(newReminded);
                    showToast(remindedOpps.includes(idx) ? 'Reminder removed' : 'Reminder set for deadline!');
                  }}
                  className={`p-2 rounded-lg transition-all ${
                    remindedOpps.includes(idx) 
                      ? 'bg-blue-500/20 text-blue-400' 
                      : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                  }`}
                  title="Remind"
                >
                  <Clock className={`w-4 h-4`} />
                </button>

                {/* Apply Button */}
                <a
                  href={opp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 text-violet-200 text-sm transition-colors flex items-center gap-1"
                >
                  Apply <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Saved Opportunities Section */}
      {savedOpps.length > 0 && (
        <div className="glass-card p-5">
          <div className="section-label mb-3">Saved Opportunities</div>
          <div className="space-y-2">
            {savedOpps.map(idx => {
              const opp = OPPORTUNITIES[idx];
              if (!opp) return null;
              return (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <div className="text-sm font-medium">{opp.title}</div>
                    <div className="text-xs text-white/40">{opp.org} · {opp.deadline}</div>
                  </div>
                  <a
                    href={opp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-200 text-xs hover:bg-violet-500/30 transition-colors"
                  >
                    Apply
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm animate-fade-rise">
          {toast}
        </div>
      )}
    </div>
  );
}

// ─── MARKETPLACE PAGE ──────────────────────────────────────────────────────────
function MarketplacePage() {
  const [filterType, setFilterType] = useState<'all' | 'buy' | 'rent'>('all');
  const [filterBudget, setFilterBudget] = useState('');
  const [selectedBikes, setSelectedBikes] = useState<number[]>([]);
  const [compareModal, setCompareModal] = useState(false);
  const [detailBike, setDetailBike] = useState<BikeListings | null>(null);
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  let bikes = filterType === 'all' ? BIKE_LISTINGS : BIKE_LISTINGS.filter(b => b.type === filterType);
  if (filterBudget) {
    const max = parseInt(filterBudget);
    if (!isNaN(max)) bikes = bikes.filter(b => b.price <= max);
  }

  function toggleCompare(id: number) {
    setSelectedBikes(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <div className="section-label">Marketplace</div>
        <h1 className="text-4xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>
          Bike Deals & Rentals
        </h1>
        <p className="text-sm text-white/55 mt-3 max-w-2xl leading-relaxed">
          Find bikes to buy or rent from dealers near your campus. Compare prices, mileage, and distance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-blue-400">{BIKE_LISTINGS.length}</div>
          <div className="text-xs text-white/40">Listings</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-emerald-400">{BIKE_LISTINGS.filter(b => b.type === 'rent').length}</div>
          <div className="text-xs text-white/40">For Rent</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-semibold text-amber-400">{BIKE_LISTINGS.filter(b => b.type === 'buy').length}</div>
          <div className="text-xs text-white/40">For Sale</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex gap-2">
          {(['all', 'buy', 'rent'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filterType === f 
                  ? 'bg-blue-500/20 border border-blue-400/40 text-blue-200' 
                  : 'glass-card text-white/70 hover:text-white'
              }`}
            >
              {f === 'all' ? 'All' : f === 'buy' ? '🛒 Buy' : '🚲 Rent'}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            type="number"
            placeholder="Max budget..."
            className="cs-input w-44 pr-8"
            value={filterBudget}
            onChange={e => setFilterBudget(e.target.value)}
          />
          {filterBudget && (
            <button
              onClick={() => setFilterBudget('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {selectedBikes.length > 0 && (
          <button
            onClick={() => setCompareModal(true)}
            className="px-5 py-2.5 rounded-full text-sm font-medium bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30 transition-all animate-fade-rise"
          >
            Compare {selectedBikes.length} bikes →
          </button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-white/40">{bikes.length} {bikes.length === 1 ? 'result' : 'results'} found</div>

      {/* Bike Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bikes.map(bike => {
          const isSelected = selectedBikes.includes(bike.id);
          return (
            <div key={bike.id} className={`glass-card overflow-hidden group transition-all ${isSelected ? 'border-emerald-400/40' : ''}`}>
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img src={bike.image} alt={bike.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${bike.type === 'rent' ? 'bg-emerald-500/80' : 'bg-blue-500/80'} text-white`}>
                    {bike.type === 'rent' ? '🚲 Rent' : '🛒 Buy'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center gap-1 text-white/80 text-xs">
                    <MapPin className="w-3 h-3" /> {bike.distance}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium group-hover:text-white transition-colors">{bike.name}</h3>
                    <div className="text-sm text-white/50 mt-0.5">{bike.brand}</div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/10">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                    <span className="text-xs font-medium text-amber-300">{bike.rating}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {bike.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] bg-white/5 text-white/50">{tag}</span>
                  ))}
                </div>

                {/* Price & Mileage */}
                <div className="flex items-end justify-between mt-4">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-semibold text-emerald-400">₹{bike.price.toLocaleString()}</span>
                      <span className="text-xs text-white/40">{bike.period || 'one-time'}</span>
                    </div>
                    <div className="text-xs text-white/40 mt-0.5">{bike.mileage}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/40">Dealer</div>
                    <div className="text-xs text-white/60">{bike.dealer}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                  <button
                    onClick={() => setDetailBike(bike)}
                    className="flex-1 py-2.5 rounded-xl text-sm bg-white/10 hover:bg-white/15 border border-white/10 transition-all text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => toggleCompare(bike.id)}
                    className={`py-2.5 px-4 rounded-xl text-sm border transition-all ${
                      isSelected 
                        ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' 
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {isSelected ? '✓ Added' : 'Compare'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {bikes.length === 0 && (
          <div className="col-span-full text-center py-16 text-white/40">
            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <div className="text-lg">No bikes match your filters</div>
            <div className="text-sm mt-1">Try adjusting your budget or type filter</div>
          </div>
        )}
      </div>

      {/* Compare Modal */}
      {compareModal && selectedBikes.length >= 2 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setCompareModal(false)} />
          <div className="relative glass-card p-6 max-w-4xl w-full max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>Compare Bikes</h2>
              <button onClick={() => setCompareModal(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm text-white/50 font-medium">Feature</th>
                    {selectedBikes.map(id => {
                      const bike = BIKE_LISTINGS.find(b => b.id === id);
                      return (
                        <th key={id} className="text-left py-3 px-4">
                          <img src={bike?.image} className="w-full h-24 object-cover rounded-xl mb-2" alt="" />
                          <div className="text-sm font-medium">{bike?.name}</div>
                          <div className="text-xs text-white/40">{bike?.brand}</div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { label: 'Type', key: 'type' },
                    { label: 'Price', key: 'price' },
                    { label: 'Mileage', key: 'mileage' },
                    { label: 'Rating', key: 'rating' },
                    { label: 'Dealer', key: 'dealer' },
                    { label: 'Distance', key: 'distance' },
                  ].map(row => (
                    <tr key={row.key} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 text-white/50">{row.label}</td>
                      {selectedBikes.map(id => {
                        const bike = BIKE_LISTINGS.find(b => b.id === id);
                        const val = bike?.[row.key as keyof BikeListings];
                        return (
                          <td key={id} className="py-3 px-4">
                            {row.key === 'price' ? (
                              <span className="text-emerald-400 font-medium">₹{(val as number)?.toLocaleString()}{bike?.period}</span>
                            ) : row.key === 'rating' ? (
                              <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-400 fill-current" /> {val}</span>
                            ) : row.key === 'type' ? (
                              <span className="capitalize">{String(val)}</span>
                            ) : (
                              String(val)
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-3 justify-center">
              {selectedBikes.map(id => {
                const bike = BIKE_LISTINGS.find(b => b.id === id);
                return (
                  <button
                    key={id}
                    className="px-6 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-sm font-medium transition-colors"
                  >
                    Contact {bike?.dealer}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailBike && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setDetailBike(null)} />
          <div className="relative glass-card p-0 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Hero Image */}
            <div className="relative h-64 overflow-hidden rounded-t-2xl">
              <img src={detailBike.image} alt={detailBike.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <button
                onClick={() => setDetailBike(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${detailBike.type === 'rent' ? 'bg-emerald-500/80' : 'bg-blue-500/80'} text-white`}>
                  {detailBike.type === 'rent' ? '🚲 Rental' : '🛒 For Sale'}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-semibold" style={{ fontFamily: 'Instrument Serif, serif' }}>{detailBike.name}</h2>
                  <div className="text-sm text-white/50 mt-1">{detailBike.brand}</div>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/10">
                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                  <span className="text-sm font-medium text-amber-300">{detailBike.rating}</span>
                </div>
              </div>
              
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-semibold text-emerald-400">₹{detailBike.price.toLocaleString()}</span>
                <span className="text-sm text-white/50">{detailBike.period || 'one-time'}</span>
              </div>

              {/* Specs Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-white/40 text-xs mb-1">Mileage</div>
                  <div className="font-medium">{detailBike.mileage}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-white/40 text-xs mb-1">Distance</div>
                  <div className="font-medium flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-white/60" /> {detailBike.distance}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-white/40 text-xs mb-1">Dealer</div>
                  <div className="font-medium">{detailBike.dealer}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-white/40 text-xs mb-1">Type</div>
                  <div className="font-medium capitalize">{detailBike.type === 'rent' ? 'Rental (per day)' : 'Purchase'}</div>
                </div>
                {detailBike.engine && (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-xs mb-1">Engine</div>
                    <div className="font-medium">{detailBike.engine}</div>
                  </div>
                )}
                {detailBike.weight && (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-xs mb-1">Weight</div>
                    <div className="font-medium">{detailBike.weight}</div>
                  </div>
                )}
                {detailBike.fuelTank && (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-xs mb-1">Fuel Tank</div>
                    <div className="font-medium">{detailBike.fuelTank}</div>
                  </div>
                )}
                {detailBike.transmission && (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-xs mb-1">Transmission</div>
                    <div className="font-medium">{detailBike.transmission}</div>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {detailBike.tags.map(tag => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/5 text-white/60">{tag}</span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setDetailBike(null);
                    showToast('Contact info copied to clipboard!');
                  }}
                  className="py-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-medium transition-all text-center"
                >
                  Contact Dealer
                </button>
                <button
                  onClick={() => {
                    setDetailBike(null);
                    showToast('Visit scheduled!');
                  }}
                  className="py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium transition-all text-center"
                >
                  Schedule Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm animate-fade-rise">
          {toast}
        </div>
      )}
    </div>
  );
}

// ─── HOME / LANDING PAGE ──────────────────────────────────────────────────────
function HomePage({ navigate }: { navigate: (page: ActivePage) => void }) {
  return (
    <div className="relative min-h-screen">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
      </video>
      
      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-0" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-3xl tracking-tight" style={{ fontFamily: 'Instrument Serif, serif' }}>
          CampuSphere<sup className="text-xs">®</sup>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Dashboard', 'Tracker', 'Wellness', 'Academic', 'Marketplace'].map((item, idx) => (
            <button
              key={item}
              onClick={() => navigate(item.toLowerCase() as ActivePage)}
              className={`text-sm transition-colors ${idx === 0 ? 'text-white' : 'text-white/60 hover:text-white'}`}
            >
              {item}
            </button>
          ))}
        </div>
        <button 
          onClick={() => navigate('dashboard')}
          className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white hover:scale-[1.03] transition-transform"
        >
          Begin Journey
        </button>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40">
        <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal animate-fade-rise" style={{ fontFamily: 'Instrument Serif, serif' }}>
          Where <em className="not-italic text-white/60">dreams</em> rise through <em className="not-italic text-white/60">the silence.</em>
        </h1>
        <p className="text-white/60 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          We're designing tools for deep thinkers, bold creators, and quiet rebels. 
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>
        <button 
          onClick={() => navigate('dashboard')}
          className="liquid-glass rounded-full px-14 py-5 text-base text-white mt-12 hover:scale-[1.03] cursor-pointer animate-fade-rise-delay-2"
        >
          Begin Journey
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<ActivePage>('home');

  function navigate(newPage: ActivePage) {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#0A1321]">
      {page === 'home' ? (
        <HomePage navigate={navigate} />
      ) : (
        <>
          {/* Header nav for inner pages */}
          <nav className="sticky top-0 z-40 glass-card border-t-0 border-x-0 rounded-none px-8 py-4 flex items-center justify-between">
            <div 
              onClick={() => navigate('home')}
              className="text-2xl tracking-tight cursor-pointer" 
              style={{ fontFamily: 'Instrument Serif, serif' }}
            >
              CampuSphere<sup className="text-xs">®</sup>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {[
                { key: 'dashboard', label: 'Dashboard' },
                { key: 'tracker', label: 'Expense Tracker' },
                { key: 'wellness', label: 'Wellness' },
                { key: 'academic', label: 'Academic' },
                { key: 'marketplace', label: 'Marketplace' },
              ].map(item => (
                <button
                  key={item.key}
                  onClick={() => navigate(item.key as ActivePage)}
                  className={`text-sm transition-colors ${page === item.key ? 'text-white' : 'text-white/50 hover:text-white'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button 
              onClick={() => navigate('dashboard')}
              className="liquid-glass rounded-full px-5 py-2 text-sm hover:scale-[1.03] transition-transform"
            >
              Dashboard
            </button>
          </nav>

          {page === 'dashboard' && <DashboardPage navigate={navigate} />}
          {page === 'tracker' && <ExpenseTracker />}
          {page === 'wellness' && <WellnessPage />}
          {page === 'academic' && <AcademicHubPage />}
          {page === 'marketplace' && <MarketplacePage />}
        </>
      )}
    </div>
  );
}
