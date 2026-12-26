import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  AlertTriangle,
  Edit2,
  Trash2,
  Upload,
  Check,
  X,
  Package,
  Layers,
  Sparkles,
  ArrowUpDown,
  Tag,
  DollarSign,
  CloudUpload,
  ExternalLink,
  RefreshCw,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import {
  AdminProduct,
  AdminDataManager,
  uploadProductImageToVanityBucket,
  SUPABASE_BUCKET,
} from '../../lib/supabase';
import { BulkUploadProductsModal } from './BulkUploadProductsModal';
import { STORE_IMAGE_ASSETS } from '../../assets/imageUrls';
import { BRA_SIZE_CHART, CHART_CUPS, normalizeSize, sortSizes } from '../../lib/braSizing';
import type { ProductColor } from '../../types/product';

interface Props {
  onNotify?: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

const AVAILABLE_BRA_SIZES = BRA_SIZE_CHART.flatMap(({ band }) => CHART_CUPS.map((cup) => `${band}${cup}`));
const STANDARD_SIZES = BRA_SIZE_CHART.filter(({ band }) => band >= 32 && band <= 42).map(({ band }) => `${band}B`);
const COTTON_LINE_SIZES = AVAILABLE_BRA_SIZES.filter((size) => !size.startsWith('30'));
const STANDARD_COLORS: ProductColor[] = [
  { name: 'Black', hex: '#191919' },
  { name: 'Skin', hex: '#DECBB7' },
  { name: 'White', hex: '#FFFFFF' },
];

export const ProductManagementView: React.FC<Props> = ({ onNotify }) => {
  const [products, setProducts] = useState<AdminProduct[]>(() => AdminDataManager.getProducts());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'instock'>('all');

  useEffect(() => {
    let active = true;
    AdminDataManager.fetchProducts()
      .then((databaseProducts) => {
        if (active) setProducts(databaseProducts);
      })
      .catch((error) => {
        if (onNotify) onNotify(`Supabase load failed: ${error.message}`, 'warning');
      });

    const handleUpdate = () => {
      setProducts(AdminDataManager.getProducts());
    };
    window.addEventListener('vanity_data_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('vanity_data_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [onNotify]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('padded-tshirt');
  const [formCategoryLabel, setFormCategoryLabel] = useState('Padded & T-Shirt');
  const [formCollection, setFormCollection] = useState('Everyday Comfort & Modal');
  const [formPrice, setFormPrice] = useState(1850);
  const [formOriginalPrice, setFormOriginalPrice] = useState<number | undefined>(2250);
  const [formSku, setFormSku] = useState('VAN-');
  const [formStock, setFormStock] = useState(15);
  const [formLowStockThreshold, setFormLowStockThreshold] = useState(5);
  const [formTagline, setFormTagline] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formFabric, setFormFabric] = useState('85% Micro-Modal Nylon, 15% Spandex');
  const [formCoverage, setFormCoverage] = useState('Demi Cup');
  const [formPadding, setFormPadding] = useState('Lightly Padded');
  const [formUnderwire, setFormUnderwire] = useState('Wired');
  const [formSelectedSizes, setFormSelectedSizes] = useState<string[]>(['32B', '34B', '36B']);
  const [formColors, setFormColors] = useState<ProductColor[]>(STANDARD_COLORS);
  const [formImageUrl, setFormImageUrl] = useState(STORE_IMAGE_ASSETS.claraWhite);
  const [formDetailImageUrl, setFormDetailImageUrl] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);

  // Upload state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const detailFileInputRef = useRef<HTMLInputElement | null>(null);

  // Filtered products
  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat =
      selectedCategoryFilter === 'all' || p.category === selectedCategoryFilter;

    const matchesStock =
      stockFilter === 'all'
        ? true
        : stockFilter === 'low'
        ? p.stock <= p.lowStockThreshold
        : p.stock > p.lowStockThreshold;

    return matchesSearch && matchesCat && matchesStock;
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('padded-tshirt');
    setFormCategoryLabel('Padded & T-Shirt');
    setFormCollection('Everyday Comfort & Modal');
    setFormPrice(1850);
    setFormOriginalPrice(2250);
    setFormSku(`VAN-PK-${Math.floor(100 + Math.random() * 900)}`);
    setFormStock(15);
    setFormLowStockThreshold(5);
    setFormTagline('Ultra-breathable contoured silhouette with seamless wings.');
    setFormDescription('Engineered for daily elegance and seamless support under Pakistani ethnic and western wear.');
    setFormFabric('85% Micro-Modal Nylon, 15% Spandex blend');
    setFormCoverage('Demi Cup');
    setFormPadding('Lightly Padded');
    setFormUnderwire('Wired');
    setFormSelectedSizes(STANDARD_SIZES);
    setFormColors(STANDARD_COLORS);
    setFormImageUrl(STORE_IMAGE_ASSETS.claraWhite);
    setFormDetailImageUrl('');
    setFormFeatured(false);
    setUploadNotice(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: AdminProduct) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormCategoryLabel(product.categoryLabel);
    setFormCollection(product.collection || 'Everyday Comfort & Modal');
    setFormPrice(product.price);
    setFormOriginalPrice(product.originalPrice);
    setFormSku(product.sku);
    setFormStock(product.stock);
    setFormLowStockThreshold(product.lowStockThreshold || 5);
    setFormTagline(product.tagline);
    setFormDescription(product.description);
    setFormFabric(product.fabric);
    setFormCoverage(product.coverage);
    setFormPadding(product.padding);
    setFormUnderwire(product.underwire);
    setFormSelectedSizes(sortSizes(product.availableSizes || []));
    setFormColors(product.colors || []);
    setFormImageUrl(product.whiteBgImage);
    setFormDetailImageUrl(product.hoverImage === product.whiteBgImage ? '' : product.hoverImage);
    setFormFeatured(product.featured);
    setUploadNotice(null);
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, setImage: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadNotice('Uploading to Supabase bucket: ' + SUPABASE_BUCKET + '...');

    const { url, error } = await uploadProductImageToVanityBucket(file);
    setIsUploading(false);

    if (url) {
      setImage(url);
      setUploadNotice('✓ Image uploaded to Supabase storage bucket "Vanity"');
      if (onNotify) onNotify('Image uploaded to Supabase bucket Vanity!', 'success');
    } else {
      setUploadNotice(`Notice: ${error || 'Upload fallback active'}`);
    }
  };

  const handleToggleSize = (size: string) => {
    if (formSelectedSizes.includes(size)) {
      setFormSelectedSizes(formSelectedSizes.filter((s) => s !== size));
    } else {
      setFormSelectedSizes([...formSelectedSizes, size]);
    }
  };

  const updateColor = (index: number, color: ProductColor) => {
    setFormColors((colors) => colors.map((entry, position) => position === index ? color : entry));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const availableSizes = sortSizes(formSelectedSizes);
    const colors = formColors.map((color) => ({
      ...color,
      name: color.name.trim(),
      sizes: color.sizes === undefined ? undefined : sortSizes(color.sizes).filter((size) => availableSizes.includes(size)),
    }));
    const colorNames = colors.map((color) => color.name.toLowerCase());
    if (!availableSizes.length || !colors.length || colorNames.some((name) => !name) || new Set(colorNames).size !== colorNames.length) {
      setUploadNotice('Select at least one size and add a unique name for each color.');
      return;
    }

    const slug = formName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newOrUpdated: AdminProduct = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: formName,
      slug: editingProduct ? editingProduct.slug : slug,
      category: formCategory,
      categoryLabel: formCategoryLabel,
      collection: formCollection,
      price: Number(formPrice),
      originalPrice: formOriginalPrice ? Number(formOriginalPrice) : undefined,
      sku: formSku || `VAN-${Math.floor(1000 + Math.random() * 9000)}`,
      stock: Number(formStock),
      lowStockThreshold: Number(formLowStockThreshold) || 5,
      whiteBgImage: formImageUrl || STORE_IMAGE_ASSETS.claraWhite,
      hoverImage: formDetailImageUrl.trim() || formImageUrl || STORE_IMAGE_ASSETS.claraWhite,
      tagline: formTagline,
      description: formDescription,
      fabric: formFabric,
      coverage: formCoverage,
      padding: formPadding,
      underwire: formUnderwire,
      availableSizes,
      colors,
      inStock: Number(formStock) > 0,
      featured: formFeatured,
      bestSeller: editingProduct?.bestSeller || false,
      createdAt: editingProduct ? editingProduct.createdAt : new Date().toISOString(),
    };

    try {
      const updatedList = await AdminDataManager.saveProduct(newOrUpdated);
      setProducts(updatedList);
      setIsModalOpen(false);

      if (onNotify) {
        onNotify(
          editingProduct ? `Product "${formName}" updated.` : `New product "${formName}" added to catalog.`,
          'success'
        );
      }
    } catch (error) {
      if (onNotify) {
        onNotify(`Product was not saved: ${error instanceof Error ? error.message : 'Supabase error'}`, 'warning');
      }
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const updated = await AdminDataManager.deleteProduct(id);
      setProducts(updated);
      setDeleteConfirmId(null);
      if (onNotify) onNotify('Product removed from catalog.', 'info');
    } catch (error) {
      if (onNotify) onNotify(`Delete failed: ${error instanceof Error ? error.message : 'Supabase error'}`, 'warning');
    }
  };

  const handleQuickStockAdjust = async (product: AdminProduct, delta: number) => {
    const newStock = Math.max(0, product.stock + delta);
    const updatedProduct = {
      ...product,
      stock: newStock,
      inStock: newStock > 0,
    };
    try {
      const updatedList = await AdminDataManager.saveProduct(updatedProduct);
      setProducts(updatedList);
    } catch (error) {
      if (onNotify) onNotify(`Stock update failed: ${error instanceof Error ? error.message : 'Supabase error'}`, 'warning');
      return;
    }

    if (newStock <= product.lowStockThreshold && delta < 0) {
      if (onNotify) onNotify(`Low Stock Alert: ${product.name} is down to ${newStock} units!`, 'warning');
    }
  };

  return (
    <div className="space-y-6">
      {/* ─────────────────────────────────────────────────────────────
          1. LOW STOCK REMINDER BANNER (Prominently alerts admins)
      ───────────────────────────────────────────────────────────── */}
      {lowStockCount > 0 && (
        <div className="bg-gradient-to-r from-amber-950/40 via-[#181410] to-[#121215] border border-amber-600/40 rounded-3xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  Low Stock Inventory Alert
                </h4>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                  {lowStockCount} {lowStockCount === 1 ? 'item' : 'items'} critical
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Some items have fallen below safety inventory threshold (≤ 5 units). Restock recommended to prevent COD checkout drop-off.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
            <button
              onClick={() => setStockFilter(stockFilter === 'low' ? 'all' : 'low')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                stockFilter === 'low'
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-[#1e1c18] text-amber-300 border-amber-600/50 hover:bg-amber-950/50'
              }`}
            >
              {stockFilter === 'low' ? 'Show All Products' : 'Filter Low Stock Items'}
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          2. TOOLBAR: Search, Category Filters, Add Product Button
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#121215] border border-zinc-800/80 rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Bar */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, SKU (e.g. VAN-CL), category..."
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

          {/* Category Dropdown */}
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="bg-[#18181d] border border-zinc-800 text-zinc-300 text-xs rounded-full px-4 py-2.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="all">All Categories ({products.length})</option>
            <option value="padded-tshirt">Padded & T-Shirt</option>
            <option value="daily-comfort">Daily Comfort</option>
            <option value="fancy-lace">Fancy & Lace</option>
            <option value="strapless">Strapless & Multiway</option>
            <option value="full-support">Full Support</option>
            <option value="bridal-silk">Bridal & Silk</option>
          </select>

          {/* Stock Filter Pills */}
          <div className="inline-flex items-center bg-[#18181d] border border-zinc-800 rounded-full p-1 text-xs">
            <button
              onClick={() => setStockFilter('all')}
              className={`px-3 py-1 rounded-full transition-all ${
                stockFilter === 'all'
                  ? 'bg-zinc-200 text-black font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStockFilter('low')}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${
                stockFilter === 'low'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'text-zinc-400 hover:text-amber-300'
              }`}
            >
              <span>Low Stock</span>
              {lowStockCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              )}
            </button>
            <button
              onClick={() => setStockFilter('instock')}
              className={`px-3 py-1 rounded-full transition-all ${
                stockFilter === 'instock'
                  ? 'bg-zinc-200 text-black font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              In Stock
            </button>
          </div>
        </div>

        {/* Action Buttons: Bulk CSV Upload & Add Product */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsBulkUploadOpen(true)}
            className="px-4 py-2.5 rounded-full bg-[#1e1e28] hover:bg-[#282838] border border-purple-800/60 text-purple-300 hover:text-white text-xs font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95"
            title="Import products via CSV spreadsheet with sample template"
          >
            <FileSpreadsheet className="w-4 h-4 text-purple-400" />
            <span>Bulk Upload CSV</span>
          </button>

          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-950/40 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. PRODUCT TABLE / CARDS
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-[#121215] border border-zinc-800/80 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-[#16161b] text-zinc-400 font-medium">
                <th className="py-4 px-5">Product</th>
                <th className="py-4 px-4">SKU</th>
                <th className="py-4 px-4">Category & Collection</th>
                <th className="py-4 px-4">Price (PKR)</th>
                <th className="py-4 px-4">Stock Level</th>
                <th className="py-4 px-4">Sizes</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-zinc-500">
                    No products found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const isLow = product.stock <= product.lowStockThreshold;
                  const isCritical = product.stock <= 2;

                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-[#16161b]/80 transition-colors group"
                    >
                      {/* Product Thumbnail & Name */}
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden shrink-0">
                            <img
                              src={product.whiteBgImage}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div>
                            <span className="font-semibold text-white block text-sm font-['Plus_Jakarta_Sans',sans-serif]">
                              {product.name}
                            </span>
                            <span className="text-[11px] text-zinc-400 line-clamp-1 max-w-[220px]">
                              {product.tagline}
                            </span>
                            {product.featured && (
                              <span className="inline-block mt-1 text-[9px] bg-purple-950 text-purple-300 px-1.5 py-0.2 rounded border border-purple-800">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="py-3.5 px-4 font-mono text-zinc-300 text-[11px]">
                        {product.sku}
                      </td>

                      {/* Category & Collection */}
                      <td className="py-3.5 px-4">
                        <span className="text-zinc-200 font-medium block">
                          {product.categoryLabel}
                        </span>
                        <span className="text-zinc-500 text-[11px] block">
                          {product.collection || 'General'}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-white font-semibold text-sm">
                            Rs. {product.price.toLocaleString()}
                          </span>
                          {product.originalPrice && (
                            <span className="text-zinc-500 line-through text-[11px]">
                              Rs. {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Stock Level with Stepper & Status Badge */}
                      <td className="py-3.5 px-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                product.stock === 0
                                  ? 'bg-rose-950/80 text-rose-300 border border-rose-800'
                                  : isCritical
                                  ? 'bg-red-950/80 text-red-300 border border-red-700 animate-pulse'
                                  : isLow
                                  ? 'bg-amber-950/80 text-amber-300 border border-amber-700'
                                  : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                              }`}
                            >
                              {product.stock === 0
                                ? 'Out of Stock'
                                : isCritical
                                ? `Critical: ${product.stock} left`
                                : isLow
                                ? `Low: ${product.stock} left`
                                : `${product.stock} in stock`}
                            </span>
                          </div>

                          {/* Quick stock +/- stepper */}
                          <div className="inline-flex items-center bg-[#1c1c22] border border-zinc-700/60 rounded-full px-1.5 py-0.5 text-[10px]">
                            <button
                              onClick={() => handleQuickStockAdjust(product, -1)}
                              className="px-1.5 text-zinc-400 hover:text-white transition-colors"
                              title="Decrease stock by 1"
                            >
                              -
                            </button>
                            <span className="px-1.5 font-mono text-zinc-200 font-medium">
                              {product.stock}
                            </span>
                            <button
                              onClick={() => handleQuickStockAdjust(product, 1)}
                              className="px-1.5 text-zinc-400 hover:text-white transition-colors"
                              title="Increase stock by 1"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Sizes */}
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-[150px]">
                          {product.availableSizes?.slice(0, 4).map((s) => (
                            <span
                              key={s}
                              className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded"
                            >
                              {s}
                            </span>
                          ))}
                          {(product.availableSizes?.length || 0) > 4 && (
                            <span className="text-[10px] text-zinc-500">
                              +{(product.availableSizes?.length || 0) - 4}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(product)}
                            className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(product.id)}
                            className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-rose-950/80 text-zinc-400 hover:text-rose-300 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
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
          4. ADD / EDIT PRODUCT MODAL
      ───────────────────────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 sm:p-7 w-full max-w-2xl shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-600 flex items-center justify-center text-white">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <p className="text-xs text-zinc-400">
                  Update product details, sizing, stock reminders & Supabase media.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-5 text-xs">
              {/* Product Name & SKU */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-zinc-300 font-medium">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Clara Seamless T-Shirt Bra"
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">SKU Code</label>
                  <input
                    type="text"
                    value={formSku}
                    onChange={(e) => setFormSku(e.target.value)}
                    placeholder="VAN-CL-001"
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 font-mono focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Category & Collection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => {
                      setFormCategory(e.target.value);
                      const opt = e.target.options[e.target.selectedIndex].text;
                      setFormCategoryLabel(opt);
                    }}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none cursor-pointer"
                  >
                    <option value="padded-tshirt">Padded & T-Shirt</option>
                    <option value="daily-comfort">Daily Comfort</option>
                    <option value="fancy-lace">Fancy & Lace</option>
                    <option value="strapless">Strapless & Multiway</option>
                    <option value="full-support">Full Support</option>
                    <option value="bridal-silk">Bridal & Silk</option>
                    <option value="shapewear">Shapewear</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Collection</label>
                  <input
                    type="text"
                    value={formCollection}
                    onChange={(e) => setFormCollection(e.target.value)}
                    placeholder="e.g. Bridal Splendor 2026"
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Original Price</label>
                  <input
                    type="number"
                    value={formOriginalPrice || ''}
                    onChange={(e) => setFormOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="Optional"
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Current Stock</label>
                  <input
                    type="number"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-amber-300 font-medium">Low Stock Alert at</label>
                  <input
                    type="number"
                    required
                    value={formLowStockThreshold}
                    onChange={(e) => setFormLowStockThreshold(Number(e.target.value))}
                    className="w-full bg-[#1b1b22] border border-amber-600/50 text-white rounded-xl px-3.5 py-2.5 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Image Upload Area with Supabase bucket integration */}
              <div className="space-y-2 bg-[#191921] border border-zinc-800/90 rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <label className="text-zinc-200 font-semibold flex items-center gap-1.5">
                    <CloudUpload className="w-4 h-4 text-purple-400" />
                    <span>Product gallery</span>
                  </label>
                  <span className="text-[10px] text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded-full">
                    Bucket: <strong className="text-purple-300">{SUPABASE_BUCKET}</strong>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* Thumbnail Preview */}
                  <div className="w-20 h-24 rounded-xl bg-zinc-900 border border-zinc-700/80 overflow-hidden shrink-0 relative">
                    <img
                      src={formImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-2 flex-1 w-full">
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={(event) => handleImageUpload(event, setFormImageUrl)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isUploading ? 'Uploading...' : 'Upload studio photo'}</span>
                      </button>

                      <span className="text-zinc-500 text-[11px]">or specify image path</span>
                    </div>

                    <input
                      type="text"
                      aria-label="Studio photo URL"
                      value={formImageUrl}
                      onChange={(e) => setFormImageUrl(e.target.value)}
                      placeholder="https://... or upload an image"
                      className="w-full bg-[#121216] border border-zinc-800 text-zinc-300 rounded-xl px-3 py-1.5 text-[11px] focus:outline-none focus:border-purple-500"
                    />

                    <div className="flex items-center gap-2 pt-2">
                      <input type="file" ref={detailFileInputRef} accept="image/*" onChange={(event) => handleImageUpload(event, setFormDetailImageUrl)} className="hidden" />
                      <button type="button" disabled={isUploading} onClick={() => detailFileInputRef.current?.click()} className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 disabled:opacity-50">
                        Upload detail photo
                      </button>
                      <span className="text-[11px] text-zinc-500">Optional</span>
                    </div>
                    <input type="text" aria-label="Detail photo URL" value={formDetailImageUrl} onChange={(event) => setFormDetailImageUrl(event.target.value)} placeholder="https://... or upload a detail photo" className="w-full rounded-xl border border-zinc-800 bg-[#121216] px-3 py-1.5 text-[11px] text-zinc-300 focus:border-purple-500 focus:outline-none" />

                    {uploadNotice && (
                      <p className="text-[11px] text-purple-300">{uploadNotice}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Sizes Available */}
              <div className="space-y-2">
                <label className="text-zinc-300 font-medium block">
                  Available Cup & Band Sizes
                </label>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setFormSelectedSizes(STANDARD_SIZES)} className="rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-200">
                    Standard · 32–42 B
                  </button>
                  <button type="button" onClick={() => setFormSelectedSizes(COTTON_LINE_SIZES)} className="rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-200">
                    Cotton Line · 32–50 A–DD
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sortSizes([...AVAILABLE_BRA_SIZES, ...formSelectedSizes, ...(editingProduct?.availableSizes || [])]).map((size) => {
                    const isSelected = formSelectedSizes.includes(size);
                    return (
                      <button
                        type="button"
                        key={size}
                        aria-pressed={isSelected}
                        onClick={() => handleToggleSize(size)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-purple-600 text-white font-semibold shadow-sm'
                            : 'bg-[#1b1b22] text-zinc-400 hover:text-white border border-zinc-800'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <fieldset className="space-y-3">
                <legend className="font-medium text-zinc-300">Colors and available sizes</legend>
                {formColors.map((color, index) => {
                  const selected = color.sizes?.map(normalizeSize);
                  return (
                    <div key={index} className="space-y-2 rounded-xl border border-zinc-800 p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <input type="color" aria-label={`Color ${index + 1} swatch`} value={color.hex} onChange={(event) => updateColor(index, { ...color, hex: event.target.value })} />
                        <input type="text" required aria-label={`Color ${index + 1} name`} value={color.name} onChange={(event) => updateColor(index, { ...color, name: event.target.value })} className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-[#1b1b22] px-3 py-2 text-white" />
                        <button type="button" aria-label={`Remove color ${color.name || index + 1}`} onClick={() => setFormColors((colors) => colors.filter((_, position) => position !== index))} className="min-h-9 px-2 text-xs text-zinc-400">
                          Remove
                        </button>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-zinc-300">
                        <input type="checkbox" checked={selected !== undefined} onChange={(event) => updateColor(index, { ...color, sizes: event.target.checked ? formSelectedSizes : undefined })} />
                        Limit this color to selected sizes
                      </label>
                      {selected && (
                        <div className="flex flex-wrap gap-2">
                          {sortSizes(formSelectedSizes).map((size) => (
                            <label key={size} className="flex items-center gap-1.5 text-xs text-zinc-300">
                              <input type="checkbox" checked={selected.includes(size)} onChange={(event) => updateColor(index, {
                                ...color,
                                sizes: event.target.checked ? [...selected, size] : selected.filter((entry) => entry !== size),
                              })} />
                              {size}
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <button type="button" onClick={() => setFormColors((colors) => [...colors, { name: '', hex: '#FFFFFF' }])} className="rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-200">
                  Add color
                </button>
              </fieldset>

              {/* Construction Specs: Underwire, Padding, Coverage */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-zinc-400 text-[11px]">Underwire</label>
                  <select
                    value={formUnderwire}
                    onChange={(e) => setFormUnderwire(e.target.value)}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-2.5 py-2 text-xs"
                  >
                    <option value="Wired">Wired</option>
                    <option value="Wireless">Wireless</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400 text-[11px]">Padding</label>
                  <select
                    value={formPadding}
                    onChange={(e) => setFormPadding(e.target.value)}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-2.5 py-2 text-xs"
                  >
                    <option value="Lightly Padded">Lightly Padded</option>
                    <option value="Non-Padded">Non-Padded</option>
                    <option value="Push-Up">Push-Up</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400 text-[11px]">Coverage</label>
                  <select
                    value={formCoverage}
                    onChange={(e) => setFormCoverage(e.target.value)}
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-2.5 py-2 text-xs"
                  >
                    <option value="Demi Cup">Demi Cup</option>
                    <option value="Full Coverage">Full Coverage</option>
                    <option value="Plunge">Plunge</option>
                    <option value="Bralette">Bralette</option>
                  </select>
                </div>
              </div>

              {/* Tagline & Description */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Tagline / Key Feature</label>
                  <input
                    type="text"
                    value={formTagline}
                    onChange={(e) => setFormTagline(e.target.value)}
                    placeholder="Signature everyday sculpted lift with invisible contours."
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Fabric Specs</label>
                  <input
                    type="text"
                    value={formFabric}
                    onChange={(e) => setFormFabric(e.target.value)}
                    placeholder="85% Micro-Modal Nylon, 15% Spandex blend"
                    className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Featured switch */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featuredToggle"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="rounded border-zinc-700 text-purple-600 focus:ring-purple-500 bg-zinc-800"
                />
                <label htmlFor="featuredToggle" className="text-zinc-300 cursor-pointer">
                  Feature this product on Vanity.pk Home Spotlight
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-semibold shadow-lg shadow-purple-950/40 active:scale-95 transition-all"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. DELETE CONFIRMATION MODAL
      ───────────────────────────────────────────────────────────── */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
              <Trash2 className="w-5 h-5" />
            </div>
            <h4 className="text-base font-semibold text-white font-['Plus_Jakarta_Sans',sans-serif]">
              Confirm Product Deletion
            </h4>
            <p className="text-xs text-zinc-400 mt-1.5">
              Are you sure you want to remove this product? It will no longer appear on Vanity.pk or in active stock.
            </p>
            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteProduct(deleteConfirmId)}
                className="px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          BULK UPLOAD PRODUCTS MODAL (CSV with Sample Template)
      ───────────────────────────────────────────────────────────── */}
      <BulkUploadProductsModal
        isOpen={isBulkUploadOpen}
        onClose={() => setIsBulkUploadOpen(false)}
        onSuccess={(count) => {
          setProducts(AdminDataManager.getProducts());
          if (onNotify) {
            onNotify(`Successfully imported ${count} ${count === 1 ? 'product' : 'products'} into Vanity.pk catalog!`, 'success');
          }
        }}
      />
    </div>
  );
};
