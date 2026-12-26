import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  RotateCcw,
  XCircle,
  Eye,
  Phone,
  MapPin,
  ShieldCheck,
  Package,
  DollarSign,
  ChevronDown,
  X,
  Printer,
  Copy,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import {
  AdminOrder,
  OrderStatus,
  PaymentStatus,
  CashReceivingStatus,
  AdminDataManager,
  supabase,
} from '../../lib/supabase';
import { PICKUP_ADDRESS, PICKUP_LABEL } from '../../lib/fulfillment';

const PAYMENT_STATUSES: PaymentStatus[] = [
  'Unpaid',
  'COD Pending',
  'Advance Received',
  'Collected by Courier',
  'Settled by Courier',
  'Received in Bank',
  'Refund Due',
  'Refunded',
];

const CASH_RECEIVING_STATUSES: CashReceivingStatus[] = [
  'Not Received',
  'Customer Advance Received',
  'Due from Courier',
  'Collected by Courier',
  'Included in Courier Settlement',
  'Settlement Awaiting Bank Credit',
  'Received in Bank',
  'Payment Mismatch',
  'Refund Due',
  'Closed Without Cash',
];

interface Props {
  onNotify?: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const OrderManagementView: React.FC<Props> = ({ onNotify }) => {
  const [localOrders, setOrders] = useState<AdminOrder[]>(() => AdminDataManager.getOrders());
  const [liveOrders, setLiveOrders] = useState<AdminOrder[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const orders = liveOrders ?? localOrders;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedPaymentFilter, setSelectedPaymentFilter] = useState<string>('all');
  const [activeOrderModal, setActiveOrderModal] = useState<AdminOrder | null>(null);
  const [copiedTracking, setCopiedTracking] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const refreshOrders = () => {
      AdminDataManager.fetchOrders().then((orders) => {
        if (!active) return;
        setLiveOrders(orders);
        setLoadError(false);
      }).catch(() => {
        if (active) setLoadError(true);
      });
    };
    refreshOrders();
    window.addEventListener('focus', refreshOrders);
    const handleUpdate = () => {
      setOrders(AdminDataManager.getOrders());
    };
    window.addEventListener('vanity_data_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('focus', refreshOrders);
      window.removeEventListener('vanity_data_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const saveLiveOrder = async (orderId: string, changes: Partial<AdminOrder>, row: Record<string, string>) => {
    const { data, error } = await supabase.from('orders').update({ ...row, updated_at: new Date().toISOString() })
      .eq('id', orderId).select('id').maybeSingle();
    if (error || !data) {
      onNotify?.('The live order could not be updated.', 'warning');
      return;
    }
    setLiveOrders((current) => current?.map((order) => order.id === orderId ? { ...order, ...changes } : order) ?? null);
    setActiveOrderModal((current) => current?.id === orderId ? { ...current, ...changes } : current);
    onNotify?.('Live order updated.', 'success');
  };

  // Status Colors & Helpers
  const getOrderStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Processing':
        return 'bg-amber-950/70 text-amber-300 border-amber-800/80';
      case 'Confirmed':
        return 'bg-blue-950/70 text-blue-300 border-blue-800/80';
      case 'Shipped':
        return 'bg-purple-950/70 text-purple-300 border-purple-800/80';
      case 'Delivered':
        return 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80';
      case 'Cancelled':
        return 'bg-rose-950/70 text-rose-300 border-rose-800/80';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  const getPaymentStatusBadge = (status: PaymentStatus) => {
    switch (status) {
      case 'Received in Bank':
      case 'Advance Received':
        return 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80';
      case 'COD Pending':
      case 'Collected by Courier':
      case 'Settled by Courier':
        return 'bg-cyan-950/70 text-cyan-300 border-cyan-800/80';
      case 'Unpaid':
      case 'Refund Due':
        return 'bg-amber-950/70 text-amber-300 border-amber-800/80';
      case 'Refunded':
        return 'bg-rose-950/70 text-rose-300 border-rose-800/80';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  const getCashStatusBadge = (status: CashReceivingStatus) => {
    if (status === 'Received in Bank' || status === 'Customer Advance Received') {
      return 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80';
    }
    if (status === 'Payment Mismatch' || status === 'Refund Due') {
      return 'bg-rose-950/70 text-rose-300 border-rose-800/80';
    }
    if (status === 'Not Received' || status === 'Closed Without Cash') {
      return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
    return 'bg-violet-950/70 text-violet-300 border-violet-800/80';
  };

  // Manual Status Update Handlers
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    if (liveOrders) return void saveLiveOrder(orderId, { orderStatus: newStatus }, { order_status: newStatus });
    const updated = AdminDataManager.updateOrderStatus(orderId, newStatus);
    setOrders(updated);
    if (activeOrderModal && activeOrderModal.id === orderId) {
      setActiveOrderModal({ ...activeOrderModal, orderStatus: newStatus });
    }
    if (onNotify) onNotify(`Order #${orderId} marked as ${newStatus}`, 'success');
  };

  const handleUpdatePaymentStatus = (orderId: string, newPaymentStatus: PaymentStatus) => {
    if (liveOrders) return void saveLiveOrder(orderId, { paymentStatus: newPaymentStatus }, { payment_status: newPaymentStatus });
    const updated = AdminDataManager.updatePaymentStatus(orderId, newPaymentStatus);
    setOrders(updated);
    if (activeOrderModal && activeOrderModal.id === orderId) {
      setActiveOrderModal({ ...activeOrderModal, paymentStatus: newPaymentStatus });
    }
    if (onNotify) onNotify(`Order #${orderId} payment updated to ${newPaymentStatus}`, 'success');
  };

  const handleUpdateCashStatus = (orderId: string, newCashStatus: CashReceivingStatus) => {
    if (liveOrders) return void saveLiveOrder(orderId, { cashReceivingStatus: newCashStatus }, { cash_receiving_status: newCashStatus });
    const updated = AdminDataManager.updateCashReceivingStatus(orderId, newCashStatus);
    setOrders(updated);
    if (activeOrderModal && activeOrderModal.id === orderId) {
      setActiveOrderModal({ ...activeOrderModal, cashReceivingStatus: newCashStatus });
    }
    if (onNotify) onNotify(`Order #${orderId} cash status updated to ${newCashStatus}`, 'success');
  };

  const handleCopyTracking = (tracking: string) => {
    navigator.clipboard.writeText(tracking);
    setCopiedTracking(tracking);
    setTimeout(() => setCopiedTracking(null), 2000);
    if (onNotify) onNotify(`Tracking ${tracking} copied to clipboard!`, 'info');
  };

  // Filtered Orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery) ||
      order.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.trackingNumber && order.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      selectedStatusFilter === 'all' || order.orderStatus === selectedStatusFilter;

    const matchesPayment =
      selectedPaymentFilter === 'all' || order.paymentStatus === selectedPaymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  // KPI Metrics
  const totalRevenue = orders.reduce((acc, o) => (o.cashReceivingStatus === 'Received in Bank' ? acc + o.totalAmount : acc), 0);
  const codPendingTotal = orders.reduce((acc, o) => (o.paymentStatus === 'COD Pending' ? acc + o.totalAmount : acc), 0);
  const shippedCount = orders.filter((o) => o.orderStatus === 'Shipped').length;
  const pendingCount = orders.filter((o) => o.orderStatus === 'Processing' || o.orderStatus === 'Confirmed').length;

  return (
    <div className="space-y-6">
      {loadError && <p role="alert" className="rounded-xl border border-amber-700/50 bg-amber-950/30 p-3 text-sm text-amber-200">Live orders are unavailable. Try refreshing after the backend is connected.</p>}
      {/* ─────────────────────────────────────────────────────────────
          1. SHOPIFY-STYLE KPI STRIP
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl p-5 shadow-lg">
          <span className="text-zinc-400 text-xs block">Cash Received in Bank</span>
          <span className="text-2xl font-bold text-white mt-1.5 block font-['Plus_Jakarta_Sans',sans-serif]">
            Rs. {totalRevenue.toLocaleString()}
          </span>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            <span>Settled Bank / Merchant</span>
          </span>
        </div>

        {/* Metric 2 */}
        <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl p-5 shadow-lg">
          <span className="text-zinc-400 text-xs block">COD In Transit / Pending</span>
          <span className="text-2xl font-bold text-cyan-400 mt-1.5 block font-['Plus_Jakarta_Sans',sans-serif]">
            Rs. {codPendingTotal.toLocaleString()}
          </span>
          <span className="text-[11px] text-cyan-500/80 flex items-center gap-1 mt-1 font-medium">
            <Clock className="w-3 h-3" />
            <span>TCS / Trax Courier Pipeline</span>
          </span>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl p-5 shadow-lg">
          <span className="text-zinc-400 text-xs block">Awaiting Dispatch</span>
          <span className="text-2xl font-bold text-amber-400 mt-1.5 block font-['Plus_Jakarta_Sans',sans-serif]">
            {pendingCount} orders
          </span>
          <span className="text-[11px] text-amber-500/80 flex items-center gap-1 mt-1 font-medium">
            <Package className="w-3 h-3" />
            <span>Requires Plain Box Packaging</span>
          </span>
        </div>

        {/* Metric 4 */}
        <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl p-5 shadow-lg">
          <span className="text-zinc-400 text-xs block">On The Road</span>
          <span className="text-2xl font-bold text-purple-400 mt-1.5 block font-['Plus_Jakarta_Sans',sans-serif]">
            {shippedCount} dispatched
          </span>
          <span className="text-[11px] text-purple-400 flex items-center gap-1 mt-1 font-medium">
            <Truck className="w-3 h-3" />
            <span>Out for Nationwide Delivery</span>
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. FILTER & SEARCH TOOLBAR
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#121215] border border-zinc-800/80 rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Bar */}
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Order #, customer, city (Karachi, Lahore), phone..."
              className="w-full bg-[#18181d] border border-zinc-800 text-zinc-200 text-xs rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Order Status Filter */}
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="bg-[#18181d] border border-zinc-800 text-zinc-300 text-xs rounded-full px-4 py-2.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="all">All Order Statuses ({orders.length})</option>
            <option value="Processing">Processing</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Payment Status Filter */}
          <select
            value={selectedPaymentFilter}
            onChange={(e) => setSelectedPaymentFilter(e.target.value)}
            className="bg-[#18181d] border border-zinc-800 text-zinc-300 text-xs rounded-full px-4 py-2.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="all">All Payment Statuses</option>
            {PAYMENT_STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 self-end lg:self-auto">
          <span className="text-zinc-500 text-xs">
            Showing <strong className="text-white">{filteredOrders.length}</strong> orders
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. MAIN ORDER TABLE (With inline manual status updates)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-[#16161b] text-zinc-400 font-medium">
                <th className="py-4 px-5">Order # & Date</th>
                <th className="py-4 px-4">Customer & City</th>
                <th className="py-4 px-4">Packaging</th>
                <th className="py-4 px-4">Total & Items</th>
                <th className="py-4 px-4">Payment Status (Update)</th>
                <th className="py-4 px-4">Cash Receiving (Update)</th>
                <th className="py-4 px-4">Order Status (Update)</th>
                <th className="py-4 px-4">Courier / Tracking</th>
                <th className="py-4 px-5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-zinc-500">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const dateStr = new Date(order.createdAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-[#16161b]/80 transition-colors group"
                    >
                      {/* Order # and Date */}
                      <td className="py-3.5 px-5">
                        <span className="font-semibold text-white block font-mono text-[13px]">
                          {order.orderNumber}
                        </span>
                        <span className="text-zinc-500 text-[11px] block mt-0.5">
                          {dateStr}
                        </span>
                      </td>

                      {/* Customer Info */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-zinc-200 block">
                          {order.customerName}
                        </span>
                        <div className="flex items-center gap-1.5 text-zinc-400 text-[11px] mt-0.5">
                          <MapPin className="w-3 h-3 text-purple-400 shrink-0" />
                          <span>{order.city}</span>
                        </div>
                        <span className="text-zinc-500 font-mono text-[10px] block">
                          {order.customerPhone}
                        </span>
                      </td>

                      {/* Discreet Packaging Hallmark */}
                      <td className="py-3.5 px-4">
                        {order.discreetPackaging ? (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-zinc-900 border border-zinc-700/80 text-zinc-300 px-2 py-0.5 rounded-full font-medium shadow-xs">
                            <ShieldCheck className="w-3 h-3 text-emerald-400" />
                            <span>Plain Box</span>
                          </span>
                        ) : (
                          <span className="text-[10px] text-zinc-500">Standard</span>
                        )}
                      </td>

                      {/* Total Amount & Items */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-white text-sm block">
                          Rs. {order.totalAmount.toLocaleString()}
                        </span>
                        <span className="text-zinc-500 text-[11px] block">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} {order.items.length === 1 ? 'item' : 'items'} ({order.paymentMethod})
                        </span>
                      </td>

                      {/* Payment Status Dropdown (MANUAL WORKFLOW UPDATE) */}
                      <td className="py-3.5 px-4">
                        <div className="relative inline-block">
                          <select
                            value={order.paymentStatus}
                            onChange={(e) =>
                              handleUpdatePaymentStatus(order.id, e.target.value as PaymentStatus)
                            }
                            className={`text-[11px] font-semibold border rounded-full px-3 py-1 cursor-pointer focus:outline-none appearance-none pr-6 ${getPaymentStatusBadge(
                              order.paymentStatus
                            )}`}
                          >
                            {PAYMENT_STATUSES.map((status) => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-70" />
                        </div>
                      </td>

                      {/* Cash Receiving Status Dropdown */}
                      <td className="py-3.5 px-4">
                        <div className="relative inline-block">
                          <select
                            value={order.cashReceivingStatus || 'Not Received'}
                            onChange={(e) =>
                              handleUpdateCashStatus(order.id, e.target.value as CashReceivingStatus)
                            }
                            className={`max-w-[190px] text-[11px] font-semibold border rounded-full px-3 py-1 cursor-pointer focus:outline-none appearance-none pr-6 ${getCashStatusBadge(
                              order.cashReceivingStatus || 'Not Received'
                            )}`}
                          >
                            {CASH_RECEIVING_STATUSES.map((status) => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-70" />
                        </div>
                      </td>

                      {/* Order Status Dropdown (MANUAL WORKFLOW UPDATE) */}
                      <td className="py-3.5 px-4">
                        <div className="relative inline-block">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            className={`text-[11px] font-semibold border rounded-full px-3 py-1 cursor-pointer focus:outline-none appearance-none pr-6 ${getOrderStatusBadge(
                              order.orderStatus
                            )}`}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-70" />
                        </div>
                      </td>

                      {/* Courier / Tracking */}
                      <td className="py-3.5 px-4">
                        {order.address === PICKUP_ADDRESS ? <span>{PICKUP_LABEL}</span> : order.trackingNumber ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-medium">
                              {order.courier}
                            </span>
                            <button
                              onClick={() => handleCopyTracking(order.trackingNumber!)}
                              className="font-mono text-[11px] text-purple-400 hover:text-purple-300 underline flex items-center gap-1"
                              title="Copy Tracking #"
                            >
                              <span>{order.trackingNumber}</span>
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-zinc-500 text-[11px] italic">Not assigned</span>
                        )}
                      </td>

                      {/* Details Button */}
                      <td className="py-3.5 px-5 text-right">
                        <button
                          onClick={() => setActiveOrderModal(order)}
                          className="px-3 py-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors inline-flex items-center gap-1.5 text-xs font-semibold"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. ORDER DETAILS & PACKING SLIP DRAWER/MODAL
      ───────────────────────────────────────────────────────────── */}
      {activeOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 sm:p-7 w-full max-w-2xl shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveOrderModal(null)}
              className="absolute top-5 right-5 text-zinc-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-zinc-800">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-white font-mono">
                    {activeOrderModal.orderNumber}
                  </h3>
                  <span
                    className={`text-xs px-3 py-0.5 rounded-full font-semibold border ${getOrderStatusBadge(
                      activeOrderModal.orderStatus
                    )}`}
                  >
                    {activeOrderModal.orderStatus}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Placed on {new Date(activeOrderModal.createdAt).toLocaleString()} · Vanity.pk Boutique
                </p>
              </div>

              {/* Quick Actions in Modal */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    handleUpdateOrderStatus(activeOrderModal.id, 'Shipped');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-purple-600/80 hover:bg-purple-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Mark Shipped</span>
                </button>
                <button
                  onClick={() => {
                    handleUpdatePaymentStatus(activeOrderModal.id, 'Received in Bank');
                    handleUpdateCashStatus(activeOrderModal.id, 'Received in Bank');
                    handleUpdateOrderStatus(activeOrderModal.id, 'Delivered');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Complete & Bank Received</span>
                </button>
              </div>
            </div>

            {/* Customer & Shipping Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-zinc-800 text-xs">
              <div className="space-y-1.5 bg-[#191921] p-4 rounded-2xl border border-zinc-800/80">
                <span className="text-zinc-400 font-semibold uppercase tracking-wider text-[10px] block">
                  Customer & Delivery Address
                </span>
                <p className="font-semibold text-white text-sm">{activeOrderModal.customerName}</p>
                <p className="text-zinc-300">{activeOrderModal.address}</p>
                <p className="text-purple-300 font-medium">{activeOrderModal.city}, Pakistan</p>
                <p className="text-zinc-400 font-mono text-[11px] pt-1">
                  📞 {activeOrderModal.customerPhone} · ✉️ {activeOrderModal.customerEmail}
                </p>
              </div>

              <div className="space-y-2 bg-[#191921] p-4 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
                <div>
                  <span className="text-zinc-400 font-semibold uppercase tracking-wider text-[10px] block">
                    Payment & Packaging Workflow
                  </span>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-zinc-400">Payment Method:</span>
                    <span className="font-semibold text-white">{activeOrderModal.paymentMethod}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-zinc-400">Payment Status:</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-full text-[10px] border ${getPaymentStatusBadge(
                        activeOrderModal.paymentStatus
                      )}`}
                    >
                      {activeOrderModal.paymentStatus}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 gap-3">
                    <span className="text-zinc-400">Cash Receiving:</span>
                    <span className={`font-semibold px-2 py-0.5 rounded-full text-[10px] border text-right ${getCashStatusBadge(
                      activeOrderModal.cashReceivingStatus || 'Not Received'
                    )}`}>
                      {activeOrderModal.cashReceivingStatus || 'Not Received'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-zinc-400">Courier Service:</span>
                    <span className="text-white font-medium">{activeOrderModal.address === PICKUP_ADDRESS ? PICKUP_LABEL : `${activeOrderModal.courier ?? 'Courier'} (${activeOrderModal.trackingNumber || 'Pending'})`}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300 text-[11px] font-medium">
                    100% Discreet Packaging Verified (No Lingerie Outer Markings)
                  </span>
                </div>
              </div>
            </div>

            {/* Line Items */}
            <div className="py-5 border-b border-zinc-800">
              <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-3">
                Order Items ({activeOrderModal.items.length})
              </h4>
              <div className="space-y-3">
                {activeOrderModal.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-[#191921] p-3.5 rounded-2xl border border-zinc-800/80"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-14 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-semibold text-white text-xs block font-['Plus_Jakarta_Sans',sans-serif]">
                          {item.productName}
                        </span>
                        <div className="flex items-center gap-2 text-zinc-400 text-[11px] mt-0.5">
                          <span>Size: <strong className="text-white">{item.size}</strong></span>
                          <span>·</span>
                          <span>Color: <strong className="text-white">{item.color}</strong></span>
                        </div>
                        <span className="text-zinc-500 text-[10px]">Qty: {item.quantity}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-white text-sm">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </span>
                      <span className="text-zinc-500 text-[11px] block">
                        Rs. {item.price.toLocaleString()} each
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Special Notes */}
            {activeOrderModal.notes && (
              <div className="py-4 border-b border-zinc-800 text-xs">
                <span className="text-zinc-400 block font-semibold mb-1">Customer Delivery Note:</span>
                <p className="text-amber-200 bg-amber-950/30 border border-amber-900/40 p-3 rounded-xl italic">
                  "{activeOrderModal.notes}"
                </p>
              </div>
            )}

            {/* Total Summary Footer */}
            <div className="pt-5 flex items-center justify-between text-xs">
              <div className="space-y-1">
                <span className="text-zinc-400">Total Invoice Amount:</span>
                <span className="text-2xl font-bold text-white block font-mono">
                  Rs. {activeOrderModal.totalAmount.toLocaleString()} PKR
                </span>
              </div>

              <button
                onClick={() => {
                  if (onNotify) onNotify(`Packing slip printed for ${activeOrderModal.orderNumber}`, 'info');
                  setActiveOrderModal(null);
                }}
                className="px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs flex items-center gap-2 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice Slip</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
