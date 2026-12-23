import { useCallback, useEffect, useState } from 'react';
import {
  Camera,
  FolderKanban,
  Home,
  Menu,
  MoreHorizontal,
  RefreshCw,
  ShoppingBasket,
  WifiOff,
} from 'lucide-react';
import {
  continueAsGuest,
  deleteAccountAndData,
  findAccountProfileById,
  getCurrentUser,
  getSavedLanguage,
  getUserRecords,
  saveLanguagePreference,
  signOut,
  switchAccountRole,
  updateProfile,
  type BuyerRecord,
  type FarmRecord,
  type UserProfile,
} from './lib/accountService';
import type { Language } from './lib/constants';
import {
  applyTextSizeToDocument,
  dismissShortcutsHint,
  getRecentScans,
  getSavedShortcuts,
  getSavedTextSize,
  hasSeenShortcutsHint,
  saveShortcuts,
  saveTextSize,
  type FeatureKey,
  type TextSize,
} from './lib/homePreferences';
import { getTranslations } from './lib/i18n';
import {
  getScanPhotoFromDb,
  getStoredScanById,
  storedScanToResult,
  type StoredScanRecord,
} from './lib/scanStorage';
import { AskVoiceScreen } from './components/AskVoiceScreen';
import { BrandMark } from './components/BrandMark';
import { ComingSoonScreen } from './components/ComingSoonScreen';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CreateAccountScreen } from './components/CreateAccountScreen';
import { CropCodexScreen } from './components/CropCodexScreen';
import { CropRecordScreen } from './components/CropRecordScreen';
import { CODEX_CROPS, type CodexCrop } from './lib/codex';
import type { CropOption } from './lib/scanConfig';
import { FarmMapScreen } from './components/FarmMapScreen';
import { FarmRecordsScreen } from './components/FarmRecordsScreen';
import { FullScreenMenu } from './components/FullScreenMenu';
import { HomePage } from './components/HomePage';
import { MixQuantityScreen } from './components/MixQuantityScreen';
import { MyShopScreen } from './components/MyShopScreen';
import {
  applyHighContrastToDocument,
  applyReduceMotionToDocument,
  getSavedHighContrast,
  getSavedReduceMotion,
  saveHighContrast,
  saveReduceMotion,
} from './lib/appSettings';
import {
  applyPendingServiceWorkerUpdate,
  useOnlineStatus,
  useServiceWorkerUpdate,
} from './lib/pwa';
import { NoAccessScreen } from './components/NoAccessScreen';
import { PrivacyScreen } from './components/PrivacyScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { ScanCropScreen } from './components/ScanCropScreen';
import { ScanHistoryScreen } from './components/ScanHistoryScreen';
import { ScanResultScreen, type AttachedScanPayload } from './components/ScanResultScreen';
import { ShortcutsScreen } from './components/ShortcutsScreen';
import { SignInScreen } from './components/SignInScreen';
import { TeamAccessScreen } from './components/TeamAccessScreen';
import { TeamSignInScreen } from './components/TeamSignInScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import type { HarvestHandoverPayload } from './lib/cropRecordConfig';
import {
  canAccessFeature,
  canAdd,
  canViewAnyFarmRecordsSection,
  getActiveTeamSession,
  getTeamActor,
  signOutTeamMember,
  type TeamSession,
} from './lib/teamService';

type AuthView = 'welcome' | 'create' | 'signin' | 'team_signin';
type AppScreen = 'home' | 'scan' | 'saved_scan' | 'history' | 'crop_record' | 'farm_records' | 'farm_map' | 'team_access' | 'mix' | 'voice' | 'codex' | 'sell' | 'profile' | 'privacy' | 'shortcuts' | 'coming_soon' | 'no_access';

export default function App() {
  const [teamSession, setTeamSession] = useState<TeamSession | null>(() => getActiveTeamSession());
  const [user, setUser] = useState<UserProfile | null>(() => {
    const activeTeam = getActiveTeamSession();
    if (activeTeam) {
      return findAccountProfileById(activeTeam.ownerId) ?? getCurrentUser();
    }
    return getCurrentUser();
  });
  const [language, setLanguage] = useState<Language>(() => {
    const active = getCurrentUser();
    return active?.language ?? getSavedLanguage();
  });
  const [textSize, setTextSize] = useState<TextSize>(() => getSavedTextSize());
  const [highContrast, setHighContrast] = useState<boolean>(() => getSavedHighContrast());
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => getSavedReduceMotion());
  const isOnline = useOnlineStatus();
  const updateAvailable = useServiceWorkerUpdate();
  const [authView, setAuthView] = useState<AuthView>('welcome');
  const [activeScreen, setActiveScreen] = useState<AppScreen>('home');
  const [activeFeature, setActiveFeature] = useState<FeatureKey>('scan');
  const [showProPlaceholder, setShowProPlaceholder] = useState(false);
  const [attachedScan, setAttachedScan] = useState<AttachedScanPayload | null>(null);
  const [attachedHarvest, setAttachedHarvest] = useState<HarvestHandoverPayload | null>(null);
  const [selectedScanRecord, setSelectedScanRecord] = useState<StoredScanRecord | null>(null);
  const [selectedScanPhotoUrl, setSelectedScanPhotoUrl] = useState('');
  const [scanRefreshTick, setScanRefreshTick] = useState(0);
  const [codexInitialEntryId, setCodexInitialEntryId] = useState<string | null>(null);
  const [codexInitialCrop, setCodexInitialCrop] = useState<CodexCrop | null>(null);
  const [scanInitialCrop, setScanInitialCrop] = useState<CropOption | undefined>(undefined);
  const [voiceInitialQuestion, setVoiceInitialQuestion] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);

  const [farmRecords, setFarmRecords] = useState<FarmRecord[]>(() => {
    const active = getCurrentUser();
    return active ? getUserRecords(active.id).farmRecords : [];
  });
  const [buyerRecords, setBuyerRecords] = useState<BuyerRecord[]>(() => {
    const active = getCurrentUser();
    return active ? getUserRecords(active.id).buyerRecords : [];
  });
  const [enabledShortcuts, setEnabledShortcuts] = useState<FeatureKey[]>(() => {
    const active = getCurrentUser();
    return active ? getSavedShortcuts(active.id, active.role) : [];
  });
  const [showShortcutsHint, setShowShortcutsHint] = useState<boolean>(
    () => !hasSeenShortcutsHint(),
  );

  const [toast, setToast] = useState<string | null>(null);
  const [createFromGuest, setCreateFromGuest] = useState(false);

  const t = getTranslations(language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    applyTextSizeToDocument(textSize);
  }, [textSize]);

  useEffect(() => {
    applyHighContrastToDocument(highContrast);
  }, [highContrast]);

  useEffect(() => {
    applyReduceMotionToDocument(reduceMotion);
  }, [reduceMotion]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const syncUserState = (nextUser: UserProfile) => {
    const loaded = getUserRecords(nextUser.id);
    setFarmRecords(loaded.farmRecords);
    setBuyerRecords(loaded.buyerRecords);
    setEnabledShortcuts(getSavedShortcuts(nextUser.id, nextUser.role));
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    saveLanguagePreference(nextLang);
    if (user) {
      const updated = updateProfile(user.id, { language: nextLang });
      if (updated.ok) {
        setUser(updated.data);
      }
    }
  };

  const handleTextSizeChange = (size: TextSize) => {
    setTextSize(size);
    saveTextSize(size);
    applyTextSizeToDocument(size);
  };

  const handleHighContrastChange = (enabled: boolean) => {
    setHighContrast(enabled);
    saveHighContrast(enabled);
    applyHighContrastToDocument(enabled);
  };

  const handleReduceMotionChange = (enabled: boolean) => {
    setReduceMotion(enabled);
    saveReduceMotion(enabled);
    applyReduceMotionToDocument(enabled);
  };

  const handleAccountCreated = (newUser: UserProfile, movedGuestCount: number) => {
    signOutTeamMember();
    setTeamSession(null);
    setUser(newUser);
    setLanguage(newUser.language);
    setCreateFromGuest(false);
    syncUserState(newUser);
    setActiveScreen('home');
    setAuthView('welcome');
    showToast(
      movedGuestCount > 0
        ? `${t.accountCreatedToast} ${t.guestMovedNote}`
        : t.accountCreatedToast,
    );
  };

  const handleSignedIn = (signedInUser: UserProfile) => {
    signOutTeamMember();
    setTeamSession(null);
    setUser(signedInUser);
    setLanguage(signedInUser.language);
    setCreateFromGuest(false);
    syncUserState(signedInUser);
    setActiveScreen('home');
    setAuthView('welcome');
  };

  const handleTeamSignedIn = (session: TeamSession) => {
    setTeamSession(session);
    const ownerProfile = findAccountProfileById(session.ownerId);
    if (ownerProfile) {
      setUser(ownerProfile);
      syncUserState(ownerProfile);
    }
    setActiveScreen('home');
    setAuthView('welcome');
  };

  const handleContinueGuest = () => {
    signOutTeamMember();
    setTeamSession(null);
    const guest = continueAsGuest(language, 'farmer');
    setUser(guest);
    setCreateFromGuest(false);
    syncUserState(guest);
    setActiveScreen('home');
  };

  const handleCreateAccountFromGuest = () => {
    setCreateFromGuest(true);
    setAuthView('create');
  };

  const handleSwitchRole = () => {
    if (!user) return;
    const nextRole = user.role === 'farmer' ? 'buyer' : 'farmer';
    const res = switchAccountRole(user.id, nextRole);
    if (res.ok) {
      setUser(res.data);
      setEnabledShortcuts(getSavedShortcuts(res.data.id, res.data.role));
      setActiveScreen('home');
      showToast(nextRole === 'farmer' ? t.switchRoleSuccessFarmer : t.switchRoleSuccessBuyer);
    }
  };

  const handleSignOut = () => {
    if (teamSession) {
      signOutTeamMember();
      setTeamSession(null);
      setUser(getCurrentUser());
    } else {
      signOut();
      setUser(null);
    }
    setFarmRecords([]);
    setBuyerRecords([]);
    setEnabledShortcuts([]);
    setCreateFromGuest(false);
    setMenuOpen(false);
    setConfirmSignOutOpen(false);
    setActiveScreen('home');
    setAuthView('welcome');
  };

  const handleDeleteAccount = () => {
    if (!user) return;
    deleteAccountAndData(user.id);
    setUser(null);
    setFarmRecords([]);
    setBuyerRecords([]);
    setEnabledShortcuts([]);
    setCreateFromGuest(false);
    setMenuOpen(false);
    setActiveScreen('home');
    setAuthView('welcome');
  };

  const handleDataImported = () => {
    if (!user) return;
    const loaded = getUserRecords(user.id);
    setFarmRecords(loaded.farmRecords);
    setBuyerRecords(loaded.buyerRecords);
  };

  const handleOpenFeature = (key: FeatureKey) => {
    setShowProPlaceholder(false);
    setAttachedScan(null);
    setAttachedHarvest(null);
    if (teamSession && !canAccessFeature(key, teamSession)) {
      setActiveFeature(key);
      setActiveScreen('no_access');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'profile') {
      setActiveScreen('profile');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'scan') {
      setActiveFeature('scan');
      setActiveScreen('scan');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'mix') {
      setActiveFeature('mix');
      setActiveScreen('mix');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'history') {
      setActiveFeature('history');
      setActiveScreen('history');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'crop_record') {
      setActiveFeature('crop_record');
      setActiveScreen('crop_record');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'farm_records') {
      setActiveFeature('farm_records');
      setActiveScreen('farm_records');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'voice') {
      setVoiceInitialQuestion('');
      setActiveFeature('voice');
      setActiveScreen('voice');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'codex') {
      setCodexInitialEntryId(null);
      setCodexInitialCrop(null);
      setActiveFeature('codex');
      setActiveScreen('codex');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'sell') {
      setActiveFeature('sell');
      setActiveScreen('sell');
      window.scrollTo({ top: 0 });
      return;
    }
    if (key === 'farm_map') {
      setActiveFeature('farm_map');
      setActiveScreen('farm_map');
      window.scrollTo({ top: 0 });
      return;
    }
    setActiveFeature(key);
    setActiveScreen('coming_soon');
    window.scrollTo({ top: 0 });
  };

  const handleOpenMixWithResult = (payload: AttachedScanPayload) => {
    setShowProPlaceholder(false);
    setAttachedHarvest(null);
    setAttachedScan(payload);
    setActiveFeature('mix');
    setActiveScreen('mix');
    window.scrollTo({ top: 0 });
  };

  const handleOpenCropRecordWithResult = (payload: AttachedScanPayload) => {
    setShowProPlaceholder(false);
    setAttachedHarvest(null);
    setAttachedScan(payload);
    setActiveFeature('crop_record');
    setActiveScreen('crop_record');
    window.scrollTo({ top: 0 });
  };

  const handleOpenCodexEntry = (entryId: string) => {
    setShowProPlaceholder(false);
    setCodexInitialCrop(null);
    setCodexInitialEntryId(entryId);
    setActiveFeature('codex');
    setActiveScreen('codex');
    window.scrollTo({ top: 0 });
  };

  const handleOpenCodexForCrop = (cropText: string) => {
    setShowProPlaceholder(false);
    const norm = cropText.trim().toLowerCase();
    const matched = CODEX_CROPS.find((c) => norm.includes(c)) ?? null;
    setCodexInitialEntryId(null);
    setCodexInitialCrop(matched);
    setActiveFeature('codex');
    setActiveScreen('codex');
    window.scrollTo({ top: 0 });
  };

  const handleSellHarvest = (payload: HarvestHandoverPayload) => {
    setShowProPlaceholder(false);
    setAttachedScan(null);
    if (teamSession && !canAccessFeature('sell', teamSession)) {
      setActiveFeature('sell');
      setActiveScreen('no_access');
      window.scrollTo({ top: 0 });
      return;
    }
    setAttachedHarvest(payload);
    setActiveFeature('sell');
    setActiveScreen('sell');
    window.scrollTo({ top: 0 });
  };

  const handleOpenSavedScan = async (scanId: string) => {
    if (!user) return;
    const ownerId = teamSession ? teamSession.ownerId : user.id;
    const record = getStoredScanById(ownerId, scanId);
    if (!record) {
      handleOpenFeature('history');
      return;
    }
    setSelectedScanRecord(record);
    setSelectedScanPhotoUrl(record.photoUrl || '');
    setActiveScreen('saved_scan');
    window.scrollTo({ top: 0 });
    const fullPhoto = await getScanPhotoFromDb(scanId);
    if (fullPhoto) {
      setSelectedScanPhotoUrl(fullPhoto);
    }
  };

  const handleOpenProPlaceholder = () => {
    setAttachedScan(null);
    setAttachedHarvest(null);
    setShowProPlaceholder(true);
    setActiveScreen('coming_soon');
    window.scrollTo({ top: 0 });
  };

  const handleGoHome = () => {
    setShowProPlaceholder(false);
    setAttachedScan(null);
    setAttachedHarvest(null);
    setActiveScreen('home');
    window.scrollTo({ top: 0 });
  };

  const handleSaveShortcuts = (keys: FeatureKey[]) => {
    if (!user) return;
    saveShortcuts(user.id, user.role, keys);
    setEnabledShortcuts(keys);
    setShowShortcutsHint(false);
    setActiveScreen('home');
    showToast(t.shortcutsSaved);
    window.scrollTo({ top: 0 });
  };

  const handleDismissHint = () => {
    dismissShortcutsHint();
    setShowShortcutsHint(false);
  };

  const getFeatureTitle = (key: FeatureKey): string => {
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
  };

  // Unauthenticated screens (or guest upgrading via Create Account screen)
  if (!user || (createFromGuest && authView === 'create')) {
    if (authView === 'create') {
      return (
        <CreateAccountScreen
          t={t}
          language={language}
          initialRole={user?.role ?? 'farmer'}
          onLanguageChange={handleLanguageChange}
          onBack={() => {
            if (createFromGuest && user) {
              setCreateFromGuest(false);
            } else {
              setAuthView('welcome');
            }
          }}
          onSuccess={handleAccountCreated}
          onGoSignIn={() => {
            setCreateFromGuest(false);
            setUser(null);
            setAuthView('signin');
          }}
        />
      );
    }

    if (authView === 'signin') {
      return (
        <SignInScreen
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
          onBack={() => setAuthView('welcome')}
          onSuccess={handleSignedIn}
          onGoCreateAccount={() => setAuthView('create')}
        />
      );
    }

    if (authView === 'team_signin') {
      return (
        <TeamSignInScreen
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
          onBack={() => setAuthView('welcome')}
          onSuccess={handleTeamSignedIn}
        />
      );
    }

    return (
      <WelcomeScreen
        t={t}
        language={language}
        onLanguageChange={handleLanguageChange}
        onCreateAccount={() => setAuthView('create')}
        onSignIn={() => setAuthView('signin')}
        onContinueGuest={handleContinueGuest}
        onTeamSignIn={() => setAuthView('team_signin')}
      />
    );
  }

  const effectiveOwnerId = teamSession ? teamSession.ownerId : user.id;
  const currentActor = getTeamActor(user, teamSession);

  const bottomTabs = [
    {
      id: 'home',
      label: t.navHome,
      icon: Home,
      onClick: handleGoHome,
      visible: true,
    },
    {
      id: 'scan',
      label: t.navScan,
      icon: Camera,
      onClick: () => handleOpenFeature('scan'),
      visible: !teamSession || canAdd('crops_scans', teamSession),
    },
    {
      id: 'records',
      label: t.navRecords,
      icon: FolderKanban,
      onClick: () => handleOpenFeature('farm_records'),
      visible: !teamSession || canViewAnyFarmRecordsSection(teamSession),
    },
    {
      id: 'sell',
      label: t.navSell,
      icon: ShoppingBasket,
      onClick: () => handleOpenFeature('sell'),
      visible: !teamSession,
    },
    {
      id: 'more',
      label: t.navMore,
      icon: MoreHorizontal,
      onClick: () => setMenuOpen(true),
      visible: true,
    },
  ].filter((item) => item.visible);

  const bottomGridClass =
    bottomTabs.length === 5
      ? 'grid-cols-5'
      : bottomTabs.length === 4
        ? 'grid-cols-4'
        : bottomTabs.length === 3
          ? 'grid-cols-3'
          : 'grid-cols-2';

  // Determine active bottom bar tab
  const activeBottomTab = menuOpen
    ? 'more'
    : activeScreen === 'home'
      ? 'home'
      : activeScreen === 'scan' || activeScreen === 'saved_scan'
        ? 'scan'
        : activeScreen === 'crop_record' ||
            activeScreen === 'farm_records' ||
            (activeScreen === 'coming_soon' && !showProPlaceholder && activeFeature === 'farm_records')
          ? 'records'
          : activeScreen === 'sell' ||
              (activeScreen === 'coming_soon' && !showProPlaceholder && activeFeature === 'sell')
            ? 'sell'
            : 'more';

  return (
    <div className="min-h-screen bg-[#F5F6F4] flex flex-col">
      {/* Fixed top header: BEE logo + Botanical Edge Engine on left, hamburger menu on right */}
      <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-white border-b border-[#E2E7DF]">
        <div className="h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleGoHome}
            className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-xl py-1"
            aria-label={t.navHome}
          >
            <BrandMark size="sm" subtitle={t.brandSubtitle} />
          </button>

          <div className="flex items-center gap-2">
            {teamSession && (
              <button
                type="button"
                onClick={handleSignOut}
                className="min-h-[44px] rounded-xl border border-[#14532D] bg-white px-3.5 text-sm font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap"
              >
                {t.signOut}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.openMenuLabel}
              aria-expanded={menuOpen}
              className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content with space for fixed top header (64px) and fixed bottom bar (72px + safe room) */}
      <main className="flex-1 w-full pt-16 pb-[84px]">
        {(!isOnline || updateAvailable) && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 space-y-2">
            {!isOnline && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] px-4 py-3 flex items-start gap-2.5 text-base font-bold text-[#78350F]"
              >
                <WifiOff className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.prOfflineNotice}</span>
              </div>
            )}
            {updateAvailable && (
              <div className="rounded-xl border-2 border-[#14532D] bg-[#ECFCCB] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-bold text-[#14532D] inline-flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.prUpdateAvailable}</span>
                </span>
                <button
                  type="button"
                  onClick={applyPendingServiceWorkerUpdate}
                  className="min-h-[44px] rounded-xl bg-[#14532D] px-4 text-base font-bold text-white cursor-pointer"
                >
                  {t.prRefreshBtn}
                </button>
              </div>
            )}
          </div>
        )}
        {activeScreen === 'home' && (
          <HomePage
            t={t}
            user={user}
            language={language}
            onLanguageChange={handleLanguageChange}
            farmRecords={farmRecords}
            buyerRecords={buyerRecords}
            recentScans={getRecentScans(effectiveOwnerId)}
            scanRefreshTick={scanRefreshTick}
            enabledShortcuts={enabledShortcuts}
            showShortcutsHint={showShortcutsHint}
            onDismissShortcutsHint={handleDismissHint}
            onOpenShortcuts={() => {
              setActiveScreen('shortcuts');
              window.scrollTo({ top: 0 });
            }}
            onOpenFeature={handleOpenFeature}
            onOpenSavedScan={(id) => void handleOpenSavedScan(id)}
            onOpenProfile={() => {
              if (teamSession) {
                setActiveScreen('no_access');
                return;
              }
              setActiveScreen('profile');
              window.scrollTo({ top: 0 });
            }}
            onCreateAccountFromGuest={handleCreateAccountFromGuest}
            teamSession={teamSession}
            onSignOutTeam={handleSignOut}
          />
        )}

        {activeScreen === 'scan' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <ScanCropScreen
              t={t}
              language={language}
              user={user}
              storageUserId={effectiveOwnerId}
              hideQuota={Boolean(teamSession)}
              initialCrop={scanInitialCrop}
              onBackToHome={handleGoHome}
              onOpenProPlaceholder={handleOpenProPlaceholder}
              onOpenMixWithResult={handleOpenMixWithResult}
              onOpenCropRecordWithResult={handleOpenCropRecordWithResult}
              onOpenCodexEntry={handleOpenCodexEntry}
              onRealScanSaved={() => setScanRefreshTick((n) => n + 1)}
            />
          </div>
        )}

        {activeScreen === 'saved_scan' && selectedScanRecord && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <ScanResultScreen
              t={t}
              language={language}
              userId={effectiveOwnerId}
              scanId={selectedScanRecord.id}
              photoUrl={selectedScanPhotoUrl || selectedScanRecord.photoUrl || ''}
              sector={selectedScanRecord.sector || 'SEC-A1'}
              date={selectedScanRecord.date}
              result={storedScanToResult(selectedScanRecord)}
              isDemo={selectedScanRecord.isDemo}
              initialTreated={selectedScanRecord.treated}
              initialRescan={selectedScanRecord.rescan}
              initialFeedback={selectedScanRecord.feedback}
              initialRecoveryOutcome={selectedScanRecord.recoveryOutcome}
              linkedFromScanId={selectedScanRecord.linkedFromScanId}
              onScanAnother={() => handleOpenFeature('scan')}
              onBackToHome={handleGoHome}
              onOpenMixWithResult={handleOpenMixWithResult}
              onOpenCropRecordWithResult={handleOpenCropRecordWithResult}
              onOpenCodexEntry={handleOpenCodexEntry}
              onRecordUpdated={() => {
                setScanRefreshTick((n) => n + 1);
                const refreshed = getStoredScanById(effectiveOwnerId, selectedScanRecord.id);
                if (refreshed) setSelectedScanRecord(refreshed);
              }}
            />
          </div>
        )}

        {activeScreen === 'history' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <ScanHistoryScreen
              t={t}
              userId={effectiveOwnerId}
              isOwner={!teamSession}
              refreshTick={scanRefreshTick}
              onBackToHome={handleGoHome}
              onOpenScan={() => handleOpenFeature('scan')}
              onOpenSavedScan={(id) => void handleOpenSavedScan(id)}
              onRescanLinked={() => handleOpenFeature('scan')}
              onDataChanged={() => setScanRefreshTick((n) => n + 1)}
            />
          </div>
        )}

        {activeScreen === 'mix' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <MixQuantityScreen
              t={t}
              language={language}
              userId={effectiveOwnerId}
              activeScan={attachedScan}
              onBackToHome={handleGoHome}
              onOpenScan={() => handleOpenFeature('scan')}
              onOpenCodex={() => handleOpenFeature('codex')}
              onSaved={() => setScanRefreshTick((n) => n + 1)}
            />
          </div>
        )}

        {activeScreen === 'voice' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <AskVoiceScreen
              t={t}
              language={language}
              userId={effectiveOwnerId}
              activeScanId={attachedScan?.scanId ?? selectedScanRecord?.id}
              initialQuestion={voiceInitialQuestion}
              onBackToHome={handleGoHome}
              onNotify={showToast}
            />
          </div>
        )}

        {activeScreen === 'codex' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <CropCodexScreen
              language={language}
              userId={effectiveOwnerId}
              actor={currentActor}
              initialEntryId={codexInitialEntryId}
              initialCrop={codexInitialCrop}
              onBackToHome={handleGoHome}
              onScanCrop={(crop) => {
                setScanInitialCrop(crop);
                setActiveFeature('scan');
                setActiveScreen('scan');
                window.scrollTo({ top: 0 });
              }}
              onAskVoice={(q) => {
                setVoiceInitialQuestion(q);
                setActiveFeature('voice');
                setActiveScreen('voice');
                window.scrollTo({ top: 0 });
              }}
              onNotify={showToast}
            />
          </div>
        )}

        {activeScreen === 'sell' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            {teamSession && !canAccessFeature('sell', teamSession) ? (
              <NoAccessScreen t={t} onBackToHome={handleGoHome} />
            ) : (
              <MyShopScreen
                t={t}
                language={language}
                user={user}
                ownerId={effectiveOwnerId}
                handover={attachedHarvest}
                onClearHandover={() => setAttachedHarvest(null)}
                onBackToHome={handleGoHome}
                onNotify={showToast}
              />
            )}
          </div>
        )}

        {activeScreen === 'farm_map' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            {teamSession && !canAccessFeature('farm_map', teamSession) ? (
              <NoAccessScreen t={t} onBackToHome={handleGoHome} />
            ) : (
              <FarmMapScreen
                t={t}
                language={language}
                ownerId={effectiveOwnerId}
                teamSession={teamSession}
                onBackToHome={handleGoHome}
                onOpenScanSector={() => handleOpenFeature('scan')}
                onOpenCropRecord={() => handleOpenFeature('crop_record')}
                onOpenFarmRecords={() => handleOpenFeature('farm_records')}
                onNotify={showToast}
              />
            )}
          </div>
        )}

        {activeScreen === 'crop_record' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <CropRecordScreen
              t={t}
              language={language}
              userId={effectiveOwnerId}
              teamSession={teamSession}
              actor={currentActor}
              attachedScan={attachedScan}
              scanRefreshTick={scanRefreshTick}
              onBackToHome={handleGoHome}
              onOpenSavedScan={(id) => void handleOpenSavedScan(id)}
              onSellHarvest={handleSellHarvest}
              onOpenCodexForCrop={handleOpenCodexForCrop}
              onNotify={showToast}
            />
          </div>
        )}

        {activeScreen === 'farm_records' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <FarmRecordsScreen
              t={t}
              userId={effectiveOwnerId}
              isGuest={!teamSession && user.isGuest}
              teamSession={teamSession}
              actor={currentActor}
              onOpenTeam={() => {
                if (teamSession) {
                  setActiveScreen('no_access');
                  return;
                }
                setActiveScreen('team_access');
                window.scrollTo({ top: 0 });
              }}
              onBackToHome={handleGoHome}
              onNotify={showToast}
            />
          </div>
        )}

        {activeScreen === 'team_access' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            {teamSession ? (
              <NoAccessScreen t={t} onBackToHome={handleGoHome} />
            ) : (
              <TeamAccessScreen
                t={t}
                ownerId={user.id}
                isGuest={user.isGuest}
                onBack={() => {
                  setActiveScreen('farm_records');
                  window.scrollTo({ top: 0 });
                }}
                onNotify={showToast}
              />
            )}
          </div>
        )}

        {activeScreen === 'no_access' && (
          <NoAccessScreen t={t} onBackToHome={handleGoHome} />
        )}

        {activeScreen === 'coming_soon' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ComingSoonScreen
              t={t}
              featureTitle={showProPlaceholder ? t.learnAboutPro : getFeatureTitle(activeFeature)}
              isProPreview={showProPlaceholder || activeFeature === 'farm_map'}
              attachedScan={attachedScan}
              attachedHarvest={attachedHarvest}
              onBackToHome={handleGoHome}
            />
          </div>
        )}

        {activeScreen === 'shortcuts' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ShortcutsScreen
              t={t}
              role={user.role}
              selectedKeys={enabledShortcuts}
              onSave={handleSaveShortcuts}
              onCancel={handleGoHome}
            />
          </div>
        )}

        {activeScreen === 'profile' && (
          teamSession ? (
            <NoAccessScreen t={t} onBackToHome={handleGoHome} />
          ) : (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <ProfileScreen
                t={t}
                user={user}
                language={language}
                textSize={textSize}
                highContrast={highContrast}
                reduceMotion={reduceMotion}
                isTeamMember={Boolean(teamSession)}
                onBackToHome={handleGoHome}
                onOpenTeam={() => {
                  setActiveScreen('team_access');
                  window.scrollTo({ top: 0 });
                }}
                onOpenPrivacy={() => {
                  setActiveScreen('privacy');
                  window.scrollTo({ top: 0 });
                }}
                onUserChange={(updated) => {
                  setUser(updated);
                  setEnabledShortcuts(getSavedShortcuts(updated.id, updated.role));
                }}
                onLanguageChange={handleLanguageChange}
                onTextSizeChange={handleTextSizeChange}
                onHighContrastChange={handleHighContrastChange}
                onReduceMotionChange={handleReduceMotionChange}
                onSwitchRole={handleSwitchRole}
                onSignOutConfirmed={handleSignOut}
                onDeleteConfirmed={handleDeleteAccount}
                onDataImported={handleDataImported}
                onCreateAccountFromGuest={handleCreateAccountFromGuest}
                onNotify={showToast}
              />
            </div>
          )
        )}

        {activeScreen === 'privacy' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <PrivacyScreen
              t={t}
              onBack={() => {
                setActiveScreen('profile');
                window.scrollTo({ top: 0 });
              }}
            />
          </div>
        )}
      </main>

      {/* Fixed Bottom Bar: Home, Scan, Records, Sell, More */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-30 h-[72px] bg-white border-t border-[#E2E7DF]"
      >
        <div className={`h-full max-w-6xl mx-auto grid ${bottomGridClass}`}>
          {bottomTabs.map((item) => {
            const Icon = item.icon;
            const active = activeBottomTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 text-[13px] font-bold cursor-pointer px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${
                  active ? 'text-[#14532D]' : 'text-[#4C5950] hover:text-[#17201A]'
                }`}
              >
                <Icon
                  className="h-6 w-6 shrink-0"
                  strokeWidth={active ? 2.2 : 1.7}
                  aria-hidden="true"
                />
                <span className="truncate max-w-full leading-none">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-7 rounded-full transition-opacity ${
                    active ? 'bg-[#84CC16] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Full-screen Menu (also opened by More tab) */}
      <FullScreenMenu
        open={menuOpen}
        t={t}
        language={language}
        textSize={textSize}
        onLanguageChange={handleLanguageChange}
        onTextSizeChange={handleTextSizeChange}
        onClose={() => setMenuOpen(false)}
        onSelectHome={handleGoHome}
        onSelectFeature={handleOpenFeature}
        onSelectProfile={() => {
          if (teamSession) {
            setActiveScreen('no_access');
            return;
          }
          setActiveScreen('profile');
          window.scrollTo({ top: 0 });
        }}
        onRequestSignOut={() => setConfirmSignOutOpen(true)}
        teamSession={teamSession}
      />

      {/* Sign out confirmation dialog from menu */}
      <ConfirmDialog
        open={confirmSignOutOpen}
        title={t.signOutConfirmTitle}
        body={t.signOutConfirmBody}
        confirmLabel={t.signOut}
        cancelLabel={t.cancel}
        onConfirm={handleSignOut}
        onCancel={() => setConfirmSignOutOpen(false)}
      />

      {/* Transient notification toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#17201A] px-5 py-3 text-base font-bold text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
