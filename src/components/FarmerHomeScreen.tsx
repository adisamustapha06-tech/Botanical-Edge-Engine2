import { useMemo, useState } from 'react';
import { Plus, Sprout, Trash2, X } from 'lucide-react';
import { COMMON_CROPS, IMAGES } from '../lib/constants';
import {
  addFarmRecord,
  deleteFarmRecord,
  type FarmRecord,
  type FarmRecordStatus,
  type RecordUnit,
  type UserProfile,
} from '../lib/accountService';
import { formatMessage, type Translations } from '../lib/i18n';
import { AppPhoto } from './AppPhoto';
import { ConfirmDialog } from './ConfirmDialog';
import { GuestBanner } from './GuestBanner';

interface FarmerHomeScreenProps {
  t: Translations;
  user: UserProfile;
  records: FarmRecord[];
  onRecordsChange: (records: FarmRecord[]) => void;
  onCreateAccountFromGuest: () => void;
  onNotify: (msg: string) => void;
  defaultOpenForm?: boolean;
}

const UNIT_OPTIONS: RecordUnit[] = ['bags', 'kg', 'tonnes', 'crates', 'baskets', 'tubers'];
const STATUS_OPTIONS: FarmRecordStatus[] = ['growing', 'harvested', 'ready', 'sold'];

function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function FarmerHomeScreen({
  t,
  user,
  records,
  onRecordsChange,
  onCreateAccountFromGuest,
  onNotify,
  defaultOpenForm = false,
}: FarmerHomeScreenProps) {
  const [showForm, setShowForm] = useState(defaultOpenForm);
  const [filter, setFilter] = useState<'all' | FarmRecordStatus>('all');

  // Add record state
  const [crop, setCrop] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<RecordUnit>('bags');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [status, setStatus] = useState<FarmRecordStatus>('growing');
  const [notes, setNotes] = useState('');
  const [cropErr, setCropErr] = useState('');
  const [qtyErr, setQtyErr] = useState('');

  const [pendingDelete, setPendingDelete] = useState<FarmRecord | null>(null);

  const unitLabel = (u: RecordUnit) => {
    const map: Record<RecordUnit, string> = {
      bags: t.unitBags,
      kg: t.unitKg,
      tonnes: t.unitTonnes,
      crates: t.unitCrates,
      baskets: t.unitBaskets,
      tubers: t.unitTubers,
    };
    return map[u];
  };

  const statusLabel = (s: FarmRecordStatus) => {
    const map: Record<FarmRecordStatus, string> = {
      growing: t.statusGrowing,
      harvested: t.statusHarvested,
      ready: t.statusReady,
      sold: t.statusSold,
    };
    return map[s];
  };

  const stats = useMemo(() => {
    const totalValue = records.reduce(
      (sum, r) => sum + r.quantity * (r.expectedPrice || 0),
      0,
    );
    const readyCount = records.filter((r) => r.status === 'ready').length;
    return { count: records.length, totalValue, readyCount };
  }, [records]);

  const filteredRecords = useMemo(() => {
    if (filter === 'all') return records;
    return records.filter((r) => r.status === filter);
  }, [records, filter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;
    if (!crop.trim()) {
      setCropErr(t.errCropRequired);
      bad = true;
    } else {
      setCropErr('');
    }
    const numQty = Number(quantity);
    if (!quantity.trim() || Number.isNaN(numQty) || numQty <= 0) {
      setQtyErr(t.errQtyRequired);
      bad = true;
    } else {
      setQtyErr('');
    }
    if (bad) return;

    const item = addFarmRecord(user.id, {
      crop: crop.trim(),
      quantity: numQty,
      unit,
      expectedPrice: Math.max(0, Number(expectedPrice) || 0),
      status,
      notes: notes.trim(),
    });
    onRecordsChange([item, ...records]);
    setCrop('');
    setQuantity('');
    setExpectedPrice('');
    setNotes('');
    setStatus('growing');
    setShowForm(false);
    onNotify(t.recordSaved);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    const updated = deleteFarmRecord(user.id, pendingDelete.id);
    onRecordsChange(updated.farmRecords);
    setPendingDelete(null);
    onNotify(t.recordDeleted);
  };

  return (
    <div className="space-y-6">
      {user.isGuest && (
        <GuestBanner t={t} onCreateAccount={onCreateAccountFromGuest} />
      )}

      {/* Hero header with market photograph */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#14532D]">
              {user.isGuest ? t.guestBadge : t.roleFarmer}
              {user.state ? ` · ${user.state}` : ''}
              {user.farmer.farmLocation ? ` · ${user.farmer.farmLocation}` : ''}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#17201A]">
              {t.farmerHomeTitle}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4C5950] max-w-lg">
              {t.farmerHomeSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              {showForm ? (
                <>
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.cancel}</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.farmerAddRecord}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="md:col-span-5 relative min-h-[180px] bg-[#EEF6EC]">
          <AppPhoto
            src={IMAGES.marketProduce}
            alt={t.imgMarketProduce}
            width={900}
            height={502}
            aspectClass="h-full w-full min-h-[180px]"
            roundedClass="rounded-none"
            fallbackIcon={Sprout}
            fallbackLabel={t.farmerHomeTitle}
          />
        </div>
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border border-[#E2E7DF] p-4 sm:p-5">
          <p className="text-xs font-medium text-[#4C5950]">{t.farmerSummaryPlots}</p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#17201A] tabular-nums">
            {stats.count}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E7DF] p-4 sm:p-5">
          <p className="text-xs font-medium text-[#4C5950]">{t.farmerSummaryReady}</p>
          <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#14532D] tabular-nums">
            {stats.readyCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E7DF] p-4 sm:p-5">
          <p className="text-xs font-medium text-[#4C5950]">{t.farmerSummaryTotal}</p>
          <p className="mt-1.5 font-display text-lg sm:text-2xl font-bold text-[#17201A] tabular-nums truncate">
            {formatNaira(stats.totalValue)}
          </p>
        </div>
      </section>

      {/* Add farm record form */}
      {showForm && (
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-7 shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#17201A]">
            {t.farmerAddRecord}
          </h2>
          <form onSubmit={handleAdd} noValidate className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fr-crop" className="block text-sm font-semibold text-[#17201A]">
                {t.fieldCropName}
              </label>
              <input
                id="fr-crop"
                list="bee-crop-suggestions"
                type="text"
                value={crop}
                onChange={(e) => {
                  setCrop(e.target.value);
                  setCropErr('');
                }}
                placeholder={t.fieldCropPlaceholder}
                className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
              <datalist id="bee-crop-suggestions">
                {COMMON_CROPS.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              {cropErr && (
                <p role="alert" className="text-sm font-medium text-[#991B1B]">
                  {cropErr}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="fr-qty" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldQuantity}
                </label>
                <input
                  id="fr-qty"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(e.target.value);
                    setQtyErr('');
                  }}
                  placeholder={t.fieldQuantityPlaceholder}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3.5 text-base tabular-nums text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
                {qtyErr && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                    {qtyErr}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fr-unit" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldUnit}
                </label>
                <select
                  id="fr-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as RecordUnit)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u} value={u}>
                      {unitLabel(u)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fr-price" className="block text-sm font-semibold text-[#17201A]">
                {t.fieldExpectedPrice}{' '}
                <span className="font-normal text-[#4C5950]">({t.optional})</span>
              </label>
              <input
                id="fr-price"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={expectedPrice}
                onChange={(e) => setExpectedPrice(e.target.value)}
                placeholder={t.fieldExpectedPricePlaceholder}
                className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base tabular-nums text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fr-status" className="block text-sm font-semibold text-[#17201A]">
                {t.fieldStatus}
              </label>
              <select
                id="fr-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as FarmRecordStatus)}
                className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {statusLabel(s)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="fr-notes" className="block text-sm font-semibold text-[#17201A]">
                {t.fieldNotes}{' '}
                <span className="font-normal text-[#4C5950]">({t.optional})</span>
              </label>
              <input
                id="fr-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.fieldNotesPlaceholder}
                className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="min-h-[48px] rounded-xl bg-[#14532D] px-6 text-sm font-semibold text-white hover:bg-[#0F3F22] cursor-pointer whitespace-nowrap"
              >
                {t.save}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-5 text-sm font-semibold text-[#17201A] hover:bg-[#F5F6F4] cursor-pointer whitespace-nowrap"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Records List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#17201A]">
            {t.farmerRecordsTitle}
          </h2>
          {records.length > 0 && (
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              {(['all', ...STATUS_OPTIONS] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#14532D] text-white'
                        : 'bg-[#ECEFE9] text-[#4C5950] hover:text-[#17201A]'
                    }`}
                  >
                    {tab === 'all' ? t.filterAll : statusLabel(tab)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filteredRecords.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E2E7DF] p-6 sm:p-8 text-center space-y-4">
            <div className="mx-auto max-w-sm">
              <AppPhoto
                src={IMAGES.farmField}
                alt={t.imgFarmField}
                width={800}
                height={500}
                aspectClass="aspect-[16/10]"
                roundedClass="rounded-2xl"
                fallbackIcon={Sprout}
                fallbackLabel={t.farmerEmptyTitle}
              />
            </div>
            <h3 className="font-display text-xl font-bold text-[#17201A]">
              {t.farmerEmptyTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#4C5950] max-w-md mx-auto">
              {t.farmerEmptyBody}
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.farmerAddRecord}</span>
            </button>
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-[#E2E7DF] divide-y divide-[#ECEFE9] overflow-hidden">
            {filteredRecords.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[#FAFBF9] transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#17201A]">
                      {item.crop}
                    </h3>
                    <span aria-hidden="true" className="text-[#9CA898]">·</span>
                    <span className="text-sm font-medium text-[#14532D]">
                      {statusLabel(item.status)}
                    </span>
                  </div>
                  <p className="text-sm text-[#4C5950] tabular-nums">
                    {item.quantity} {unitLabel(item.unit)}
                    {item.expectedPrice > 0
                      ? ` · ${formatNaira(item.expectedPrice)} / ${unitLabel(item.unit)}`
                      : ''}
                  </p>
                  {item.notes && (
                    <p className="text-xs text-[#4C5950] pt-0.5">{item.notes}</p>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {item.expectedPrice > 0 && (
                    <span className="hidden sm:inline text-sm font-bold text-[#17201A] tabular-nums">
                      {formatNaira(item.quantity * item.expectedPrice)}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setPendingDelete(item)}
                    aria-label={`${t.deleteLabel} ${item.crop}`}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4C5950] hover:bg-[#FEE2E2] hover:text-[#991B1B] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={t.deleteRecordTitle}
        body={formatMessage(t.deleteRecordBody, { crop: pendingDelete?.crop ?? '' })}
        confirmLabel={t.deleteLabel}
        cancelLabel={t.cancel}
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
