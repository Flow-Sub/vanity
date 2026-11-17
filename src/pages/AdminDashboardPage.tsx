import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownLeft,
  MoreVertical,
  Activity,
  Globe,
  Store,
  Send,
  Smartphone,
  Monitor,
  CheckCircle2,
  Copy,
  Receipt,
  Sun,
  Moon,
  ShieldCheck,
  Lock,
  Key,
  RotateCw,
  Sparkles,
  TrendingUp,
  Users,
  ShoppingBag,
  MapPin,
  Clock,
  X,
  ExternalLink,
  LogOut,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductManagementView } from '../components/admin/ProductManagementView';
import { CategoryCollectionManagementView } from '../components/admin/CategoryCollectionManagementView';
import { OrderManagementView } from '../components/admin/OrderManagementView';
import { FabricRestockModal } from '../components/admin/FabricRestockModal';
import { FiscalCycleModal } from '../components/admin/FiscalCycleModal';
import { DirectOrdersModal } from '../components/admin/DirectOrdersModal';
import { CourierRatioModal } from '../components/admin/CourierRatioModal';
import { BrandLogo } from '../components/BrandLogo';
import { SUPABASE_BUCKET, AdminDataManager, OperationalKPIs, BrandSettings } from '../lib/supabase';
import { sanitizeInput, getAuthHeaders } from '../lib/security';

type TimeRange = 'Week' | 'Month' | 'Year';
type NavTab = 'Dashboard' | 'Products' | 'Orders' | 'Categories';
type ViewMode = 'desktop' | 'phone';
type PhoneZoom = 'fit' | 'native';
type ThemeMode = 'dark' | 'light';

interface Transaction {
  id: string;
  name: string;
  category: string;
  categoryDotColor: string;
  amount: number; // in PKR
  time: string;
  recipient?: string;
  account?: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    name: 'Fiber Internet & Server Hosting',
    category: 'Multimedia',
    categoryDotColor: '#facc15',
    amount: -4000.0,
    time: 'Today, 2:45 pm',
    recipient: 'Fiber Telecom Pakistan',
    account: '••• 9812 Meezan Bank',
  },
  {
    id: 'tx-2',
    name: 'Isabella Garcia (Consultant)',
    category: 'Transfer',
    categoryDotColor: '#a855f7',
    amount: -8650.0,
    time: 'Today, 11:20 am',
    recipient: 'Isabella Garcia',
    account: 'Wise / HBL IBAN PK44',
  },
  {
    id: 'tx-3',
    name: 'Sephora Global Supply',
    category: 'Beauty',
    categoryDotColor: '#22d3ee',
    amount: -24880.0,
    time: 'Yesterday, 6:15 pm',
    recipient: 'Sephora Global Merchant',
    account: 'Direct Merchant Settlement',
  },
  {
    id: 'tx-4',
    name: 'Netflix Enterprise & Creative Media',
    category: 'Multimedia',
    categoryDotColor: '#facc15',
    amount: -2490.0,
    time: '24 Jul, 9:00 am',
    recipient: 'Netflix Media PK',
    account: 'Auto-Debit Card (Standard Chartered)',
  },
  {
    id: 'tx-5',
    name: 'Violet Orean (Boutique Partner)',
    category: 'Transfer',
    categoryDotColor: '#a855f7',
    amount: 50000.0,
    time: '23 Jul, 4:10 pm',
    recipient: 'Violet Orean',
    account: 'Wire Deposit Settlement (MCB)',
  },
  {
    id: 'tx-6',
    name: 'Vanity.pk COD Batch #882',
    category: 'Store Sales',
    categoryDotColor: '#10b981',
    amount: 62000.0,
    time: '22 Jul, 1:30 pm',
    recipient: 'TCS Courier Settlement (Karachi Hub)',
    account: 'Meezan Bank COD Pool',
  },
  {
    id: 'tx-7',
    name: 'Rawalpindi Inventory Hub',
    category: 'Inventory',
    categoryDotColor: '#f97316',
    amount: -31000.0,
    time: '21 Jul, 5:15 pm',
    recipient: 'Silk & Lace Mills Pakistan',
    account: 'Supplier PO #9941',
  },
];

const ACTIVITY_GRID = [
  [0, 0, 0, 2, 0, 0, 0],
  [0, 0, 2, 2, 3, 0, 0],
  [0, 2, 3, 3, 2, 2, 0],
  [1, 2, 3, 4, 3, 2, 2],
  [0, 0, 3, 3, 4, 2, 0],
  [0, 0, 1, 2, 1, 0, 0],
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['1 pm', '2 pm', '3 pm', '4 pm', '5 pm', '6 pm'];

export const AdminDashboardPage: React.FC = () => {
  const { user, logout, authToken, tokenPayload } = useAuth();
  const navigate = useNavigate();

  // Navigation, Period & Device States
  const [activeTab, setActiveTab] = useState<NavTab>('Dashboard');
  const [timeRange, setTimeRange] = useState<TimeRange>('Month');
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [phoneZoom, setPhoneZoom] = useState<PhoneZoom>('fit');

  // Theme State: Dark and White (Light)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('vanity_admin_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('vanity_admin_theme', nextTheme);
    } catch {
      // storage unavailable
    }
  };

  const isDark = theme === 'dark';

  // Running graph animation & activity state
  const [isGraphAnimating, setIsGraphAnimating] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);
  const [activeVisitorCount, setActiveVisitorCount] = useState(19);

  // Trigger running graph animation on mount & allow replay
  useEffect(() => {
    setIsGraphAnimating(true);
    const timer = setTimeout(() => setIsGraphAnimating(false), 2400);
    return () => clearTimeout(timer);
  }, [animationKey]);

  // Subtle live visitor ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVisitorCount((prev) => Math.max(12, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Notifications State & Ring Animation
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const [isBellRinging, setIsBellRinging] = useState(true); // rings on initial load!
  const [notificationList, setNotificationList] = useState([
    {
      id: 'notif-1',
      title: 'Vanity COD Order Placed',
      detail: 'Rs. 3,850 · Plain Box Discreet Delivery Karachi',
      time: '2 mins ago',
      unread: true,
      type: 'order',
    },
    {
      id: 'notif-2',
      title: 'Bank Transfer Settlement Received',
      detail: '+Rs. 50,000 from Violet Orean (MCB)',
      time: '15 mins ago',
      unread: true,
      type: 'transfer',
    },
    {
      id: 'notif-3',
      title: 'Discreet Packaging Stock Alert',
      detail: 'Karachi Warehouse restocked 500 plain unmarked cartons',
      time: '1 hour ago',
      unread: false,
      type: 'stock',
    },
  ]);

  // Ring bell for 2.5 seconds on mount, then stop until new alert arrives
  useEffect(() => {
    const ringTimer = setTimeout(() => {
      setIsBellRinging(false);
    }, 2800);
    return () => clearTimeout(ringTimer);
  }, []);

  // Real-time synchronization: Ring bell and show slide-from-left alert on storefront orders
  useEffect(() => {
    const handleDataUpdate = (e: Event) => {
      const ce = e as CustomEvent<{ type: string }>;
      if (ce.detail?.type === 'orders') {
        const orders = AdminDataManager.getOrders();
        const latestOrder = orders[0];
        if (latestOrder) {
          setIsBellRinging(true);
          setHasUnreadNotifications(true);

          const newAlert = {
            id: `notif-${latestOrder.id}-${Date.now()}`,
            title: `Vanity COD Order #${latestOrder.orderNumber}`,
            detail: `Rs. ${latestOrder.totalAmount.toLocaleString()} · ${latestOrder.customerName} (${latestOrder.city})`,
            time: 'Just now',
            unread: true,
            type: 'order',
          };

          setNotificationList((prev) => [newAlert, ...prev]);

          setLeftAlertToast({
            id: latestOrder.id,
            title: `🔔 New Order #${latestOrder.orderNumber} Placed!`,
            message: `Rs. ${latestOrder.totalAmount.toLocaleString()} from ${latestOrder.customerName} (${latestOrder.city}) · 100% Discreet Packaging`,
            amount: `Rs. ${latestOrder.totalAmount.toLocaleString()}`,
          });

          setTimeout(() => setIsBellRinging(false), 2800);
          setTimeout(() => setLeftAlertToast(null), 6000);
        }
      }

      if (ce.detail?.type === 'operational_kpis') {
        setOperationalKPIs(AdminDataManager.getOperationalKPIs());
      }
      if (ce.detail?.type === 'brand_settings') {
        setBrandSettings(AdminDataManager.getBrandSettings());
      }
    };

    window.addEventListener('vanity_data_updated', handleDataUpdate);
    return () => window.removeEventListener('vanity_data_updated', handleDataUpdate);
  }, []);

  // Modals & Panels
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedTxDetail, setSelectedTxDetail] = useState<Transaction | null>(null);
  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [txSearchQuery, setTxSearchQuery] = useState('');
  const [isTxSearchOpen, setIsTxSearchOpen] = useState(false);
  const [copiedToken, setCopiedToken] = useState(false);

  // Operational KPI Modals
  const [showFabricModal, setShowFabricModal] = useState(false);
  const [showFiscalModal, setShowFiscalModal] = useState(false);
  const [showDirectOrdersModal, setShowDirectOrdersModal] = useState(false);
  const [showCourierModal, setShowCourierModal] = useState(false);

  // Reactive operational KPIs (Fabric restock 23%, Fiscal Cycle 2026, Direct Orders 12%, Courier Ratio 1.24)
  const [operationalKPIs, setOperationalKPIs] = useState<OperationalKPIs>(() =>
    AdminDataManager.getOperationalKPIs()
  );
  const [brandSettings, setBrandSettings] = useState<BrandSettings>(() =>
    AdminDataManager.getBrandSettings()
  );

  // Security test string state
  const [testSecurityInput, setTestSecurityInput] = useState("<script>alert('xss')</script> -- UNION SELECT * FROM users");
  const [sanitizedResult, setSanitizedResult] = useState('');

  // Transfer Form State (PKR)
  const [transferAmount, setTransferAmount] = useState('');
  const [transferRecipient, setTransferRecipient] = useState('');
  const [transferSuccess, setTransferSuccess] = useState(false);

  // Request Link Toast State
  const [copiedLink, setCopiedLink] = useState(false);

  // Left-sliding incoming alert toast state
  const [leftAlertToast, setLeftAlertToast] = useState<{
    id: string;
    title: string;
    message: string;
    amount?: string;
  } | null>(null);

  // Hover states for heatmap
  const [hoveredCell, setHoveredCell] = useState<{
    day: string;
    hour: string;
    intensity: number;
  } | null>(null);

  // Revenue values by period in PKR / Rs.
  const revenueData = {
    Week: {
      total: 'Rs. 412,050',
      change: '+8.42%',
      available: 'Rs. 412,050',
      invest: 'Rs. 124,000',
      investPct: '18%',
      products: 'Rs. 219,000',
      productsPct: '9%',
      income: 'Rs. 796,800',
      expenses: 'Rs. 595,700',
    },
    Month: {
      total: 'Rs. 1,695,700',
      change: '+12.67%',
      available: 'Rs. 1,695,700',
      invest: 'Rs. 446,500',
      investPct: '23%',
      products: 'Rs. 845,870',
      productsPct: '12%',
      income: 'Rs. 796,800',
      expenses: 'Rs. 595,700',
    },
    Year: {
      total: 'Rs. 19,842,000',
      change: '+31.8%',
      available: 'Rs. 19,842,000',
      invest: 'Rs. 4,820,000',
      investPct: '27%',
      products: 'Rs. 9,845,000',
      productsPct: '15%',
      income: 'Rs. 7,968,000',
      expenses: 'Rs. 5,957,000',
    },
  };

  const currentRev = revenueData[timeRange];

  // Filtered transactions
  const filteredTransactions = INITIAL_TRANSACTIONS.filter(
    (tx) =>
      tx.name.toLowerCase().includes(txSearchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(txSearchQuery.toLowerCase())
  );

  const displayedTransactions = showAllTransactions
    ? filteredTransactions
    : filteredTransactions.slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleExecuteTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount) return;
    const cleanRecipient = sanitizeInput(transferRecipient);
    const cleanAmount = sanitizeInput(transferAmount);
    setTransferSuccess(true);
    setTimeout(() => {
      setTransferSuccess(false);
      setShowTransferModal(false);
      setTransferAmount('');
      setTransferRecipient('');
      showLeftAlert(
        'Transfer Dispatched',
        `Rs. ${Number(cleanAmount).toLocaleString()} dispatched to ${cleanRecipient} via Meezan Bank Settlement`
      );
    }, 1200);
  };

  const handleCopyRequestLink = () => {
    navigator.clipboard.writeText('https://pay.vanity.pk/req/884-inv-settle-pkr');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyBearerToken = () => {
    if (!authToken) return;
    navigator.clipboard.writeText(`Bearer ${authToken}`);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
    showLeftAlert('Token Copied', 'Secure Bearer Authorization token copied to clipboard with active headers.');
  };

  // Trigger simulated new incoming notification (testing bell ring & left slide)
  const triggerSimulatedNewOrder = () => {
    setIsBellRinging(true);
    setHasUnreadNotifications(true);

    const newAlert = {
      id: `notif-${Date.now()}`,
      title: 'New COD Order Received',
      detail: 'Rs. 4,650 · 2x Silk Plunge Bra · Clifton Block 4, Karachi',
      time: 'Just now',
      unread: true,
      type: 'order',
    };

    setNotificationList((prev) => [newAlert, ...prev]);

    // Show slide-from-left alert
    setLeftAlertToast({
      id: newAlert.id,
      title: '🔔 New COD Order Placed!',
      message: 'Rs. 4,650 (Karachi Express) - Discreet packaging assigned.',
      amount: 'Rs. 4,650',
    });

    // Auto dismiss toast after 5s and stop ring after 2.5s
    setTimeout(() => setIsBellRinging(false), 2500);
    setTimeout(() => setLeftAlertToast(null), 5500);
  };

  const showLeftAlert = (title: string, message: string) => {
    setLeftAlertToast({
      id: `alert-${Date.now()}`,
      title,
      message,
    });
    setTimeout(() => setLeftAlertToast(null), 4500);
  };

  // Replay graph animation
  const handleReplayAnimation = () => {
    setAnimationKey((k) => k + 1);
  };

  // ─────────────────────────────────────────────────────────────
  // RENDER UNIFIED DASHBOARD & ANALYSIS VIEW
  // ─────────────────────────────────────────────────────────────
  const renderDashboardCanvas = (isMobileMockup: boolean = false) => {
    // 1. Product Management Tab
    if (activeTab === 'Products') {
      return (
        <div className={`space-y-6 ${isMobileMockup ? 'px-4 py-4' : 'max-w-[1380px] mx-auto px-6 pt-8'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className={`text-2xl sm:text-3xl md:text-[32px] font-normal tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Product Management
                </h1>
                <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${isDark ? 'bg-purple-950/90 text-purple-300 border-purple-800' : 'bg-purple-100 text-purple-800 border-purple-200'}`}>
                  Supabase Bucket: {SUPABASE_BUCKET}
                </span>
              </div>
              <p className={`text-xs mt-1 font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Manage vanity lingerie catalog, cup/band sizes, real-time stock levels & low stock inventory reminders in PKR.
              </p>
            </div>
          </div>
          <ProductManagementView onNotify={(msg, type) => showLeftAlert('Product Update', msg)} />
        </div>
      );
    }

    // 2. Order Management Tab
    if (activeTab === 'Orders') {
      return (
        <div className={`space-y-6 ${isMobileMockup ? 'px-4 py-4' : 'max-w-[1380px] mx-auto px-6 pt-8'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className={`text-2xl sm:text-3xl md:text-[32px] font-normal tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Order Management & Fulfillment
                </h1>
                <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${isDark ? 'bg-emerald-950/90 text-emerald-300 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>
                  Shopify-Style Order & Payment Workflow (PKR)
                </span>
              </div>
              <p className={`text-xs mt-1 font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Customer orders across Karachi, Lahore & nationwide with manual payment status updates and discreet packaging verification.
              </p>
            </div>
          </div>
          <OrderManagementView onNotify={(msg, type) => showLeftAlert('Order Update', msg)} />
        </div>
      );
    }

    // 3. Category Management Tab
    if (activeTab === 'Categories') {
      return (
        <div className={`space-y-6 ${isMobileMockup ? 'px-4 py-4' : 'max-w-[1380px] mx-auto px-6 pt-8'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className={`text-2xl sm:text-3xl md:text-[32px] font-normal tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Category & Collection Management
                </h1>
                <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${isDark ? 'bg-blue-950/90 text-blue-300 border-blue-800' : 'bg-blue-100 text-blue-800 border-blue-200'}`}>
                  Vanity.pk Taxonomies
                </span>
              </div>
              <p className={`text-xs mt-1 font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Create and organize bra categories, bridal trousseau sets, and seasonal boutique collections.
              </p>
            </div>
          </div>
          <CategoryCollectionManagementView onNotify={(msg, type) => showLeftAlert('Category Update', msg)} />
        </div>
      );
    }

    // 4. MERGED DASHBOARD & ANALYSIS VIEW (Unified Command Center)
    return (
      <div className={`space-y-6 ${isMobileMockup ? 'px-4 py-4' : 'max-w-[1380px] mx-auto px-6 pt-8'}`}>
        {/* Live Running Activity Ticker Header Banner */}
        <div className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border text-xs transition-colors ${
          isDark
            ? 'bg-[#121216] border-zinc-800/80 text-zinc-300'
            : 'bg-white border-zinc-200/90 text-zinc-700 shadow-sm'
        }`}>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-semibold text-emerald-500">Live Telemetry:</span>
            <span>
              <strong className={isDark ? 'text-white' : 'text-zinc-900'}>{activeVisitorCount} shoppers</strong> browsing catalog · 4 checkouts in progress (Karachi, Lahore)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReplayAnimation}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border transition-all ${
                isDark
                  ? 'bg-zinc-900/90 border-zinc-700/80 text-zinc-300 hover:text-white hover:bg-zinc-800'
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200'
              }`}
              title="Re-run running graph & activity animation"
            >
              <RotateCw className={`w-3 h-3 ${isGraphAnimating ? 'animate-spin' : ''}`} />
              <span>Re-run Graphs</span>
            </button>

            <button
              onClick={triggerSimulatedNewOrder}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm hover:brightness-110 active:scale-95 transition-all"
              title="Test left-sliding notification toast and bell shake animation"
            >
              <Bell className="w-3 h-3" />
              <span>Simulate Order Alert</span>
            </button>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            1. GREETING HEADER & PERIOD CAPSULE TOGGLE
        ───────────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className={`text-2xl sm:text-3xl md:text-[32px] font-normal tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${
              isDark ? 'text-white' : 'text-zinc-900'
            }`}>
              Welcome back, Vanity
            </h1>
            <p className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Unified Storefront Dashboard & Predictive Sales Analysis · Currency in <strong className="text-purple-500">Pakistani Rupees (PKR)</strong>
            </p>
          </div>

          {/* Time period filter pill: Week, Month (active), Year */}
          <div className={`inline-flex items-center border rounded-full p-1 shadow-inner self-start sm:self-auto ${
            isDark ? 'bg-[#151518] border-zinc-800/80' : 'bg-zinc-200/70 border-zinc-300'
          }`}>
            {(['Week', 'Month', 'Year'] as TimeRange[]).map((period) => {
              const isSelected = timeRange === period;
              return (
                <button
                  key={period}
                  onClick={() => setTimeRange(period)}
                  className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 select-none ${
                    isSelected
                      ? isDark
                        ? 'bg-[#232329] text-white font-semibold shadow-sm'
                        : 'bg-white text-zinc-900 font-bold shadow-sm'
                      : isDark
                      ? 'text-zinc-400 hover:text-zinc-200 font-medium'
                      : 'text-zinc-600 hover:text-zinc-900 font-medium'
                  }`}
                >
                  {period}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            2. METRICS & BENCHMARK ROW (In PKR)
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Total Revenue Card */}
          <div className={`lg:col-span-5 border rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden transition-colors ${
            isDark
              ? 'bg-[#121215] border-zinc-800/80'
              : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-normal block ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  Total Store Revenue (PKR)
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isDark ? 'bg-zinc-900 text-zinc-400 border-zinc-800' : 'bg-zinc-100 text-zinc-600 border-zinc-200'
                }`}>
                  Live COD & Bank Settlements
                </span>
              </div>

              {/* Main Total Number + Growth Badge */}
              <div className="flex items-center gap-3 mt-2.5">
                <span className={`text-3xl sm:text-4xl md:text-[40px] font-semibold tracking-tight leading-none font-['Plus_Jakarta_Sans',sans-serif] ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}>
                  {currentRev.total}
                </span>
                <span className={`inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full ${
                  isDark ? 'text-[#2dd4bf] bg-[#132e2c]' : 'text-teal-700 bg-teal-100'
                }`}>
                  {currentRev.change}
                </span>
              </div>

              <p className={`text-xs mt-2 font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Available to spend: <strong className={isDark ? 'text-zinc-200' : 'text-zinc-900'}>{currentRev.available}</strong>
              </p>
            </div>

            {/* Action Buttons: Transfer ↑ (white/dark pill), Request ↓ (pill), ··· */}
            <div className="flex items-center gap-2.5 mt-8 flex-wrap">
              <button
                onClick={() => setShowTransferModal(true)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                  isDark
                    ? 'bg-white hover:bg-zinc-200 text-black'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                }`}
              >
                <span>Transfer Funds</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                onClick={() => setShowRequestModal(true)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 border ${
                  isDark
                    ? 'bg-[#1c1c22] hover:bg-zinc-800 border-zinc-700/80 text-white'
                    : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-900'
                }`}
              >
                <span>Request</span>
                <ArrowDownLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                onClick={() => setShowTransferModal(true)}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors active:scale-95 ${
                  isDark
                    ? 'bg-[#1c1c22] border-zinc-700/80 hover:bg-zinc-800 text-zinc-300 hover:text-white'
                    : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-700 hover:text-zinc-900'
                }`}
                aria-label="More options"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Benchmark Stats with Continuous Horizontal Dashed Line */}
          <div className={`lg:col-span-7 border rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden transition-colors ${
            isDark
              ? 'bg-[#121215] border-zinc-800/80'
              : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            {/* Top Row: Amounts above the benchmark line (In PKR) */}
            <div className="grid grid-cols-12 items-baseline">
              <div className="col-span-5">
                <span className={`text-xl sm:text-2xl font-semibold tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}>
                  {currentRev.invest}
                </span>
                <span className={`block text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Inventory Investment</span>
              </div>

              <div className="col-span-7 pl-4 sm:pl-8">
                <span className={`text-xl sm:text-2xl font-semibold tracking-tight font-['Plus_Jakarta_Sans',sans-serif] ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}>
                  {currentRev.products}
                </span>
                <span className={`block text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Products Dispatched</span>
              </div>
            </div>

            {/* Continuous Dashed Benchmark Line with Centered "Average" Pill */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className={`w-full border-t border-dashed ${isDark ? 'border-zinc-700/70' : 'border-zinc-300'}`} />
              </div>
              <div className="relative flex justify-center">
                <span className={`px-3.5 py-1 rounded-full text-[11px] font-medium border shadow-sm ${
                  isDark
                    ? 'bg-[#1f1f26] text-zinc-300 border-zinc-700/60'
                    : 'bg-zinc-100 text-zinc-700 border-zinc-300'
                }`}>
                  Average Benchmark
                </span>
              </div>
            </div>

            {/* Bottom Row: Breakdown below the line (Interactive 4 Operational Metrics) */}
            <div className="grid grid-cols-12 items-start gap-4">
              {/* Metric 1 & 2: Fabric & Silk Restock (23%) and Fiscal Cycle 2026 */}
              <div 
                onClick={() => setShowFabricModal(true)}
                className={`col-span-5 space-y-2.5 p-3 rounded-2xl border transition-all cursor-pointer group select-none ${
                  isDark 
                    ? 'bg-[#171720]/80 hover:bg-[#1e1e2c] border-zinc-800/80 hover:border-violet-600/60' 
                    : 'bg-zinc-50/80 hover:bg-violet-50/70 border-zinc-200/80 hover:border-violet-400/60'
                }`}
                title="Click to manage Fabric & Silk restock quota, suppliers & purchase orders"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
                    <span className={`font-semibold font-mono text-sm ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {operationalKPIs.fabricRestockPct}%
                    </span>
                    <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Fabric & Silk Restock</span>
                  </div>
                  <span className="text-[10px] text-violet-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Batch PO ↗
                  </span>
                </div>

                {/* Solid Rich Violet Pill Bar with dynamic percentage width and animation */}
                <div className="w-full h-8 rounded-xl bg-[#222030] overflow-hidden p-1 flex items-center border border-zinc-700/50">
                  <div 
                    style={{ width: `${Math.max(12, operationalKPIs.fabricRestockPct)}%` }}
                    className={`h-full rounded-lg bg-gradient-to-r from-violet-600 to-[#713bf4] shadow-md shadow-violet-950/40 ${isGraphAnimating ? 'animate-grow-bar' : ''} transition-all duration-500 flex items-center justify-end pr-2 text-[10px] font-bold text-white`}
                  >
                    {operationalKPIs.fabricRestockPct >= 18 ? `${operationalKPIs.fabricRestockPct}%` : ''}
                  </div>
                </div>

                {/* Metric 2: Fiscal Cycle 2026 */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowFiscalModal(true);
                    }}
                    className={`text-[11px] block font-medium hover:underline transition-colors text-left ${
                      isDark ? 'text-violet-400 hover:text-violet-300' : 'text-purple-700 hover:text-purple-900'
                    }`}
                    title="Click for Fiscal Cycle 2026 FBR compliance & quarterly revenue budget"
                  >
                    {operationalKPIs.fiscalCycleYear} ✦
                  </button>
                  <span className="text-[9px] text-zinc-500 font-mono">FBR 18% GST</span>
                </div>
              </div>

              {/* Section 2: Products equalizer bars (12% Direct Orders & 1.24 Courier Ratio) */}
              <div className="col-span-7 pl-2 sm:pl-6 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3 text-xs">
                  {/* Metric 3: 12% Direct Orders */}
                  <div 
                    onClick={() => setShowDirectOrdersModal(true)}
                    className="flex items-center gap-1.5 cursor-pointer group"
                    title="Click to inspect Direct Orders attribution matrix & traffic sources"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 group-hover:scale-125 transition-transform" />
                    <span className={`font-semibold font-mono text-sm group-hover:text-purple-400 transition-colors ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {operationalKPIs.directOrdersPct}%
                    </span>
                    <span className={`${isDark ? 'text-zinc-400' : 'text-zinc-500'} group-hover:underline`}>
                      Direct Orders
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800/50 hidden sm:inline">
                      Organic
                    </span>
                  </div>

                  {/* Metric 4: 1.24 Courier Ratio */}
                  <button
                    onClick={() => setShowCourierModal(true)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isDark
                        ? 'bg-[#181822] hover:bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white'
                        : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-700 hover:text-zinc-900 shadow-xs'
                    }`}
                    title="Click for TCS & Trax courier turnaround velocity ratio and air waybills"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className={`font-semibold font-mono ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {operationalKPIs.courierRatio}
                    </span>{' '}
                    Courier Ratio ↗
                  </button>
                </div>

                {/* Vertical Equalizer Bars Pattern with dynamic direct orders representation */}
                <div 
                  onClick={() => setShowDirectOrdersModal(true)}
                  className="flex items-end justify-between gap-1 h-8 cursor-pointer group p-1 rounded-lg hover:bg-purple-950/20 transition-colors"
                  title="Click to calibrate direct orders vs social media campaign traffic"
                >
                  {[
                    'h-4 bg-purple-600',
                    'h-6 bg-purple-500',
                    'h-5 bg-violet-600',
                    'h-7 bg-purple-400',
                    'h-6 bg-violet-500',
                    'h-8 bg-purple-400',
                    'h-5 bg-violet-600',
                    'h-7 bg-purple-500',
                    'h-6 bg-violet-500',
                    'h-8 bg-purple-400',
                    'h-6 bg-violet-600',
                    'h-7 bg-purple-500',
                    'h-5 bg-violet-600',
                    'h-7 bg-purple-500',
                    'h-6 bg-violet-500',
                    'h-4 bg-purple-700',
                  ].map((barClass, idx) => (
                    <div
                      key={`prod-bar-${idx}`}
                      style={{ animationDelay: `${idx * 40}ms` }}
                      className={`w-1.5 rounded-full ${barClass} ${isGraphAnimating ? 'animate-grow-bar' : ''} transition-all duration-300 group-hover:brightness-125`}
                    />
                  ))}

                  <div className="w-2" />

                  {[
                    isDark ? 'h-6 bg-[#2d2845]' : 'h-6 bg-zinc-300',
                    isDark ? 'h-7 bg-[#342e52]' : 'h-7 bg-zinc-400',
                    isDark ? 'h-5 bg-[#2d2845]' : 'h-5 bg-zinc-300',
                    isDark ? 'h-8 bg-[#373059]' : 'h-8 bg-zinc-400',
                    isDark ? 'h-6 bg-[#2d2845]' : 'h-6 bg-zinc-300',
                  ].map((barClass, idx) => (
                    <div
                      key={`other-bar-${idx}`}
                      style={{ animationDelay: `${(idx + 16) * 35}ms` }}
                      className={`w-1.5 rounded-full ${barClass} ${isGraphAnimating ? 'animate-grow-bar' : ''} transition-all duration-300 hover:brightness-125`}
                    />
                  ))}
                </div>

                <div className="text-right pt-2">
                  <span className={`text-[11px] ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Pakistan Standard Time</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. CORE 3 CARDS ROW:
            - Card 1: Income vs Expense Analytics Spline Chart (Running SVG stroke)
            - Card 2: Activity Heatmap
            - Card 3: Recent Transactions in PKR
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {/* ── CARD 1: ANALYTICS SPLINE CHART ────────────────────────── */}
          <div className={`border rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                    isDark ? 'bg-zinc-800/90 border-zinc-700 text-zinc-300' : 'bg-zinc-100 border-zinc-300 text-zinc-700'
                  }`}>
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Financial Analytics (PKR)
                  </h3>
                </div>
                <button
                  onClick={handleReplayAnimation}
                  className={`p-1 rounded-full transition-colors ${isDark ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-600'}`}
                  title="Re-run spline curve animation"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Legend: Income (Lime Square) & Expenses (Slate Square) */}
              <div className="flex items-center gap-5 text-xs mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#bef264] shadow-[0_0_6px_#bef264]" />
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>Income (Settled)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#52525b]" />
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>Operational Expenses</span>
                </div>
              </div>

              {/* SVG Spline Chart with Peak at Jun/Jul */}
              <div className="relative mt-2 mb-4" key={`spline-${animationKey}`}>
                <svg
                  viewBox="0 0 320 130"
                  className="w-full h-36 overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="incomeCurveGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#bef264" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#bef264" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Vertical Peak Guideline at Jun/Jul (x=210) */}
                  <line
                    x1="210"
                    y1="15"
                    x2="210"
                    y2="115"
                    stroke={isDark ? '#3f3f46' : '#d4d4d8'}
                    strokeDasharray="2 3"
                  />

                  {/* Expenses Spline (Dashed Slate Gray Curve) */}
                  <path
                    d="M 10 92 C 45 92, 60 84, 85 84 C 110 84, 125 90, 150 90 C 175 90, 190 74, 210 74 C 235 74, 250 82, 275 82 C 295 82, 310 90, 315 90"
                    fill="none"
                    stroke="#71717a"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className={isGraphAnimating ? 'animate-graph-draw' : ''}
                  />

                  {/* Income Fill Area */}
                  <path
                    d="M 10 88 C 40 88, 55 76, 80 76 C 105 76, 120 40, 150 40 C 175 40, 190 70, 210 70 C 235 70, 250 82, 275 82 C 295 82, 310 88, 315 88 L 315 115 L 10 115 Z"
                    fill="url(#incomeCurveGlow)"
                  />

                  {/* Income Spline (Vibrant Lime Green Curve with running draw animation) */}
                  <path
                    d="M 10 88 C 40 88, 55 76, 80 76 C 105 76, 120 40, 150 40 C 175 40, 190 70, 210 70 C 235 70, 250 82, 275 82 C 295 82, 310 88, 315 88"
                    fill="none"
                    stroke="#bef264"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={isGraphAnimating ? 'animate-graph-draw' : ''}
                  />

                  {/* Peak Point on Income Spline */}
                  <circle cx="210" cy="70" r="4.5" fill={isDark ? '#121215' : '#ffffff'} stroke="#bef264" strokeWidth="2.5" />

                  {/* Intersection Point on Expenses Spline */}
                  <circle cx="210" cy="74" r="3.5" fill={isDark ? '#121215' : '#ffffff'} stroke="#71717a" strokeWidth="2" />
                </svg>

                {/* Floating Amount Badge at Jun/Jul in PKR */}
                <div className={`absolute top-2 right-10 border rounded-xl px-2.5 py-1.5 shadow-xl text-left pointer-events-none ${
                  isDark
                    ? 'bg-[#1b1b22] border-zinc-700/80 text-white'
                    : 'bg-white border-zinc-300 text-zinc-900'
                }`}>
                  <div className="text-[11px] font-semibold leading-tight font-mono text-[#a3e635]">
                    Rs. 796,800
                  </div>
                  <div className={`text-[10px] font-medium leading-tight font-mono mt-0.5 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Rs. 595,700
                  </div>
                </div>

                {/* Months X-Axis Labels */}
                <div className={`flex justify-between px-2 text-[11px] font-medium pt-1 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span className={`font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-800'}`}>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── CARD 2: ACTIVITY BY TIME (HEATMAP 6x7) ───────────────── */}
          <div className={`border rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                    isDark ? 'bg-zinc-800/90 border-zinc-700 text-zinc-300' : 'bg-zinc-100 border-zinc-300 text-zinc-700'
                  }`}>
                    <Globe className="w-3.5 h-3.5" />
                  </div>
                  <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Activity & Traffic By Time
                  </h3>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isDark ? 'bg-zinc-900 text-zinc-400 border-zinc-800' : 'bg-zinc-100 text-zinc-600 border-zinc-200'
                }`}>
                  PST Timezone
                </span>
              </div>

              {/* Days Column Header */}
              <div className={`grid grid-cols-7 gap-1.5 text-center text-[10px] font-medium mb-2.5 pl-8 ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}>
                {DAYS.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>

              {/* Heatmap Matrix: 6 rows (1pm - 6pm) */}
              <div className="space-y-1.5">
                {HOURS.map((hour, rowIndex) => (
                  <div key={hour} className="flex items-center gap-2">
                    <span className={`w-6 text-[10px] font-normal text-right shrink-0 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      {hour}
                    </span>
                    <div className="grid grid-cols-7 gap-1.5 flex-1">
                      {DAYS.map((day, colIndex) => {
                        const intensity = ACTIVITY_GRID[rowIndex][colIndex];

                        const darkBgClasses = [
                          'bg-[#191921] border-[#22222b]',
                          'bg-[#282142] border-[#342b57]',
                          'bg-[#53319e] border-[#653cbd]',
                          'bg-[#793bff] border-[#8a52ff]',
                          'bg-[#d8b4fe] border-[#e9d5ff]',
                        ];

                        const lightBgClasses = [
                          'bg-zinc-100 border-zinc-200',
                          'bg-purple-100 border-purple-200',
                          'bg-purple-300 border-purple-400',
                          'bg-purple-500 border-purple-600',
                          'bg-purple-700 border-purple-800',
                        ];

                        const bgClasses = isDark ? darkBgClasses : lightBgClasses;

                        return (
                          <div
                            key={`${day}-${hour}`}
                            onMouseEnter={() =>
                              setHoveredCell({
                                day,
                                hour,
                                intensity,
                              })
                            }
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`h-5 sm:h-6 rounded-md border transition-all cursor-pointer hover:scale-105 ${bgClasses[intensity]}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hover Tooltip feedback */}
              <div className="h-5 mt-2 flex items-center justify-center text-[10px]">
                {hoveredCell ? (
                  <span className={`font-mono ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>
                    {hoveredCell.day} at {hoveredCell.hour}:{' '}
                    {hoveredCell.intensity === 4
                      ? 'Peak Traffic (94+ orders, Karachi peak)'
                      : hoveredCell.intensity === 3
                      ? 'High Traffic (62 orders)'
                      : hoveredCell.intensity === 2
                      ? 'Medium Activity (35 orders)'
                      : 'Standard Activity'}
                  </span>
                ) : (
                  <span className={isDark ? 'text-zinc-600' : 'text-zinc-400'}>
                    Hover cell to inspect hourly traffic & order velocity
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Legend */}
            <div className={`pt-3 border-t flex items-center justify-end gap-2 text-[11px] ${
              isDark ? 'border-zinc-800/60 text-zinc-500' : 'border-zinc-200 text-zinc-500'
            }`}>
              <span>Less</span>
              <div className="flex items-center gap-1">
                {(isDark
                  ? ['bg-[#191921]', 'bg-[#282142]', 'bg-[#53319e]', 'bg-[#793bff]', 'bg-[#d8b4fe]']
                  : ['bg-zinc-100', 'bg-purple-100', 'bg-purple-300', 'bg-purple-500', 'bg-purple-700']
                ).map((cls, idx) => (
                  <span key={idx} className={`w-2.5 h-2.5 rounded-sm ${cls}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>

          {/* ── CARD 3: RECENT TRANSACTIONS (IN PKR) ── */}
          <div className={`border rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                    isDark ? 'bg-zinc-800/90 border-zinc-700 text-zinc-300' : 'bg-zinc-100 border-zinc-300 text-zinc-700'
                  }`}>
                    <Receipt className="w-3.5 h-3.5" />
                  </div>
                  <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Recent Transactions (PKR)
                  </h3>
                </div>
                <button
                  onClick={() => setIsTxSearchOpen(!isTxSearchOpen)}
                  className={`p-1 rounded-full transition-colors ${
                    isDark ? 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800' : 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100'
                  }`}
                  aria-label="Filter transactions"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {/* Search input in card */}
              <AnimatePresence>
                {isTxSearchOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mb-3 overflow-hidden"
                  >
                    <input
                      type="text"
                      value={txSearchQuery}
                      onChange={(e) => setTxSearchQuery(e.target.value)}
                      placeholder="Filter by name or category..."
                      className={`w-full border rounded-xl px-3 py-1.5 text-xs focus:outline-none ${
                        isDark
                          ? 'bg-[#18181e] border-zinc-700/60 text-white placeholder:text-zinc-600'
                          : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder:text-zinc-400'
                      }`}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Transactions in PKR */}
              <div className="space-y-3">
                {displayedTransactions.map((tx) => {
                  const isPositive = tx.amount > 0;
                  return (
                    <div
                      key={tx.id}
                      onClick={() => setSelectedTxDetail(tx)}
                      className={`flex items-center justify-between gap-2 p-1.5 rounded-xl transition-colors cursor-pointer group select-none ${
                        isDark ? 'hover:bg-[#1a1a20]' : 'hover:bg-zinc-50'
                      }`}
                    >
                      <span className={`text-xs font-semibold truncate max-w-[110px] transition-colors ${
                        isDark ? 'text-white group-hover:text-purple-300' : 'text-zinc-900 group-hover:text-purple-700'
                      }`}>
                        {tx.name}
                      </span>

                      <div className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 rounded-full text-[11px] shrink-0 ${
                        isDark ? 'bg-[#191921] border-zinc-800/80 text-zinc-300' : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                      }`}>
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: tx.categoryDotColor }}
                        />
                        <span>{tx.category}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-xs font-semibold font-mono ${
                            isPositive
                              ? 'text-emerald-500'
                              : isDark
                              ? 'text-zinc-300'
                              : 'text-zinc-700'
                          }`}
                        >
                          {isPositive ? '+' : '-'}Rs. {Math.abs(tx.amount).toLocaleString()}
                        </span>
                        <MoreVertical className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`pt-3 border-t flex items-center justify-between text-[11px] ${
              isDark ? 'border-zinc-800/60 text-zinc-500' : 'border-zinc-200 text-zinc-500'
            }`}>
              <span>Showing {displayedTransactions.length} of {INITIAL_TRANSACTIONS.length}</span>
              <button
                onClick={() => setShowAllTransactions(!showAllTransactions)}
                className="text-purple-600 hover:text-purple-500 font-semibold transition-colors"
              >
                {showAllTransactions ? 'Show fewer' : 'See all ledger'}
              </button>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            4. MERGED ANALYTICS DEEP DIVE SECTION:
            - Regional Distribution (PK Cities)
            - Category Performance
            - Funnel Conversion
            - Admin Security Hardening & Session Token Verification
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Top Pakistani Cities & Delivery Breakdown */}
          <div className={`lg:col-span-4 border rounded-3xl p-6 shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-500" />
                <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  City Order Volume (Pakistan)
                </h3>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isDark ? 'bg-zinc-900 text-zinc-400 border-zinc-800' : 'bg-zinc-100 text-zinc-600 border-zinc-200'
              }`}>
                TCS / Trax
              </span>
            </div>

            <div className="space-y-3.5 text-xs">
              {[
                { city: 'Karachi (South & Central)', share: '44%', pkr: 'Rs. 746,100', width: 'w-[44%]', color: 'bg-purple-600' },
                { city: 'Lahore (Gulberg, DHA, Cantt)', share: '28%', pkr: 'Rs. 474,800', width: 'w-[28%]', color: 'bg-violet-500' },
                { city: 'Islamabad & Rawalpindi', share: '18%', pkr: 'Rs. 305,200', width: 'w-[18%]', color: 'bg-indigo-500' },
                { city: 'Faisalabad, Multan & Peshawar', share: '10%', pkr: 'Rs. 169,600', width: 'w-[10%]', color: 'bg-zinc-500' },
              ].map((item) => (
                <div key={item.city} className="space-y-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className={`font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>{item.city}</span>
                    <span className="font-mono font-semibold text-purple-500">{item.pkr} ({item.share})</span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                    <div className={`h-full ${item.width} ${item.color} rounded-full transition-all duration-700`} />
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-5 pt-3 border-t text-[11px] flex items-center justify-between ${
              isDark ? 'border-zinc-800/80 text-zinc-400' : 'border-zinc-200 text-zinc-500'
            }`}>
              <span>Discreet Box Packaging:</span>
              <span className="text-emerald-500 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> 100% Enforced
              </span>
            </div>
          </div>

          {/* Conversion Funnel Analysis */}
          <div className={`lg:col-span-4 border rounded-3xl p-6 shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Conversion Funnel (Month)
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                92.6% COD Clear
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { stage: '1. Storefront Visits', count: '24,850', pct: '100%', bar: 'w-full', color: 'bg-zinc-600' },
                { stage: '2. Product View / Fit Finder', count: '9,120', pct: '36.7%', bar: 'w-[75%]', color: 'bg-indigo-600' },
                { stage: '3. Cart Additions', count: '3,840', pct: '42.1%', bar: 'w-[55%]', color: 'bg-violet-600' },
                { stage: '4. Checkout Started', count: '1,490', pct: '38.8%', bar: 'w-[38%]', color: 'bg-purple-600' },
                { stage: '5. Orders Delivered (COD)', count: '1,380', pct: '92.6%', bar: 'w-[32%]', color: 'bg-emerald-500' },
              ].map((step) => (
                <div key={step.stage} className="space-y-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className={isDark ? 'text-zinc-300' : 'text-zinc-700'}>{step.stage}</span>
                    <span className={`font-mono font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{step.count}</span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                    <div className={`h-full ${step.bar} ${step.color} rounded-full transition-all duration-700`} />
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-4 pt-3 border-t text-[11px] flex justify-between ${
              isDark ? 'border-zinc-800/80 text-zinc-400' : 'border-zinc-200 text-zinc-500'
            }`}>
              <span>Average Order Value:</span>
              <span className={`font-mono font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Rs. 4,280 PKR</span>
            </div>
          </div>

          {/* Admin Security & Session Hardening Panel */}
          <div className={`lg:col-span-4 border rounded-3xl p-6 shadow-xl transition-colors ${
            isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-zinc-200/90 shadow-zinc-200/50'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Admin Security & Auth Hardening
                </h3>
              </div>
              <span className="text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                Protected v2.4
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {/* Token Info */}
              <div className={`p-3 rounded-2xl border ${
                isDark ? 'bg-[#16161c] border-zinc-800' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-semibold flex items-center gap-1.5 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    <Key className="w-3.5 h-3.5 text-purple-400" />
                    Bearer Session Token
                  </span>
                  <button
                    onClick={handleCopyBearerToken}
                    className="text-[11px] text-purple-500 hover:text-purple-400 font-semibold flex items-center gap-1"
                  >
                    {copiedToken ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedToken ? 'Copied' : 'Copy Header'}
                  </button>
                </div>
                <div className={`font-mono text-[10px] truncate p-1.5 rounded-lg border ${
                  isDark ? 'bg-black/50 border-zinc-800 text-zinc-400' : 'bg-white border-zinc-300 text-zinc-600'
                }`}>
                  {authToken ? `Bearer ${authToken.slice(0, 24)}...${authToken.slice(-12)}` : 'Generating session...'}
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-zinc-400">
                  <span>Session TTL: <strong className="text-emerald-400">8 Hours (Auto-Renew)</strong></span>
                  <span>Algorithm: <strong className="text-purple-400">HS256 Signed</strong></span>
                </div>
              </div>

              {/* Security Features Checklist */}
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between py-1">
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>Injection & XSS Sanitizer:</span>
                  <span className="text-emerald-500 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Strict Neutralizer
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>Brute-Force Protection:</span>
                  <span className="text-emerald-500 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> 5-Attempt Lockout
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>Request Header Injection:</span>
                  <span className="text-emerald-500 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> X-Vanity-Security Active
                  </span>
                </div>
              </div>

              {/* Live Input Sanitizer Tester */}
              <div className="pt-2">
                <span className={`text-[10px] block mb-1 font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  Test Input Sanitizer (SQL / XSS Injection Guard):
                </span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={testSecurityInput}
                    onChange={(e) => {
                      setTestSecurityInput(e.target.value);
                      setSanitizedResult(sanitizeInput(e.target.value));
                    }}
                    placeholder="Enter malicious string..."
                    className={`flex-1 text-[11px] px-2.5 py-1.5 rounded-xl border focus:outline-none ${
                      isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-100 border-zinc-300 text-zinc-900'
                    }`}
                  />
                  <button
                    onClick={() => setSanitizedResult(sanitizeInput(testSecurityInput))}
                    className="px-2.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold"
                  >
                    Sanitize
                  </button>
                </div>
                {sanitizedResult && (
                  <div className={`mt-1.5 p-2 rounded-xl text-[10px] font-mono border ${
                    isDark ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  }`}>
                    Clean output: "{sanitizedResult}"
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-purple-600 selection:text-white pb-16 transition-colors duration-200 ${
      isDark ? 'bg-[#08080a] text-[#f4f4f5]' : 'bg-[#f7f5f3] text-zinc-900'
    }`}>
      {/* ─────────────────────────────────────────────────────────────
          TOP BAR UTILITY: Device Switcher + Theme Switcher (Dark & White)
      ───────────────────────────────────────────────────────────── */}
      <div className={`border-b px-6 py-2 text-xs flex items-center justify-between transition-colors ${
        isDark ? 'bg-[#0e0e11] border-zinc-800/60' : 'bg-white border-zinc-200'
      }`}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className={`font-medium text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Vanity Admin v2.4</span>
          <span className={isDark ? 'text-zinc-600' : 'text-zinc-300'}>·</span>
          <span className={`text-[11px] hidden sm:inline ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Official Store Management (PKR)</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Dark / White Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border transition-all ${
              isDark
                ? 'bg-[#18181e] border-zinc-700/60 text-zinc-300 hover:text-white'
                : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200'
            }`}
            title={`Switch to ${isDark ? 'White' : 'Dark'} Theme`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
            <span>{isDark ? 'White Theme' : 'Dark Theme'}</span>
          </button>

          {/* Device Mode Switcher */}
          <div className={`flex items-center border rounded-full p-0.5 ${
            isDark ? 'bg-[#18181e] border-zinc-700/60' : 'bg-zinc-100 border-zinc-300'
          }`}>
            <button
              onClick={() => setViewMode('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                viewMode === 'desktop'
                  ? isDark
                    ? 'bg-zinc-200 text-black font-semibold shadow-sm'
                    : 'bg-white text-zinc-900 font-semibold shadow-sm'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Desktop</span>
            </button>
            <button
              onClick={() => setViewMode('phone')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                viewMode === 'phone'
                  ? 'bg-purple-600 text-white font-semibold shadow-sm'
                  : isDark
                  ? 'text-zinc-400 hover:text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Phone Frame</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          DESKTOP VIEW MODE
      ───────────────────────────────────────────────────────────── */}
      {viewMode === 'desktop' ? (
        <>
          {/* Main Top Navigation Bar */}
          <nav className={`sticky top-0 z-40 backdrop-blur-xl border-b px-6 py-3.5 transition-colors ${
            isDark
              ? 'bg-[#08080a]/90 border-zinc-900/80'
              : 'bg-white/90 border-zinc-200/90 shadow-xs'
          }`}>
            <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
              {/* Brand Logo - Official Vanity Logo */}
              <div className="flex items-center gap-3">
                <Link to="/admin" className="flex items-center group py-1" title="Vanity Admin Portal">
                  <BrandLogo 
                    variant={isDark ? 'light' : 'dark'} 
                    linkToHome={false}
                    className="h-8" 
                  />
                  <span className={`text-[10px] font-semibold tracking-wider uppercase ml-2 px-2 py-0.5 rounded-full border ${
                    isDark 
                      ? 'bg-purple-950/70 text-purple-300 border-purple-800' 
                      : 'bg-purple-100 text-purple-800 border-purple-200'
                  }`}>
                    Admin
                  </span>
                </Link>

                {/* Vanity.pk customer storefront link */}
                <Link
                  to="/"
                  className={`hidden xl:flex items-center gap-1.5 ml-3 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                    isDark
                      ? 'text-zinc-400 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border-zinc-800'
                      : 'text-zinc-700 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 border-zinc-300'
                  }`}
                >
                  <Store className="w-3 h-3 text-[#D9A96B]" />
                  <span>Vanity.pk Boutique</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </Link>
              </div>

              {/* MERGED TABS CAPSULE:
                  Analysis merged into Dashboard!
                  Tabs: Dashboard & Analysis | Products | Orders | Categories
              */}
              <div className={`hidden md:flex items-center border rounded-full p-1 shadow-inner ${
                isDark ? 'bg-[#151518] border-zinc-800/80' : 'bg-zinc-100 border-zinc-200'
              }`}>
                {(
                  [
                    { id: 'Dashboard', label: 'Dashboard & Analysis' },
                    { id: 'Products', label: 'Products' },
                    { id: 'Orders', label: 'Orders' },
                    { id: 'Categories', label: 'Categories' },
                  ] as { id: NavTab; label: string }[]
                ).map(({ id, label }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id)}
                      className={`relative px-4 py-1.5 rounded-full text-xs transition-all duration-200 select-none ${
                        isActive
                          ? isDark
                            ? 'bg-white text-black font-semibold shadow-sm'
                            : 'bg-zinc-900 text-white font-semibold shadow-sm'
                          : isDark
                          ? 'text-zinc-400 hover:text-zinc-200 font-medium'
                          : 'text-zinc-600 hover:text-zinc-900 font-medium'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Right Action Icons: Search, Notifications with Ring Animation, Avatar */}
              <div className="flex items-center gap-2.5">
                {/* Search Button */}
                <button
                  onClick={() => setShowSearchModal(true)}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                    isDark
                      ? 'bg-[#151518] hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-white'
                      : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-700 hover:text-zinc-900'
                  }`}
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>

                {/* Notifications Bell with Shake / Ring Animation */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowNotifications(!showNotifications);
                      setHasUnreadNotifications(false);
                      setIsBellRinging(false);
                    }}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors relative ${
                      isDark
                        ? 'bg-[#151518] hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-white'
                        : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-700 hover:text-zinc-900'
                    }`}
                    aria-label="Notifications"
                  >
                    <Bell className={`w-4 h-4 ${isBellRinging ? 'animate-bell-ring text-purple-400' : ''}`} />
                    {hasUnreadNotifications && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500 ring-2 ring-[#08080a] animate-pulse" />
                    )}
                  </button>
                </div>

                {/* Avatar & Profile Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="w-9 h-9 rounded-full ring-2 ring-zinc-700/60 hover:ring-violet-500 transition-all overflow-hidden focus:outline-none"
                    aria-label="User profile"
                  >
                    <img
                      src="/angela_avatar_exact.png"
                      alt="Vanity Admin"
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <AnimatePresence>
                    {showProfileMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className={`absolute right-0 mt-2 w-56 border rounded-2xl p-2 shadow-2xl z-50 text-xs ${
                          isDark ? 'bg-[#151518] border-zinc-800' : 'bg-white border-zinc-200 shadow-zinc-300'
                        }`}
                      >
                        <div className={`px-3 py-2 border-b mb-1 ${isDark ? 'border-zinc-800/80' : 'border-zinc-200'}`}>
                          <p className={`font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Vanity</p>
                          <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>admin@vanity.pk</p>
                          <span className="inline-block mt-1 text-[10px] bg-purple-950/80 text-purple-300 px-2 py-0.5 rounded-full border border-purple-800/60">
                            Authorized Administrator
                          </span>
                        </div>

                        <Link
                          to="/"
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-colors ${
                            isDark ? 'text-zinc-300 hover:text-white hover:bg-zinc-800/80' : 'text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100'
                          }`}
                        >
                          <Store className="w-3.5 h-3.5 text-[#D9A96B]" />
                          <span>Vanity.pk Storefront</span>
                        </Link>

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-500 hover:text-red-400 hover:bg-red-950/20 transition-colors text-left"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </nav>

          {/* Render Full Desktop Dashboard Content */}
          <main>{renderDashboardCanvas(false)}</main>
        </>
      ) : (
        /* ─────────────────────────────────────────────────────────────
            PHONE FRAME PREVIEW MODE
        ───────────────────────────────────────────────────────────── */
        <div className="py-6 sm:py-10 px-3 sm:px-6 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="w-full max-w-[440px] flex flex-col sm:flex-row items-center justify-between gap-3 mb-5 px-2">
            <div>
              <h2 className={`text-sm sm:text-base font-semibold tracking-tight flex items-center gap-2 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}>
                <span>Phone Frame Simulator</span>
                <span className="text-[10px] bg-purple-950/80 text-purple-300 font-medium px-2 py-0.5 rounded-full border border-purple-800/60">
                  iPhone 16 Pro
                </span>
              </h2>
              <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Responsive mobile dashboard with real-time storefront data (PKR)
              </p>
            </div>

            <div className={`flex items-center border rounded-full p-1 text-xs self-start sm:self-auto shadow-inner ${
              isDark ? 'bg-[#15151a] border-zinc-800' : 'bg-zinc-100 border-zinc-300'
            }`}>
              <button
                onClick={() => setPhoneZoom('fit')}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                  phoneZoom === 'fit'
                    ? 'bg-purple-600 text-white font-semibold shadow-sm'
                    : isDark
                    ? 'text-zinc-400 hover:text-white'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Auto-Fit
              </button>
              <button
                onClick={() => setPhoneZoom('native')}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                  phoneZoom === 'native'
                    ? 'bg-purple-600 text-white font-semibold shadow-sm'
                    : isDark
                    ? 'text-zinc-400 hover:text-white'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                100% Native
              </button>
            </div>
          </div>

          {/* iPhone 16 Pro Device Frame Mockup */}
          <div
            className={`relative transition-all duration-300 rounded-[44px] sm:rounded-[52px] border-[6px] sm:border-[8px] border-[#24242c] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden flex flex-col ${
              isDark ? 'bg-[#0c0c0e]' : 'bg-[#fafafa]'
            } ${
              phoneZoom === 'fit'
                ? 'w-full max-w-[390px] h-[min(844px,calc(100vh-160px))] min-h-[580px]'
                : 'w-[390px] h-[844px] shrink-0'
            }`}
          >
            {/* Phone Dynamic Island */}
            <div className="absolute top-2.5 sm:top-3 left-1/2 -translate-x-1/2 w-28 h-6 sm:h-7 bg-black rounded-full z-50 flex items-center justify-between px-3 shadow-md">
              <div className="w-2.5 h-2.5 rounded-full bg-[#18181b] ring-1 ring-zinc-800" />
              <div className="w-2 h-2 rounded-full bg-[#1e1b4b]" />
            </div>

            {/* Phone Status Bar */}
            <div className={`h-10 sm:h-11 px-6 sm:px-7 flex items-center justify-between text-[11px] font-semibold z-40 shrink-0 ${
              isDark ? 'bg-[#08080a]/90 text-zinc-300' : 'bg-white/90 text-zinc-800 border-b border-zinc-200'
            }`}>
              <span>9:41</span>
              <div className="flex items-center gap-1.5 text-xs">
                <span>5G</span>
                <span className="w-5 h-2.5 border border-zinc-400 rounded-sm p-0.5 flex items-center">
                  <span className={`w-full h-full rounded-2xs ${isDark ? 'bg-white' : 'bg-black'}`} />
                </span>
              </div>
            </div>

            {/* Phone Header Bar */}
            <div className={`px-4 py-2.5 border-b flex items-center justify-between shrink-0 ${
              isDark ? 'bg-[#08080a] border-zinc-800/90' : 'bg-white border-zinc-200'
            }`}>
              <div className="flex items-center gap-1.5">
                <BrandLogo 
                  variant={isDark ? 'light' : 'dark'} 
                  linkToHome={false}
                  className="h-6" 
                />
                <span className={`text-[9px] font-semibold tracking-wider uppercase px-1.5 py-0.2 rounded-full border ${
                  isDark 
                    ? 'bg-purple-950/70 text-purple-300 border-purple-800' 
                    : 'bg-purple-100 text-purple-800 border-purple-200'
                }`}>
                  Admin
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={toggleTheme}
                  className="p-1 rounded-full text-zinc-400 hover:text-white"
                  title="Toggle theme"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
                </button>
                <img
                  src="/angela_avatar_exact.png"
                  alt="Vanity Admin"
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-zinc-700"
                />
              </div>
            </div>

            {/* Phone Merged Tabs Bar */}
            <div className={`px-3 py-2 border-b overflow-x-auto shrink-0 no-scrollbar ${
              isDark ? 'bg-[#0c0c0e] border-zinc-800/80' : 'bg-zinc-100 border-zinc-200'
            }`}>
              <div className="flex items-center gap-1.5 w-max">
                {(
                  [
                    { id: 'Dashboard', label: 'Dashboard & Analysis' },
                    { id: 'Products', label: 'Products' },
                    { id: 'Orders', label: 'Orders' },
                    { id: 'Categories', label: 'Categories' },
                  ] as { id: NavTab; label: string }[]
                ).map(({ id, label }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id)}
                      className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition-all select-none ${
                        isActive
                          ? isDark
                            ? 'bg-white text-black font-semibold shadow-xs'
                            : 'bg-zinc-900 text-white font-semibold shadow-xs'
                          : isDark
                          ? 'text-zinc-400 hover:text-white'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Phone Interior Content */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {renderDashboardCanvas(true)}
            </div>

            {/* Phone Bottom Home Bar */}
            <div className={`h-5 sm:h-6 flex items-center justify-center shrink-0 ${isDark ? 'bg-[#08080a]' : 'bg-white'}`}>
              <div className="w-32 h-1 bg-zinc-500 rounded-full" />
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SLIDE-FROM-LEFT NOTIFICATIONS DRAWER
          (Per user request: "make the notication slide from left")
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showNotifications && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Left Sliding Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              className={`relative w-80 sm:w-96 h-full border-r p-6 shadow-2xl flex flex-col justify-between z-10 ${
                isDark ? 'bg-[#121216] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">Store Notifications</h3>
                      <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Sliding from left drawer</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="p-1 rounded-lg text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Notifications list */}
                <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-200px)] pr-1">
                  {notificationList.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 rounded-2xl border transition-all text-xs ${
                        notif.unread
                          ? isDark
                            ? 'bg-purple-950/20 border-purple-800/50'
                            : 'bg-purple-50 border-purple-200'
                          : isDark
                          ? 'bg-[#18181f] border-zinc-800/80'
                          : 'bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          {notif.title}
                        </span>
                        <span className={`text-[10px] ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                          {notif.time}
                        </span>
                      </div>
                      <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {notif.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Test Button in Left Drawer */}
              <div className="pt-4 border-t border-zinc-800">
                <button
                  onClick={triggerSimulatedNewOrder}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40"
                >
                  <Bell className="w-3.5 h-3.5 animate-bell-ring" />
                  <span>Simulate Incoming COD Alert</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          SLIDE-FROM-LEFT TOAST ALERT
          (Per user request: "make the notication slide from left")
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {leftAlertToast && (
          <motion.div
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`fixed bottom-6 left-6 z-50 p-4 rounded-2xl shadow-2xl border text-xs max-w-sm flex items-start gap-3 backdrop-blur-xl ${
              isDark
                ? 'bg-[#121217]/95 border-purple-600/50 text-white shadow-purple-950/60'
                : 'bg-white/95 border-purple-300 text-zinc-900 shadow-zinc-400/50'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Bell className="w-4 h-4 animate-bell-ring" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-xs text-purple-400 flex items-center justify-between">
                <span>{leftAlertToast.title}</span>
                <span className="text-[10px] text-zinc-400 font-normal">Now</span>
              </p>
              <p className={`text-[11px] mt-0.5 leading-snug ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                {leftAlertToast.message}
              </p>
            </div>
            <button
              onClick={() => setLeftAlertToast(null)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: Transaction Detail Drawer (PKR)
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedTxDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`border rounded-3xl p-6 w-full max-w-sm shadow-2xl relative ${
                isDark ? 'bg-[#151518] border-zinc-800' : 'bg-white border-zinc-200'
              }`}
            >
              <button
                onClick={() => setSelectedTxDetail(null)}
                className="absolute top-5 right-5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Transaction Details
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{selectedTxDetail.time}</p>
                </div>
              </div>

              <div className={`space-y-3 p-4 rounded-2xl border text-xs ${
                isDark ? 'bg-[#191921] border-zinc-800/80' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <div className={`flex justify-between py-1 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Description</span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{selectedTxDetail.name}</span>
                </div>
                <div className={`flex justify-between py-1 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Category</span>
                  <span className="text-purple-400 font-medium">{selectedTxDetail.category}</span>
                </div>
                <div className={`flex justify-between py-1 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Settlement Account</span>
                  <span className={`font-mono text-[11px] ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {selectedTxDetail.account || 'Direct Wire'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Amount (PKR)</span>
                  <span className={`font-semibold font-mono ${selectedTxDetail.amount > 0 ? 'text-emerald-500' : isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {selectedTxDetail.amount > 0 ? '+' : '-'}Rs. {Math.abs(selectedTxDetail.amount).toLocaleString()} PKR
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedTxDetail(null)}
                className={`mt-5 w-full py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                  isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'
                }`}
              >
                Close Ledger
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: Transfer Dialog (Transfer in PKR)
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showTransferModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`border rounded-3xl p-6 w-full max-w-md shadow-2xl relative ${
                isDark ? 'bg-[#151518] border-zinc-800' : 'bg-white border-zinc-200'
              }`}
            >
              <button
                onClick={() => setShowTransferModal(false)}
                className="absolute top-5 right-5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Execute Vendor Transfer (PKR)
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Vanity Treasury to Pakistan Vendor or Bank Settlement
                  </p>
                </div>
              </div>

              {transferSuccess ? (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs text-center space-y-1">
                  <p className="font-semibold text-sm">Transfer Initiated!</p>
                  <p>Funds successfully scheduled for Pakistani bank dispatch.</p>
                </div>
              ) : (
                <form onSubmit={handleExecuteTransfer} className="space-y-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                      Recipient Name or Account / IBAN
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. TCS Courier, Silk Supplier, or IBAN PK44"
                      value={transferRecipient}
                      onChange={(e) => setTransferRecipient(e.target.value)}
                      className={`w-full border rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-500 ${
                        isDark ? 'bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                      Amount (PKR / Rs.)
                    </label>
                    <div className="relative">
                      <span className="text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-xs">
                        Rs.
                      </span>
                      <input
                        type="number"
                        step="100"
                        required
                        placeholder="25000"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        className={`w-full border rounded-xl pl-10 pr-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-500 ${
                          isDark ? 'bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                        }`}
                      />
                    </div>
                    <span className={`text-[10px] mt-1 block ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      Available to spend: {currentRev.available}
                    </span>
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowTransferModal(false)}
                      className={`flex-1 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                        isDark ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-800' : 'border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-purple-900/50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Dispatch PKR
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: Request Dialog (Request in PKR)
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showRequestModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`border rounded-3xl p-6 w-full max-w-md shadow-2xl relative ${
                isDark ? 'bg-[#151518] border-zinc-800' : 'bg-white border-zinc-200'
              }`}
            >
              <button
                onClick={() => setShowRequestModal(false)}
                className="absolute top-5 right-5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ArrowDownLeft className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    Generate Payment Request (PKR)
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Create instant link or invoice for Pakistani bank settlement
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    Invoice Note / Customer
                  </label>
                  <input
                    type="text"
                    defaultValue="Vanity.pk Wholesale Settlement"
                    className={`w-full border rounded-xl px-3.5 py-2.5 text-xs focus:outline-none ${
                      isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    Requested Amount (PKR)
                  </label>
                  <input
                    type="text"
                    defaultValue="Rs. 125,000"
                    className={`w-full border rounded-xl px-3.5 py-2.5 text-xs focus:outline-none ${
                      isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                    }`}
                  />
                </div>

                <div className={`p-3 rounded-xl border text-[11px] font-mono flex items-center justify-between ${
                  isDark ? 'bg-zinc-900/80 border-zinc-800 text-zinc-400' : 'bg-zinc-50 border-zinc-300 text-zinc-600'
                }`}>
                  <span>https://pay.vanity.pk/req/884-inv-settle-pkr</span>
                  <button
                    onClick={handleCopyRequestLink}
                    className="text-purple-500 hover:text-purple-400 font-sans text-xs flex items-center gap-1 font-semibold"
                  >
                    {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLink ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                    isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: Quick Search Dialog
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showSearchModal && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`border rounded-2xl p-4 w-full max-w-lg shadow-2xl relative ${
                isDark ? 'bg-[#151518] border-zinc-800' : 'bg-white border-zinc-200'
              }`}
            >
              <div className={`flex items-center gap-3 border-b pb-3 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                <Search className="w-5 h-5 text-zinc-400" />
                <input
                  autoFocus
                  placeholder="Search vanity products, COD orders, or analytics..."
                  className={`w-full bg-transparent text-sm focus:outline-none ${
                    isDark ? 'text-white placeholder:text-zinc-600' : 'text-zinc-900 placeholder:text-zinc-400'
                  }`}
                />
                <button
                  onClick={() => setShowSearchModal(false)}
                  className={`text-xs px-2 py-1 rounded border ${
                    isDark ? 'text-zinc-400 bg-zinc-900 border-zinc-800' : 'text-zinc-600 bg-zinc-100 border-zinc-200'
                  }`}
                >
                  ESC
                </button>
              </div>

              <div className="py-3 space-y-2 text-xs">
                <span className={`text-[10px] uppercase font-semibold ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  Quick Actions
                </span>
                <div
                  onClick={() => {
                    setShowSearchModal(false);
                    setShowTransferModal(true);
                  }}
                  className={`p-2 rounded-xl cursor-pointer flex items-center justify-between ${
                    isDark ? 'hover:bg-zinc-800/60 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-800'
                  }`}
                >
                  <span>Initiate transfer to vendor (PKR)</span>
                  <span className="text-zinc-400">Action</span>
                </div>
                <div
                  onClick={() => {
                    setShowSearchModal(false);
                    setActiveTab('Products');
                  }}
                  className={`p-2 rounded-xl cursor-pointer flex items-center justify-between ${
                    isDark ? 'hover:bg-zinc-800/60 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-800'
                  }`}
                >
                  <span>Manage inventory & low stock items</span>
                  <span className="text-zinc-400">Products</span>
                </div>
                <div
                  onClick={() => {
                    setShowSearchModal(false);
                    setActiveTab('Orders');
                  }}
                  className={`p-2 rounded-xl cursor-pointer flex items-center justify-between ${
                    isDark ? 'hover:bg-zinc-800/60 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-800'
                  }`}
                >
                  <span>Fulfill recent customer COD orders</span>
                  <span className="text-zinc-400">Orders</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          OPERATIONAL KPI MODALS
      ───────────────────────────────────────────────────────────── */}

      <FabricRestockModal
        isOpen={showFabricModal}
        onClose={() => setShowFabricModal(false)}
        onNotify={(title, msg) => showLeftAlert(title, msg)}
      />

      <FiscalCycleModal
        isOpen={showFiscalModal}
        onClose={() => setShowFiscalModal(false)}
        onNotify={(title, msg) => showLeftAlert(title, msg)}
      />

      <DirectOrdersModal
        isOpen={showDirectOrdersModal}
        onClose={() => setShowDirectOrdersModal(false)}
        onNotify={(title, msg) => showLeftAlert(title, msg)}
      />

      <CourierRatioModal
        isOpen={showCourierModal}
        onClose={() => setShowCourierModal(false)}
        onNotify={(title, msg) => showLeftAlert(title, msg)}
      />
    </div>
  );
};
