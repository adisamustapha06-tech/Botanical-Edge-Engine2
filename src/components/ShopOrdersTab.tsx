import { useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Language } from '../lib/constants';
import type { Translations } from '../lib/i18n';
import {
  blockBuyer,
  formatNaira,
  formatWhatsAppUrl,
  isBuyerBlocked,
  isPhoneVisible,
  rateBuyer,
  reportBuyer,
  speakShopText,
  updateOrderStatus,
  type DeliveryOptionKey,
  type OrderStatus,
  type ShopOrder,
} from '../lib/marketplaceStore';

interface ShopOrdersTabProps {
  t: Translations;
  language: Language;
  ownerId: string;
  orders: ShopOrder[];
  onChanged: (toastMsg?: string) => void;
}

export function ShopOrdersTab({
  t,
  language,
  ownerId,
  orders,
  onChanged,
}: ShopOrdersTabProps) {
  const [counterOrderId, setCounterOrderId] = useState<string | null>(null);
  const [counterQty, setCounterQty] = useState('');
  const [counterPrice, setCounterPrice] = useState('');
  const [counterNote, setCounterNote] = useState('');

  const [ratingOrderId, setRatingOrderId] = useState<string | null>(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingNote, setRatingNote] = useState('');

  const [reportTarget, setReportTarget] = useState<{ buyerId: string; buyerName: string } | null>(
    null,
  );
  const [reportReason, setReportReason] = useState('');

  const statusMeta = (status: OrderStatus) => {
    switch (status) {
      case 'new':
        return { label: t.shStatusNew, icon: Clock, cls: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]' };
      case 'accepted':
        return { label: t.shStatusAccepted, icon: CheckCircle2, cls: 'bg-[#EEF6EC] text-[#14532D] border-[#86EFAC]' };
      case 'ready':
        return { label: t.shStatusReady, icon: PackageCheck, cls: 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]' };
      case 'delivered':
        return { label: t.shStatusDelivered, icon: Truck, cls: 'bg-[#E0F2FE] text-[#075985] border-[#7DD3FC]' };
      case 'completed':
        return { label: t.shStatusCompleted, icon: CheckCircle2, cls: 'bg-[#14532D] text-white border-[#14532D]' };
      case 'declined':
        return { label: t.shStatusDeclined, icon: XCircle, cls: 'bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]' };
      case 'cancelled':
        return { label: t.shStatusCancelled, icon: Ban, cls: 'bg-[#F3F4F6] text-[#374151] border-[#D1D5DB]' };
    }
  };

  const deliveryLabel = (choice: DeliveryOptionKey): string => {
    if (choice === 'pickup') return t.shDelPickup;
    if (choice === 'market') return t.shDelMarket;
    return t.shDelDeliver;
  };

  const handleStatus = (order: ShopOrder, next: OrderStatus) => {
    const updated = updateOrderStatus(order.id, next);
    if (updated) {
      onChanged(
        next === 'completed' && !order.isSample
          ? `${t.shOrderUpdated} ${t.shIncomeSavedNote}`
          : t.shOrderUpdated,
      );
    }
  };

  const openCounter = (order: ShopOrder) => {
    setCounterOrderId(order.id);
    setCounterQty(String(order.items[0]?.quantity ?? 1));
    setCounterPrice(String(order.items[0]?.unitPriceNaira ?? 0));
    setCounterNote('');
  };

  const submitCounter = (order: ShopOrder) => {
    const q = Math.max(1, Number(counterQty) || 1);
    const p = Math.max(1, Number(counterPrice) || 1);
    updateOrderStatus(order.id, 'new', {
      counterOffer: {
        quantity: q,
        unitPriceNaira: p,
        note: counterNote.trim(),
        offeredAt: new Date().toISOString(),
      },
    });
    setCounterOrderId(null);
    onChanged(t.shOrderUpdated);
  };

  const submitRating = (order: ShopOrder) => {
    rateBuyer(order.id, ratingStars, ratingNote);
    setRatingOrderId(null);
    setRatingNote('');
    onChanged(t.shOrderUpdated);
  };

  const submitReport = () => {
    if (!reportTarget || !reportReason.trim()) return;
    reportBuyer(ownerId, reportTarget.buyerId, reportTarget.buyerName, reportReason);
    setReportTarget(null);
    setReportReason('');
    onChanged(t.shReportedToast);
  };

  return (
    <div className="space-y-5">
      {/* Safety card before first contact */}
      <section className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-5 space-y-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-7 w-7 text-[#92400E] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-extrabold text-[#78350F]">
              {t.shSafetyTitle}
            </h3>
            <p className="text-[18px] leading-relaxed text-[#78350F]">{t.shSafetyBody}</p>
          </div>
        </div>
        {orders.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                setReportTarget({
                  buyerId: orders[0].buyerId,
                  buyerName: orders[0].buyerName,
                })
              }
              className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#D97706] bg-white px-4 text-base font-bold text-[#92400E] cursor-pointer"
            >
              <Flag className="h-5 w-5" aria-hidden="true" />
              <span>{t.shReportBuyer}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                blockBuyer(ownerId, orders[0].buyerId, orders[0].buyerName);
                onChanged(t.shBlockedToast);
              }}
              className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#991B1B] bg-white px-4 text-base font-bold text-[#991B1B] cursor-pointer"
            >
              <Ban className="h-5 w-5" aria-hidden="true" />
              <span>{t.shBlockBuyer}</span>
            </button>
          </div>
        )}
      </section>

      {/* Inline report form */}
      {reportTarget && (
        <div className="rounded-2xl border border-[#DC2626] bg-white p-5 space-y-3">
          <h4 className="font-display text-xl font-bold text-[#17201A]">
            {t.shReportBuyer}: {reportTarget.buyerName}
          </h4>
          <label className="block">
            <span className="block text-[18px] font-semibold text-[#17201A] mb-1">
              {t.shReportReasonLabel}
            </span>
            <textarea
              rows={2}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full rounded-xl border border-[#C9D2C5] p-3 text-[18px]"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={submitReport}
              className="min-h-[56px] rounded-xl bg-[#991B1B] px-5 text-[18px] font-bold text-white cursor-pointer"
            >
              {t.shReportSubmit}
            </button>
            <button
              type="button"
              onClick={() => {
                setReportTarget(null);
                setReportReason('');
              }}
              className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-5 text-[18px] font-bold text-[#17201A] cursor-pointer"
            >
              {t.shCancel}
            </button>
          </div>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE3D8] bg-white p-6 text-center text-[18px] text-[#4C5950]">
          {t.shNoOrders}
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const meta = statusMeta(order.status);
            const StatusIcon = meta.icon;
            const phoneOpen = isPhoneVisible(order.status);
            const blocked = isBuyerBlocked(ownerId, order.buyerId);
            const itemSummary = order.items
              .map((it) => `${it.quantity} × ${it.productName} (${formatNaira(it.unitPriceNaira)})`)
              .join(', ');
            const spokenText = `${order.buyerName}. ${itemSummary}. ${t.shOrderTotal}: ${formatNaira(order.totalNaira)}. ${meta.label}.`;

            return (
              <article
                key={order.id}
                className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-extrabold text-[#17201A]">
                        {order.buyerName}
                      </h3>
                      {order.isSample && (
                        <span className="rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2.5 py-0.5 text-sm font-extrabold text-[#92400E]">
                          {t.shSampleBadge}
                        </span>
                      )}
                      {blocked && (
                        <span className="rounded-md bg-[#FEF2F2] border border-[#DC2626] px-2.5 py-0.5 text-sm font-bold text-[#991B1B]">
                          {t.shBlockedBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[18px] text-[#4C5950]">{itemSummary}</p>
                    <p className="mt-1 text-[18px] text-[#17201A]">
                      <strong>{t.shDeliveryLabel}:</strong> {deliveryLabel(order.deliveryChoice)}
                    </p>
                    <p className="mt-1 text-[20px] font-extrabold text-[#14532D]">
                      {t.shOrderTotal}: {formatNaira(order.totalNaira)}
                    </p>
                    {order.notes && (
                      <p className="mt-1 text-[18px] text-[#4C5950]">{order.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-base font-bold ${meta.cls}`}
                    >
                      <StatusIcon className="h-5 w-5" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => speakShopText(spokenText, language)}
                      aria-label={`${t.shListen} ${order.buyerName}`}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] px-3 text-base font-bold text-[#14532D] cursor-pointer"
                    >
                      <Volume2 className="h-5 w-5" aria-hidden="true" />
                      <span>{t.shListen}</span>
                    </button>
                  </div>
                </div>

                {/* Contact privacy gate */}
                {phoneOpen ? (
                  <div className="rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[18px] font-bold text-[#14532D]">
                      {order.buyerPhone}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${order.buyerPhone}`}
                        className="min-h-[48px] inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-4 text-base font-bold text-white"
                      >
                        <Phone className="h-5 w-5" aria-hidden="true" />
                        <span>{t.shCallBuyer}</span>
                      </a>
                      <a
                        href={formatWhatsAppUrl(
                          order.buyerPhone,
                          `Hello ${order.buyerName}, regarding your BEE order (${itemSummary}).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#14532D] bg-white px-4 text-base font-bold text-[#14532D]"
                      >
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        <span>{t.shWhatsAppBuyer}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-3.5 flex items-center gap-2 text-[18px] text-[#4C5950]">
                    <Lock className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{t.shPhoneHidden}</span>
                  </div>
                )}

                {order.counterOffer && (
                  <div className="rounded-xl border border-[#D97706] bg-[#FFFBEB] p-3.5 text-[18px] text-[#92400E]">
                    <strong>{t.shCounterOffer}:</strong> {order.counterOffer.quantity} ×{' '}
                    {formatNaira(order.counterOffer.unitPriceNaira)}
                    {order.counterOffer.note ? ` — ${order.counterOffer.note}` : ''}
                  </div>
                )}

                {/* Status actions */}
                {order.status === 'new' && (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStatus(order, 'accepted')}
                      className="min-h-[56px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                    >
                      {t.shAccept}
                    </button>
                    <button
                      type="button"
                      onClick={() => openCounter(order)}
                      className="min-h-[56px] rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
                    >
                      {t.shCounterOffer}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatus(order, 'declined')}
                      className="min-h-[56px] rounded-xl border border-[#DC2626] bg-white px-5 text-[18px] font-bold text-[#991B1B] cursor-pointer"
                    >
                      {t.shDecline}
                    </button>
                  </div>
                )}

                {counterOrderId === order.id && (
                  <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-base font-bold text-[#17201A] mb-1">
                          {t.shCounterQty}
                        </span>
                        <input
                          type="number"
                          min="1"
                          value={counterQty}
                          onChange={(e) => setCounterQty(e.target.value)}
                          className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-base font-bold text-[#17201A] mb-1">
                          {t.shCounterPrice}
                        </span>
                        <input
                          type="number"
                          min="1"
                          value={counterPrice}
                          onChange={(e) => setCounterPrice(e.target.value)}
                          className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="block text-base font-bold text-[#17201A] mb-1">
                        {t.shCounterNote}
                      </span>
                      <input
                        type="text"
                        value={counterNote}
                        onChange={(e) => setCounterNote(e.target.value)}
                        className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px]"
                      />
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => submitCounter(order)}
                        className="min-h-[52px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                      >
                        {t.shCounterSave}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCounterOrderId(null)}
                        className="min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] cursor-pointer"
                      >
                        {t.shCancel}
                      </button>
                    </div>
                  </div>
                )}

                {order.status === 'accepted' && (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStatus(order, 'ready')}
                      className="min-h-[56px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                    >
                      {t.shMarkReady}
                    </button>
                  </div>
                )}

                {order.status === 'ready' && (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStatus(order, 'delivered')}
                      className="min-h-[56px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                    >
                      {t.shMarkDelivered}
                    </button>
                  </div>
                )}

                {order.status === 'delivered' && (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStatus(order, 'completed')}
                      className="min-h-[56px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                    >
                      {t.shMarkCompleted}
                    </button>
                  </div>
                )}

                {/* Rate buyer after completion */}
                {order.status === 'completed' && (
                  <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 space-y-2">
                    {order.farmRecordMoneyId && (
                      <p className="text-[18px] font-bold text-[#14532D]">
                        {t.shIncomeSavedNote}
                      </p>
                    )}
                    {order.buyerRating ? (
                      <div className="text-[18px] text-[#17201A]">
                        <strong>{t.shRatedLabel}:</strong> {order.buyerRating.stars}/5 ★
                        {order.buyerRating.note ? ` — ${order.buyerRating.note}` : ''}
                      </div>
                    ) : ratingOrderId === order.id ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button
                              key={s}
                              type="button"
                              aria-label={`${s} star`}
                              onClick={() => setRatingStars(s)}
                              className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#DCE3D8] bg-white cursor-pointer"
                            >
                              <Star
                                className={`h-7 w-7 ${
                                  s <= ratingStars
                                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                                    : 'text-[#9CA3AF]'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                        <input
                          type="text"
                          value={ratingNote}
                          onChange={(e) => setRatingNote(e.target.value)}
                          placeholder={t.shRateNotePlaceholder}
                          className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px]"
                        />
                        <button
                          type="button"
                          onClick={() => submitRating(order)}
                          className="min-h-[52px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                        >
                          {t.shRateSave}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setRatingOrderId(order.id);
                          setRatingStars(5);
                        }}
                        className="min-h-[52px] inline-flex items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
                      >
                        <Star className="h-5 w-5" aria-hidden="true" />
                        <span>{t.shRateBuyerTitle}</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Per-order report & block */}
                <div className="flex flex-wrap gap-3 pt-1 border-t border-[#ECEFE9]">
                  <button
                    type="button"
                    onClick={() =>
                      setReportTarget({ buyerId: order.buyerId, buyerName: order.buyerName })
                    }
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-base font-bold text-[#92400E] cursor-pointer"
                  >
                    <Flag className="h-4 w-4" aria-hidden="true" />
                    <span>{t.shReportBuyer}</span>
                  </button>
                  {!blocked && (
                    <button
                      type="button"
                      onClick={() => {
                        blockBuyer(ownerId, order.buyerId, order.buyerName);
                        onChanged(t.shBlockedToast);
                      }}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-base font-bold text-[#991B1B] cursor-pointer"
                    >
                      <Ban className="h-4 w-4" aria-hidden="true" />
                      <span>{t.shBlockBuyer}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
