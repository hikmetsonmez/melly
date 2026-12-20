import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Bus,
  Compass,
  Download,
  Globe,
  PlaneLanding,
  Plus,
  RefreshCw,
  Trash2,
  Users,
  Utensils,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  FALLBACK_EXCHANGE_RATES,
  fetchLiveExchangeRates,
  type LiveExchangeRatesResponse,
} from '../services/memberAuthApi';
import type {
  CountryBudgetConfig,
  ExpenseCategory,
  TripExpense,
} from '../types/bali';

export const DEFAULT_EXPENSE_COUNTRY = 'Endonezya (Bali)';

export const EXPENSE_CATEGORIES: Array<{
  id: ExpenseCategory;
  color: string;
  barClass: string;
}> = [
  { id: 'food', color: '#10B981', barClass: 'bg-[#10B981]' },
  { id: 'transport', color: '#38BDF8', barClass: 'bg-[#38BDF8]' },
  { id: 'accommodation', color: '#E5A93B', barClass: 'bg-[#E5A93B]' },
  { id: 'transfer', color: '#FB7185', barClass: 'bg-[#FB7185]' },
  { id: 'tour', color: '#A78BFA', barClass: 'bg-[#A78BFA]' },
];

export const PRESET_COUNTRIES: Array<{
  name: string;
  currency: string;
}> = [
  { name: 'Endonezya (Bali)', currency: 'IDR' },
  { name: 'Tayland', currency: 'THB' },
  { name: 'Japonya', currency: 'JPY' },
  { name: 'İtalya', currency: 'EUR' },
  { name: 'Yunanistan', currency: 'EUR' },
  { name: 'Türkiye', currency: 'TRY' },
  { name: 'İspanya', currency: 'EUR' },
  { name: 'Singapur', currency: 'SGD' },
  { name: 'Vietnam', currency: 'VND' },
  { name: 'ABD', currency: 'USD' },
];

const SUPPORTED_CURRENCIES = [
  'IDR',
  'EUR',
  'USD',
  'TRY',
  'THB',
  'JPY',
  'GBP',
  'AUD',
  'SGD',
  'MYR',
  'VND',
  'CHF',
];

const CURRENCY_SYMBOLS: Record<string, string> = {
  IDR: 'Rp',
  EUR: '€',
  USD: '$',
  TRY: '₺',
  THB: '฿',
  JPY: '¥',
  GBP: '£',
  AUD: 'A$',
  SGD: 'S$',
  MYR: 'RM',
  VND: '₫',
  CHF: 'CHF',
};

const BALI_QUICK_PRESETS: Array<{
  category: ExpenseCategory;
  titleTr: string;
  titleEn: string;
  titleDe: string;
  amountIdr: number;
}> = [
  {
    category: 'food',
    titleTr: 'Warung akşam yemeği',
    titleEn: 'Local warung dinner',
    titleDe: 'Warung Abendessen',
    amountIdr: 85000,
  },
  {
    category: 'transport',
    titleTr: 'Günlük scooter kiralama',
    titleEn: 'Daily scooter rental',
    titleDe: 'Roller-Miete (Tag)',
    amountIdr: 90000,
  },
  {
    category: 'transfer',
    titleTr: 'Havalimanı özel transfer',
    titleEn: 'Airport private transfer',
    titleDe: 'Flughafentransfer',
    amountIdr: 300000,
  },
  {
    category: 'tour',
    titleTr: 'Nusa Penida günlük tur',
    titleEn: 'Nusa Penida day tour',
    titleDe: 'Nusa Penida Tagestour',
    amountIdr: 650000,
  },
];

function CategoryIcon({ category, className }: { category: ExpenseCategory; className?: string }) {
  switch (category) {
    case 'food':
      return <Utensils className={className} aria-hidden="true" />;
    case 'transport':
      return <Bus className={className} aria-hidden="true" />;
    case 'accommodation':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'transfer':
      return <PlaneLanding className={className} aria-hidden="true" />;
    case 'tour':
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function formatMoney(amount: number, currency: string): string {
  const sym = CURRENCY_SYMBOLS[currency] || currency;
  const isZeroDecimal = currency === 'IDR' || currency === 'JPY' || currency === 'VND';
  const formatted = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: isZeroDecimal ? 0 : 2,
    maximumFractionDigits: isZeroDecimal ? 0 : 2,
  }).format(isZeroDecimal ? Math.round(amount) : amount);
  return currency === 'IDR' || currency === 'CHF' || currency === 'MYR'
    ? `${sym} ${formatted}`
    : `${sym}${formatted}`;
}

export function convertAmount(
  amount: number,
  fromCurrency: string,
  ratesFromEur: Record<string, number>,
): { amountIdr: number; amountEur: number; amountUsd: number; rateIdrPerEur: number; rateIdrPerUsd: number } {
  const rateIdr = ratesFromEur.IDR || FALLBACK_EXCHANGE_RATES.rates.IDR;
  const rateUsd = ratesFromEur.USD || FALLBACK_EXCHANGE_RATES.rates.USD;
  const fromRate = ratesFromEur[fromCurrency] || 1;

  const amountEur = fromCurrency === 'EUR' ? amount : amount / fromRate;
  const amountUsd = amountEur * rateUsd;
  const amountIdr = amountEur * rateIdr;
  const rateIdrPerUsd = rateIdr / rateUsd;

  return {
    amountIdr: Math.round(amountIdr),
    amountEur: Math.round(amountEur * 100) / 100,
    amountUsd: Math.round(amountUsd * 100) / 100,
    rateIdrPerEur: Math.round(rateIdr * 100) / 100,
    rateIdrPerUsd: Math.round(rateIdrPerUsd * 100) / 100,
  };
}

interface TripExpenseCalculatorProps {
  expenses: TripExpense[];
  countryBudgets: Record<string, CountryBudgetConfig>;
  initialCountry?: string;
  onAddExpense: (expense: TripExpense) => void;
  onDeleteExpense: (id: string) => void;
  onUpdateCountryBudget: (country: string, config: CountryBudgetConfig) => void;
}

export function TripExpenseCalculator({
  expenses,
  countryBudgets,
  initialCountry,
  onAddExpense,
  onDeleteExpense,
  onUpdateCountryBudget,
}: TripExpenseCalculatorProps) {
  const { lang, t } = useLanguage();
  const tx = t.expenseCalc;

  const [fx, setFx] = useState<LiveExchangeRatesResponse>(FALLBACK_EXCHANGE_RATES);
  const [refreshingFx, setRefreshingFx] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState<string>(
    initialCountry || DEFAULT_EXPENSE_COUNTRY,
  );
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [customCountryName, setCustomCountryName] = useState('');
  const [customCountryCurrency, setCustomCountryCurrency] = useState('EUR');

  // Form states
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [title, setTitle] = useState('');
  const [amountRaw, setAmountRaw] = useState('');
  const [inputCurrency, setInputCurrency] = useState<string>('IDR');
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [formError, setFormError] = useState<string | null>(null);

  // Interactive chart & filter states
  const [displayCurrency, setDisplayCurrency] = useState<'EUR' | 'USD' | 'IDR'>('EUR');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [hoveredCategory, setHoveredCategory] = useState<ExpenseCategory | null>(null);
  const [splitPeople, setSplitPeople] = useState<number>(1);
  const [budgetDraft, setBudgetDraft] = useState<string>('');

  useEffect(() => {
    if (initialCountry) {
      setSelectedCountry(initialCountry);
    }
  }, [initialCountry]);

  useEffect(() => {
    let active = true;
    void fetchLiveExchangeRates(false).then((data) => {
      if (active) setFx(data);
    });
    return () => {
      active = false;
    };
  }, []);

  // Build dynamic country list: always includes default Bali + any country with expenses or budgets
  const availableCountries = useMemo(() => {
    const set = new Set<string>([DEFAULT_EXPENSE_COUNTRY]);
    expenses.forEach((e) => set.add(e.country));
    Object.keys(countryBudgets).forEach((c) => set.add(c));
    return Array.from(set);
  }, [expenses, countryBudgets]);

  // Sync default input currency & budget draft whenever user switches country
  useEffect(() => {
    if (selectedCountry === 'ALL') return;
    const saved = countryBudgets[selectedCountry];
    if (saved?.defaultCurrency) {
      setInputCurrency(saved.defaultCurrency);
    } else {
      const preset = PRESET_COUNTRIES.find((p) => p.name === selectedCountry);
      setInputCurrency(preset ? preset.currency : 'EUR');
    }
    setBudgetDraft(saved && saved.targetEur > 0 ? String(saved.targetEur) : '');
    setCategoryFilter('ALL');
  }, [selectedCountry, countryBudgets]);

  const handleRefreshRates = async () => {
    if (refreshingFx) return;
    setRefreshingFx(true);
    try {
      const next = await fetchLiveExchangeRates(true);
      setFx(next);
    } finally {
      setRefreshingFx(false);
    }
  };

  const getCategoryLabel = (cat: ExpenseCategory): string => {
    return tx.categories[cat];
  };

  // Filtered expenses for the active country (or ALL)
  const countryExpenses = useMemo(() => {
    const base =
      selectedCountry === 'ALL'
        ? expenses
        : expenses.filter((e) => e.country === selectedCountry);
    return [...base].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [expenses, selectedCountry]);

  const visibleExpenses = useMemo(() => {
    if (categoryFilter === 'ALL') return countryExpenses;
    return countryExpenses.filter((e) => e.category === categoryFilter);
  }, [countryExpenses, categoryFilter]);

  // Totals & per-category breakdown for active country scope
  const summary = useMemo(() => {
    let totalIdr = 0;
    let totalEur = 0;
    let totalUsd = 0;
    const uniqueDates = new Set<string>();

    const byCat: Record<
      ExpenseCategory,
      { idr: number; eur: number; usd: number; count: number }
    > = {
      food: { idr: 0, eur: 0, usd: 0, count: 0 },
      transport: { idr: 0, eur: 0, usd: 0, count: 0 },
      accommodation: { idr: 0, eur: 0, usd: 0, count: 0 },
      transfer: { idr: 0, eur: 0, usd: 0, count: 0 },
      tour: { idr: 0, eur: 0, usd: 0, count: 0 },
    };

    for (const item of countryExpenses) {
      totalIdr += item.amountIdr;
      totalEur += item.amountEur;
      totalUsd += item.amountUsd;
      uniqueDates.add(item.date);
      byCat[item.category].idr += item.amountIdr;
      byCat[item.category].eur += item.amountEur;
      byCat[item.category].usd += item.amountUsd;
      byCat[item.category].count += 1;
    }

    const categories = EXPENSE_CATEGORIES.map((meta) => {
      const stats = byCat[meta.id];
      const pct = totalEur > 0 ? Math.round((stats.eur / totalEur) * 100) : 0;
      return { ...meta, ...stats, pct };
    });

    const topCategory = [...categories].sort((a, b) => b.eur - a.eur)[0];
    const dayCount = Math.max(1, uniqueDates.size);

    return {
      totalIdr: Math.round(totalIdr),
      totalEur: Math.round(totalEur * 100) / 100,
      totalUsd: Math.round(totalUsd * 100) / 100,
      categories,
      topCategory: topCategory && topCategory.eur > 0 ? topCategory : null,
      dailyAvgEur: Math.round((totalEur / dayCount) * 100) / 100,
      dailyAvgUsd: Math.round((totalUsd / dayCount) * 100) / 100,
      dayCount: uniqueDates.size,
    };
  }, [countryExpenses]);

  // Visible table footer totals (respects category filter)
  const visibleTotals = useMemo(() => {
    return visibleExpenses.reduce(
      (acc, item) => ({
        idr: acc.idr + item.amountIdr,
        eur: Math.round((acc.eur + item.amountEur) * 100) / 100,
        usd: Math.round((acc.usd + item.amountUsd) * 100) / 100,
      }),
      { idr: 0, eur: 0, usd: 0 },
    );
  }, [visibleExpenses]);

  // Live conversion preview for the amount currently typed
  const parsedAmount = useMemo(() => {
    const normalized = amountRaw.replace(/\s+/g, '').replace(',', '.');
    const n = Number(normalized);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [amountRaw]);

  const liveConversion = useMemo(
    () => convertAmount(parsedAmount, inputCurrency, fx.rates),
    [parsedAmount, inputCurrency, fx.rates],
  );

  const handleAddCountrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customCountryName.trim().slice(0, 64);
    if (!cleaned) return;
    const existing = countryBudgets[cleaned];
    onUpdateCountryBudget(cleaned, {
      targetEur: existing?.targetEur ?? 0,
      defaultCurrency: customCountryCurrency,
    });
    setSelectedCountry(cleaned);
    setCustomCountryName('');
    setShowAddCountry(false);
  };

  const handleSelectPresetCountry = (name: string, currency: string) => {
    const existing = countryBudgets[name];
    onUpdateCountryBudget(name, {
      targetEur: existing?.targetEur ?? 0,
      defaultCurrency: currency,
    });
    setSelectedCountry(name);
    setShowAddCountry(false);
  };

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedAmount <= 0) {
      setFormError(tx.errInvalidAmount);
      return;
    }
    const targetCountry = selectedCountry === 'ALL' ? DEFAULT_EXPENSE_COUNTRY : selectedCountry;
    const conv = convertAmount(parsedAmount, inputCurrency, fx.rates);

    const newExpense: TripExpense = {
      id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      country: targetCountry,
      category,
      title: title.trim().slice(0, 140) || getCategoryLabel(category),
      date: date || new Date().toISOString().slice(0, 10),
      inputCurrency,
      inputAmount: Math.round(parsedAmount * 100) / 100,
      amountIdr: conv.amountIdr,
      amountEur: conv.amountEur,
      amountUsd: conv.amountUsd,
      rateIdrPerEur: conv.rateIdrPerEur,
      rateIdrPerUsd: conv.rateIdrPerUsd,
      createdAt: new Date().toISOString(),
    };

    onAddExpense(newExpense);
    setAmountRaw('');
    setTitle('');
    setFormError(null);
  };

  const handleApplyQuickPreset = (preset: (typeof BALI_QUICK_PRESETS)[number]) => {
    const label = lang === 'tr' ? preset.titleTr : lang === 'de' ? preset.titleDe : preset.titleEn;
    setCategory(preset.category);
    setTitle(label);
    setInputCurrency('IDR');
    setAmountRaw(String(preset.amountIdr));
    setFormError(null);
  };

  const handleSaveBudgetGoal = () => {
    if (selectedCountry === 'ALL') return;
    const val = Number(budgetDraft.replace(',', '.'));
    const safeTarget = Number.isFinite(val) && val > 0 ? Math.round(val) : 0;
    onUpdateCountryBudget(selectedCountry, {
      targetEur: safeTarget,
      defaultCurrency: inputCurrency,
    });
  };

  const handleExportCsv = () => {
    const headers = ['Country', 'Date', 'Category', 'Description', 'LocalCurrency', 'LocalAmount', 'IDR', 'EUR', 'USD'];
    const rows = visibleExpenses.map((e) => [
      `"${e.country.replace(/"/g, '""')}"`,
      e.date,
      `"${getCategoryLabel(e.category)}"`,
      `"${e.title.replace(/"/g, '""')}"`,
      e.inputCurrency,
      e.inputAmount,
      e.amountIdr,
      e.amountEur.toFixed(2),
      e.amountUsd.toFixed(2),
    ]);
    const csv = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = (selectedCountry === 'ALL' ? 'all-countries' : selectedCountry)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.download = `for-melly-budget-${slug}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Donut SVG geometry (r = 58, circumference = 364.42)
  const donutRadius = 58;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutSegments = useMemo(() => {
    if (summary.totalEur <= 0) return [];
    let offset = 0;
    return summary.categories
      .filter((c) => c.eur > 0)
      .map((c) => {
        const fraction = c.eur / summary.totalEur;
        const length = fraction * donutCircumference;
        const seg = {
          ...c,
          strokeDasharray: `${Math.max(2, length - 2)} ${donutCircumference}`,
          strokeDashoffset: -offset,
        };
        offset += length;
        return seg;
      });
  }, [summary, donutCircumference]);

  const activeBudgetTarget =
    selectedCountry !== 'ALL' ? countryBudgets[selectedCountry]?.targetEur || 0 : 0;
  const budgetPct =
    activeBudgetTarget > 0 ? Math.min(100, Math.round((summary.totalEur / activeBudgetTarget) * 100)) : 0;
  const isOverBudget = activeBudgetTarget > 0 && summary.totalEur > activeBudgetTarget;

  const activeDisplayTotal =
    displayCurrency === 'EUR'
      ? formatMoney(summary.totalEur / splitPeople, 'EUR')
      : displayCurrency === 'USD'
        ? formatMoney(summary.totalUsd / splitPeople, 'USD')
        : formatMoney(summary.totalIdr / splitPeople, 'IDR');

  const rateIdrPerEur = Math.round(fx.rates.IDR || 17500);
  const rateIdrPerUsd = Math.round((fx.rates.IDR || 17500) / (fx.rates.USD || 1.08));

  return (
    <div className="space-y-6">
      {/* Header & Country Switcher */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]">
              {tx.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#8BA398]">{tx.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
            <span className="font-mono tabular-nums">
              1 € = {rateIdrPerEur.toLocaleString('de-DE')} IDR
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              1 $ = {rateIdrPerUsd.toLocaleString('de-DE')} IDR
            </span>
            <button
              type="button"
              onClick={() => void handleRefreshRates()}
              disabled={refreshingFx}
              title={tx.refreshRates}
              aria-label={tx.refreshRates}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#1E372D] bg-[#0B1914] text-[#C8D6CF] hover:text-[#E5A93B] hover:border-[#E5A93B]/50 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshingFx ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{fx.source === 'live' ? tx.rateLiveLabel : tx.rateRefLabel}</span>
            </button>
          </div>
        </div>

        {/* Country Selector Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCountry('ALL')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCountry === 'ALL'
                ? 'bg-[#173027] text-[#E5A93B] border-[#E5A93B]/60'
                : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tx.allCountriesBtn}</span>
            <span className="font-mono text-[11px] opacity-80 tabular-nums">
              ({expenses.length})
            </span>
          </button>

          {availableCountries.map((countryName) => {
            const count = expenses.filter((e) => e.country === countryName).length;
            const active = selectedCountry === countryName;
            return (
              <button
                key={countryName}
                type="button"
                onClick={() => setSelectedCountry(countryName)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/60'
                    : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
                }`}
              >
                <span>{countryName}</span>
                {count > 0 && (
                  <span className="font-mono text-[11px] text-[#E5A93B] tabular-nums">
                    ({count})
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowAddCountry((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-dashed border-[#2C4E40] bg-[#08130F] text-[#6EE7B7] hover:border-[#6EE7B7] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tx.addCountryBtn}</span>
          </button>
        </div>

        {/* Compact Inline Add Country Drawer */}
        {showAddCountry && (
          <div className="rounded-2xl border border-[#223F33] bg-[#0B1914] p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_COUNTRIES.filter((p) => !availableCountries.includes(p.name)).map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => handleSelectPresetCountry(p.name, p.currency)}
                  className="px-2.5 py-1.5 rounded-lg border border-[#1E372D] bg-[#08130F] hover:border-[#E5A93B]/60 text-xs text-[#C8D6CF] hover:text-[#F3F5F2] transition-colors cursor-pointer"
                >
                  {p.name} <span className="font-mono text-[10px] text-[#8BA398]">{p.currency}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleAddCountrySubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <input
                type="text"
                maxLength={64}
                value={customCountryName}
                onChange={(e) => setCustomCountryName(e.target.value)}
                placeholder={tx.countryNamePlaceholder}
                className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
              />
              <select
                value={customCountryCurrency}
                onChange={(e) => setCustomCountryCurrency(e.target.value)}
                aria-label={tx.currencyLabel}
                className="px-3 py-2 text-xs sm:text-sm font-mono bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_CURRENCIES.map((code) => (
                  <option key={code} value={code} className="bg-[#0D1C17]">
                    {code} ({CURRENCY_SYMBOLS[code] || code})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {tx.createCountryBtn}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Add Expense Form Card (Simple, Accessible, Auto-Converting) */}
      <form
        onSubmit={handleSaveExpense}
        className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#F3F5F2]">
            {tx.addExpenseHeading(
              selectedCountry === 'ALL' ? DEFAULT_EXPENSE_COUNTRY : selectedCountry,
            )}
          </h3>
          {selectedCountry === DEFAULT_EXPENSE_COUNTRY && countryExpenses.length === 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {BALI_QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.titleEn}
                  type="button"
                  onClick={() => handleApplyQuickPreset(preset)}
                  className="px-2.5 py-1 rounded-lg border border-[#1E372D] bg-[#08130F] hover:border-[#E5A93B]/60 text-[11px] text-[#A8BEB4] hover:text-[#F3F5F2] transition-colors cursor-pointer"
                >
                  + {lang === 'tr' ? preset.titleTr : lang === 'de' ? preset.titleDe : preset.titleEn}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 5 Clean Category Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {EXPENSE_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                aria-pressed={active}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/70'
                    : 'bg-[#08130F] text-[#8BA398] border-[#1A3128] hover:text-[#F3F5F2] hover:border-[#2A4B3E]'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                />
                <CategoryIcon category={cat.id} className="h-3.5 w-3.5 shrink-0" />
                <span>{getCategoryLabel(cat.id)}</span>
              </button>
            );
          })}
        </div>

        {/* Inputs Row: Amount + Currency + Short Description + Date + Save */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 flex gap-2">
            <div className="flex-1">
              <label htmlFor="exp-amount" className="block text-[11px] text-[#8BA398] mb-1">
                {tx.amountLabel}
              </label>
              <input
                id="exp-amount"
                type="text"
                inputMode="decimal"
                value={amountRaw}
                onChange={(e) => {
                  setAmountRaw(e.target.value);
                  setFormError(null);
                }}
                placeholder={inputCurrency === 'IDR' ? '150000' : '45'}
                className="w-full px-3.5 py-2.5 font-mono text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#526B60] focus:border-[#E5A93B] focus:outline-none tabular-nums"
              />
            </div>
            <div className="w-24 shrink-0">
              <label htmlFor="exp-currency" className="block text-[11px] text-[#8BA398] mb-1">
                {tx.currencyLabel}
              </label>
              <select
                id="exp-currency"
                value={inputCurrency}
                onChange={(e) => setInputCurrency(e.target.value)}
                className="w-full px-2.5 py-2.5 font-mono text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_CURRENCIES.map((code) => (
                  <option key={code} value={code} className="bg-[#0D1C17]">
                    {code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="exp-title" className="block text-[11px] text-[#8BA398] mb-1">
              {tx.descriptionLabel}
            </label>
            <input
              id="exp-title"
              type="text"
              maxLength={140}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tx.descriptionPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#526B60] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="exp-date" className="block text-[11px] text-[#8BA398] mb-1">
              {tx.dateLabel}
            </label>
            <input
              id="exp-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-2.5 py-2.5 font-mono text-xs sm:text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {tx.addBtn}
            </button>
          </div>
        </div>

        {/* Live Automatic IDR -> EUR & USD Conversion Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#182E25] text-xs">
          {parsedAmount > 0 ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
              <span className="text-[#8BA398] font-sans">{tx.autoConvertPreview}:</span>
              <span className="text-[#F3F5F2] font-semibold">
                {formatMoney(liveConversion.amountIdr, 'IDR')}
              </span>
              <span className="text-[#416456]" aria-hidden="true">·</span>
              <span className="text-[#E5A93B] font-semibold">
                {formatMoney(liveConversion.amountEur, 'EUR')}
              </span>
              <span className="text-[#416456]" aria-hidden="true">·</span>
              <span className="text-[#6EE7B7] font-semibold">
                {formatMoney(liveConversion.amountUsd, 'USD')}
              </span>
            </div>
          ) : (
            <p className="text-[#7F968B]">{tx.autoConvertHint}</p>
          )}

          {formError && <p className="text-[#FCA5A5] font-medium">{formError}</p>}
        </div>
      </form>

      {/* Charts + Category Breakdown Section */}
      {countryExpenses.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: SVG Donut Chart + Per-Person Split + Optional Budget Target */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F3F5F2]">{tx.chartTitle}</h3>
              <div className="inline-flex items-center rounded-lg bg-[#08130F] border border-[#1A3128] p-0.5">
                {(['EUR', 'USD', 'IDR'] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setDisplayCurrency(curr)}
                    className={`px-2 py-1 text-[11px] font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                      displayCurrency === curr
                        ? 'bg-[#173027] text-[#E5A93B]'
                        : 'text-[#8BA398] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive SVG Donut */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="relative h-40 w-40 shrink-0">
                <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90" role="img" aria-label={tx.chartTitle}>
                  <circle
                    cx="75"
                    cy="75"
                    r={donutRadius}
                    fill="none"
                    stroke="#13261F"
                    strokeWidth="16"
                  />
                  {donutSegments.map((seg) => {
                    const isFocused =
                      hoveredCategory === seg.id || categoryFilter === seg.id;
                    return (
                      <circle
                        key={seg.id}
                        cx="75"
                        cy="75"
                        r={donutRadius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isFocused ? '19' : '16'}
                        strokeDasharray={seg.strokeDasharray}
                        strokeDashoffset={seg.strokeDashoffset}
                        className="transition-all duration-200 cursor-pointer"
                        onMouseEnter={() => setHoveredCategory(seg.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                        onClick={() =>
                          setCategoryFilter((prev) => (prev === seg.id ? 'ALL' : seg.id))
                        }
                      />
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-3">
                  <span className="text-[10px] text-[#8BA398]">
                    {splitPeople > 1 ? tx.perPersonLabel(splitPeople) : tx.totalLabel}
                  </span>
                  <span className="mt-0.5 font-mono text-sm font-bold text-[#F3F5F2] tabular-nums">
                    {activeDisplayTotal}
                  </span>
                </div>
              </div>

              <div className="flex-1 w-full space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-[#182E25] pb-2">
                  <span className="text-[#8BA398]">EUR</span>
                  <span className="font-mono font-bold text-[#E5A93B] tabular-nums">
                    {formatMoney(summary.totalEur / splitPeople, 'EUR')}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#182E25] pb-2">
                  <span className="text-[#8BA398]">USD</span>
                  <span className="font-mono font-bold text-[#6EE7B7] tabular-nums">
                    {formatMoney(summary.totalUsd / splitPeople, 'USD')}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#182E25] pb-2">
                  <span className="text-[#8BA398]">IDR</span>
                  <span className="font-mono font-semibold text-[#F3F5F2] tabular-nums">
                    {formatMoney(summary.totalIdr / splitPeople, 'IDR')}
                  </span>
                </div>

                {/* Per-Person Split Selector */}
                <div className="flex items-center justify-between pt-0.5">
                  <span className="inline-flex items-center gap-1.5 text-[#8BA398]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tx.splitLabel}</span>
                  </span>
                  <div className="inline-flex items-center gap-1">
                    {[1, 2, 3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setSplitPeople(n)}
                        className={`h-6 w-6 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                          splitPeople === n
                            ? 'bg-[#E5A93B] text-[#07110E]'
                            : 'bg-[#08130F] text-[#8BA398] hover:text-[#F3F5F2]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Smart 1-line Insight + Optional Country Budget Target */}
            <div className="pt-4 border-t border-[#182E25] space-y-3">
              {summary.topCategory && (
                <p className="text-xs text-[#A8BEB4]">
                  {tx.insightLine(
                    formatMoney(summary.dailyAvgEur, 'EUR'),
                    getCategoryLabel(summary.topCategory.id),
                    summary.topCategory.pct,
                  )}
                </p>
              )}

              {selectedCountry !== 'ALL' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="country-budget-goal" className="text-[11px] text-[#8BA398] whitespace-nowrap">
                      {tx.budgetGoalLabel} (€)
                    </label>
                    <input
                      id="country-budget-goal"
                      type="text"
                      inputMode="decimal"
                      value={budgetDraft}
                      onChange={(e) => setBudgetDraft(e.target.value)}
                      onBlur={handleSaveBudgetGoal}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveBudgetGoal();
                        }
                      }}
                      placeholder="1500"
                      className="w-24 px-2.5 py-1 font-mono text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none tabular-nums"
                    />
                    {activeBudgetTarget > 0 && (
                      <span
                        className={`ml-auto font-mono text-[11px] font-semibold tabular-nums ${
                          isOverBudget ? 'text-[#FCA5A5]' : 'text-[#6EE7B7]'
                        }`}
                      >
                        {isOverBudget
                          ? tx.overBudgetLabel(
                              formatMoney(summary.totalEur - activeBudgetTarget, 'EUR'),
                            )
                          : `${budgetPct}%`}
                      </span>
                    )}
                  </div>
                  {activeBudgetTarget > 0 && (
                    <div className="h-1.5 w-full rounded-full bg-[#152B23] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isOverBudget
                            ? 'bg-[#FB7185]'
                            : budgetPct > 80
                              ? 'bg-[#E5A93B]'
                              : 'bg-[#10B981]'
                        }`}
                        style={{ width: `${Math.max(4, budgetPct)}%` }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Individual Category Breakdown Bars (Clickable Filter) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F3F5F2]">{tx.categoryBreakdownTitle}</h3>
              {categoryFilter !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => setCategoryFilter('ALL')}
                  className="text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
                >
                  {tx.clearFilterBtn}
                </button>
              )}
            </div>

            <div className="space-y-3">
              {summary.categories.map((cat) => {
                const isSelected = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setCategoryFilter((prev) => (prev === cat.id ? 'ALL' : cat.id))
                    }
                    onMouseEnter={() => setHoveredCategory(cat.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#152C24] border-[#E5A93B]/60'
                        : 'bg-[#08130F] border-[#1A3128] hover:border-[#2C4F41]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#F3F5F2]">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: cat.color }}
                          aria-hidden="true"
                        />
                        <span>{getCategoryLabel(cat.id)}</span>
                        <span className="font-mono text-[11px] font-normal text-[#7F968B] tabular-nums">
                          · {cat.count} · {cat.pct}%
                        </span>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                        <span className="text-[#E5A93B] font-semibold">
                          {formatMoney(cat.eur, 'EUR')}
                        </span>
                        <span className="text-[#6EE7B7]">
                          {formatMoney(cat.usd, 'USD')}
                        </span>
                        <span className="hidden sm:inline text-[#8BA398]">
                          {formatMoney(cat.idr, 'IDR')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-1.5 w-full rounded-full bg-[#13261F] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${cat.eur > 0 ? Math.max(3, cat.pct) : 0}%`,
                          backgroundColor: cat.color,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Simple, Accessible Expense Table (Separate IDR / EUR / USD Columns) */}
      <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#182E25] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F5F2]">
            <span>{tx.tableTitle}</span>
            <span className="font-mono text-xs font-normal text-[#8BA398] tabular-nums">
              ({visibleExpenses.length})
            </span>
          </div>

          {visibleExpenses.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#244236] bg-[#08130F] hover:border-[#6EE7B7]/60 text-xs font-semibold text-[#C8D6CF] hover:text-[#F3F5F2] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
              <span>{tx.exportCsvBtn}</span>
            </button>
          )}
        </div>

        {visibleExpenses.length === 0 ? (
          <div className="px-5 py-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#F3F5F2]">{tx.emptyTitle}</p>
            <p className="text-xs text-[#8BA398] max-w-md mx-auto">{tx.emptyBody}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#182E25] bg-[#091511] text-[11px] font-semibold text-[#8BA398]">
                  <th className="py-3 pl-5 pr-3">{tx.colItem}</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">{tx.colIdr}</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">EUR (€)</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">USD ($)</th>
                  <th className="py-3 pl-2 pr-5 text-right w-12">
                    <span className="sr-only">{tx.deleteAria}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#152921] text-xs sm:text-sm">
                {visibleExpenses.map((item) => {
                  const catMeta = EXPENSE_CATEGORIES.find((c) => c.id === item.category);
                  return (
                    <tr key={item.id} className="hover:bg-[#11241D]/60 transition-colors">
                      <td className="py-3 pl-5 pr-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: catMeta?.color || '#10B981' }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-[#F3F5F2] truncate">{item.title}</p>
                            <p className="text-[11px] text-[#7F968B]">
                              {getCategoryLabel(item.category)}
                              {selectedCountry === 'ALL' ? ` · ${item.country}` : ''}
                              {' · '}
                              <span className="font-mono">{item.date}</span>
                              {item.inputCurrency !== 'IDR' &&
                                item.inputCurrency !== 'EUR' &&
                                item.inputCurrency !== 'USD' && (
                                  <span className="font-mono">
                                    {' · '}
                                    {formatMoney(item.inputAmount, item.inputCurrency)}
                                  </span>
                                )}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs text-[#C8D6CF] whitespace-nowrap tabular-nums">
                        {formatMoney(item.amountIdr, 'IDR')}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs sm:text-sm font-semibold text-[#E5A93B] whitespace-nowrap tabular-nums">
                        {formatMoney(item.amountEur, 'EUR')}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs sm:text-sm font-semibold text-[#6EE7B7] whitespace-nowrap tabular-nums">
                        {formatMoney(item.amountUsd, 'USD')}
                      </td>
                      <td className="py-3 pl-2 pr-5 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteExpense(item.id)}
                          aria-label={`${item.title} — ${tx.deleteAria}`}
                          className="h-7 w-7 rounded-lg text-[#7F968B] hover:text-[#FCA5A5] hover:bg-[#2A1215] inline-flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#223F33] bg-[#091511] font-mono text-xs sm:text-sm font-bold">
                  <td className="py-3.5 pl-5 pr-3 font-sans text-[#F3F5F2]">{tx.totalLabel}</td>
                  <td className="py-3.5 px-3 text-right text-[#F3F5F2] whitespace-nowrap tabular-nums">
                    {formatMoney(visibleTotals.idr, 'IDR')}
                  </td>
                  <td className="py-3.5 px-3 text-right text-[#E5A93B] whitespace-nowrap tabular-nums">
                    {formatMoney(visibleTotals.eur, 'EUR')}
                  </td>
                  <td className="py-3.5 px-3 text-right text-[#6EE7B7] whitespace-nowrap tabular-nums">
                    {formatMoney(visibleTotals.usd, 'USD')}
                  </td>
                  <td className="py-3.5 pl-2 pr-5" />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {/* Country-by-Country Comparison Grid when viewing ALL countries */}
      {selectedCountry === 'ALL' && expenses.length > 0 && (
        <CountrySpendingSummaryGrid
          expenses={expenses}
          onSelectCountry={(country) => setSelectedCountry(country)}
        />
      )}
    </div>
  );
}

interface CountrySpendingSummaryGridProps {
  expenses: TripExpense[];
  onSelectCountry: (country: string) => void;
}

export function CountrySpendingSummaryGrid({
  expenses,
  onSelectCountry,
}: CountrySpendingSummaryGridProps) {
  const { t } = useLanguage();
  const tx = t.expenseCalc;

  const countryCards = useMemo(() => {
    const grouped = new Map<string, TripExpense[]>();
    for (const exp of expenses) {
      const list = grouped.get(exp.country) || [];
      list.push(exp);
      grouped.set(exp.country, list);
    }

    return Array.from(grouped.entries())
      .map(([country, list]) => {
        let totalEur = 0;
        let totalUsd = 0;
        let totalIdr = 0;
        const catTotals: Record<ExpenseCategory, number> = {
          food: 0,
          transport: 0,
          accommodation: 0,
          transfer: 0,
          tour: 0,
        };
        for (const item of list) {
          totalEur += item.amountEur;
          totalUsd += item.amountUsd;
          totalIdr += item.amountIdr;
          catTotals[item.category] += item.amountEur;
        }
        const categories = EXPENSE_CATEGORIES.map((meta) => ({
          ...meta,
          eur: Math.round(catTotals[meta.id] * 100) / 100,
          pct: totalEur > 0 ? Math.round((catTotals[meta.id] / totalEur) * 100) : 0,
        })).filter((c) => c.eur > 0);

        return {
          country,
          count: list.length,
          totalEur: Math.round(totalEur * 100) / 100,
          totalUsd: Math.round(totalUsd * 100) / 100,
          totalIdr: Math.round(totalIdr),
          categories,
        };
      })
      .sort((a, b) => b.totalEur - a.totalEur);
  }, [expenses]);

  if (countryCards.length === 0) {
    return (
      <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#F3F5F2]">{tx.summaryCountriesTitle}</h3>
          <p className="mt-1 text-xs text-[#8BA398]">{tx.summaryCountriesEmpty}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectCountry(DEFAULT_EXPENSE_COUNTRY)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>{tx.openCalculatorBtn}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[#F3F5F2]">{tx.summaryCountriesTitle}</h3>
        <span className="font-mono text-xs text-[#8BA398] tabular-nums">
          {tx.countryCountLabel(countryCards.length)}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {countryCards.map((card) => (
          <div
            key={card.country}
            className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-lg font-bold text-[#F3F5F2]">{card.country}</h4>
                <p className="text-xs text-[#8BA398] font-mono tabular-nums">
                  {card.count} {tx.entriesUnit} · {formatMoney(card.totalIdr, 'IDR')}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <p className="text-base font-bold text-[#E5A93B]">
                  {formatMoney(card.totalEur, 'EUR')}
                </p>
                <p className="text-xs text-[#6EE7B7]">{formatMoney(card.totalUsd, 'USD')}</p>
              </div>
            </div>

            {/* Stacked Category Distribution Bar */}
            <div className="h-2.5 w-full rounded-full bg-[#13261F] overflow-hidden flex">
              {card.categories.map((cat) => (
                <div
                  key={cat.id}
                  style={{ width: `${Math.max(4, cat.pct)}%`, backgroundColor: cat.color }}
                  title={`${tx.categories[cat.id]}: ${formatMoney(cat.eur, 'EUR')} (${cat.pct}%)`}
                />
              ))}
            </div>

            {/* Individual Category Mini-Bars */}
            <div className="space-y-2">
              {card.categories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-[#C8D6CF]">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: cat.color }}
                      aria-hidden="true"
                    />
                    <span>{tx.categories[cat.id]}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono tabular-nums">
                    <span className="text-[#8BA398]">{cat.pct}%</span>
                    <span className="text-[#F3F5F2] font-semibold">
                      {formatMoney(cat.eur, 'EUR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#182E25] flex justify-end">
              <button
                type="button"
                onClick={() => onSelectCountry(card.country)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
              >
                <span>{tx.inspectCountryBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
