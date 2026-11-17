import React, { useState, useRef } from 'react';
import {
  Upload,
  Download,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  X,
  FileText,
  HelpCircle,
  Eye,
  RefreshCw,
  Plus
} from 'lucide-react';
import { AdminProduct, AdminDataManager } from '../../lib/supabase';
import { STORE_IMAGE_ASSETS } from '../../assets/imageUrls';

interface BulkUploadProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (count: number) => void;
}

interface ParsedRow {
  rowNumber: number;
  data: Partial<AdminProduct>;
  isValid: boolean;
  errors: string[];
}

const SAMPLE_CSV_CONTENT = `name,category,categoryLabel,price,originalPrice,sku,stock,lowStockThreshold,sizes,colors,tagline,description,fabric,coverage,padding,underwire,imageUrl
"Aria Rose Satin Plunge Bra",bridal-silk,"Bridal & Silk",2450,2950,VAN-ARS-01,25,5,"32B; 34B; 36B; 38B","Rose Quartz:#E8B4B8; Classic Noir:#1C1917","Pure Mulberry Silk with scalloped rose lace plunge cup","Exquisite silk plunge bra engineered for bridal trousseau and deep necklines. Shipped in discreet unmarked carton.","92% Mulberry Silk, 8% Elastane","Plunge Cut","Lightly Padded","Underwired","https://images.unsplash.com/photo-1596483785461-9c606fc4f54c?w=800&auto=format&fit=crop&q=80"
"Mia Modal Seamless Wireless Bra",daily-comfort,"Daily Comfort",1750,2100,VAN-MMS-02,40,8,"30B; 32B; 34B; 36B; 38B","Almond Nude:#E2BFB0; Pearl White:#FFFFFF","Buttery soft micro-modal cloud wirefree everyday fit","Ultra-soft all-day wireless bra crafted from breathable modal fibers. Invisible beneath Pakistani lawn and cambric kurtas.","90% Micro Modal, 10% Spandex","Full Coverage","Removable Breathable Foam Cups","Wireless","https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"
"Seraphina French Chantilly Demi Bra",fancy-lace,"Fancy & Lace",2850,3400,VAN-SFC-03,18,4,"32B; 32C; 34B; 34C; 36B","Midnight Burgundy:#6B011B; Onyx:#111111","Intricate scalloped eyelash lace with supportive demi cup","Handcrafted European-style Chantilly lace with satin cradle. Complete privacy guaranteed with plain parcel delivery.","85% Polyamide Lace, 15% Elastane","Demi Cup","Unlined Sheer","Underwired","https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?w=800&auto=format&fit=crop&q=80"
"Zara Multiway Convertible Strapless Bra",strapless,"Strapless & Multiway",2250,2650,VAN-ZMC-04,30,6,"32B; 34B; 36B; 38C","Sand Beige:#D9A96B; Black Velvet:#1C1917","Stay-up silicone gripper band with 4-way convertible straps","Non-slip silicone grip lining holds securely without slipping. Ideal for off-shoulder gowns and festive formal wear.","88% Microfiber Nylon, 12% Spandex","Balconette","Molded Push-Up","Underwired with Silicone Grip","https://images.unsplash.com/photo-1596483785461-9c606fc4f54c?w=800&auto=format&fit=crop&q=80"`;

// Robust CSV parser supporting quotes, commas, and newlines
function parseCSV(text: string): string[][] {
  const lines: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentField += '"';
        i++; // skip escaped quote
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if ((char === '\r' || char === '\n') && !insideQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      currentRow.push(currentField.trim());
      if (currentRow.some((f) => f.length > 0)) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((f) => f.length > 0)) {
      lines.push(currentRow);
    }
  }

  return lines;
}

export const BulkUploadProductsModal: React.FC<BulkUploadProductsModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [parsedRows, setParsedRows] = useState<ParsedRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDownloadSample = () => {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'vanity_products_bulk_upload_sample.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const processCSVFile = (file: File) => {
    setFileName(file.name);
    setParseError(null);
    setParsedRows([]);

    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      setParseError('Please upload a valid .csv file format.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        if (!text || !text.trim()) {
          setParseError('The uploaded CSV file is empty.');
          return;
        }

        const rawRows = parseCSV(text);
        if (rawRows.length < 2) {
          setParseError('The CSV file must contain a header row and at least one product row.');
          return;
        }

        const headers = rawRows[0].map((h) => h.toLowerCase().trim().replace(/['"]/g, ''));
        const requiredHeaders = ['name', 'price'];
        const missing = requiredHeaders.filter((req) => !headers.includes(req));

        if (missing.length > 0) {
          setParseError(`Missing required column headers: ${missing.join(', ')}`);
          return;
        }

        const nameIdx = headers.indexOf('name');
        const catIdx = headers.indexOf('category');
        const catLabelIdx = headers.indexOf('categorylabel');
        const priceIdx = headers.indexOf('price');
        const origPriceIdx = headers.indexOf('originalprice');
        const skuIdx = headers.indexOf('sku');
        const stockIdx = headers.indexOf('stock');
        const lowStockIdx = headers.indexOf('lowstockthreshold');
        const sizesIdx = headers.indexOf('sizes');
        const colorsIdx = headers.indexOf('colors');
        const taglineIdx = headers.indexOf('tagline');
        const descIdx = headers.indexOf('description');
        const fabricIdx = headers.indexOf('fabric');
        const coverageIdx = headers.indexOf('coverage');
        const paddingIdx = headers.indexOf('padding');
        const underwireIdx = headers.indexOf('underwire');
        const imageIdx = headers.indexOf('imageurl');

        const rows: ParsedRow[] = [];

        for (let i = 1; i < rawRows.length; i++) {
          const cells = rawRows[i];
          const rowNum = i + 1;
          const errors: string[] = [];

          const name = (cells[nameIdx] || '').trim();
          if (!name) {
            errors.push('Product name is required.');
          }

          const rawPrice = (cells[priceIdx] || '').replace(/[^0-9.]/g, '');
          const price = parseFloat(rawPrice);
          if (isNaN(price) || price <= 0) {
            errors.push('Price must be a positive number in PKR.');
          }

          const rawOrigPrice = origPriceIdx >= 0 ? (cells[origPriceIdx] || '').replace(/[^0-9.]/g, '') : '';
          const originalPrice = rawOrigPrice ? parseFloat(rawOrigPrice) : undefined;

          const rawStock = stockIdx >= 0 ? (cells[stockIdx] || '10').replace(/[^0-9]/g, '') : '10';
          const stock = parseInt(rawStock, 10) || 0;

          const rawLowStock = lowStockIdx >= 0 ? (cells[lowStockIdx] || '5').replace(/[^0-9]/g, '') : '5';
          const lowStockThreshold = parseInt(rawLowStock, 10) || 5;

          const category = catIdx >= 0 && cells[catIdx] ? cells[catIdx].trim() : 'daily-comfort';
          const categoryLabel = catLabelIdx >= 0 && cells[catLabelIdx] ? cells[catLabelIdx].trim() : 'Daily Comfort';

          const sku = skuIdx >= 0 && cells[skuIdx] ? cells[skuIdx].trim() : `VAN-${Math.floor(1000 + Math.random() * 9000)}`;

          // Sizes parsed by semicolon or comma
          let availableSizes = ['32B', '34B', '36B'];
          if (sizesIdx >= 0 && cells[sizesIdx]) {
            const parsedSizes = cells[sizesIdx]
              .split(/[;,]/)
              .map((s) => s.trim().toUpperCase())
              .filter(Boolean);
            if (parsedSizes.length > 0) availableSizes = parsedSizes;
          }

          // Colors parsed in "Name:#HEX" pairs
          let colors = [
            { name: 'Nude Almond', hex: '#E2BFB0' },
            { name: 'Classic Black', hex: '#1C1917' },
          ];
          if (colorsIdx >= 0 && cells[colorsIdx]) {
            const parsedColors = cells[colorsIdx]
              .split(';')
              .map((c) => {
                const parts = c.split(':');
                if (parts.length === 2) {
                  return { name: parts[0].trim(), hex: parts[1].trim() };
                }
                return { name: c.trim(), hex: '#E2BFB0' };
              })
              .filter(Boolean);
            if (parsedColors.length > 0) colors = parsedColors;
          }

          const imageUrl = (imageIdx >= 0 && cells[imageIdx])
            ? cells[imageIdx].trim()
            : STORE_IMAGE_ASSETS.claraWhite;

          const productData: Partial<AdminProduct> = {
            id: `prod-${Date.now()}-${i}-${Math.random().toString(36).substring(2, 6)}`,
            name,
            slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            category,
            categoryLabel,
            collection: 'Everyday Comfort & Modal',
            price,
            originalPrice,
            sku,
            stock,
            lowStockThreshold,
            whiteBgImage: imageUrl,
            hoverImage: imageUrl,
            tagline: taglineIdx >= 0 ? cells[taglineIdx] || '' : '',
            description: descIdx >= 0 ? cells[descIdx] || 'Authentic Vanity luxury bra with discreet delivery across Pakistan.' : '',
            fabric: fabricIdx >= 0 ? cells[fabricIdx] || '85% Micro-Modal Nylon, 15% Spandex' : '85% Micro-Modal Nylon, 15% Spandex',
            coverage: coverageIdx >= 0 ? cells[coverageIdx] || 'Full Coverage' : 'Full Coverage',
            padding: paddingIdx >= 0 ? cells[paddingIdx] || 'Lightly Padded' : 'Lightly Padded',
            underwire: underwireIdx >= 0 ? cells[underwireIdx] || 'Wired' : 'Wired',
            availableSizes,
            colors,
            inStock: stock > 0,
            featured: false,
            createdAt: new Date().toISOString(),
          };

          rows.push({
            rowNumber: rowNum,
            data: productData,
            isValid: errors.length === 0,
            errors,
          });
        }

        setParsedRows(rows);
        setShowPreview(true);
      } catch (err: unknown) {
        setParseError(`Failed to parse CSV file: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    };
    reader.onerror = () => setParseError('Failed to read file.');
    reader.readAsText(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processCSVFile(e.dataTransfer.files[0]);
    }
  };

  const validCount = parsedRows.filter((r) => r.isValid).length;
  const invalidCount = parsedRows.length - validCount;

  const handleImport = async () => {
    if (validCount === 0) return;
    setIsProcessing(true);

    try {
      const validProducts = parsedRows
        .filter((r) => r.isValid)
        .map((r) => r.data as AdminProduct);

      await AdminDataManager.bulkSaveProducts(validProducts);
      setIsProcessing(false);
      onSuccess(validProducts.length);
      onClose();
    } catch (err) {
      setIsProcessing(false);
      setParseError('Failed to import products to storage.');
    }
  };

  const handleReset = () => {
    setFileName(null);
    setParsedRows([]);
    setParseError(null);
    setShowPreview(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#111116] border border-zinc-800 text-zinc-100 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-[#16161c] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Bulk Upload Products (CSV)
                </h3>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800">
                  Instant Catalog Sync
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Import dozens of Vanity bras, fabrics, PKR prices & inventory stock in seconds.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Step 1: Download Sample CSV Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/30 via-[#181824] to-[#121218] border border-purple-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
                <Download className="w-4 h-4" />
              </div>
              <div>
                <span className="font-semibold text-white block">Download Sample CSV Template</span>
                <span className="text-[11px] text-zinc-400 block">
                  Includes formatted columns: name, category, price (PKR), SKU, sizes, fabrics & images.
                </span>
              </div>
            </div>

            <button
              onClick={handleDownloadSample}
              className="px-4 py-2 rounded-xl bg-purple-600/90 hover:bg-purple-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all shrink-0 active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Sample CSV</span>
            </button>
          </div>

          {/* Step 2: Drag & Drop Upload Zone */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv, text/csv"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  processCSVFile(e.target.files[0]);
                }
              }}
              className="hidden"
            />

            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-8 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                dragActive
                  ? 'border-purple-500 bg-purple-950/25 scale-[1.01]'
                  : 'border-zinc-700/80 hover:border-purple-500 bg-[#15151c] hover:bg-[#191924]'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3 shadow-inner">
                <Upload className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold text-white block">
                {fileName ? `Selected: ${fileName}` : 'Click to select or drag & drop CSV file here'}
              </span>
              <span className="text-[11px] text-zinc-400 mt-1 max-w-sm block">
                Supports standard comma-separated values (.csv) exported from Excel, Google Sheets, or Shopify.
              </span>
            </div>
          </div>

          {/* Parse Error Notification */}
          {parseError && (
            <div className="p-3.5 rounded-2xl bg-red-950/40 border border-red-800/60 text-red-200 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{parseError}</span>
            </div>
          )}

          {/* Step 3: Parsed Data Preview Table */}
          {showPreview && parsedRows.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-xs">Preview Products to Import:</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
                    {validCount} Ready to Import
                  </span>
                  {invalidCount > 0 && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 font-bold">
                      {invalidCount} Invalid
                    </span>
                  )}
                </div>

                <button
                  onClick={handleReset}
                  className="text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Select another file
                </button>
              </div>

              {/* Table Preview */}
              <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-[#16161d]">
                <div className="max-h-60 overflow-y-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#1a1a24] text-zinc-400 sticky top-0 border-b border-zinc-800 z-10">
                      <tr>
                        <th className="py-2 px-3">Row</th>
                        <th className="py-2 px-3">Product Name</th>
                        <th className="py-2 px-3">Category</th>
                        <th className="py-2 px-3">Price (PKR)</th>
                        <th className="py-2 px-3">SKU</th>
                        <th className="py-2 px-3">Stock</th>
                        <th className="py-2 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60">
                      {parsedRows.map((r) => (
                        <tr
                          key={r.rowNumber}
                          className={r.isValid ? 'hover:bg-zinc-800/30' : 'bg-red-950/20'}
                        >
                          <td className="py-2.5 px-3 font-mono text-zinc-500">#{r.rowNumber}</td>
                          <td className="py-2.5 px-3 font-medium text-white max-w-[180px] truncate">
                            {r.data.name || '—'}
                          </td>
                          <td className="py-2.5 px-3 text-zinc-400">
                            {r.data.categoryLabel || r.data.category || '—'}
                          </td>
                          <td className="py-2.5 px-3 font-mono font-semibold text-emerald-400">
                            Rs. {r.data.price?.toLocaleString() || '0'}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-zinc-400">
                            {r.data.sku || '—'}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-zinc-300">
                            {r.data.stock || 0}
                          </td>
                          <td className="py-2.5 px-3">
                            {r.isValid ? (
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                                <CheckCircle2 className="w-3 h-3" /> Valid
                              </span>
                            ) : (
                              <span
                                className="inline-flex items-center gap-1 text-[10px] text-red-400"
                                title={r.errors.join(', ')}
                              >
                                <AlertCircle className="w-3 h-3" /> {r.errors[0]}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Quick Guidelines Card */}
          <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-[11px] space-y-1.5">
            <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
              CSV Format Specifications:
            </span>
            <ul className="list-disc list-inside space-y-0.5 text-zinc-400 text-[10.5px]">
              <li><strong>name</strong> (Required): Full item title (e.g. "Aria Rose Satin Plunge Bra")</li>
              <li><strong>price</strong> (Required): Retail price in Pakistani Rupees (PKR) without comma</li>
              <li><strong>sku</strong>: Unique stock code. If omitted, generated automatically as VAN-XXXX</li>
              <li><strong>sizes</strong>: Semicolon-delimited bra cup sizes (e.g. "32B; 34B; 36B; 38C")</li>
              <li><strong>colors</strong>: Semicolon-delimited Name:Hex pairs (e.g. "Nude Almond:#E2BFB0; Noir:#1C1917")</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#16161c] border-t border-zinc-800 flex items-center justify-between gap-3">
          <button
            onClick={handleDownloadSample}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-700/80 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-purple-400" />
            <span>Sample CSV</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              disabled={validCount === 0 || isProcessing}
              onClick={handleImport}
              className={`px-5 py-2 rounded-xl font-semibold text-xs flex items-center gap-2 transition-all shadow-md ${
                validCount > 0 && !isProcessing
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-purple-900/50 active:scale-95'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Importing...</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Import {validCount > 0 ? `${validCount} Products` : 'Products'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
