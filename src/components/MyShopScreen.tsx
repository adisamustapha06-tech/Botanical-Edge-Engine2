import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  BadgeCheck,
  Banknote,
  Camera,
  CheckCircle2,
  ClipboardList,
  Eye,
  MapPin,
  Package,
  Pencil,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  Store,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type { UserProfile } from '../lib/accountService';
import {
  CATEGORY_PHOTOS,
  IMAGES,
  NIGERIAN_STATES,
  type Language,
} from '../lib/constants';
import type { HarvestHandoverPayload } from '../lib/cropRecordConfig';
import type { Translations } from '../lib/i18n';
import {
  MAX_PRODUCT_PHOTO_BYTES,
  PRODUCT_CATEGORIES,
  compressShopPhoto,
  deleteProduct,
  deleteSampleMarketplaceData,
  formatNaira,
  hasSampleMarketplaceData,
  listOrders,
  listProducts,
  loadShopProfile,
  maybeSeedInitialSampleData,
  saveShopProfile,
  seedSampleMarketplaceData,
  speakShopText,
  updateProduct,
  type ProductAvailability,
  type ProductCategory,
  type ProductUnit,
  type ShopOrder,
  type ShopProduct,
  type ShopProfile,
} from '../lib/marketplaceStore';
import {
  PRICE_GUIDE_ENTRIES,
  PRICE_GUIDE_NOTICE,
  addFarmerMarketPrice,
  deleteFarmerMarketPrice,
  formatNairaRange,
  listFarmerMarketPrices,
  type FarmerMarketPrice,
} from '../lib/priceGuide';
import { STORAGE_TIPS, STORAGE_TIPS_DRAFT_NOTICE } from '../lib/storageTips';
import { AppPhoto } from './AppPhoto';
import { ConfirmDialog } from './ConfirmDialog';
import { ShopOrdersTab } from './ShopOrdersTab';
import { ShopProductForm } from './ShopProductForm';

type ShopTab = 'products' | 'orders' | 'shop' | 'prices' | 'storage';

interface MyShopScreenProps {
  t: Translations;
  language: Language;
  user: UserProfile;
  ownerId: string;
  handover?: HarvestHandoverPayload | null;
  onClearHandover?: () => void;
  onBackToHome: () => void;
  onNotify?: (message: string) => void;
}

export function MyShopScreen({
  t,
  language,
  user,
  ownerId,
  handover,
  onClearHandover,
  onBackToHome,
  onNotify,
}: MyShopScreenProps) {
  const shopPhotoRef = useRef<HTMLInputElement | null>(null);

  const [tab, setTab] = useState<ShopTab>('products');
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [orders, setOrders] = useState<ShopOrder[]>([]);
  const [shopProfile, setShopProfile] = useState<ShopProfile>(() =>
    loadShopProfile(ownerId, {
      fullName: user.isGuest ? '' : user.fullName,
      state: user.state,
      phoneConfirmed: Boolean(!user.isGuest && user.phone),
    }),
  );
  const [cropsInput, setCropsInput] = useState(() =>
    loadShopProfile(ownerId).cropsGrown.join(', '),
  );
  const [marketPrices, setMarketPrices] = useState<FarmerMarketPrice[]>(() =>
    listFarmerMarketPrices(ownerId),
  );

  // Add / Edit Product state
  const [showForm, setShowForm] = useState(Boolean(handover));
  const [editingProduct, setEditingProduct] = useState<ShopProduct | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ShopProduct | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all');

  // Add market price form
  const [mpCrop, setMpCrop] = useState('');
  const [mpMarket, setMpMarket] = useState('');
  const [mpUnit, setMpUnit] = useState('bag (~100 kg)');
  const [mpPrice, setMpPrice] = useState('');

  const refreshData = () => {
    setProducts(listProducts({ ownerId }));
    setOrders(listOrders({ ownerId }));
    setMarketPrices(listFarmerMarketPrices(ownerId));
  };

  useEffect(() => {
    const profile = loadShopProfile(ownerId, {
      fullName: user.isGuest ? '' : user.fullName,
      state: user.state,
      phoneConfirmed: Boolean(!user.isGuest && user.phone),
    });
    setShopProfile(profile);
    setCropsInput(profile.cropsGrown.join(', '));
    maybeSeedInitialSampleData(ownerId, profile.shopName, user.phone || '');
    refreshData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ownerId]);

  useEffect(() => {
    if (handover) {
      setTab('products');
      setEditingProduct(null);
      setShowForm(true);
    }
  }, [handover]);

  const hasSample = useMemo(
    () => hasSampleMarketplaceData(ownerId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ownerId, products, orders],
  );

  const summary = useMemo(() => {
    const forSale = products.filter((p) => p.availability === 'available').length;
    const newOrders = orders.filter((o) => o.status === 'new').length;
    const soldThisSeason = orders
      .filter((o) => o.status === 'completed' || o.status === 'delivered')
      .reduce((sum, o) => sum + o.totalNaira, 0);
    return { forSale, newOrders, soldThisSeason };
  }, [products, orders]);

  const notify = (msg?: string) => {
    if (msg && onNotify) onNotify(msg);
  };

  const categoryLabel = (cat: ProductCategory): string => {
    switch (cat) {
      case 'grains':
        return t.shCatGrains;
      case 'tubers':
        return t.shCatTubers;
      case 'vegetables':
        return t.shCatVegetables;
      case 'fruits':
        return t.shCatFruits;
      case 'cash_crops':
        return t.shCatCashCrops;
      case 'legumes':
        return t.shCatLegumes;
      case 'spices_herbs':
        return t.shCatSpicesHerbs;
      case 'other':
        return t.shCatOther;
    }
  };

  const unitLabel = (u: ProductUnit): string => {
    switch (u) {
      case 'kg':
        return t.shUnitKg;
      case 'bag_100kg':
        return t.shUnitBag100;
      case 'tonne':
        return t.shUnitTonne;
      case 'basket':
        return t.shUnitBasket;
      case 'piece':
        return t.shUnitPiece;
    }
  };

  const handleAvailabilityChange = (product: ShopProduct, next: ProductAvailability) => {
    updateProduct(product.id, { availability: next });
    refreshData();
  };

  const handleRemoveSample = () => {
    deleteSampleMarketplaceData(ownerId);
    refreshData();
    notify(t.shSampleRemovedToast);
  };

  const handleLoadSample = () => {
    seedSampleMarketplaceData(ownerId, shopProfile.shopName, user.phone || '');
    refreshData();
  };

  const handleShopPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressShopPhoto(file);
      if (compressed.bytes <= MAX_PRODUCT_PHOTO_BYTES) {
        setShopProfile((prev) => ({ ...prev, photoUrl: compressed.dataUrl }));
      } else {
        notify(t.shPhotoTooBig);
      }
    } catch {
      notify(t.shPhotoTooBig);
    }
    if (shopPhotoRef.current) shopPhotoRef.current.value = '';
  };

  const handleSaveShop = (e: FormEvent) => {
    e.preventDefault();
    const crops = cropsInput
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
    const next: ShopProfile = {
      ...shopProfile,
      cropsGrown: crops,
      ownerId,
    };
    saveShopProfile(next);
    setShopProfile(next);
    notify(t.shShopSaved);
  };

  const handleSaveMarketPrice = (e: FormEvent) => {
    e.preventDefault();
    const num = Number(mpPrice);
    if (!mpCrop.trim() || !Number.isFinite(num) || num <= 0) return;
    addFarmerMarketPrice(ownerId, {
      crop: mpCrop,
      market: mpMarket,
      unit: mpUnit,
      priceNaira: num,
      date: new Date().toISOString().slice(0, 10),
    });
    setMpCrop('');
    setMpMarket('');
    setMpPrice('');
    refreshData();
    notify(t.shPriceSaved);
  };

  const tabs: Array<{ id: ShopTab; label: string; icon: typeof Package }> = [
    { id: 'products', label: t.shTabProducts, icon: Package },
    { id: 'orders', label: t.shTabOrders, icon: ClipboardList },
    { id: 'shop', label: t.shTabShop, icon: Store },
    { id: 'prices', label: t.shTabPrices, icon: Banknote },
    { id: 'storage', label: t.shTabStorage, icon: Archive },
  ];

  const publicVisibleProducts = products.filter(
    (p) => p.availability === 'available' || p.availability === 'coming_soon',
  );

  const visibleProducts =
    categoryFilter === 'all'
      ? products
      : products.filter((p) => p.category === categoryFilter);

  const categoryAlt = (cat: ProductCategory): string => {
    switch (cat) {
      case 'grains':
        return t.imgCropMaize;
      case 'tubers':
        return t.imgCropTubers;
      case 'vegetables':
        return t.imgCropRecord;
      case 'fruits':
      case 'legumes':
        return t.imgMarketProduce;
      case 'cash_crops':
        return t.imgSampleCocoa;
      case 'spices_herbs':
        return t.imgSampleTomato;
      case 'other':
        return t.imgFarmField;
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[48px] inline-flex items-center gap-2 rounded-xl px-3 -ml-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          <span>{t.shBack}</span>
        </button>

        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17201A]">
            {t.shTitleBefore}
            <span className="text-[#4D7C0F]">{t.shTitleHighlight}</span>
          </h1>
          <div aria-hidden="true" className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" />
        </div>
      </div>

      {/* Summary Card */}
      <section
        aria-label="Shop summary"
        className="grid grid-cols-3 gap-2.5 sm:gap-4"
      >
        <div className="rounded-2xl border border-[#DCE3D8] bg-white p-3.5 sm:p-5">
          <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D]">
            {summary.forSale}
          </div>
          <div className="mt-1 text-base sm:text-[18px] leading-snug font-semibold text-[#4C5950]">
            {t.shProductsForSale}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE3D8] bg-white p-3.5 sm:p-5">
          <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D]">
            {summary.newOrders}
          </div>
          <div className="mt-1 text-base sm:text-[18px] leading-snug font-semibold text-[#4C5950]">
            {t.shNewOrders}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE3D8] bg-white p-3.5 sm:p-5">
          <div className="font-display text-xl sm:text-3xl font-extrabold text-[#14532D] break-words">
            {formatNaira(summary.soldThisSeason)}
          </div>
          <div className="mt-1 text-base sm:text-[18px] leading-snug font-semibold text-[#4C5950]">
            {t.shSoldThisSeason}
          </div>
        </div>
      </section>

      {/* Large green Add a product CTA */}
      <button
        type="button"
        onClick={() => {
          setTab('products');
          setEditingProduct(null);
          setShowForm(true);
        }}
        className="w-full min-h-[56px] inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer transition-colors"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
        <span>{t.shAddProduct}</span>
      </button>

      {/* 5 Tabs fitting cleanly on phones without sideways scrolling */}
      <div
        role="tablist"
        aria-label="My Shop sections"
        className="grid grid-cols-5 gap-1 rounded-2xl border border-[#DCE3D8] bg-white p-1.5"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(item.id);
                if (item.id !== 'products') setShowForm(false);
              }}
              className={`min-h-[58px] flex flex-col items-center justify-center gap-1 rounded-xl px-1 text-[12px] sm:text-[15px] font-bold leading-tight text-center cursor-pointer transition-colors ${
                active
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#4C5950] hover:bg-[#F5F6F4]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Payment notice */}
      <div className="rounded-2xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 flex items-center gap-3 text-[18px] font-semibold text-[#14532D]">
        <Banknote className="h-6 w-6 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
        <span>{t.shPaymentNote}</span>
      </div>

      {/* Sample Data Banner */}
      {hasSample && (
        <div className="rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-block rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2.5 py-0.5 text-sm font-extrabold text-[#92400E]">
              {t.shSampleBadge}
            </span>
            <p className="text-[18px] text-[#78350F] font-semibold">{t.shSampleBanner}</p>
          </div>
          <button
            type="button"
            onClick={handleRemoveSample}
            className="min-h-[52px] shrink-0 rounded-xl border-2 border-[#B45309] bg-white px-4 text-[18px] font-bold text-[#92400E] hover:bg-[#FEF3C7] cursor-pointer"
          >
            {t.shRemoveSample}
          </button>
        </div>
      )}

      {/* ---------------- TAB 1: MY PRODUCTS ---------------- */}
      {tab === 'products' && (
        <div className="space-y-5">
          {showForm && (
            <ShopProductForm
              t={t}
              ownerId={ownerId}
              shopName={shopProfile.shopName}
              editingProduct={editingProduct}
              handover={editingProduct ? null : handover}
              onSaved={() => {
                setShowForm(false);
                setEditingProduct(null);
                onClearHandover?.();
                refreshData();
                notify(t.shProductSaved);
              }}
              onCancel={() => {
                setShowForm(false);
                setEditingProduct(null);
                onClearHandover?.();
              }}
            />
          )}

          {/* Marketplace Categories: 8 photo cards with name on deep green strip */}
          <section aria-labelledby="shop-categories-heading" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="shop-categories-heading"
                className="font-display text-[22px] font-black text-[#17201A]"
              >
                {t.shCategoriesTitle}
              </h2>
              {categoryFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className="min-h-[44px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
                >
                  {t.shAllCategories}
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRODUCT_CATEGORIES.map((cat) => {
                const label = categoryLabel(cat);
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(active ? 'all' : cat)}
                    className={`text-left rounded-2xl overflow-hidden border-2 transition-all cursor-pointer shadow-sm ${
                      active
                        ? 'border-[#84CC16] ring-2 ring-[#84CC16]/40'
                        : 'border-[#E2E7DF] hover:border-[#14532D]'
                    }`}
                  >
                    <AppPhoto
                      src={CATEGORY_PHOTOS[cat] || IMAGES.marketProduce}
                      alt={categoryAlt(cat)}
                      width={640}
                      height={400}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-none"
                      fallbackIcon={ShoppingBag}
                      fallbackLabel={label}
                    />
                    <div
                      className={`px-3 py-2 text-center ${
                        active ? 'bg-[#0F3F22]' : 'bg-[#14532D]'
                      }`}
                    >
                      <span className="font-display text-base font-bold text-white leading-tight block truncate">
                        {label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {visibleProducts.length === 0 && !showForm ? (
            <div className="rounded-2xl border border-[#DCE3D8] bg-white overflow-hidden shadow-sm">
              <div className="max-w-md mx-auto pt-6 px-6">
                <AppPhoto
                  src={IMAGES.farmField}
                  alt={t.imgFarmField}
                  width={800}
                  height={500}
                  aspectClass="aspect-[16/10]"
                  roundedClass="rounded-2xl"
                  fallbackIcon={ShoppingBag}
                  fallbackLabel={t.shTabProducts}
                />
              </div>
              <div className="p-6 text-center space-y-4">
                <p className="text-[18px] text-[#4C5950]">{t.shNoProducts}</p>
                {categoryFilter !== 'all' ? (
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    className="min-h-[52px] rounded-xl border border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
                  >
                    {t.shAllCategories}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="min-h-[52px] rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
                  >
                    {t.shAddSample}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleProducts.map((product) => {
                const spoken = `${product.name}. ${categoryLabel(product.category)}. ${product.quantityAvailable} ${unitLabel(product.unit)}. ${formatNaira(product.pricePerUnitNaira)}. ${t.shGradeLabel} ${product.grade}. ${t.shHarvestDateLabel}: ${product.harvestDate}.`;
                return (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[#DCE3D8] bg-white overflow-hidden flex flex-col shadow-sm"
                  >
                    <AppPhoto
                      src={product.photos[0] || CATEGORY_PHOTOS[product.category] || IMAGES.marketProduce}
                      alt={product.name}
                      width={800}
                      height={500}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-none"
                      fallbackIcon={ShoppingBag}
                      fallbackLabel={product.name}
                    />

                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-2xl font-extrabold text-[#17201A]">
                              {product.name}
                            </h3>
                            {product.isSample && (
                              <span className="rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2 py-0.5 text-sm font-extrabold text-[#92400E]">
                                {t.shSampleBadge}
                              </span>
                            )}
                          </div>
                          <p className="text-[18px] text-[#4C5950]">
                            {categoryLabel(product.category)} · {t.shGradeLabel} {product.grade}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakShopText(spoken, language)}
                          aria-label={`${t.shListen} ${product.name}`}
                          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] text-[#14532D] cursor-pointer shrink-0"
                        >
                          <Volume2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-[22px] font-extrabold text-[#14532D]">
                        {formatNaira(product.pricePerUnitNaira)}{' '}
                        <span className="text-[18px] font-semibold text-[#4C5950]">
                          / {unitLabel(product.unit)}
                        </span>
                      </div>

                      <div className="text-[18px] text-[#17201A] space-y-1">
                        <p>
                          <strong>{product.quantityAvailable}</strong> {unitLabel(product.unit)} ·{' '}
                          {t.shMinOrderLabel}: {product.minOrderQuantity}
                        </p>
                        <p className="text-[#4C5950]">
                          {t.shHarvestDateLabel}: {product.harvestDate}
                        </p>
                        {product.health?.showOnProductPage && product.health?.treatedProblem && (
                          <p className="rounded-xl bg-[#F5F6F4] border border-[#DCE3D8] px-3 py-2 text-base font-semibold text-[#17201A]">
                            {t.shHealthTreated}: {product.health.treatedProblem}
                          </p>
                        )}
                      </div>

                      {/* Availability switch */}
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        {(
                          [
                            ['available', t.shAvailAvailable],
                            ['sold_out', t.shAvailSoldOut],
                            ['coming_soon', t.shAvailComingSoon],
                          ] as const
                        ).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAvailabilityChange(product, val)}
                            aria-pressed={product.availability === val}
                            className={`min-h-[44px] rounded-xl border px-1.5 text-sm font-bold cursor-pointer ${
                              product.availability === val
                                ? val === 'sold_out'
                                  ? 'border-[#991B1B] bg-[#FEF2F2] text-[#991B1B]'
                                  : 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                                : 'border-[#DCE3D8] bg-white text-[#4C5950]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-2 mt-auto">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(product);
                            setShowForm(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] font-bold text-[#17201A] cursor-pointer"
                        >
                          <Pencil className="h-5 w-5" aria-hidden="true" />
                          <span>{t.shEdit}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`${t.shDelete} ${product.name}`}
                          className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#FCA5A5] bg-white text-[#991B1B] cursor-pointer"
                        >
                          <Trash2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p className="text-[18px] text-[#4C5950] text-center">{t.shOrderCountNote}</p>
        </div>
      )}

      {/* ---------------- TAB 2: ORDERS ---------------- */}
      {tab === 'orders' && (
        <ShopOrdersTab
          t={t}
          language={language}
          ownerId={ownerId}
          orders={orders}
          onChanged={(msg) => {
            refreshData();
            notify(msg);
          }}
        />
      )}

      {/* ---------------- TAB 3: MY SHOP PAGE ---------------- */}
      {tab === 'shop' && (
        <div className="space-y-5">
          {previewOpen ? (
            <section className="rounded-2xl border-2 border-[#14532D] bg-white p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#EEF6EC] border border-[#BBD4BF] px-3 py-1 text-base font-bold text-[#14532D]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                  <span>{t.shPreviewBanner}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] px-4 text-base font-bold text-[#17201A] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                  <span>{t.shClosePreview}</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DCE3D8]">
                <AppPhoto
                  src={shopProfile.photoUrl || IMAGES.farmField}
                  alt={shopProfile.shopName}
                  width={800}
                  height={400}
                  aspectClass="aspect-[16/7]"
                  roundedClass="rounded-none"
                  fallbackIcon={Store}
                  fallbackLabel={shopProfile.shopName}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="space-y-1.5">
                  <h2 className="font-display text-3xl font-extrabold text-[#17201A]">
                    {shopProfile.shopName}
                  </h2>
                  {shopProfile.farmerFirstName && (
                    <p className="text-[18px] font-semibold text-[#4C5950]">
                      {shopProfile.farmerFirstName}
                    </p>
                  )}
                  <p className="inline-flex items-center gap-1.5 text-[18px] text-[#4C5950]">
                    <MapPin className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                    <span>
                      {shopProfile.showLocation && (shopProfile.state || shopProfile.lga)
                        ? [shopProfile.lga, shopProfile.state].filter(Boolean).join(', ')
                        : t.shNoLocationPublic}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {shopProfile.phoneConfirmed && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#86EFAC] bg-[#EEF6EC] px-3 py-1 text-base font-bold text-[#14532D]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{t.shBadgePhoneConfirmed}</span>
                      </span>
                    )}
                    {shopProfile.verifiedFarm && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#14532D] bg-[#14532D] px-3 py-1 text-base font-bold text-white">
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                        <span>{t.shBadgeVerifiedFarm}</span>
                      </span>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-1.5 pt-1 text-[18px] font-bold text-[#17201A]">
                    <Star className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                    {shopProfile.reviewCount > 0 ? (
                      <span>
                        {shopProfile.ratingAverage.toFixed(1)} ({shopProfile.reviewCount}{' '}
                        {t.shReviewsLabel})
                      </span>
                    ) : (
                      <span className="text-[#4C5950] font-semibold">{t.shNoReviewsYet}</span>
                    )}
                  </div>
                </div>
              </div>

              {shopProfile.aboutFarm && (
                <p className="text-[18px] leading-relaxed text-[#17201A]">
                  {shopProfile.aboutFarm}
                </p>
              )}

              {shopProfile.cropsGrown.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {shopProfile.cropsGrown.map((crop) => (
                    <span
                      key={crop}
                      className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] px-3 py-1.5 text-base font-bold text-[#14532D]"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-[#ECEFE9] space-y-3">
                <h3 className="font-display text-xl font-extrabold text-[#17201A]">
                  {t.shProductsForSale} ({publicVisibleProducts.length})
                </h3>
                {publicVisibleProducts.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#DCE3D8] bg-[#F9FAF8] p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[18px] font-bold text-[#17201A]">{p.name}</div>
                      <div className="text-base text-[#4C5950]">
                        {p.quantityAvailable} {unitLabel(p.unit)} · {t.shGradeLabel} {p.grade}
                      </div>
                    </div>
                    <div className="text-[18px] font-extrabold text-[#14532D]">
                      {formatNaira(p.pricePerUnitNaira)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <form
              onSubmit={handleSaveShop}
              className="rounded-2xl border border-[#DCE3D8] bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
                  {t.shTabShop}
                </h2>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-base font-bold text-[#14532D] cursor-pointer"
                >
                  <Eye className="h-5 w-5" aria-hidden="true" />
                  <span>{t.shPreviewShop}</span>
                </button>
              </div>

              {/* Badges status */}
              <div className="flex flex-wrap gap-2">
                {shopProfile.phoneConfirmed && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#86EFAC] bg-[#EEF6EC] px-3 py-1 text-base font-bold text-[#14532D]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.shBadgePhoneConfirmed}</span>
                  </span>
                )}
                {shopProfile.verifiedFarm && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#14532D] bg-[#14532D] px-3 py-1 text-base font-bold text-white">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{t.shBadgeVerifiedFarm}</span>
                  </span>
                )}
              </div>

              {/* Shop photo */}
              <div className="flex items-center gap-4">
                {shopProfile.photoUrl ? (
                  <img
                    src={shopProfile.photoUrl}
                    alt={shopProfile.shopName}
                    className="h-20 w-20 rounded-2xl object-cover border border-[#DCE3D8]"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-2xl bg-[#F5F6F4] border border-[#DCE3D8] flex items-center justify-center">
                    <Camera className="h-7 w-7 text-[#4D7C0F]" aria-hidden="true" />
                  </div>
                )}
                <input
                  ref={shopPhotoRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handleShopPhoto(e)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => shopPhotoRef.current?.click()}
                  className="min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
                >
                  {t.shShopPhoto}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.shShopName}
                  </span>
                  <input
                    type="text"
                    value={shopProfile.shopName}
                    onChange={(e) =>
                      setShopProfile((prev) => ({ ...prev, shopName: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>

                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.shFirstName}
                  </span>
                  <input
                    type="text"
                    value={shopProfile.farmerFirstName}
                    onChange={(e) =>
                      setShopProfile((prev) => ({ ...prev, farmerFirstName: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>

                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.shState}
                  </span>
                  <select
                    value={shopProfile.state}
                    onChange={(e) =>
                      setShopProfile((prev) => ({ ...prev, state: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                  >
                    <option value="">—</option>
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.shLga}
                  </span>
                  <input
                    type="text"
                    value={shopProfile.lga}
                    onChange={(e) =>
                      setShopProfile((prev) => ({ ...prev, lga: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shopProfile.showLocation}
                  onChange={(e) =>
                    setShopProfile((prev) => ({ ...prev, showLocation: e.target.checked }))
                  }
                  className="mt-1 h-6 w-6 accent-[#14532D] shrink-0"
                />
                <span className="text-[18px] text-[#17201A] font-semibold">
                  {t.shShowLocation}
                  {!shopProfile.showLocation && (
                    <span className="block text-base font-normal text-[#4C5950] mt-0.5">
                      {t.shLocationHiddenNote}
                    </span>
                  )}
                </span>
              </label>

              <label className="block">
                <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                  {t.shAboutFarm}
                </span>
                <textarea
                  rows={3}
                  value={shopProfile.aboutFarm}
                  onChange={(e) =>
                    setShopProfile((prev) => ({ ...prev, aboutFarm: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#C9D2C5] p-4 text-[18px]"
                />
              </label>

              <label className="block">
                <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                  {t.shCropsGrown}
                </span>
                <input
                  type="text"
                  value={cropsInput}
                  onChange={(e) => setCropsInput(e.target.value)}
                  placeholder={t.shCropsGrownHint}
                  className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[56px] rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer"
              >
                {t.shSaveShop}
              </button>
            </form>
          )}
        </div>
      )}

      {/* ---------------- TAB 4: PRICE GUIDE ---------------- */}
      {tab === 'prices' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-4 text-[18px] font-bold text-[#92400E]">
            {t.shPriceGuideNotice || PRICE_GUIDE_NOTICE}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PRICE_GUIDE_ENTRIES.map((entry) => {
              const range = formatNairaRange(entry.lowNaira, entry.highNaira);
              return (
                <article
                  key={entry.cropKey}
                  className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-[#17201A]">
                      {entry.cropName}
                    </h3>
                    <span className="text-base font-semibold text-[#4C5950]">{entry.unit}</span>
                  </div>
                  <div className="text-[20px] font-extrabold text-[#14532D]">
                    {range ?? t.shPriceNoData}
                  </div>
                  <p className="text-base text-[#4C5950]">
                    {t.shPriceGuideUpdated}: {entry.updatedDate}
                  </p>
                  {entry.note && <p className="text-[18px] text-[#4C5950]">{entry.note}</p>}
                </article>
              );
            })}
          </div>

          {/* Farmer-entered market prices */}
          <form
            onSubmit={handleSaveMarketPrice}
            className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-4"
          >
            <h3 className="font-display text-2xl font-extrabold text-[#17201A]">
              {t.shLogMarketPrice}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={mpCrop}
                onChange={(e) => setMpCrop(e.target.value)}
                placeholder={t.shFieldName}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
              />
              <input
                type="text"
                value={mpMarket}
                onChange={(e) => setMpMarket(e.target.value)}
                placeholder={t.shMarketName}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
              />
              <input
                type="text"
                value={mpUnit}
                onChange={(e) => setMpUnit(e.target.value)}
                placeholder={t.shFieldUnit}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
              />
              <input
                type="number"
                required
                min="1"
                value={mpPrice}
                onChange={(e) => setMpPrice(e.target.value)}
                placeholder={t.shFieldPrice}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[56px] rounded-xl bg-[#14532D] px-6 text-[20px] font-bold text-white cursor-pointer"
            >
              {t.shSaveMarketPrice}
            </button>
          </form>

          {marketPrices.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-display text-xl font-extrabold text-[#17201A]">
                {t.shYourPricesTitle}
              </h3>
              {marketPrices.map((mp) => (
                <div
                  key={mp.id}
                  className="rounded-xl border border-[#DCE3D8] bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div className="text-[18px]">
                    <div className="font-bold text-[#17201A]">
                      {mp.crop} — {formatNaira(mp.priceNaira)} / {mp.unit}
                    </div>
                    <div className="text-base text-[#4C5950]">
                      {[mp.market, mp.date].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteFarmerMarketPrice(ownerId, mp.id);
                      refreshData();
                    }}
                    aria-label={t.shDelete}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#FCA5A5] text-[#991B1B] cursor-pointer"
                  >
                    <Trash2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ---------------- TAB 5: STORAGE TIPS ---------------- */}
      {tab === 'storage' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-4 text-[18px] font-bold text-[#92400E]">
            {t.shStorageDraftNotice || STORAGE_TIPS_DRAFT_NOTICE}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STORAGE_TIPS.map((entry) => (
              <article
                key={entry.cropKey}
                className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-2.5"
              >
                <h3 className="font-display text-2xl font-extrabold text-[#14532D]">
                  {entry.cropName[language]}
                </h3>
                <p className="text-[18px] font-semibold text-[#17201A]">
                  {t.shStorageShelfLife}: {entry.shelfLifeNote[language]}
                </p>
                <ul className="space-y-1.5 text-[18px] text-[#4C5950] list-disc pl-5">
                  {entry.tips[language].map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.shDeleteConfirmTitle}
        body={t.shDeleteConfirmBody}
        confirmLabel={t.shDelete}
        cancelLabel={t.shCancel}
        destructive
        onConfirm={() => {
          if (deleteTarget) {
            deleteProduct(deleteTarget.id);
            setDeleteTarget(null);
            refreshData();
            notify(t.shProductDeleted);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
