import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import type { HarvestHandoverPayload } from '../lib/cropRecordConfig';
import type { Translations } from '../lib/i18n';
import {
  MAX_PRODUCT_PHOTO_BYTES,
  MAX_PRODUCT_PHOTOS,
  PRODUCT_CATEGORIES,
  PRODUCT_GRADES,
  PRODUCT_UNITS,
  addProduct,
  compressShopPhoto,
  evaluateHarvestWaitingPeriod,
  findHealthContextForProduct,
  updateProduct,
  type DeliveryOptionKey,
  type GrowingMethod,
  type ProductAvailability,
  type ProductCategory,
  type ProductGrade,
  type ProductUnit,
  type ShopProduct,
} from '../lib/marketplaceStore';

interface ShopProductFormProps {
  t: Translations;
  ownerId: string;
  shopName: string;
  editingProduct: ShopProduct | null;
  handover?: HarvestHandoverPayload | null;
  onSaved: (product: ShopProduct, isEdit: boolean) => void;
  onCancel: () => void;
}

function mapHandoverUnit(unit?: string): ProductUnit {
  const u = (unit || '').toLowerCase();
  if (u.includes('bag')) return 'bag_100kg';
  if (u.includes('tonne')) return 'tonne';
  if (u.includes('basket') || u.includes('crate')) return 'basket';
  if (u.includes('tuber') || u.includes('bunch') || u.includes('piece')) return 'piece';
  return 'kg';
}

function mapHandoverGrade(grade?: string): ProductGrade | '' {
  if (grade === 'grade_a') return 'A';
  if (grade === 'grade_b') return 'B';
  if (grade === 'grade_c') return 'C';
  return '';
}

export function ShopProductForm({
  t,
  ownerId,
  shopName,
  editingProduct,
  handover,
  onSaved,
  onCancel,
}: ShopProductFormProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(editingProduct?.name ?? handover?.crop ?? '');
  const [category, setCategory] = useState<ProductCategory>(editingProduct?.category ?? 'grains');
  const [quantity, setQuantity] = useState(
    editingProduct ? String(editingProduct.quantityAvailable) : handover?.quantity ?? '1',
  );
  const [unit, setUnit] = useState<ProductUnit>(
    editingProduct?.unit ?? mapHandoverUnit(handover?.unit),
  );
  const [price, setPrice] = useState(
    editingProduct ? String(editingProduct.pricePerUnitNaira) : '',
  );
  const [minOrder, setMinOrder] = useState(
    editingProduct ? String(editingProduct.minOrderQuantity) : '1',
  );
  const [harvestDate, setHarvestDate] = useState(
    editingProduct?.harvestDate ?? handover?.harvestDate ?? new Date().toISOString().slice(0, 10),
  );
  // Quality grade is never auto-assigned for a brand-new listing unless farmer explicitly selects it
  const [grade, setGrade] = useState<ProductGrade | ''>(
    editingProduct?.grade ?? mapHandoverGrade(handover?.qualityGrade),
  );
  const [photos, setPhotos] = useState<string[]>(editingProduct?.photos ?? []);
  const [photoError, setPhotoError] = useState('');
  const [growingMethod, setGrowingMethod] = useState<GrowingMethod>(
    editingProduct?.growingMethod ?? 'rain_fed',
  );
  const [organicConfirmed, setOrganicConfirmed] = useState(
    Boolean(editingProduct?.organicConfirmed),
  );
  const [storageNote, setStorageNote] = useState(editingProduct?.storageNote ?? '');
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOptionKey[]>(
    editingProduct?.deliveryOptions?.length ? editingProduct.deliveryOptions : ['pickup'],
  );
  const [deliveryAreas, setDeliveryAreas] = useState(editingProduct?.deliveryAreas ?? '');
  const [deliveryFee, setDeliveryFee] = useState(
    editingProduct?.deliveryFeeNaira != null ? String(editingProduct.deliveryFeeNaira) : '',
  );
  const [availability, setAvailability] = useState<ProductAvailability>(
    editingProduct?.availability ?? 'available',
  );
  const [showHealthOnPage, setShowHealthOnPage] = useState(
    editingProduct?.health ? Boolean(editingProduct.health.showOnProductPage) : true,
  );
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (growingMethod !== 'organic_confirmed') {
      setOrganicConfirmed(false);
    }
  }, [growingMethod]);

  const healthContext = useMemo(
    () =>
      findHealthContextForProduct(
        ownerId,
        name,
        editingProduct?.health?.cropRecordId ?? handover?.cropRecordId,
      ),
    [ownerId, name, editingProduct?.health?.cropRecordId, handover?.cropRecordId],
  );

  const waitingCheck = useMemo(
    () => evaluateHarvestWaitingPeriod(healthContext.cropRecord, harvestDate),
    [healthContext.cropRecord, harvestDate],
  );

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

  const gradeInfo = (g: ProductGrade): { label: string; desc: string } => {
    if (g === 'A') return { label: t.shGradeA, desc: t.shGradeADesc };
    if (g === 'B') return { label: t.shGradeB, desc: t.shGradeBDesc };
    return { label: t.shGradeC, desc: t.shGradeCDesc };
  };

  const handleToggleDelivery = (opt: DeliveryOptionKey) => {
    setDeliveryOptions((prev) => {
      if (prev.includes(opt)) {
        return prev.length > 1 ? prev.filter((x) => x !== opt) : prev;
      }
      return [...prev, opt];
    });
  };

  const handleAddPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = MAX_PRODUCT_PHOTOS - photos.length;
    const toProcess = files.slice(0, remaining);
    const added: string[] = [];

    for (const file of toProcess) {
      try {
        const compressed = await compressShopPhoto(file);
        if (compressed.bytes > MAX_PRODUCT_PHOTO_BYTES) {
          setPhotoError(t.shPhotoTooBig);
          continue;
        }
        added.push(compressed.dataUrl);
      } catch {
        setPhotoError(t.shPhotoTooBig);
      }
    }

    if (added.length > 0) {
      setPhotos((prev) => [...prev, ...added].slice(0, MAX_PRODUCT_PHOTOS));
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = name.trim();
    if (!cleanName) {
      setFormError(t.shNameRequired);
      return;
    }

    const priceNum = Number(price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setFormError(t.shPriceRequired);
      return;
    }

    if (!grade) {
      setFormError(t.shGradeRequired);
      return;
    }

    const qtyNum = Math.max(0, Number(quantity) || 0);
    const minNum = Math.max(1, Number(minOrder) || 1);
    const feeNum =
      deliveryOptions.includes('deliver') && deliveryFee.trim() !== ''
        ? Math.max(0, Number(deliveryFee) || 0)
        : null;

    const finalMethod: GrowingMethod =
      growingMethod === 'organic_confirmed' && organicConfirmed
        ? 'organic_confirmed'
        : growingMethod === 'organic_confirmed'
          ? 'rain_fed'
          : growingMethod;

    const hasHealthData = Boolean(
      healthContext.cropRecord || healthContext.lastScan || healthContext.treatedProblem,
    );

    const healthPayload = hasHealthData
      ? {
          cropRecordId: healthContext.cropRecord?.id,
          scanId: healthContext.lastScan?.id,
          lastScanDate: healthContext.lastScan?.date,
          lastScanProblem: healthContext.lastScan?.problem,
          treatedProblem: healthContext.treatedProblem || undefined,
          treatedDate: healthContext.treatedDate || undefined,
          waitingPeriodSafeDate: waitingCheck.latestSafeDate,
          hasWaitingPeriodWarning: waitingCheck.isTooEarly,
          showOnProductPage: showHealthOnPage,
        }
      : undefined;

    if (editingProduct) {
      const updated = updateProduct(editingProduct.id, {
        name: cleanName,
        shopName,
        category,
        quantityAvailable: qtyNum,
        unit,
        pricePerUnitNaira: priceNum,
        minOrderQuantity: minNum,
        harvestDate,
        grade,
        photos,
        growingMethod: finalMethod,
        organicConfirmed: finalMethod === 'organic_confirmed' && organicConfirmed,
        storageNote,
        deliveryOptions,
        deliveryAreas,
        deliveryFeeNaira: feeNum,
        availability,
        health: healthPayload,
      });
      if (updated) onSaved(updated, true);
      return;
    }

    const created = addProduct({
      ownerId,
      shopName,
      name: cleanName,
      category,
      quantityAvailable: qtyNum,
      unit,
      pricePerUnitNaira: priceNum,
      minOrderQuantity: minNum,
      harvestDate,
      grade,
      photos,
      growingMethod: finalMethod,
      organicConfirmed: finalMethod === 'organic_confirmed' && organicConfirmed,
      storageNote,
      deliveryOptions,
      deliveryAreas,
      deliveryFeeNaira: feeNum,
      availability,
      health: healthPayload,
      isSample: false,
    });
    if (created) onSaved(created, false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#DCE3D8] bg-white p-5 sm:p-6 space-y-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
          {editingProduct ? t.shEditProduct : t.shAddProduct}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label={t.shCancel}
          className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#C9D2C5] text-[#17201A] hover:bg-[#F5F6F4] cursor-pointer"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {handover && !editingProduct && (
        <div className="rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 text-[18px] text-[#14532D] font-semibold">
          {t.shHandoverNote}
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-[#DC2626] bg-[#FEF2F2] p-4 text-[18px] font-bold text-[#991B1B] flex items-center gap-2.5"
        >
          <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block sm:col-span-2">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldName} *
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldCategory}
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {categoryLabel(cat)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldHarvestDate}
          </span>
          <input
            type="date"
            value={harvestDate}
            onChange={(e) => setHarvestDate(e.target.value)}
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldQty}
          </span>
          <input
            type="number"
            min="0"
            step="any"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldUnit}
          </span>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as ProductUnit)}
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          >
            {PRODUCT_UNITS.map((u) => (
              <option key={u} value={u}>
                {unitLabel(u)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldPrice} *
          </span>
          <input
            type="number"
            min="1"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            placeholder="e.g. 65000"
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
        </label>

        <label className="block">
          <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
            {t.shFieldMinOrder}
          </span>
          <input
            type="number"
            min="1"
            step="1"
            value={minOrder}
            onChange={(e) => setMinOrder(e.target.value)}
            className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
        </label>
      </div>

      {/* Availability */}
      <div>
        <span className="block text-[18px] font-bold text-[#17201A] mb-2">
          Status
        </span>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ['available', t.shAvailAvailable],
              ['coming_soon', t.shAvailComingSoon],
              ['sold_out', t.shAvailSoldOut],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setAvailability(val)}
              aria-pressed={availability === val}
              className={`min-h-[56px] rounded-xl border-2 px-2 text-base font-bold cursor-pointer transition-colors ${
                availability === val
                  ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                  : 'border-[#DCE3D8] bg-white text-[#4C5950]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Quality grade (explicit selection, never auto-assigned) */}
      <div>
        <span className="block text-[18px] font-bold text-[#17201A] mb-2">
          {t.shFieldGrade} *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRODUCT_GRADES.map((g) => {
            const info = gradeInfo(g);
            const active = grade === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                aria-pressed={active}
                className={`text-left rounded-xl border-2 p-4 cursor-pointer transition-colors ${
                  active
                    ? 'border-[#14532D] bg-[#E8F1EC]'
                    : 'border-[#DCE3D8] bg-white hover:bg-[#F9FAF8]'
                }`}
              >
                <div className="text-[20px] font-extrabold text-[#17201A]">{info.label}</div>
                <p className="mt-1 text-[18px] leading-snug text-[#4C5950]">{info.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Photos (up to 4, compressed < 1 MB) */}
      <div>
        <span className="block text-[18px] font-bold text-[#17201A] mb-1">
          {t.shFieldPhotos}
        </span>
        <p className="text-[18px] text-[#4C5950] mb-3">{t.shFieldPhotosHint}</p>
        {photoError && (
          <p className="mb-2 text-[18px] font-bold text-[#991B1B]">{photoError}</p>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {photos.map((src, idx) => (
            <div
              key={`${idx}_${src.slice(-10)}`}
              className="relative aspect-square rounded-xl overflow-hidden border border-[#DCE3D8] bg-[#F5F6F4]"
            >
              <img src={src} alt={`${name || 'Product'} ${idx + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                aria-label={t.shRemovePhoto}
                className="absolute top-1.5 right-1.5 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-[#17201A]/80 text-white cursor-pointer"
              >
                <Trash2 className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ))}
          {photos.length < MAX_PRODUCT_PHOTOS && (
            <>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => void handleAddPhotos(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="aspect-square min-h-[120px] rounded-xl border-2 border-dashed border-[#84CC16] bg-[#F5F9F0] flex flex-col items-center justify-center gap-2 text-[#14532D] font-bold text-[18px] cursor-pointer hover:bg-[#ECF5E3]"
              >
                <Camera className="h-7 w-7 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.shAddPhoto}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* How it was grown */}
      <div className="space-y-3">
        <span className="block text-[18px] font-bold text-[#17201A]">
          {t.shFieldGrowing}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(
            [
              ['rain_fed', t.shGrowRainFed],
              ['irrigated', t.shGrowIrrigated],
              ['organic_confirmed', t.shGrowOrganic],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setGrowingMethod(val)}
              aria-pressed={growingMethod === val}
              className={`min-h-[56px] rounded-xl border-2 px-3 text-[18px] font-bold cursor-pointer ${
                growingMethod === val
                  ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                  : 'border-[#DCE3D8] bg-white text-[#4C5950]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {growingMethod === 'organic_confirmed' && (
          <label className="flex items-start gap-3 rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={organicConfirmed}
              onChange={(e) => setOrganicConfirmed(e.target.checked)}
              className="mt-1 h-6 w-6 accent-[#14532D] shrink-0"
            />
            <span className="text-[18px] text-[#17201A] font-semibold">
              {t.shOrganicConfirm}
            </span>
          </label>
        )}
      </div>

      {/* Storage note */}
      <label className="block">
        <span className="block text-[18px] font-bold text-[#17201A] mb-1.5">
          {t.shFieldStorage}
        </span>
        <textarea
          rows={2}
          value={storageNote}
          onChange={(e) => setStorageNote(e.target.value)}
          className="w-full rounded-xl border border-[#C9D2C5] bg-white p-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
        />
      </label>

      {/* Delivery options */}
      <div className="space-y-3">
        <span className="block text-[18px] font-bold text-[#17201A]">
          {t.shFieldDelivery}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(
            [
              ['pickup', t.shDelPickup],
              ['market', t.shDelMarket],
              ['deliver', t.shDelDeliver],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleToggleDelivery(val)}
              aria-pressed={deliveryOptions.includes(val)}
              className={`min-h-[56px] rounded-xl border-2 px-3 text-[18px] font-bold cursor-pointer ${
                deliveryOptions.includes(val)
                  ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                  : 'border-[#DCE3D8] bg-white text-[#4C5950]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {deliveryOptions.includes('deliver') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="block">
              <span className="block text-[18px] font-semibold text-[#17201A] mb-1">
                {t.shFieldDelAreas}
              </span>
              <input
                type="text"
                value={deliveryAreas}
                onChange={(e) => setDeliveryAreas(e.target.value)}
                className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
              />
            </label>
            <label className="block">
              <span className="block text-[18px] font-semibold text-[#17201A] mb-1">
                {t.shFieldDelFee}
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(e.target.value)}
                className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
              />
            </label>
          </div>
        )}
      </div>

      {/* CROP HEALTH BOX */}
      <div className="rounded-2xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 space-y-3">
        <h3 className="font-display text-xl font-extrabold text-[#17201A] flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-[#4D7C0F] shrink-0" aria-hidden="true" />
          <span>{t.shHealthBoxTitle}</span>
        </h3>

        {!healthContext.cropRecord && !healthContext.lastScan ? (
          <p className="text-[18px] text-[#4C5950]">{t.shHealthNoIssues}</p>
        ) : (
          <div className="space-y-2 text-[18px] text-[#17201A]">
            {healthContext.lastScan && (
              <p>
                <strong>{t.shHealthLastScan}:</strong> {healthContext.lastScan.date} —{' '}
                {healthContext.lastScan.problem}
              </p>
            )}
            {healthContext.treatedProblem && (
              <p>
                <strong>{t.shHealthTreated}:</strong> {healthContext.treatedProblem}
                {healthContext.treatedDate ? ` (${healthContext.treatedDate})` : ''}
              </p>
            )}

            {waitingCheck.hasWaitingPeriod && waitingCheck.isSafeDate && (
              <div className="flex items-start gap-2 rounded-xl bg-[#EEF6EC] border border-[#BBD4BF] p-3 text-[#14532D] font-bold">
                <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {t.shWaitingOk} ({waitingCheck.latestSafeDate})
                </span>
              </div>
            )}

            {waitingCheck.hasWaitingPeriod && waitingCheck.isTooEarly && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl bg-[#FEF2F2] border border-[#DC2626] p-3 text-[#991B1B] font-bold"
              >
                <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {t.shWaitingWarn} ({waitingCheck.latestSafeDate})
                </span>
              </div>
            )}

            {waitingCheck.hasUnknownWaitingPeriod && !waitingCheck.hasWaitingPeriod && (
              <p className="font-semibold text-[#92400E]">{t.shWaitingUnknown}</p>
            )}

            <label className="flex items-center gap-3 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={showHealthOnPage}
                onChange={(e) => setShowHealthOnPage(e.target.checked)}
                className="h-6 w-6 accent-[#14532D] shrink-0"
              />
              <span className="font-semibold">{t.shHealthShowTick}</span>
            </label>
          </div>
        )}

        <p className="text-[18px] text-[#4C5950] font-semibold">{t.shHealthHonestNote}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 min-h-[56px] rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer"
        >
          {t.shSaveProduct}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white hover:bg-[#F5F6F4] px-6 text-[20px] font-bold text-[#17201A] cursor-pointer"
        >
          {t.shCancel}
        </button>
      </div>
    </form>
  );
}
