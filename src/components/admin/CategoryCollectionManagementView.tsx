import React, { useState, useEffect } from 'react';
import {
  FolderPlus,
  Plus,
  Edit2,
  Trash2,
  Layers,
  Sparkles,
  Tag,
  Grid,
  Check,
  X,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import {
  AdminCategory,
  AdminCollection,
  AdminDataManager,
} from '../../lib/supabase';
import { STORE_IMAGE_ASSETS } from '../../assets/imageUrls';

interface Props {
  onNotify?: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const CategoryCollectionManagementView: React.FC<Props> = ({ onNotify }) => {
  const [activeSubTab, setActiveSubTab] = useState<'categories' | 'collections'>('categories');
  const [categories, setCategories] = useState<AdminCategory[]>(() => AdminDataManager.getCategories());
  const [collections, setCollections] = useState<AdminCollection[]>(() => AdminDataManager.getCollections());

  useEffect(() => {
    const handleUpdate = () => {
      setCategories(AdminDataManager.getCategories());
      setCollections(AdminDataManager.getCollections());
    };
    window.addEventListener('vanity_data_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('vanity_data_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Category Modal State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [catName, setCatName] = useState('');
  const [catSlug, setCatSlug] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catBadge, setCatBadge] = useState('');
  const [catFeatured, setCatFeatured] = useState(false);
  const [deleteCatId, setDeleteCatId] = useState<string | null>(null);

  // Collection Modal State
  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<AdminCollection | null>(null);
  const [colName, setColName] = useState('');
  const [colTagline, setColTagline] = useState('');
  const [colSeason, setColSeason] = useState('');
  const [colBanner, setColBanner] = useState('');
  const [colFeatured, setColFeatured] = useState(false);
  const [deleteColId, setDeleteColId] = useState<string | null>(null);

  // --- Category Handlers ---
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCatName('');
    setCatSlug('');
    setCatDesc('');
    setCatBadge('');
    setCatFeatured(false);
    setIsCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (cat: AdminCategory) => {
    setEditingCategory(cat);
    setCatName(cat.name);
    setCatSlug(cat.slug);
    setCatDesc(cat.description);
    setCatBadge(cat.badgeText || '');
    setCatFeatured(cat.isFeatured);
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    const slug = catSlug.trim() || catName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCategory: AdminCategory = {
      id: editingCategory ? editingCategory.id : `cat-${Date.now()}`,
      name: catName.trim(),
      slug,
      description: catDesc.trim(),
      itemCount: editingCategory ? editingCategory.itemCount : 0,
      badgeText: catBadge.trim() || undefined,
      isFeatured: catFeatured,
    };

    const updated = AdminDataManager.saveCategory(newCategory);
    setCategories(updated);
    setIsCategoryModalOpen(false);

    if (onNotify) {
      onNotify(
        editingCategory ? `Category "${catName}" updated.` : `New category "${catName}" created.`,
        'success'
      );
    }
  };

  const handleDeleteCategory = (id: string) => {
    const updated = AdminDataManager.deleteCategory(id);
    setCategories(updated);
    setDeleteCatId(null);
    if (onNotify) onNotify('Category removed.', 'info');
  };

  // --- Collection Handlers ---
  const handleOpenAddCollection = () => {
    setEditingCollection(null);
    setColName('');
    setColTagline('');
    setColSeason('Wedding Festive 2026');
    setColBanner(STORE_IMAGE_ASSETS.heroEditorial);
    setColFeatured(true);
    setIsCollectionModalOpen(true);
  };

  const handleOpenEditCollection = (col: AdminCollection) => {
    setEditingCollection(col);
    setColName(col.name);
    setColTagline(col.tagline);
    setColSeason(col.season);
    setColBanner(col.bannerImage);
    setColFeatured(col.featured);
    setIsCollectionModalOpen(true);
  };

  const handleSaveCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim()) return;

    const slug = colName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCol: AdminCollection = {
      id: editingCollection ? editingCollection.id : `col-${Date.now()}`,
      name: colName.trim(),
      slug,
      tagline: colTagline.trim(),
      season: colSeason.trim(),
      productCount: editingCollection ? editingCollection.productCount : 0,
      bannerImage: colBanner.trim() || STORE_IMAGE_ASSETS.heroEditorial,
      featured: colFeatured,
    };

    const updated = AdminDataManager.saveCollection(newCol);
    setCollections(updated);
    setIsCollectionModalOpen(false);

    if (onNotify) {
      onNotify(
        editingCollection ? `Collection "${colName}" updated.` : `Collection "${colName}" created.`,
        'success'
      );
    }
  };

  const handleDeleteCollection = (id: string) => {
    const updated = AdminDataManager.deleteCollection(id);
    setCollections(updated);
    setDeleteColId(null);
    if (onNotify) onNotify('Collection removed.', 'info');
  };

  return (
    <div className="space-y-6">
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER WITH SUB-TAB TOGGLES & ACTIONS
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#121215] border border-zinc-800/80 rounded-3xl p-5">
        <div className="flex items-center gap-3">
          {/* Sub-tab Switcher: Categories vs Collections */}
          <div className="inline-flex items-center bg-[#18181d] border border-zinc-800 rounded-full p-1 text-xs">
            <button
              onClick={() => setActiveSubTab('categories')}
              className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-2 ${
                activeSubTab === 'categories'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Categories ({categories.length})</span>
            </button>
            <button
              onClick={() => setActiveSubTab('collections')}
              className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-2 ${
                activeSubTab === 'collections'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Collections ({collections.length})</span>
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div>
          {activeSubTab === 'categories' ? (
            <button
              onClick={handleOpenAddCategory}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-950/40 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Create Category</span>
            </button>
          ) : (
            <button
              onClick={handleOpenAddCollection}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-950/40 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Create Collection</span>
            </button>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. CATEGORIES VIEW
      ───────────────────────────────────────────────────────────── */}
      {activeSubTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#121215] border border-zinc-800/80 rounded-3xl p-5 hover:border-zinc-700 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] text-zinc-500">/{cat.slug}</span>
                  {cat.badgeText && (
                    <span className="text-[10px] font-semibold bg-violet-950/80 text-violet-300 border border-violet-800 px-2 py-0.5 rounded-full">
                      {cat.badgeText}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-semibold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  {cat.name}
                </h4>

                <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-zinc-500 text-[11px]">
                  {cat.itemCount} items linked
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditCategory(cat)}
                    className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                    title="Edit Category"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteCatId(cat.id)}
                    className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-rose-950/80 text-zinc-400 hover:text-rose-300 transition-colors"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. COLLECTIONS VIEW
      ───────────────────────────────────────────────────────────── */}
      {activeSubTab === 'collections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {collections.map((col) => (
            <div
              key={col.id}
              className="bg-[#121215] border border-zinc-800/80 rounded-3xl overflow-hidden hover:border-zinc-700 transition-all flex flex-col justify-between shadow-xl"
            >
              {/* Banner Header */}
              <div className="h-36 relative overflow-hidden bg-zinc-900">
                <img
                  src={col.bannerImage}
                  alt={col.name}
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-semibold bg-black/70 backdrop-blur-md text-zinc-200 border border-white/10 px-2.5 py-1 rounded-full">
                    {col.season}
                  </span>
                </div>
                {col.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="text-[10px] font-semibold bg-violet-600 text-white px-2.5 py-1 rounded-full shadow-md">
                      Featured Collection
                    </span>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-6">
                <h4 className="text-lg font-semibold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  {col.name}
                </h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {col.tagline}
                </p>

                <div className="flex items-center justify-between pt-5 mt-4 border-t border-zinc-800 text-xs">
                  <span className="text-zinc-500 font-mono text-[11px]">
                    slug: /{col.slug}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditCollection(col)}
                      className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                      title="Edit Collection"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteColId(col.id)}
                      className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-rose-950/80 text-zinc-400 hover:text-rose-300 transition-colors"
                      title="Delete Collection"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          4. CREATE / EDIT CATEGORY MODAL
      ───────────────────────────────────────────────────────────── */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative">
            <button
              onClick={() => setIsCategoryModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-semibold text-white mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
              {editingCategory ? 'Edit Category' : 'Create New Category'}
            </h3>
            <p className="text-xs text-zinc-400 mb-5">
              Organize bras and boutique collections on Vanity.pk.
            </p>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Category Name *</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Bridal & Trousseau"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">URL Slug</label>
                <input
                  type="text"
                  value={catSlug}
                  onChange={(e) => setCatSlug(e.target.value)}
                  placeholder="bridal-trousseau"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 font-mono focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Highlight Badge Text</label>
                <input
                  type="text"
                  value={catBadge}
                  onChange={(e) => setCatBadge(e.target.value)}
                  placeholder="e.g. Best Seller / Karachi Hot Pick"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Description</label>
                <textarea
                  rows={3}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Explain what products this category includes for customers..."
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="catFeaturedToggle"
                  checked={catFeatured}
                  onChange={(e) => setCatFeatured(e.target.checked)}
                  className="rounded border-zinc-700 text-purple-600 focus:ring-purple-500 bg-zinc-800"
                />
                <label htmlFor="catFeaturedToggle" className="text-zinc-300 cursor-pointer">
                  Feature in main navigation menu
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-purple-950/40 active:scale-95"
                >
                  {editingCategory ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. CREATE / EDIT COLLECTION MODAL
      ───────────────────────────────────────────────────────────── */}
      {isCollectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative">
            <button
              onClick={() => setIsCollectionModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-semibold text-white mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
              {editingCollection ? 'Edit Collection' : 'Create Curated Collection'}
            </h3>
            <p className="text-xs text-zinc-400 mb-5">
              Seasonal edits, bridal campaigns & luxury capsule sets.
            </p>

            <form onSubmit={handleSaveCollection} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Collection Name *</label>
                <input
                  type="text"
                  required
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  placeholder="e.g. Bridal Splendor 2026"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Season / Release</label>
                <input
                  type="text"
                  value={colSeason}
                  onChange={(e) => setColSeason(e.target.value)}
                  placeholder="e.g. Wedding Festive 2026"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Tagline / Campaign Hook</label>
                <input
                  type="text"
                  value={colTagline}
                  onChange={(e) => setColTagline(e.target.value)}
                  placeholder="Pure crimson silk and Chantilly lace..."
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Banner Image URL</label>
                <input
                  type="text"
                  value={colBanner}
                  onChange={(e) => setColBanner(e.target.value)}
                  placeholder="Supabase or other HTTPS image URL"
                  className="w-full bg-[#1b1b22] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="colFeaturedToggle"
                  checked={colFeatured}
                  onChange={(e) => setColFeatured(e.target.checked)}
                  className="rounded border-zinc-700 text-purple-600 focus:ring-purple-500 bg-zinc-800"
                />
                <label htmlFor="colFeaturedToggle" className="text-zinc-300 cursor-pointer">
                  Spotlight this collection on homepage banner
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsCollectionModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-purple-950/40 active:scale-95"
                >
                  {editingCollection ? 'Save Changes' : 'Create Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal for Category */}
      {deleteCatId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h4 className="text-base font-semibold text-white">Delete Category?</h4>
            <p className="text-xs text-zinc-400 mt-2">
              Are you sure you want to remove this category? Products currently assigned to it will need to be re-categorized.
            </p>
            <div className="flex items-center justify-end gap-2 mt-5">
              <button
                onClick={() => setDeleteCatId(null)}
                className="px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteCategory(deleteCatId)}
                className="px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal for Collection */}
      {deleteColId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#151518] border border-zinc-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h4 className="text-base font-semibold text-white">Delete Collection?</h4>
            <p className="text-xs text-zinc-400 mt-2">
              Are you sure you want to remove this curated collection?
            </p>
            <div className="flex items-center justify-end gap-2 mt-5">
              <button
                onClick={() => setDeleteColId(null)}
                className="px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteCollection(deleteColId)}
                className="px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
