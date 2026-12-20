import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BedDouble,
  Bus,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Globe,
  Layers,
  List,
  LogIn,
  Pencil,
  PieChart,
  PlaneLanding,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Users,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  FALLBACK_EXCHANGE_RATES,
  fetchLiveExchangeRates,
  type AuthMember,
  type LiveExchangeRatesResponse,
} from '../services/memberAuthApi';
import type {
  CountryBudgetConfig,
  ExpenseCategory,
  NavSection,
  TripExpense,
} from '../types/bali';
import type { AuthModalMode } from './MemberAuthModal';
import {
  convertAmount,
  CountrySpendingSummaryGrid,
  DEFAULT_EXPENSE_COUNTRY,
  EXPENSE_CATEGORIES,
  formatMoney,
  PRESET_COUNTRIES,
} from './TripExpenseCalculator';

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

const QUICK_PRESETS: Array<{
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
    amountIdr: 95000,
  },
  {
    category: 'transport',
    titleTr: 'Günlük scooter kiralama',
    titleEn: 'Daily scooter rental',
    titleDe: 'Roller-Miete (Tag)',
    amountIdr: 90000,
  },
  {
    category: 'accommodation',
    titleTr: 'Butik villa / otel (1 gece)',
    titleEn: 'Boutique villa / hotel (1 night)',
    titleDe: 'Boutique-Villa / Hotel (1 Nacht)',
    amountIdr: 1450000,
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

function CategoryIcon({
  category,
  className,
}: {
  category: ExpenseCategory;
  className?: string;
}) {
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

interface ExpenseCalculatorSectionProps {
  user: AuthMember | null;
  expenses: TripExpense[];
  countryBudgets: Record<string, CountryBudgetConfig>;
  initialCountry?: string;
  onAddExpense: (expense: TripExpense) => void;
  onUpdateExpense: (expense: TripExpense) => void;
  onDeleteExpense: (id: string) => void;
  onUpdateCountryBudget: (country: string, config: CountryBudgetConfig) => void;
  onOpenAuthModal: (mode: AuthModalMode) => void;
  onNavigate: (section: NavSection) => void;
}

type LedgerViewMode = 'grouped' | 'table';
type SortMode = 'date_desc' | 'amount_desc' | 'amount_asc' | 'category';

export function ExpenseCalculatorSection({
  user,
  expenses,
  countryBudgets,
  initialCountry,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
  onUpdateCountryBudget,
  onOpenAuthModal,
  onNavigate,
}: ExpenseCalculatorSectionProps) {
  const { lang, t } = useLanguage();
  const tx = t.expenseCalc;

  const isTr = lang === 'tr';
  const isDe = lang === 'de';

  const copy = useMemo(
    () => ({
      kicker: isTr
        ? 'SEYAHAT & TUR HESAPLAMA PANELİ'
        : isDe
          ? 'REISE- & TOURKOSTEN-PANEL'
          : 'TRIP & TOUR EXPENSE PANEL',
      heroTitle: isTr
        ? 'Kapsamlı Harcama & Bütçe Merkezi'
        : isDe
          ? 'Umfassendes Ausgaben- & Budgetzentrum'
          : 'Comprehensive Trip Expense & Budget Center',
      heroSubtitle: isTr
        ? 'Yemek, ulaşım, konaklama, transfer ve tur harcamalarınızı ülke ülke ayrı kategorilerde kaydedin; güncel kur ile IDR, EUR ve USD toplamlarını anında görün.'
        : isDe
          ? 'Erfassen Sie Essen, Transport, Unterkunft, Transfer und Touren getrennt nach Kategorien & Ländern — mit automatischer IDR-, EUR- und USD-Umrechnung.'
          : 'Track food, transport, accommodation, transfer, and tour spending by category and country with live IDR, EUR, and USD conversion.',
      backToMember: isTr ? 'Üye Paneli' : isDe ? 'Mitgliederbereich' : 'Member Panel',
      memberSynced: isTr
        ? 'Hesabınıza otomatik kaydediliyor'
        : isDe
          ? 'Automatisch im Konto gespeichert'
          : 'Auto-saved to your account',
      guestSaveCta: isTr
        ? 'Giriş Yap & Buluta Kaydet'
        : isDe
          ? 'Anmelden & sichern'
          : 'Sign In to Sync',
      kpiTotalTitle: isTr ? 'Genel Toplam Harcama' : isDe ? 'Gesamtausgaben' : 'Total Spending',
      kpiPerPersonTitle: isTr
        ? 'Kişi Başı & Günlük Ort.'
        : isDe
          ? 'Pro Person & Tagesschnitt'
          : 'Per Person & Daily Avg',
      kpiTopCategoryTitle: isTr
        ? 'En Yüksek Kategori'
        : isDe
          ? 'Größte Kategorie'
          : 'Highest Category',
      kpiBudgetTitle: isTr
        ? 'Ülke & Bütçe Durumu'
        : isDe
          ? 'Land & Budgetstatus'
          : 'Country & Budget Status',
      noDataYet: isTr ? 'Henüz kayıt yok' : isDe ? 'Noch keine Einträge' : 'No entries yet',
      dailyAvgWord: isTr ? 'günlük ort.' : isDe ? 'pro Tag' : 'daily avg',
      categoryCardsTitle: isTr
        ? 'Kategori Kategori Harcama Özeti'
        : isDe
          ? 'Ausgaben nach Kategorien'
          : 'Category-by-Category Summary',
      categoryCardsHint: isTr
        ? 'Bir kategoriye tıklayarak filtreleyin veya + Ekle ile doğrudan o kategoriye harcama girin.'
        : isDe
          ? 'Klicken Sie eine Kategorie zum Filtern an oder fügen Sie mit + direkt Einträge hinzu.'
          : 'Click any category to filter or use + Add to log an expense directly into that category.',
      quickAddShort: isTr ? 'Ekle' : isDe ? 'Hinzufügen' : 'Add',
      shareLabel: isTr ? 'Pay' : isDe ? 'Anteil' : 'Share',
      viewGrouped: isTr
        ? 'Kategori Kategori Görünüm'
        : isDe
          ? 'Nach Kategorien gruppiert'
          : 'Grouped by Category',
      viewTable: isTr ? 'Tüm Liste Tablosu' : isDe ? 'Gesamtliste (Tabelle)' : 'Full Ledger Table',
      hideEmptyCategories: isTr
        ? 'Boş kategorileri gizle'
        : isDe
          ? 'Leere Kategorien ausblenden'
          : 'Hide empty categories',
      searchPlaceholder: isTr
        ? 'Harcama ara (örn: Warung, Villa, Transfer)...'
        : isDe
          ? 'Ausgaben suchen (z. B. Warung, Villa)...'
          : 'Search expenses (e.g. Warung, Villa)...',
      sortDateDesc: isTr ? 'En Yeni Tarih' : isDe ? 'Neueste zuerst' : 'Newest first',
      sortAmountDesc: isTr ? 'En Yüksek Tutar' : isDe ? 'Höchster Betrag' : 'Highest amount',
      sortAmountAsc: isTr ? 'En Düşük Tutar' : isDe ? 'Niedrigster Betrag' : 'Lowest amount',
      sortCategory: isTr ? 'Kategoriye Göre' : isDe ? 'Nach Kategorie' : 'By category',
      categorySubtotal: isTr ? 'Kategori Toplamı' : isDe ? 'Kategoriesumme' : 'Category Subtotal',
      grandTotalLabel: isTr ? 'GENEL TOPLAM' : isDe ? 'GESAMTSUMME' : 'GRAND TOTAL',
      emptyCategoryLine: isTr
        ? 'Bu kategoride henüz harcama girilmedi.'
        : isDe
          ? 'Noch keine Ausgaben in dieser Kategorie.'
          : 'No expenses logged in this category yet.',
      addToThisCategory: isTr
        ? 'Bu kategoriye harcama ekle'
        : isDe
          ? 'In diese Kategorie eintragen'
          : 'Add expense to this category',
      quantityLabel: isTr ? 'Adet / Gece' : isDe ? 'Menge / Nächte' : 'Qty / Nights',
      unitPriceHint: isTr ? 'Birim × Adet' : isDe ? 'Einzel × Menge' : 'Unit × Qty',
      editingBanner: isTr
        ? 'Kaydı düzenliyorsunuz'
        : isDe
          ? 'Eintrag wird bearbeitet'
          : 'Editing expense entry',
      saveChangesBtn: isTr ? 'Değişiklikleri Kaydet' : isDe ? 'Änderungen speichern' : 'Save Changes',
      cancelEditBtn: isTr ? 'Vazgeç' : isDe ? 'Abbrechen' : 'Cancel',
      editAria: isTr ? 'Düzenle' : isDe ? 'Bearbeiten' : 'Edit',
      dailyChartTitle: isTr
        ? 'Günlük Harcama Grafiği'
        : isDe
          ? 'Tägliches Ausgabenprofil'
          : 'Daily Spending Trend',
      dailyChartEmpty: isTr
        ? 'Harcamalar eklendikçe gün bazlı sütun grafiği burada oluşur.'
        : isDe
          ? 'Sobald Ausgaben eingetragen sind, erscheint hier der Tagesverlauf.'
          : 'Daily spending bars appear here as you add entries.',
      exportJsonBtn: isTr ? 'JSON Yedek' : isDe ? 'JSON-Backup' : 'JSON Backup',
      budgetSaveLabel: isTr ? 'Kaydet' : isDe ? 'Speichern' : 'Save',
      budgetRemaining: (val: string) =>
        isTr ? `${val} kaldı` : isDe ? `${val} übrig` : `${val} remaining`,
      countryPickerLabel: isTr ? 'Ülke / Rota' : isDe ? 'Land / Reiseziel' : 'Country / Trip',
      quickPresetsLabel: isTr ? 'Hızlı Bali Şablonları:' : isDe ? 'Bali Schnellvorlagen:' : 'Bali Quick Presets:',
      budgetOptionalPlaceholder: isTr
        ? 'Bütçe hedefi EUR (opsiyonel)'
        : isDe
          ? 'Budgetziel EUR (optional)'
          : 'Budget target EUR (optional)',
      colEntered: isTr ? 'Girilen' : isDe ? 'Eingabe' : 'Entered',
      colDate: isTr ? 'Tarih' : isDe ? 'Datum' : 'Date',
      colActions: isTr ? 'İşlem' : isDe ? 'Aktion' : 'Actions',
    }),
    [isTr, isDe],
  );

  const formRef = useRef<HTMLFormElement | null>(null);
  const amountInputRef = useRef<HTMLInputElement | null>(null);

  const [fx, setFx] = useState<LiveExchangeRatesResponse>(FALLBACK_EXCHANGE_RATES);
  const [refreshingFx, setRefreshingFx] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState<string>(
    initialCountry || DEFAULT_EXPENSE_COUNTRY,
  );
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [customCountryName, setCustomCountryName] = useState('');
  const [customCountryCurrency, setCustomCountryCurrency] = useState('EUR');
  const [customCountryBudget, setCustomCountryBudget] = useState('');

  // Form states (Add + Edit)
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null);
  const [entryCountry, setEntryCountry] = useState<string>(
    initialCountry && initialCountry !== 'ALL' ? initialCountry : DEFAULT_EXPENSE_COUNTRY,
  );
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [title, setTitle] = useState('');
  const [amountRaw, setAmountRaw] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [inputCurrency, setInputCurrency] = useState<string>('IDR');
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [formError, setFormError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Analytics & ledger controls
  const [displayCurrency, setDisplayCurrency] = useState<'EUR' | 'USD' | 'IDR'>('EUR');
  const [viewMode, setViewMode] = useState<LedgerViewMode>('grouped');
  const [hideEmptyGroups, setHideEmptyGroups] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Record<ExpenseCategory, boolean>>({
    food: false,
    transport: false,
    accommodation: false,
    transfer: false,
    tour: false,
  });
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [hoveredCategory, setHoveredCategory] = useState<ExpenseCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('date_desc');
  const [splitPeople, setSplitPeople] = useState<number>(1);
  const [budgetDraft, setBudgetDraft] = useState<string>('');

  useEffect(() => {
    if (initialCountry) {
      setSelectedCountry(initialCountry);
      if (initialCountry !== 'ALL') {
        setEntryCountry(initialCountry);
      }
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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Dynamic country workspace list
  const availableCountries = useMemo(() => {
    const set = new Set<string>([DEFAULT_EXPENSE_COUNTRY]);
    expenses.forEach((e) => set.add(e.country));
    Object.keys(countryBudgets).forEach((c) => set.add(c));
    return Array.from(set);
  }, [expenses, countryBudgets]);

  // Totals per country (for country switcher badges)
  const countryTotalsEur = useMemo(() => {
    const map: Record<string, { eur: number; count: number }> = {};
    for (const exp of expenses) {
      if (!map[exp.country]) map[exp.country] = { eur: 0, count: 0 };
      map[exp.country].eur += exp.amountEur;
      map[exp.country].count += 1;
    }
    return map;
  }, [expenses]);

  // Sync default currency & budget draft on active country change
  useEffect(() => {
    if (selectedCountry === 'ALL') return;
    if (!editingExpenseId) {
      setEntryCountry(selectedCountry);
      const saved = countryBudgets[selectedCountry];
      if (saved?.defaultCurrency) {
        setInputCurrency(saved.defaultCurrency);
      } else {
        const preset = PRESET_COUNTRIES.find((p) => p.name === selectedCountry);
        setInputCurrency(preset ? preset.currency : 'EUR');
      }
    }
    const savedBudget = countryBudgets[selectedCountry];
    setBudgetDraft(savedBudget && savedBudget.targetEur > 0 ? String(savedBudget.targetEur) : '');
  }, [selectedCountry, countryBudgets, editingExpenseId]);

  const handleRefreshRates = async () => {
    if (refreshingFx) return;
    setRefreshingFx(true);
    try {
      const next = await fetchLiveExchangeRates(true);
      setFx(next);
      showToast(isTr ? 'Kurlar güncellendi' : isDe ? 'Kurse aktualisiert' : 'Exchange rates updated');
    } finally {
      setRefreshingFx(false);
    }
  };

  const getCategoryLabel = (cat: ExpenseCategory): string => tx.categories[cat];

  // Expenses scoped to selected country (or ALL)
  const scopedExpenses = useMemo(() => {
    return selectedCountry === 'ALL'
      ? expenses
      : expenses.filter((e) => e.country === selectedCountry);
  }, [expenses, selectedCountry]);

  // Search + filter + sort for ledger
  const filteredAndSortedExpenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = scopedExpenses.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.date.includes(q) ||
        getCategoryLabel(item.category).toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sortMode) {
        case 'amount_desc':
          return b.amountEur - a.amountEur;
        case 'amount_asc':
          return a.amountEur - b.amountEur;
        case 'category': {
          const catOrder =
            EXPENSE_CATEGORIES.findIndex((c) => c.id === a.category) -
            EXPENSE_CATEGORIES.findIndex((c) => c.id === b.category);
          return catOrder !== 0 ? catOrder : b.date.localeCompare(a.date);
        }
        case 'date_desc':
        default:
          if (a.date !== b.date) return b.date.localeCompare(a.date);
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [scopedExpenses, categoryFilter, searchQuery, sortMode]);

  // Comprehensive summary for active scope
  const summary = useMemo(() => {
    let totalIdr = 0;
    let totalEur = 0;
    let totalUsd = 0;
    const uniqueDates = new Set<string>();
    const uniqueCountries = new Set<string>();

    const byCat: Record<
      ExpenseCategory,
      { idr: number; eur: number; usd: number; count: number; items: TripExpense[] }
    > = {
      food: { idr: 0, eur: 0, usd: 0, count: 0, items: [] },
      transport: { idr: 0, eur: 0, usd: 0, count: 0, items: [] },
      accommodation: { idr: 0, eur: 0, usd: 0, count: 0, items: [] },
      transfer: { idr: 0, eur: 0, usd: 0, count: 0, items: [] },
      tour: { idr: 0, eur: 0, usd: 0, count: 0, items: [] },
    };

    for (const item of scopedExpenses) {
      totalIdr += item.amountIdr;
      totalEur += item.amountEur;
      totalUsd += item.amountUsd;
      uniqueDates.add(item.date);
      uniqueCountries.add(item.country);
      byCat[item.category].idr += item.amountIdr;
      byCat[item.category].eur += item.amountEur;
      byCat[item.category].usd += item.amountUsd;
      byCat[item.category].count += 1;
      byCat[item.category].items.push(item);
    }

    const categories = EXPENSE_CATEGORIES.map((meta) => {
      const stats = byCat[meta.id];
      const pct = totalEur > 0 ? Math.round((stats.eur / totalEur) * 100) : 0;
      const sortedItems = [...stats.items].sort((a, b) => {
        if (sortMode === 'amount_desc') return b.amountEur - a.amountEur;
        if (sortMode === 'amount_asc') return a.amountEur - b.amountEur;
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.createdAt.localeCompare(a.createdAt);
      });
      return {
        ...meta,
        ...stats,
        items: sortedItems,
        pct,
      };
    });

    const topCategory = [...categories].sort((a, b) => b.eur - a.eur)[0];
    const dayCount = Math.max(uniqueDates.size, 1);

    return {
      totalIdr: Math.round(totalIdr),
      totalEur: Math.round(totalEur * 100) / 100,
      totalUsd: Math.round(totalUsd * 100) / 100,
      count: scopedExpenses.length,
      dayCount: uniqueDates.size,
      countryCount: uniqueCountries.size,
      dailyAvgEur: scopedExpenses.length > 0 ? Math.round((totalEur / dayCount) * 100) / 100 : 0,
      dailyAvgIdr: scopedExpenses.length > 0 ? Math.round(totalIdr / dayCount) : 0,
      categories,
      topCategory: topCategory && topCategory.eur > 0 ? topCategory : null,
    };
  }, [scopedExpenses, sortMode]);

  // Daily spending series for vertical SVG bar chart (up to latest 10 active dates)
  const dailySeries = useMemo(() => {
    const byDate = new Map<string, { eur: number; usd: number; idr: number; count: number }>();
    for (const exp of scopedExpenses) {
      const cur = byDate.get(exp.date) || { eur: 0, usd: 0, idr: 0, count: 0 };
      cur.eur += exp.amountEur;
      cur.usd += exp.amountUsd;
      cur.idr += exp.amountIdr;
      cur.count += 1;
      byDate.set(exp.date, cur);
    }
    const sorted = Array.from(byDate.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-10)
      .map(([d, vals]) => ({
        date: d,
        shortDate: d.slice(5).replace('-', '/'),
        eur: Math.round(vals.eur * 100) / 100,
        usd: Math.round(vals.usd * 100) / 100,
        idr: Math.round(vals.idr),
        count: vals.count,
      }));
    const maxVal = sorted.reduce((m, row) => {
      const v = displayCurrency === 'EUR' ? row.eur : displayCurrency === 'USD' ? row.usd : row.idr;
      return Math.max(m, v);
    }, 0);
    return { rows: sorted, maxVal };
  }, [scopedExpenses, displayCurrency]);

  // Live conversion preview as user types
  const livePreview = useMemo(() => {
    const cleaned = amountRaw.replace(/\s+/g, '').replace(',', '.');
    const unitNum = Number(cleaned);
    if (!Number.isFinite(unitNum) || unitNum <= 0) return null;
    const totalInput = unitNum * Math.max(1, quantity);
    return {
      totalInput,
      ...convertAmount(totalInput, inputCurrency, fx.rates),
    };
  }, [amountRaw, quantity, inputCurrency, fx.rates]);

  const activeBudgetTargetEur =
    selectedCountry !== 'ALL' ? countryBudgets[selectedCountry]?.targetEur ?? 0 : 0;
  const budgetPct =
    activeBudgetTargetEur > 0
      ? Math.min(100, Math.round((summary.totalEur / activeBudgetTargetEur) * 100))
      : 0;
  const isOverBudget = activeBudgetTargetEur > 0 && summary.totalEur > activeBudgetTargetEur;

  const formatDisplayValue = (eur: number, usd: number, idr: number): string => {
    if (displayCurrency === 'EUR') return formatMoney(eur / splitPeople, 'EUR');
    if (displayCurrency === 'USD') return formatMoney(usd / splitPeople, 'USD');
    return formatMoney(idr / splitPeople, 'IDR');
  };

  const resetForm = () => {
    setEditingExpenseId(null);
    setTitle('');
    setAmountRaw('');
    setQuantity(1);
    setFormError(null);
  };

  const handleJumpToAddCategory = (cat: ExpenseCategory) => {
    setEditingExpenseId(null);
    setCategory(cat);
    if (selectedCountry !== 'ALL') {
      setEntryCountry(selectedCountry);
    }
    setFormError(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      amountInputRef.current?.focus();
    }, 320);
  };

  const handleStartEdit = (exp: TripExpense) => {
    setEditingExpenseId(exp.id);
    setEntryCountry(exp.country);
    setCategory(exp.category);
    setTitle(exp.title);
    setAmountRaw(String(exp.inputAmount));
    setQuantity(1);
    setInputCurrency(exp.inputCurrency);
    setDate(exp.date);
    setFormError(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmitExpense = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleaned = amountRaw.replace(/\s+/g, '').replace(',', '.');
    const unitNum = Number(cleaned);
    if (!Number.isFinite(unitNum) || unitNum <= 0) {
      setFormError(tx.errInvalidAmount);
      return;
    }

    const totalInput = Math.round(unitNum * Math.max(1, quantity) * 100) / 100;
    const targetCountry =
      entryCountry.trim() ||
      (selectedCountry === 'ALL' ? DEFAULT_EXPENSE_COUNTRY : selectedCountry);
    const converted = convertAmount(totalInput, inputCurrency, fx.rates);

    const baseTitle = title.trim() || getCategoryLabel(category);
    const finalTitle =
      quantity > 1 && !editingExpenseId
        ? `${baseTitle} (×${quantity})`
        : baseTitle;

    if (editingExpenseId) {
      const existing = expenses.find((item) => item.id === editingExpenseId);
      const updated: TripExpense = {
        id: editingExpenseId,
        country: targetCountry,
        category,
        title: finalTitle,
        date: date || new Date().toISOString().slice(0, 10),
        inputCurrency,
        inputAmount: totalInput,
        amountIdr: converted.amountIdr,
        amountEur: converted.amountEur,
        amountUsd: converted.amountUsd,
        rateIdrPerEur: converted.rateIdrPerEur,
        rateIdrPerUsd: converted.rateIdrPerUsd,
        createdAt: existing?.createdAt || new Date().toISOString(),
      };
      onUpdateExpense(updated);
      resetForm();
      showToast(isTr ? 'Harcama güncellendi' : isDe ? 'Eintrag aktualisiert' : 'Expense updated');
      return;
    }

    const newExpense: TripExpense = {
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      country: targetCountry,
      category,
      title: finalTitle,
      date: date || new Date().toISOString().slice(0, 10),
      inputCurrency,
      inputAmount: totalInput,
      amountIdr: converted.amountIdr,
      amountEur: converted.amountEur,
      amountUsd: converted.amountUsd,
      rateIdrPerEur: converted.rateIdrPerEur,
      rateIdrPerUsd: converted.rateIdrPerUsd,
      createdAt: new Date().toISOString(),
    };

    onAddExpense(newExpense);
    setTitle('');
    setAmountRaw('');
    setQuantity(1);
    if (selectedCountry !== 'ALL' && selectedCountry !== targetCountry) {
      setSelectedCountry(targetCountry);
    }
    showToast(
      isTr
        ? `${getCategoryLabel(category)} kategorisine eklendi`
        : isDe
          ? `Zu ${getCategoryLabel(category)} hinzugefügt`
          : `Added to ${getCategoryLabel(category)}`,
    );
  };

  const handleAddCountry = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customCountryName.trim();
    if (!cleaned) return;
    const targetEur = Number(customCountryBudget.replace(',', '.'));
    onUpdateCountryBudget(cleaned, {
      targetEur: Number.isFinite(targetEur) && targetEur > 0 ? targetEur : 0,
      defaultCurrency: customCountryCurrency,
    });
    setSelectedCountry(cleaned);
    setEntryCountry(cleaned);
    setInputCurrency(customCountryCurrency);
    setCustomCountryName('');
    setCustomCountryBudget('');
    setShowAddCountry(false);
    showToast(isTr ? `${cleaned} eklendi` : isDe ? `${cleaned} hinzugefügt` : `${cleaned} added`);
  };

  const handleSaveBudget = () => {
    if (selectedCountry === 'ALL') return;
    const parsed = Number(budgetDraft.replace(',', '.'));
    const targetEur = Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
    onUpdateCountryBudget(selectedCountry, {
      targetEur,
      defaultCurrency: countryBudgets[selectedCountry]?.defaultCurrency || inputCurrency,
    });
    showToast(isTr ? 'Bütçe hedefi kaydedildi' : isDe ? 'Budgetziel gespeichert' : 'Budget goal saved');
  };

  const handleExportCsv = () => {
    const header = [
      'Date',
      'Country',
      'Category',
      'Description',
      'InputAmount',
      'InputCurrency',
      'IDR',
      'EUR',
      'USD',
    ];
    const rows = scopedExpenses.map((e) => [
      e.date,
      `"${e.country.replace(/"/g, '""')}"`,
      getCategoryLabel(e.category),
      `"${e.title.replace(/"/g, '""')}"`,
      e.inputAmount,
      e.inputCurrency,
      e.amountIdr,
      e.amountEur.toFixed(2),
      e.amountUsd.toFixed(2),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `for-melly-expenses-${selectedCountry === 'ALL' ? 'all' : selectedCountry.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      scope: selectedCountry,
      totals: {
        idr: summary.totalIdr,
        eur: summary.totalEur,
        usd: summary.totalUsd,
      },
      countryBudgets,
      expenses: scopedExpenses,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `for-melly-budget-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // SVG Donut geometry
  const donutRadius = 64;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutSegments = useMemo(() => {
    if (summary.totalEur <= 0) return [];
    let accumulated = 0;
    return summary.categories
      .filter((c) => c.eur > 0)
      .map((c) => {
        const fraction = c.eur / summary.totalEur;
        const dash = fraction * donutCircumference;
        const offset = -accumulated * donutCircumference;
        accumulated += fraction;
        return { ...c, dash, offset };
      });
  }, [summary, donutCircumference]);

  const activeHighlightCat = hoveredCategory
    ? summary.categories.find((c) => c.id === hoveredCategory) || null
    : categoryFilter !== 'ALL'
      ? summary.categories.find((c) => c.id === categoryFilter) || null
      : null;

  const rateIdrPerEur = fx.rates.IDR || FALLBACK_EXCHANGE_RATES.rates.IDR;
  const rateUsdPerEur = fx.rates.USD || FALLBACK_EXCHANGE_RATES.rates.USD;
  const rateIdrPerUsd = rateIdrPerEur / rateUsdPerEur;

  const toggleGroupCollapse = (cat: ExpenseCategory) => {
    setCollapsedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  return (
    <section className="space-y-7 pb-10">
      {/* Executive Panel Hero Header (referencing MemberPanelSection architecture) */}
      <header className="relative overflow-hidden rounded-3xl border border-[#1E372D] bg-[#0B1914] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E5A93B]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#10B981]/8 blur-3xl"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93B]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.kicker}</span>
              </span>

              {user ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6EE7B7]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.memberSynced}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAuthModal('login')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E5A93B] hover:text-[#F5C45E] underline underline-offset-2 cursor-pointer"
                >
                  <LogIn className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.guestSaveCta}</span>
                </button>
              )}
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]">
              {copy.heroTitle}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#9BB2A7] leading-relaxed">
              {copy.heroSubtitle}
            </p>
          </div>

          {/* Right Header Controls: Live FX + Export + Member Back Link */}
          <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#1E372D] bg-[#07110E] px-3 py-2 text-[11px] font-mono tabular-nums">
                <span className={fx.source === 'live' ? 'text-[#6EE7B7]' : 'text-[#E5A93B]'}>
                  {fx.source === 'live' ? tx.rateLiveLabel : tx.rateRefLabel}
                </span>
                <span className="text-[#416456]">·</span>
                <span className="text-[#F3F5F2]">
                  1€ = {Math.round(rateIdrPerEur).toLocaleString('de-DE')} Rp
                </span>
                <span className="text-[#416456]">·</span>
                <span className="text-[#C8D6CF]">
                  1$ = {Math.round(rateIdrPerUsd).toLocaleString('de-DE')} Rp
                </span>
                <button
                  type="button"
                  onClick={handleRefreshRates}
                  disabled={refreshingFx}
                  aria-label={tx.refreshRates}
                  title={tx.refreshRates}
                  className="ml-1 text-[#8BA398] hover:text-[#E5A93B] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${refreshingFx ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {scopedExpenses.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#244236] bg-[#10221C] hover:bg-[#173027] text-xs font-semibold text-[#D5E0DA] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                    <span>{tx.exportCsvBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#244236] bg-[#10221C] hover:bg-[#173027] text-xs font-semibold text-[#D5E0DA] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                    <span>{copy.exportJsonBtn}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onNavigate('member')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#244236] bg-[#08130F] hover:border-[#E5A93B]/60 text-xs font-semibold text-[#C8D6CF] hover:text-[#F3F5F2] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                <span>{copy.backToMember}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Executive KPI Cards */}
        <div className="relative mt-6 pt-6 border-t border-[#1A3128] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* KPI 1: Grand Total in EUR + USD + IDR */}
          <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{copy.kpiTotalTitle}</span>
              <Wallet className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {formatMoney(summary.totalEur, 'EUR')}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-mono tabular-nums">
              <span className="text-[#6EE7B7]">{formatMoney(summary.totalUsd, 'USD')}</span>
              <span className="text-[#416456]">·</span>
              <span className="text-[#8BA398]">{formatMoney(summary.totalIdr, 'IDR')}</span>
            </div>
          </div>

          {/* KPI 2: Per-Person & Daily Average */}
          <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 text-xs text-[#8BA398]">
              <span>{copy.kpiPerPersonTitle}</span>
              <div className="inline-flex items-center rounded-lg border border-[#1E372D] bg-[#0D1C17] p-0.5">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSplitPeople(n)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                      splitPeople === n
                        ? 'bg-[#E5A93B] text-[#07110E]'
                        : 'text-[#8BA398] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {n}x
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {formatMoney(summary.totalEur / splitPeople, 'EUR')}
              {splitPeople > 1 && (
                <span className="ml-1.5 text-xs font-normal text-[#E5A93B]">
                  /{splitPeople}
                </span>
              )}
            </p>
            <p className="mt-1.5 text-[11px] text-[#8BA398] font-mono tabular-nums">
              {summary.count > 0
                ? `${formatMoney(summary.dailyAvgEur, 'EUR')} ${copy.dailyAvgWord} (${summary.dayCount}g)`
                : copy.noDataYet}
            </p>
          </div>

          {/* KPI 3: Top Spending Category */}
          <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{copy.kpiTopCategoryTitle}</span>
              <TrendingUp className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
            </div>
            {summary.topCategory ? (
              <>
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: summary.topCategory.color }}
                  />
                  <p className="font-display text-lg font-bold text-[#F3F5F2] truncate">
                    {getCategoryLabel(summary.topCategory.id)}
                  </p>
                  <span className="ml-auto font-mono text-xs font-bold text-[#E5A93B] tabular-nums">
                    %{summary.topCategory.pct}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] font-mono text-[#9BB2A7] tabular-nums truncate">
                  {formatMoney(summary.topCategory.eur, 'EUR')} ·{' '}
                  {formatMoney(summary.topCategory.idr, 'IDR')}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 font-display text-lg font-bold text-[#668075]">—</p>
                <p className="mt-1.5 text-[11px] text-[#668075]">{copy.noDataYet}</p>
              </>
            )}
          </div>

          {/* KPI 4: Country Scope & Budget Progress */}
          <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{copy.kpiBudgetTitle}</span>
              <Globe className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="font-display text-base font-bold text-[#F3F5F2] truncate">
                {selectedCountry === 'ALL' ? tx.allCountriesBtn : selectedCountry}
              </p>
              <span className="font-mono text-xs font-semibold text-[#6EE7B7] tabular-nums shrink-0">
                {summary.count} {tx.entriesUnit}
              </span>
            </div>

            {activeBudgetTargetEur > 0 ? (
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded-full bg-[#152B23] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isOverBudget
                        ? 'bg-[#FB7185]'
                        : budgetPct >= 80
                          ? 'bg-[#E5A93B]'
                          : 'bg-[#10B981]'
                    }`}
                    style={{ width: `${budgetPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono tabular-nums">
                  <span className={isOverBudget ? 'text-[#FDA4AF]' : 'text-[#8BA398]'}>
                    {isOverBudget
                      ? tx.overBudgetLabel(
                          formatMoney(summary.totalEur - activeBudgetTargetEur, 'EUR'),
                        )
                      : copy.budgetRemaining(
                          formatMoney(activeBudgetTargetEur - summary.totalEur, 'EUR'),
                        )}
                  </span>
                  <span className="text-[#C8D6CF]">
                    {formatMoney(activeBudgetTargetEur, 'EUR')}
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-[11px] text-[#7F968B]">
                {tx.countryCountLabel(Math.max(summary.countryCount, availableCountries.length))}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Country Workspace Bar */}
      <div className="rounded-2xl border border-[#1E372D] bg-[#0B1914] p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCountry('ALL')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCountry === 'ALL'
                ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                : 'bg-[#08130F] text-[#9BB2A7] border-[#1E372D] hover:text-[#F3F5F2] hover:border-[#2C4E40]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tx.allCountriesBtn}</span>
            <span className="font-mono text-[10px] opacity-80">({expenses.length})</span>
          </button>

          {availableCountries.map((country) => {
            const active = selectedCountry === country;
            const cStats = countryTotalsEur[country];
            return (
              <button
                key={country}
                type="button"
                onClick={() => setSelectedCountry(country)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/70'
                    : 'bg-[#08130F] text-[#9BB2A7] border-[#1E372D] hover:text-[#F3F5F2] hover:border-[#2C4E40]'
                }`}
              >
                <span>{country}</span>
                {cStats && cStats.count > 0 && (
                  <span className="font-mono text-[10px] text-[#E5A93B] tabular-nums">
                    {formatMoney(cStats.eur, 'EUR')}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowAddCountry((prev) => !prev)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-dashed border-[#2C4E40] text-[#6EE7B7] hover:border-[#6EE7B7] hover:bg-[#10241D] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tx.addCountryBtn}</span>
          </button>

          {toastMessage && (
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{toastMessage}</span>
            </span>
          )}
        </div>

        {/* Add New Country Form Drawer */}
        {showAddCountry && (
          <form
            onSubmit={handleAddCountry}
            className="pt-3 border-t border-[#1A3128] space-y-3"
          >
            <div className="flex flex-wrap gap-1.5">
              {PRESET_COUNTRIES.filter((p) => !availableCountries.includes(p.name)).map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    onUpdateCountryBudget(preset.name, {
                      targetEur: 0,
                      defaultCurrency: preset.currency,
                    });
                    setSelectedCountry(preset.name);
                    setEntryCountry(preset.name);
                    setInputCurrency(preset.currency);
                    setShowAddCountry(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#0D1C17] hover:bg-[#173027] border border-[#1E372D] text-[11px] font-medium text-[#C8D6CF] hover:text-[#E5A93B] transition-colors cursor-pointer"
                >
                  + {preset.name} ({preset.currency})
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                value={customCountryName}
                onChange={(e) => setCustomCountryName(e.target.value)}
                placeholder={tx.countryNamePlaceholder}
                className="sm:col-span-5 px-3 py-2 text-xs bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
              />
              <select
                value={customCountryCurrency}
                onChange={(e) => setCustomCountryCurrency(e.target.value)}
                aria-label={tx.currencyLabel}
                className="sm:col-span-2 px-3 py-2 text-xs font-mono bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_CURRENCIES.map((cur) => (
                  <option key={cur} value={cur} className="bg-[#0D1C17]">
                    {cur}
                  </option>
                ))}
              </select>
              <input
                type="text"
                inputMode="decimal"
                value={customCountryBudget}
                onChange={(e) => setCustomCountryBudget(e.target.value)}
                placeholder={copy.budgetOptionalPlaceholder}
                className="sm:col-span-3 px-3 py-2 text-xs font-mono bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
              />
              <button
                type="submit"
                className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs font-bold transition-colors cursor-pointer"
              >
                {tx.createCountryBtn}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* SECTION 1: 5 DEDICATED CATEGORY SUMMARY CARDS ("Kategori Kategori Harcamalar") */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F3F5F2]">
              {copy.categoryCardsTitle}
            </h2>
            <p className="text-xs text-[#8BA398] mt-0.5">{copy.categoryCardsHint}</p>
          </div>
          {categoryFilter !== 'ALL' && (
            <button
              type="button"
              onClick={() => setCategoryFilter('ALL')}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-[#E5A93B]/50 bg-[#173027] text-xs font-semibold text-[#E5A93B] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tx.clearFilterBtn}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {summary.categories.map((cat) => {
            const isSelected = categoryFilter === cat.id;
            return (
              <div
                key={cat.id}
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`relative overflow-hidden rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#E5A93B] bg-[#132921]'
                    : 'border-[#1E372D] bg-[#0D1C17] hover:border-[#2F5546]'
                }`}
              >
                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: cat.color }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCategoryFilter((prev) => (prev === cat.id ? 'ALL' : cat.id))
                      }
                      className="flex items-center gap-2 text-left cursor-pointer group min-w-0"
                    >
                      <span
                        className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: `${cat.color}18`,
                          borderColor: `${cat.color}45`,
                          color: cat.color,
                        }}
                      >
                        <CategoryIcon category={cat.id} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#F3F5F2] group-hover:text-[#E5A93B] transition-colors truncate">
                          {getCategoryLabel(cat.id)}
                        </p>
                        <p className="text-[11px] font-mono text-[#7F968B] tabular-nums">
                          {cat.count} {tx.entriesUnit} · %{cat.pct}
                        </p>
                      </div>
                    </button>
                  </div>

                  {/* Triple-currency category totals */}
                  <div className="mt-4 space-y-1 font-mono tabular-nums">
                    <p className="text-lg font-bold text-[#F3F5F2]">
                      {formatMoney(cat.eur, 'EUR')}
                    </p>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#6EE7B7]">{formatMoney(cat.usd, 'USD')}</span>
                      <span className="text-[#8BA398]">{formatMoney(cat.idr, 'IDR')}</span>
                    </div>
                  </div>

                  {/* Proportion progress bar */}
                  <div className="mt-3 h-1.5 w-full rounded-full bg-[#07110E] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(cat.pct, cat.count > 0 ? 6 : 0)}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>

                {/* Direct quick-add button into this specific category */}
                <button
                  type="button"
                  onClick={() => handleJumpToAddCategory(cat.id)}
                  className="mt-3.5 w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl border border-[#223F33] bg-[#08130F] hover:border-[#E5A93B]/60 hover:text-[#E5A93B] text-[11px] font-semibold text-[#C8D6CF] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.quickAddShort}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: ENTRY FORM + VISUAL ANALYTICS (2-COLUMN EXECUTIVE WORKSPACE) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT (5 cols): Smart Multi-Currency Expense Entry & Budget Goal */}
        <form
          ref={formRef}
          onSubmit={handleSubmitExpense}
          className={`lg:col-span-5 rounded-3xl border p-5 sm:p-6 space-y-4 transition-colors ${
            editingExpenseId
              ? 'border-[#E5A93B] bg-[#11251E]'
              : 'border-[#1E372D] bg-[#0D1C17]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5A93B]">
                {editingExpenseId
                  ? copy.editingBanner
                  : tx.addExpenseHeading(
                      entryCountry || DEFAULT_EXPENSE_COUNTRY,
                    )}
              </p>
            </div>
            {editingExpenseId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDA4AF] hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.cancelEditBtn}</span>
              </button>
            )}
          </div>

          {/* 5 Category Selector Pills */}
          <div className="grid grid-cols-5 gap-1.5">
            {EXPENSE_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]'
                      : 'bg-[#08130F] text-[#8BA398] border-[#1A3128] hover:text-[#F3F5F2]'
                  }`}
                >
                  <span style={{ color: active ? cat.color : undefined }}>
                    <CategoryIcon category={cat.id} className="h-4 w-4" />
                  </span>
                  <span className="truncate max-w-full">{getCategoryLabel(cat.id)}</span>
                </button>
              );
            })}
          </div>

          {/* Country + Date Row */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="calc-country"
                className="block text-[11px] font-semibold text-[#9BB2A7] mb-1"
              >
                {copy.countryPickerLabel}
              </label>
              <select
                id="calc-country"
                value={entryCountry}
                onChange={(e) => {
                  const next = e.target.value;
                  setEntryCountry(next);
                  const saved = countryBudgets[next];
                  if (saved?.defaultCurrency) {
                    setInputCurrency(saved.defaultCurrency);
                  } else {
                    const preset = PRESET_COUNTRIES.find((p) => p.name === next);
                    if (preset) setInputCurrency(preset.currency);
                  }
                }}
                className="w-full px-3 py-2.5 text-xs bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
              >
                {availableCountries.map((c) => (
                  <option key={c} value={c} className="bg-[#0D1C17]">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-date"
                className="block text-[11px] font-semibold text-[#9BB2A7] mb-1"
              >
                {tx.dateLabel}
              </label>
              <input
                id="calc-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-mono bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
              />
            </div>
          </div>

          {/* Amount + Currency + Multiplier Row */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-6">
              <label
                htmlFor="calc-amount"
                className="block text-[11px] font-semibold text-[#9BB2A7] mb-1"
              >
                {tx.amountLabel}
              </label>
              <input
                ref={amountInputRef}
                id="calc-amount"
                type="text"
                inputMode="decimal"
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                placeholder={inputCurrency === 'IDR' ? '150000' : '45'}
                className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] placeholder:text-[#557065] focus:border-[#E5A93B] focus:outline-none tabular-nums"
              />
            </div>

            <div className="col-span-3">
              <label
                htmlFor="calc-currency"
                className="block text-[11px] font-semibold text-[#9BB2A7] mb-1"
              >
                {tx.currencyLabel}
              </label>
              <select
                id="calc-currency"
                value={inputCurrency}
                onChange={(e) => setInputCurrency(e.target.value)}
                className="w-full px-2 py-2.5 text-xs font-mono font-bold bg-[#07110E] border border-[#234034] rounded-xl text-[#E5A93B] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_CURRENCIES.map((cur) => (
                  <option key={cur} value={cur} className="bg-[#0D1C17] text-[#F3F5F2]">
                    {cur}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-3">
              <label
                htmlFor="calc-qty"
                className="block text-[11px] font-semibold text-[#9BB2A7] mb-1 truncate"
                title={copy.unitPriceHint}
              >
                {copy.quantityLabel}
              </label>
              <input
                id="calc-qty"
                type="number"
                min={1}
                max={99}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
                className="w-full px-2.5 py-2.5 text-sm font-mono font-semibold bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none tabular-nums text-center"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="calc-desc"
              className="block text-[11px] font-semibold text-[#9BB2A7] mb-1"
            >
              {tx.descriptionLabel}
            </label>
            <input
              id="calc-desc"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tx.descriptionPlaceholder}
              maxLength={120}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#07110E] border border-[#234034] rounded-xl text-[#F3F5F2] placeholder:text-[#557065] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          {/* Real-Time Auto-Converted Triple Currency Strip */}
          <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7F968B]">
              <span>{tx.autoConvertPreview}</span>
              {quantity > 1 && livePreview && (
                <span className="font-mono text-[#E5A93B]">
                  ×{quantity} = {formatMoney(livePreview.totalInput, inputCurrency)}
                </span>
              )}
            </div>
            {livePreview ? (
              <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
                <div className="rounded-xl bg-[#0D1C17] border border-[#1E372D] px-2.5 py-2">
                  <span className="block text-[10px] text-[#7F968B]">IDR</span>
                  <span className="text-xs font-bold text-[#F3F5F2] truncate block">
                    {formatMoney(livePreview.amountIdr, 'IDR')}
                  </span>
                </div>
                <div className="rounded-xl bg-[#0D1C17] border border-[#E5A93B]/35 px-2.5 py-2">
                  <span className="block text-[10px] text-[#E5A93B]">EUR (€)</span>
                  <span className="text-xs font-bold text-[#E5A93B] truncate block">
                    {formatMoney(livePreview.amountEur, 'EUR')}
                  </span>
                </div>
                <div className="rounded-xl bg-[#0D1C17] border border-[#6EE7B7]/35 px-2.5 py-2">
                  <span className="block text-[10px] text-[#6EE7B7]">USD ($)</span>
                  <span className="text-xs font-bold text-[#6EE7B7] truncate block">
                    {formatMoney(livePreview.amountUsd, 'USD')}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-[#668075]">{tx.autoConvertHint}</p>
            )}
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer"
          >
            {editingExpenseId ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{copy.saveChangesBtn}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{tx.addBtn}</span>
              </>
            )}
          </button>

          {/* Bali Quick-Fill Presets */}
          {!editingExpenseId && (
            <div className="pt-3 border-t border-[#182E25] space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#668075]">
                {copy.quickPresetsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((preset) => {
                  const presetTitle = isTr
                    ? preset.titleTr
                    : isDe
                      ? preset.titleDe
                      : preset.titleEn;
                  return (
                    <button
                      key={preset.titleEn}
                      type="button"
                      onClick={() => {
                        setCategory(preset.category);
                        setTitle(presetTitle);
                        setInputCurrency('IDR');
                        setAmountRaw(String(preset.amountIdr));
                        setQuantity(1);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#08130F] hover:bg-[#173027] border border-[#1A3128] text-[11px] text-[#9BB2A7] hover:text-[#F3F5F2] transition-colors cursor-pointer"
                    >
                      {presetTitle} · {Math.round(preset.amountIdr / 1000)}k
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Country Budget Goal Setting */}
          {selectedCountry !== 'ALL' && (
            <div className="pt-3 border-t border-[#182E25] flex items-center justify-between gap-2">
              <label
                htmlFor="calc-budget-goal"
                className="text-[11px] font-semibold text-[#8BA398] shrink-0"
              >
                {tx.budgetGoalLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="calc-budget-goal"
                  type="text"
                  inputMode="decimal"
                  value={budgetDraft}
                  onChange={(e) => setBudgetDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSaveBudget();
                    }
                  }}
                  placeholder="1500"
                  className="w-24 px-2.5 py-1.5 text-xs font-mono bg-[#07110E] border border-[#234034] rounded-lg text-[#F3F5F2] text-right focus:border-[#E5A93B] focus:outline-none tabular-nums"
                />
                <span className="text-xs font-mono text-[#E5A93B]">€</span>
                <button
                  type="button"
                  onClick={handleSaveBudget}
                  className="px-2.5 py-1.5 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#6EE7B7] cursor-pointer"
                >
                  {copy.budgetSaveLabel}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* RIGHT (7 cols): Interactive Visual Analytics (Donut + Daily Trend Bar Chart) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Card A: Interactive Category Donut & Breakdown Bars */}
          <div className="rounded-3xl border border-[#1E372D] bg-[#0D1C17] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <PieChart className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#F3F5F2]">
                  {tx.chartTitle}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Per-person indicator */}
                <div className="inline-flex items-center gap-1 rounded-xl border border-[#1E372D] bg-[#08130F] px-2.5 py-1 text-[11px] text-[#9BB2A7]">
                  <Users className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                  <span className="font-mono font-semibold text-[#F3F5F2]">{splitPeople}x</span>
                </div>

                {/* Display currency switch */}
                <div className="inline-flex rounded-xl border border-[#1E372D] bg-[#08130F] p-0.5 text-[11px] font-mono">
                  {(['EUR', 'USD', 'IDR'] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setDisplayCurrency(cur)}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                        displayCurrency === cur
                          ? 'bg-[#E5A93B] text-[#07110E]'
                          : 'text-[#8BA398] hover:text-[#F3F5F2]'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {/* SVG Donut */}
              <div className="md:col-span-5 flex flex-col items-center justify-center">
                <div className="relative h-44 w-44">
                  <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r={donutRadius}
                      fill="none"
                      stroke="#142921"
                      strokeWidth="18"
                    />
                    {donutSegments.map((seg) => {
                      const dimmed =
                        (hoveredCategory && hoveredCategory !== seg.id) ||
                        (categoryFilter !== 'ALL' && categoryFilter !== seg.id);
                      return (
                        <circle
                          key={seg.id}
                          cx="80"
                          cy="80"
                          r={donutRadius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth={
                            hoveredCategory === seg.id || categoryFilter === seg.id ? 21 : 18
                          }
                          strokeDasharray={`${seg.dash} ${donutCircumference}`}
                          strokeDashoffset={seg.offset}
                          strokeLinecap="butt"
                          opacity={dimmed ? 0.25 : 1}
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
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8BA398] truncate max-w-[110px]">
                      {activeHighlightCat
                        ? getCategoryLabel(activeHighlightCat.id)
                        : splitPeople > 1
                          ? tx.perPersonLabel(splitPeople)
                          : tx.totalLabel}
                    </span>
                    <span className="mt-0.5 font-mono text-base font-bold text-[#F3F5F2] tabular-nums">
                      {activeHighlightCat
                        ? formatDisplayValue(
                            activeHighlightCat.eur,
                            activeHighlightCat.usd,
                            activeHighlightCat.idr,
                          )
                        : formatDisplayValue(
                            summary.totalEur,
                            summary.totalUsd,
                            summary.totalIdr,
                          )}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] text-[#6EE7B7] tabular-nums">
                      {activeHighlightCat
                        ? `%${activeHighlightCat.pct} · ${activeHighlightCat.count} ${tx.entriesUnit}`
                        : `${summary.count} ${tx.entriesUnit}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Category Share Bars */}
              <div className="md:col-span-7 space-y-2.5">
                {summary.categories.map((cat) => {
                  const isActive = categoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onMouseEnter={() => setHoveredCategory(cat.id)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      onClick={() =>
                        setCategoryFilter((prev) => (prev === cat.id ? 'ALL' : cat.id))
                      }
                      className={`w-full text-left rounded-xl border px-3 py-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#173027] border-[#E5A93B]/65'
                          : 'bg-[#08130F] border-[#1A3128] hover:border-[#2C4E40]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-2 font-semibold text-[#F3F5F2]">
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span>{getCategoryLabel(cat.id)}</span>
                          <span className="font-mono text-[10px] text-[#668075]">
                            ({cat.count})
                          </span>
                        </span>

                        <span className="font-mono text-xs font-semibold text-[#F3F5F2] tabular-nums">
                          {formatDisplayValue(cat.eur, cat.usd, cat.idr)}
                          <span className="ml-1.5 text-[10px] text-[#8BA398]">%{cat.pct}</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#13261F] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${cat.pct}%`,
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

          {/* Card B: Daily Spending Timeline Column Chart */}
          <div className="rounded-3xl border border-[#1E372D] bg-[#0D1C17] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                <h2 className="font-display text-base sm:text-lg font-bold text-[#F3F5F2]">
                  {copy.dailyChartTitle}
                </h2>
              </div>
              {summary.count > 0 && (
                <span className="font-mono text-[11px] text-[#8BA398] tabular-nums">
                  {formatDisplayValue(
                    summary.dailyAvgEur,
                    summary.dailyAvgEur * rateUsdPerEur,
                    summary.dailyAvgIdr,
                  )}{' '}
                  / {copy.dailyAvgWord}
                </span>
              )}
            </div>

            {dailySeries.rows.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#1E372D] bg-[#08130F] py-8 px-4 text-center text-xs text-[#668075]">
                {copy.dailyChartEmpty}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-4">
                <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-2 items-end h-36">
                  {dailySeries.rows.map((row) => {
                    const val =
                      displayCurrency === 'EUR'
                        ? row.eur
                        : displayCurrency === 'USD'
                          ? row.usd
                          : row.idr;
                    const heightPct =
                      dailySeries.maxVal > 0
                        ? Math.max(12, Math.round((val / dailySeries.maxVal) * 100))
                        : 12;
                    return (
                      <div
                        key={row.date}
                        className="flex flex-col items-center justify-end h-full gap-1.5 group"
                        title={`${row.date}: ${formatMoney(row.eur, 'EUR')} · ${formatMoney(row.usd, 'USD')} · ${formatMoney(row.idr, 'IDR')}`}
                      >
                        <span className="font-mono text-[10px] text-[#9BB2A7] group-hover:text-[#E5A93B] transition-colors tabular-nums truncate max-w-full">
                          {displayCurrency === 'IDR'
                            ? `${Math.round(row.idr / 1000)}k`
                            : displayCurrency === 'USD'
                              ? `$${Math.round(row.usd)}`
                              : `€${Math.round(row.eur)}`}
                        </span>
                        <div className="w-full max-w-[36px] flex-1 flex items-end">
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-[#10B981] to-[#E5A93B] group-hover:brightness-110 transition-all"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-[#668075] tabular-nums">
                          {row.shortDate}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 3: DETAILED EXPENSE LEDGER (CATEGORY-GROUPED OR FULL TABLE) */}
      <div className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-5 sm:p-6 space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F3F5F2]">
              {tx.tableTitle}
              {categoryFilter !== 'ALL' && (
                <span className="ml-2 font-sans text-xs font-semibold text-[#E5A93B]">
                  · {getCategoryLabel(categoryFilter)}
                </span>
              )}
            </h2>
            <p className="text-xs text-[#8BA398] mt-0.5">
              {selectedCountry === 'ALL' ? tx.allCountriesBtn : selectedCountry} ·{' '}
              {filteredAndSortedExpenses.length} {tx.entriesUnit}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search */}
            <div className="relative w-full sm:w-56">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#668075]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full pl-8 pr-3 py-2 text-xs bg-[#07110E] border border-[#213B31] rounded-xl text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
              />
            </div>

            {/* Sort */}
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort expenses"
              className="px-3 py-2 text-xs bg-[#07110E] border border-[#213B31] rounded-xl text-[#D5E0DA] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
            >
              <option value="date_desc" className="bg-[#0D1C17]">
                {copy.sortDateDesc}
              </option>
              <option value="amount_desc" className="bg-[#0D1C17]">
                {copy.sortAmountDesc}
              </option>
              <option value="amount_asc" className="bg-[#0D1C17]">
                {copy.sortAmountAsc}
              </option>
              <option value="category" className="bg-[#0D1C17]">
                {copy.sortCategory}
              </option>
            </select>

            {/* View Toggle: Grouped by Category vs Full Table */}
            <div className="inline-flex rounded-xl border border-[#213B31] bg-[#07110E] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grouped'
                    ? 'bg-[#173027] text-[#E5A93B]'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.viewGrouped}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#173027] text-[#E5A93B]'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.viewTable}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hide empty toggle for grouped mode */}
        {viewMode === 'grouped' && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <label className="inline-flex items-center gap-2 text-[#8BA398] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hideEmptyGroups}
                onChange={(e) => setHideEmptyGroups(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[#E5A93B] cursor-pointer"
              />
              <span>{copy.hideEmptyCategories}</span>
            </label>
          </div>
        )}

        {/* VIEW 1: GROUPED BY CATEGORY (5 Dedicated Category Sections + Subtotals) */}
        {viewMode === 'grouped' ? (
          <div className="space-y-4">
            {summary.categories
              .filter((cat) => categoryFilter === 'ALL' || categoryFilter === cat.id)
              .filter((cat) => {
                if (!hideEmptyGroups) return true;
                return cat.items.length > 0;
              })
              .map((cat) => {
                const q = searchQuery.trim().toLowerCase();
                const groupItems = q
                  ? cat.items.filter(
                      (i) =>
                        i.title.toLowerCase().includes(q) ||
                        i.country.toLowerCase().includes(q) ||
                        i.date.includes(q),
                    )
                  : cat.items;
                const collapsed = collapsedCategories[cat.id];

                return (
                  <div
                    key={cat.id}
                    className="overflow-hidden rounded-2xl border border-[#1E372D] bg-[#08130F]"
                  >
                    {/* Category Group Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 bg-[#0E201A] border-b border-[#1A3128]">
                      <button
                        type="button"
                        onClick={() => toggleGroupCollapse(cat.id)}
                        className="flex items-center gap-2.5 text-left cursor-pointer group"
                      >
                        <span
                          className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: `${cat.color}1A`,
                            borderColor: `${cat.color}50`,
                            color: cat.color,
                          }}
                        >
                          <CategoryIcon category={cat.id} className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-base font-bold text-[#F3F5F2] group-hover:text-[#E5A93B] transition-colors">
                              {getCategoryLabel(cat.id)}
                            </h3>
                            <span className="font-mono text-[11px] text-[#7F968B] tabular-nums">
                              ({groupItems.length} {tx.entriesUnit} · %{cat.pct})
                            </span>
                          </div>
                        </div>
                        {collapsed ? (
                          <ChevronDown className="h-4 w-4 text-[#7F968B]" aria-hidden="true" />
                        ) : (
                          <ChevronUp className="h-4 w-4 text-[#7F968B]" aria-hidden="true" />
                        )}
                      </button>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Category Triple-Currency Subtotal */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs tabular-nums">
                          <span className="text-[#9BB2A7]">{formatMoney(cat.idr, 'IDR')}</span>
                          <span className="font-bold text-[#E5A93B]">
                            {formatMoney(cat.eur, 'EUR')}
                          </span>
                          <span className="font-semibold text-[#6EE7B7]">
                            {formatMoney(cat.usd, 'USD')}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleJumpToAddCategory(cat.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#F3F5F2] hover:text-[#E5A93B] transition-colors cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.quickAddShort}</span>
                        </button>
                      </div>
                    </div>

                    {/* Category Items */}
                    {!collapsed && (
                      <>
                        {groupItems.length === 0 ? (
                          <div className="px-4 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#668075]">
                            <span>{copy.emptyCategoryLine}</span>
                            <button
                              type="button"
                              onClick={() => handleJumpToAddCategory(cat.id)}
                              className="font-semibold text-[#E5A93B] hover:underline cursor-pointer"
                            >
                              + {copy.addToThisCategory}
                            </button>
                          </div>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="border-b border-[#162B22] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#668075]">
                                  <th className="py-2.5 pl-4 pr-3">{tx.colItem}</th>
                                  <th className="py-2.5 px-3 text-right">{copy.colEntered}</th>
                                  <th className="py-2.5 px-3 text-right">{tx.colIdr}</th>
                                  <th className="py-2.5 px-3 text-right text-[#E5A93B]">EUR (€)</th>
                                  <th className="py-2.5 px-3 text-right text-[#6EE7B7]">USD ($)</th>
                                  <th className="py-2.5 pl-2 pr-4 text-right">{copy.colActions}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#14271F] text-xs">
                                {groupItems.map((exp) => (
                                  <tr
                                    key={exp.id}
                                    className={`transition-colors ${
                                      editingExpenseId === exp.id
                                        ? 'bg-[#173027]'
                                        : 'hover:bg-[#0D1E18]'
                                    }`}
                                  >
                                    <td className="py-3 pl-4 pr-3">
                                      <p className="font-semibold text-[#F3F5F2]">{exp.title}</p>
                                      <p className="text-[11px] text-[#668075] font-mono tabular-nums mt-0.5">
                                        {exp.date}
                                        {selectedCountry === 'ALL' ? ` · ${exp.country}` : ''}
                                      </p>
                                    </td>
                                    <td className="py-3 px-3 text-right font-mono text-[#9BB2A7] tabular-nums whitespace-nowrap">
                                      {formatMoney(exp.inputAmount, exp.inputCurrency)}
                                    </td>
                                    <td className="py-3 px-3 text-right font-mono text-[#D5E0DA] tabular-nums whitespace-nowrap">
                                      {formatMoney(exp.amountIdr, 'IDR')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-mono font-semibold text-[#E5A93B] tabular-nums whitespace-nowrap">
                                      {formatMoney(exp.amountEur, 'EUR')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-mono font-semibold text-[#6EE7B7] tabular-nums whitespace-nowrap">
                                      {formatMoney(exp.amountUsd, 'USD')}
                                    </td>
                                    <td className="py-3 pl-2 pr-4 text-right whitespace-nowrap">
                                      <div className="inline-flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() => handleStartEdit(exp)}
                                          aria-label={`${exp.title} — ${copy.editAria}`}
                                          title={copy.editAria}
                                          className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#E5A93B] hover:bg-[#173027] transition-colors cursor-pointer"
                                        >
                                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => onDeleteExpense(exp.id)}
                                          aria-label={`${exp.title} — ${tx.deleteAria}`}
                                          title={tx.deleteAria}
                                          className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#FCA5A5] hover:bg-[#2A1215] transition-colors cursor-pointer"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot>
                                <tr className="border-t border-[#1D352B] bg-[#0B1914] font-mono text-xs tabular-nums">
                                  <td className="py-2.5 pl-4 pr-3 font-sans font-semibold text-[#9BB2A7]">
                                    {copy.categorySubtotal} ({groupItems.length})
                                  </td>
                                  <td className="py-2.5 px-3" />
                                  <td className="py-2.5 px-3 text-right font-semibold text-[#D5E0DA] whitespace-nowrap">
                                    {formatMoney(cat.idr, 'IDR')}
                                  </td>
                                  <td className="py-2.5 px-3 text-right font-bold text-[#E5A93B] whitespace-nowrap">
                                    {formatMoney(cat.eur, 'EUR')}
                                  </td>
                                  <td className="py-2.5 px-3 text-right font-bold text-[#6EE7B7] whitespace-nowrap">
                                    {formatMoney(cat.usd, 'USD')}
                                  </td>
                                  <td className="py-2.5 pl-2 pr-4" />
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}

            {/* GRAND TOTAL BAR ACROSS ALL CATEGORIES */}
            <div className="rounded-2xl border border-[#E5A93B]/45 bg-[#12261E] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E5A93B]">
                  {copy.grandTotalLabel}
                </p>
                <p className="text-xs text-[#9BB2A7] mt-0.5">
                  {selectedCountry === 'ALL' ? tx.allCountriesBtn : selectedCountry} ·{' '}
                  {summary.count} {tx.entriesUnit}
                  {splitPeople > 1
                    ? ` · ${tx.perPersonLabel(splitPeople)}: ${formatMoney(summary.totalEur / splitPeople, 'EUR')}`
                    : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
                <div>
                  <span className="block text-[10px] text-[#8BA398]">IDR</span>
                  <span className="text-sm sm:text-base font-bold text-[#F3F5F2]">
                    {formatMoney(summary.totalIdr, 'IDR')}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#E5A93B]">EUR (€)</span>
                  <span className="text-base sm:text-lg font-bold text-[#E5A93B]">
                    {formatMoney(summary.totalEur, 'EUR')}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#6EE7B7]">USD ($)</span>
                  <span className="text-sm sm:text-base font-bold text-[#6EE7B7]">
                    {formatMoney(summary.totalUsd, 'USD')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* VIEW 2: UNIFIED FULL TABLE */
          <div className="overflow-hidden rounded-2xl border border-[#1E372D] bg-[#08130F]">
            {filteredAndSortedExpenses.length === 0 ? (
              <div className="py-12 px-6 text-center space-y-2">
                <p className="font-display text-base font-bold text-[#F3F5F2]">{tx.emptyTitle}</p>
                <p className="text-xs text-[#8BA398] max-w-md mx-auto">{tx.emptyBody}</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1A3128] bg-[#0E201A] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7F968B]">
                      <th className="py-3 pl-4 pr-3">{tx.colItem}</th>
                      <th className="py-3 px-3 text-right">{copy.colEntered}</th>
                      <th className="py-3 px-3 text-right">{tx.colIdr}</th>
                      <th className="py-3 px-3 text-right text-[#E5A93B]">EUR (€)</th>
                      <th className="py-3 px-3 text-right text-[#6EE7B7]">USD ($)</th>
                      <th className="py-3 pl-2 pr-4 text-right">{copy.colActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#152921] text-xs">
                    {filteredAndSortedExpenses.map((exp) => {
                      const catMeta = EXPENSE_CATEGORIES.find((c) => c.id === exp.category);
                      return (
                        <tr
                          key={exp.id}
                          className={`transition-colors ${
                            editingExpenseId === exp.id ? 'bg-[#173027]' : 'hover:bg-[#0D1E18]'
                          }`}
                        >
                          <td className="py-3 pl-4 pr-3">
                            <div className="flex items-start gap-2.5">
                              <span
                                className="mt-1 h-2.5 w-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: catMeta?.color || '#E5A93B' }}
                              />
                              <div className="min-w-0">
                                <p className="font-semibold text-[#F3F5F2]">{exp.title}</p>
                                <p className="text-[11px] text-[#7F968B] mt-0.5">
                                  <span>{getCategoryLabel(exp.category)}</span>
                                  <span className="mx-1.5">·</span>
                                  <span className="font-mono">{exp.date}</span>
                                  {selectedCountry === 'ALL' && (
                                    <>
                                      <span className="mx-1.5">·</span>
                                      <span className="text-[#E5A93B]">{exp.country}</span>
                                    </>
                                  )}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-[#9BB2A7] tabular-nums whitespace-nowrap">
                            {formatMoney(exp.inputAmount, exp.inputCurrency)}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-[#D5E0DA] tabular-nums whitespace-nowrap">
                            {formatMoney(exp.amountIdr, 'IDR')}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-semibold text-[#E5A93B] tabular-nums whitespace-nowrap">
                            {formatMoney(exp.amountEur, 'EUR')}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-semibold text-[#6EE7B7] tabular-nums whitespace-nowrap">
                            {formatMoney(exp.amountUsd, 'USD')}
                          </td>
                          <td className="py-3 pl-2 pr-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(exp)}
                                aria-label={`${exp.title} — ${copy.editAria}`}
                                className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#E5A93B] hover:bg-[#173027] transition-colors cursor-pointer"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteExpense(exp.id)}
                                aria-label={`${exp.title} — ${tx.deleteAria}`}
                                className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#FCA5A5] hover:bg-[#2A1215] transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#E5A93B]/40 bg-[#12261E] font-mono text-xs tabular-nums">
                      <td className="py-3.5 pl-4 pr-3 font-sans font-bold text-[#F3F5F2]">
                        {copy.grandTotalLabel} ({filteredAndSortedExpenses.length})
                      </td>
                      <td className="py-3.5 px-3" />
                      <td className="py-3.5 px-3 text-right font-bold text-[#F3F5F2] whitespace-nowrap">
                        {formatMoney(
                          filteredAndSortedExpenses.reduce((s, x) => s + x.amountIdr, 0),
                          'IDR',
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#E5A93B] whitespace-nowrap">
                        {formatMoney(
                          filteredAndSortedExpenses.reduce((s, x) => s + x.amountEur, 0),
                          'EUR',
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#6EE7B7] whitespace-nowrap">
                        {formatMoney(
                          filteredAndSortedExpenses.reduce((s, x) => s + x.amountUsd, 0),
                          'USD',
                        )}
                      </td>
                      <td className="py-3.5 pl-2 pr-4" />
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* SECTION 4: COUNTRY-BY-COUNTRY VISUAL COMPARISON GRID */}
      <CountrySpendingSummaryGrid
        expenses={expenses}
        onSelectCountry={(country) => {
          setSelectedCountry(country);
          setEntryCountry(country);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </section>
  );
}
