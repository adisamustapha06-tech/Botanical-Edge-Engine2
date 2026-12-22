import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  FlaskConical,
  FolderKanban,
  ImageIcon,
  Lock,
  Map as MapIcon,
  Mic,
  PackageCheck,
  Pencil,
  PlusCircle,
  ScanLine,
  Search,
  ShoppingBasket,
  Sprout,
  UserCircle,
  UserPlus,
  X,
} from 'lucide-react';
import type {
  BuyerRecord,
  FarmRecord,
  UserProfile,
} from '../lib/accountService';
import type { Language } from '../lib/constants';
import {
  getGreetingText,
  type FeatureKey,
  type SavedScanPreview,
} from '../lib/homePreferences';
import { formatMessage, type Translations } from '../lib/i18n';
import { getScanUsage } from '../lib/scanUsage';
import { canAccessFeature, canView, type TeamSession } from '../lib/teamService';
import { LanguageSwitch } from './LanguageSwitch';

interface HomePageProps {
  t: Translations;
  user: UserProfile;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  farmRecords: FarmRecord[];
  buyerRecords: BuyerRecord[];
  recentScans: SavedScanPreview[];
  scanRefreshTick?: number;
  enabledShortcuts: FeatureKey[];
  showShortcutsHint: boolean;
  onDismissShortcutsHint: () => void;
  onOpenShortcuts: () => void;
  onOpenFeature: (key: FeatureKey) => void;
  onOpenSavedScan?: (scanId: string) => void;
  onOpenProfile: () => void;
  onCreateAccountFromGuest: () => void;
  teamSession?: TeamSession | null;
  onSignOutTeam?: () => void;
}

interface CardDef {
  key: FeatureKey;
  title: string;
  desc: string;
  icon: typeof Camera;
  primary?: boolean;
  isPro?: boolean;
}

export function HomePage({
  t,
  user,
  language,
  onLanguageChange,
  farmRecords,
  buyerRecords,
  recentScans,
  scanRefreshTick = 0,
  enabledShortcuts,
  showShortcutsHint,
  onDismissShortcutsHint,
  onOpenShortcuts,
  onOpenFeature,
  onOpenSavedScan,
  onOpenProfile,
  onCreateAccountFromGuest,
  teamSession = null,
  onSignOutTeam,
}: HomePageProps) {
  const [greeting, setGreeting] = useState(() => getGreetingText(t));
  const cropsTrackRef = useRef<HTMLDivElement | null>(null);

  // Refresh greeting when page opens or language changes
  useEffect(() => {
    setGreeting(getGreetingText(t));
  }, [t]);

  const isBuyer = user.role === 'buyer';
  const scanUsage = getScanUsage(user.id, user.farmer.farmsForFamily);
  // Keep scanRefreshTick referenced cleanly so React refreshes quota after real scans
  void scanRefreshTick;
  const scansLeftDisplay = t.scansLeftValue.replace(
    /150(.*?)150/,
    `${scanUsage.remaining}$1${scanUsage.limit}`,
  );
  const openBuyCount = buyerRecords.filter((r) => r.status === 'open').length;
  const ordersInProgressCount = buyerRecords.filter(
    (r) => r.status === 'negotiating',
  ).length;
  const cropsRecordedCount = farmRecords.length;

  const shortcutSet = new Set(enabledShortcuts);

  const allFarmerPrimary: CardDef[] = [
    {
      key: 'scan',
      title: t.featScanTitle,
      desc: t.featScanDesc,
      icon: Camera,
      primary: true,
    },
    {
      key: 'mix',
      title: t.featMixTitle,
      desc: t.featMixDesc,
      icon: FlaskConical,
    },
    {
      key: 'sell',
      title: t.featSellTitle,
      desc: t.featSellDesc,
      icon: ShoppingBasket,
    },
  ];
  const farmerPrimaryCards = allFarmerPrimary.filter((c) => shortcutSet.has(c.key));

  const allFarmerSecondary: CardDef[] = [
    {
      key: 'history',
      title: t.featHistoryTitle,
      desc: t.featHistoryDesc,
      icon: Clock,
    },
    {
      key: 'crop_record',
      title: t.featCropRecTitle,
      desc: t.featCropRecDesc,
      icon: Sprout,
    },
    {
      key: 'farm_records',
      title: t.featFarmRecTitle,
      desc: t.featFarmRecDesc,
      icon: FolderKanban,
    },
    {
      key: 'voice',
      title: t.featVoiceTitle,
      desc: t.featVoiceDesc,
      icon: Mic,
    },
    {
      key: 'codex',
      title: t.featCodexTitle,
      desc: t.featCodexDesc,
      icon: BookOpen,
    },
    {
      key: 'farm_map',
      title: t.featMapTitle,
      desc: t.featMapDesc,
      icon: MapIcon,
      isPro: true,
    },
  ];
  const farmerSecondaryCards = allFarmerSecondary.filter((c) => shortcutSet.has(c.key));

  const allBuyerCards: CardDef[] = [
    {
      key: 'browse_harvests',
      title: t.buyerBrowseTitle,
      desc: t.buyerBrowseDesc,
      icon: Search,
      primary: true,
    },
    {
      key: 'post_buy_request',
      title: t.buyerPostTitle,
      desc: t.buyerPostDesc,
      icon: PlusCircle,
    },
    {
      key: 'my_buy_requests',
      title: t.buyerRequestsTitle,
      desc: t.buyerRequestsDesc,
      icon: ClipboardList,
    },
    {
      key: 'my_orders',
      title: t.buyerOrdersTitle,
      desc: t.buyerOrdersDesc,
      icon: PackageCheck,
    },
    {
      key: 'profile',
      title: t.profileTitle,
      desc: t.buyerProfileDesc,
      icon: UserCircle,
    },
  ];
  const buyerCards = allBuyerCards.filter((c) => shortcutSet.has(c.key));

  const cropsList = [
    { key: 'maize', label: t.cropMaize },
    { key: 'cassava', label: t.cropCassava },
    { key: 'tomato', label: t.cropTomato },
    { key: 'pepper', label: t.cropPepper },
    { key: 'yam', label: t.cropYam },
    { key: 'rice', label: t.cropRice },
  ];

  const howSteps = [
    { num: '1', label: t.step1Label, desc: t.howStep1Desc, icon: ScanLine },
    { num: '2', label: t.step2Label, desc: t.howStep2Desc, icon: FlaskConical },
    { num: '3', label: t.step3Label, desc: t.howStep3Desc, icon: ShoppingBasket },
  ];

  const benefits = [t.whyPoint1, t.whyPoint2, t.whyPoint3];

  const scrollCrops = (dir: -1 | 1) => {
    const el = cropsTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  const handleCardPress = (key: FeatureKey) => {
    if (key === 'profile') {
      onOpenProfile();
      return;
    }
    onOpenFeature(key);
  };

  if (teamSession) {
    const roleLabel =
      teamSession.role === 'manager'
        ? t.tmRoleManager
        : teamSession.role === 'worker'
          ? t.tmRoleWorker
          : t.tmRoleViewer;

    const allowedTeamCards = [...allFarmerPrimary, ...allFarmerSecondary].filter((c) =>
      canAccessFeature(c.key, teamSession),
    );

    return (
      <div className="w-full">
        <section className="w-full bg-white border-b border-[#E2E7DF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
            <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[18px] font-bold text-[#14532D] leading-snug">
                {formatMessage(t.tmBannerSignedIn, {
                  name: teamSession.memberName,
                  role: roleLabel,
                  farm: teamSession.farmName,
                })}
              </p>
              {onSignOutTeam && (
                <button
                  type="button"
                  onClick={onSignOutTeam}
                  className="min-h-[48px] rounded-xl border-2 border-[#14532D] bg-white px-5 text-[16px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer shrink-0"
                >
                  {t.signOut}
                </button>
              )}
            </div>

            <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A]">
              {greeting}, <span className="text-[#4D7C0F]">{teamSession.memberName}</span>
            </h1>
            <p className="text-[18px] text-[#4C5950]">{t.tmMemberHomeSubtitle}</p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {allowedTeamCards.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 text-[18px] text-[#4C5950]">
              {t.tmNoAccessBody}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {allowedTeamCards.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => handleCardPress(card.key)}
                    className={`text-left rounded-3xl p-6 flex flex-col gap-3 transition-all active:scale-[0.99] cursor-pointer ${
                      card.primary
                        ? 'bg-[#14532D] text-white hover:bg-[#0F3F22] border border-[#14532D] shadow-sm'
                        : 'bg-white text-[#17201A] hover:border-[#14532D] border border-[#E2E7DF]'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        card.primary ? 'bg-white/15' : 'bg-[#F0F9E4]'
                      }`}
                    >
                      <Icon
                        className={`h-7 w-7 ${card.primary ? 'text-[#A3E635]' : 'text-[#4D7C0F]'}`}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-[22px] sm:text-[24px] font-black leading-snug">
                      {card.title}
                    </h3>
                    <p className={`text-[18px] leading-snug ${card.primary ? 'text-white/95' : 'text-[#4C5950]'}`}>
                      {card.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {canView('crops_scans', teamSession) && recentScans.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-[26px] font-black text-[#17201A]">
                {t.recentScansTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recentScans.slice(0, 3).map((scan) => (
                  <button
                    key={scan.id}
                    type="button"
                    onClick={() => (onOpenSavedScan ? onOpenSavedScan(scan.id) : onOpenFeature('history'))}
                    className="text-left rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden hover:border-[#14532D] cursor-pointer transition-colors"
                  >
                    <div className="h-32 bg-[#ECEFE9] flex items-center justify-center">
                      {scan.photoUrl ? (
                        <img src={scan.photoUrl} alt={scan.crop} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="h-8 w-8 text-[#4C5950]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="p-4 space-y-1">
                      <h3 className="font-display text-[20px] font-bold text-[#17201A]">{scan.crop}</h3>
                      <p className="text-[16px] text-[#4C5950]">{scan.problem}</p>
                      <p className="text-sm text-[#4C5950] tabular-nums">{scan.date}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        <footer className="w-full bg-white border-t border-[#E2E7DF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-[18px] font-bold text-[#17201A]">
              {t.menuLanguage}
            </span>
            <LanguageSwitch value={language} onChange={onLanguageChange} ariaLabel={t.menuLanguage} />
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* 1. GREETING: plain text on white background, no image */}
      <section className="w-full bg-white border-b border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <h1
            className="font-display text-[32px] sm:text-[40px] lg:text-[44px] font-black tracking-tight text-[#17201A] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {greeting}
            {!user.isGuest && user.fullName ? (
              <>
                , <span className="text-[#4D7C0F]">{user.fullName}</span>
              </>
            ) : null}
          </h1>
          <p className="mt-2 text-[18px] sm:text-[20px] text-[#17201A] leading-snug">
            {t.greetQuestion}
          </p>
          <p className="mt-1 text-sm font-medium text-[#4C5950]">
            {t.homeMotto}
          </p>

          {user.isGuest && (
            <div className="mt-5 rounded-2xl bg-[#FEF3E2] border border-[#F2D19A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[18px] text-[#78350F] leading-snug">
                {t.guestNote}
              </p>
              <button
                type="button"
                onClick={onCreateAccountFromGuest}
                className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.btnCreateAccount}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main stacked sections with even spacing (44-48px mobile, 80px desktop) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-11 pb-11 lg:pt-20 lg:pb-20 space-y-12 lg:space-y-20">
        {/* 2. FEATURE CHOICE */}
        <section aria-labelledby="feature-choice-heading" className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2
                id="feature-choice-heading"
                className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A] leading-tight"
              >
                {t.featureHeadingBefore}
                <span className="text-[#4D7C0F]">{t.featureHeadingHighlight}</span>
                {t.featureHeadingAfter}
              </h2>
              <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={onOpenShortcuts}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#C9D2C5] bg-white px-4 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              <Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.editShortcuts}</span>
            </button>
          </div>

          {/* First-time shortcut hint */}
          {showShortcutsHint && (
            <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] px-4 py-3.5 flex items-center justify-between gap-3">
              <p className="text-[18px] text-[#17201A] leading-snug">
                {t.shortcutsHint}
              </p>
              <button
                type="button"
                onClick={onDismissShortcutsHint}
                aria-label={t.close}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4C5950] hover:bg-white cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}

          {!isBuyer ? (
            <div className="space-y-5">
              {/* First row: three larger cards */}
              {farmerPrimaryCards.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
                  {farmerPrimaryCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.key}
                        type="button"
                        onClick={() => handleCardPress(card.key)}
                        className={`text-left rounded-3xl p-6 flex flex-col gap-3 transition-all active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
                          card.primary
                            ? 'bg-[#14532D] text-white hover:bg-[#0F3F22] border border-[#14532D] shadow-sm'
                            : 'bg-white text-[#17201A] hover:border-[#14532D] border border-[#E2E7DF]'
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                            card.primary ? 'bg-white/15' : 'bg-[#F0F9E4]'
                          }`}
                        >
                          <Icon
                            className={`h-7 w-7 ${
                              card.primary ? 'text-[#A3E635]' : 'text-[#4D7C0F]'
                            }`}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-display text-[22px] sm:text-[24px] font-black leading-snug">
                          {card.title}
                        </h3>
                        <p
                          className={`text-[18px] leading-snug ${
                            card.primary ? 'text-white/95' : 'text-[#4C5950]'
                          }`}
                        >
                          {card.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Regular cards: 2 columns on phones, 3 columns on large screens */}
              {farmerSecondaryCards.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
                  {farmerSecondaryCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.key}
                        type="button"
                        onClick={() => handleCardPress(card.key)}
                        className="text-left rounded-2xl bg-white border border-[#E2E7DF] hover:border-[#14532D] p-4 sm:p-6 flex flex-col gap-3 transition-all active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                      >
                        <div className="flex items-start justify-between gap-2 w-full">
                          <div className="w-11 h-11 rounded-xl bg-[#F0F9E4] flex items-center justify-center shrink-0">
                            <Icon
                              className="h-6 w-6 text-[#4D7C0F]"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </div>
                          {card.isPro && (
                            <span className="inline-flex items-center gap-1 text-xs font-black text-[#4D7C0F] shrink-0">
                              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.proLabel}</span>
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#17201A] leading-tight break-words">
                          {card.title}
                        </h3>
                        <p className="text-[18px] text-[#4C5950] leading-snug break-words">
                          {card.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {buyerCards.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => handleCardPress(card.key)}
                    className={`text-left rounded-3xl p-5 sm:p-6 flex flex-col gap-3 transition-all active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
                      card.primary
                        ? 'col-span-2 lg:col-span-1 bg-[#14532D] text-white hover:bg-[#0F3F22] border border-[#14532D] shadow-sm'
                        : 'bg-white text-[#17201A] hover:border-[#14532D] border border-[#E2E7DF]'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        card.primary ? 'bg-white/15' : 'bg-[#F0F9E4]'
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 ${
                          card.primary ? 'text-[#A3E635]' : 'text-[#4D7C0F]'
                        }`}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-[22px] sm:text-[24px] font-bold leading-tight break-words">
                      {card.title}
                    </h3>
                    <p
                      className={`text-[18px] leading-snug break-words ${
                        card.primary ? 'text-white/95' : 'text-[#4C5950]'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. QUICK STATUS */}
        <section aria-labelledby="quick-status-heading">
          <h2 id="quick-status-heading" className="sr-only">
            {t.quickStatusTitle}
          </h2>
          <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-7">
            {!isBuyer ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ECEFE9]">
                <div className="py-3 sm:py-0 sm:pr-6">
                  <p className="text-[18px] font-medium text-[#4C5950]">
                    {t.scansLeftLabel}
                  </p>
                  <p className="mt-1 font-display text-[26px] sm:text-[28px] font-black text-[#14532D] tabular-nums">
                    {scansLeftDisplay}
                  </p>
                  <p className="mt-0.5 text-sm text-[#4C5950]">
                    {t.scansResetNote}
                  </p>
                </div>

                <div className="py-3 sm:py-0 sm:px-6">
                  <p className="text-[18px] font-medium text-[#4C5950]">
                    {t.cropsRecordedLabel}
                  </p>
                  <p className="mt-1 font-display text-[26px] sm:text-[28px] font-black text-[#17201A] tabular-nums">
                    {cropsRecordedCount}
                  </p>
                </div>

                <div className="py-3 sm:py-0 sm:pl-6">
                  <p className="text-[18px] font-medium text-[#4C5950]">
                    {t.openBuyRequestsLabel}
                  </p>
                  <p className="mt-1 font-display text-[26px] sm:text-[28px] font-black text-[#17201A] tabular-nums">
                    {openBuyCount}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#ECEFE9]">
                <div className="py-3 sm:py-0 sm:pr-6">
                  <p className="text-[18px] font-medium text-[#4C5950]">
                    {t.openBuyRequestsLabel}
                  </p>
                  <p className="mt-1 font-display text-[26px] sm:text-[28px] font-black text-[#14532D] tabular-nums">
                    {openBuyCount}
                  </p>
                </div>

                <div className="py-3 sm:py-0 sm:pl-6">
                  <p className="text-[18px] font-medium text-[#4C5950]">
                    {t.ordersInProgressLabel}
                  </p>
                  <p className="mt-1 font-display text-[26px] sm:text-[28px] font-black text-[#17201A] tabular-nums">
                    {ordersInProgressCount}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. RECENT SCANS */}
        {!isBuyer && (
          <section aria-labelledby="recent-scans-heading" className="space-y-5">
            <h2
              id="recent-scans-heading"
              className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A]"
            >
              {t.recentScansTitle}
            </h2>

            {recentScans.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <p className="text-[18px] text-[#4C5950] leading-relaxed">
                  {t.noScansYet}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenFeature('scan')}
                  className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                >
                  <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                  <span>{t.featScanTitle}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recentScans.slice(0, 3).map((scan) => (
                  <button
                    key={scan.id}
                    type="button"
                    onClick={() =>
                      onOpenSavedScan
                        ? onOpenSavedScan(scan.id)
                        : onOpenFeature('history')
                    }
                    className="text-left rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden hover:border-[#14532D] cursor-pointer transition-colors"
                  >
                    <div className="h-32 bg-[#ECEFE9] flex items-center justify-center">
                      {scan.photoUrl ? (
                        <img
                          src={scan.photoUrl}
                          alt={scan.crop}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="h-8 w-8 text-[#4C5950]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="p-4 space-y-1">
                      <h3 className="font-display text-[22px] font-bold text-[#17201A]">
                        {scan.crop}
                      </h3>
                      <p className="text-[18px] text-[#4C5950]">{scan.problem}</p>
                      <p className="text-sm text-[#4C5950] tabular-nums">{scan.date}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 6. HOW IT WORKS */}
        <section aria-labelledby="how-it-works-home-heading" className="space-y-6">
          <h2
            id="how-it-works-home-heading"
            className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A]"
          >
            {t.howTitle}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {howSteps.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.num}
                  className="rounded-2xl bg-white border border-[#E2E7DF] p-6 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-[#A3E635] text-lg font-black shrink-0 tabular-nums">
                      {step.num}
                    </span>
                    <Icon
                      className="h-6 w-6 text-[#4D7C0F] shrink-0"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#17201A]">
                    {step.label}
                  </h3>
                  <p className="text-[18px] text-[#4C5950] leading-snug">
                    {step.desc}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 7. CROPS BEE KNOWS */}
        <section aria-labelledby="crops-know-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="crops-know-heading"
                className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A]"
              >
                {t.cropsKnowTitle}
              </h2>
              <p className="mt-1 text-[18px] text-[#4C5950]">{t.swipeHint}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCrops(-1)}
                aria-label={t.scrollLeftLabel}
                className="min-h-[48px] min-w-[48px] rounded-xl border border-[#C9D2C5] bg-white text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollCrops(1)}
                aria-label={t.scrollRightLabel}
                className="min-h-[48px] min-w-[48px] rounded-xl border border-[#C9D2C5] bg-white text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={cropsTrackRef}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          >
            {cropsList.map((crop) => (
              <div
                key={crop.key}
                className="snap-start shrink-0 w-[190px] sm:w-[220px] rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden"
              >
                <div className="h-32 bg-[#ECEFE9] border-b border-dashed border-[#C9D2C5] flex flex-col items-center justify-center gap-1.5 text-[#4C5950] px-3 text-center">
                  <ImageIcon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-xs font-medium">{t.photoPlaceholderLabel}</span>
                </div>
                <div className="p-4">
                  <p className="font-display text-[22px] font-bold text-[#17201A]">
                    {crop.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. WHY FARMERS USE IT */}
        <section
          aria-labelledby="why-farmers-home-heading"
          className="rounded-2xl bg-white border border-[#E2E7DF] px-6 py-6 lg:px-8 lg:py-7"
        >
          <h2 id="why-farmers-home-heading" className="sr-only">
            {t.whyTitle}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {benefits.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 text-[18px] font-bold text-[#17201A]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-[#A3E635] shrink-0">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 9. FOOTER: language switch + safety note */}
      <footer className="w-full bg-white border-t border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-[20px] font-bold text-[#17201A]">
              {t.menuLanguage}
            </span>
            <LanguageSwitch
              value={language}
              onChange={onLanguageChange}
              ariaLabel={t.menuLanguage}
            />
          </div>
          <p className="text-[18px] leading-relaxed text-[#4C5950]">
            {t.footerSafetyNote}
          </p>
        </div>
      </footer>
    </div>
  );
}
