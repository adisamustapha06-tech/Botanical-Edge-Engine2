import { useState } from 'react';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';
import type { AccountRole } from '../lib/constants';
import {
  BUYER_FEATURE_KEYS,
  FARMER_FEATURE_KEYS,
  type FeatureKey,
} from '../lib/homePreferences';
import type { Translations } from '../lib/i18n';

interface ShortcutsScreenProps {
  t: Translations;
  role: AccountRole;
  selectedKeys: FeatureKey[];
  onSave: (keys: FeatureKey[]) => void;
  onCancel: () => void;
}

function getFeatureTitle(t: Translations, key: FeatureKey): string {
  switch (key) {
    case 'scan':
      return t.featScanTitle;
    case 'mix':
      return t.featMixTitle;
    case 'sell':
      return t.featSellTitle;
    case 'history':
      return t.featHistoryTitle;
    case 'crop_record':
      return t.featCropRecTitle;
    case 'farm_records':
      return t.featFarmRecTitle;
    case 'voice':
      return t.featVoiceTitle;
    case 'codex':
      return t.featCodexTitle;
    case 'farm_map':
      return t.featMapTitle;
    case 'browse_harvests':
      return t.buyerBrowseTitle;
    case 'post_buy_request':
      return t.buyerPostTitle;
    case 'my_buy_requests':
      return t.buyerRequestsTitle;
    case 'my_orders':
      return t.buyerOrdersTitle;
    case 'profile':
      return t.profileTitle;
  }
}

export function ShortcutsScreen({
  t,
  role,
  selectedKeys,
  onSave,
  onCancel,
}: ShortcutsScreenProps) {
  const allKeys = role === 'buyer' ? BUYER_FEATURE_KEYS : FARMER_FEATURE_KEYS;
  const [checked, setChecked] = useState<FeatureKey[]>(selectedKeys);

  const toggle = (key: FeatureKey) => {
    setChecked((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const handleSave = () => {
    onSave(checked);
  };

  return (
    <section className="max-w-2xl mx-auto py-4 sm:py-8 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl px-3 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>

        <button
          type="button"
          onClick={() => setChecked([...allKeys])}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#C9D2C5] bg-white px-4 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.shortcutsReset}</span>
        </button>
      </div>

      <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A]">
            {t.shortcutsTitle}
          </h1>
          <p className="mt-2 text-[18px] leading-relaxed text-[#4C5950]">
            {t.shortcutsSubtitle}
          </p>
        </div>

        <ul className="divide-y divide-[#ECEFE9]">
          {allKeys.map((key) => {
            const isChecked = checked.includes(key);
            return (
              <li key={key}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggle(key)}
                  className="w-full min-h-[60px] py-3 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAFBF9] rounded-xl px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                >
                  <span className="text-[20px] font-bold text-[#17201A]">
                    {getFeatureTitle(t, key)}
                  </span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 shrink-0 transition-colors ${
                      isChecked
                        ? 'bg-[#14532D] border-[#14532D] text-[#A3E635]'
                        : 'bg-white border-[#9CA898]'
                    }`}
                  >
                    {isChecked && <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
          >
            {t.save}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[56px] rounded-2xl border border-[#C9D2C5] bg-white px-6 text-[20px] font-bold text-[#17201A] hover:bg-[#F5F6F4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            {t.cancel}
          </button>
        </div>
      </div>
    </section>
  );
}
