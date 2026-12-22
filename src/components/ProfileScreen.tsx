import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Crown,
  Download,
  Globe,
  HardDriveDownload,
  HelpCircle,
  Info,
  LogOut,
  Pencil,
  PlusSquare,
  RefreshCw,
  Share,
  ShieldAlert,
  Smartphone,
  Trash2,
  Type,
  Upload,
  Users,
  Volume2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  BUYER_TYPES,
  COMMON_CROPS,
  LANGUAGES,
  NIGERIAN_STATES,
  type BuyerType,
  type Language,
} from '../lib/constants';
import {
  isValidPhone,
  updateProfile,
  type BackupPayload,
  type UserProfile,
} from '../lib/accountService';
import {
  BEE_APP_VERSION,
  VOICE_SPEED_RATES,
  getLastUpdatedDate,
  getProInterestSaved,
  getSavedUserLga,
  getSavedVoiceSettings,
  getTestLimitsSwitch,
  maskPhoneNumber,
  saveProInterest,
  saveTestLimitsSwitch,
  saveUserLga,
  saveVoiceSettings,
  type VoiceSettings,
  type VoiceSpeed,
} from '../lib/appSettings';
import { getCropUsageStatus } from '../lib/cropRecordStorage';
import { getFarmUsageStatus } from '../lib/farmRecordsStorage';
import {
  deleteAllUserDataOnDevice,
  downloadFullBackup,
  parseAnyBackupFile,
  resetAllTestLimits,
  restoreAnyBackup,
  type FullBackupPayload,
  type FullBackupSummary,
} from '../lib/fullBackup';
import type { TextSize } from '../lib/homePreferences';
import { formatMessage, type Translations } from '../lib/i18n';
import {
  applyPendingServiceWorkerUpdate,
  useOnlineStatus,
  usePWAInstall,
  useServiceWorkerUpdate,
} from '../lib/pwa';
import { getScanUsage } from '../lib/scanUsage';
import { ConfirmDialog } from './ConfirmDialog';
import { GuestBanner } from './GuestBanner';

type ProfileSectionId =
  | null
  | 'language'
  | 'text'
  | 'voice'
  | 'plan'
  | 'limits'
  | 'team'
  | 'install'
  | 'backup'
  | 'help'
  | 'about';

interface ProfileScreenProps {
  t: Translations;
  user: UserProfile;
  language: Language;
  textSize: TextSize;
  highContrast: boolean;
  reduceMotion: boolean;
  isTeamMember?: boolean;
  onBackToHome: () => void;
  onOpenTeam: () => void;
  onOpenPrivacy: () => void;
  onUserChange: (user: UserProfile) => void;
  onLanguageChange: (lang: Language) => void;
  onTextSizeChange: (size: TextSize) => void;
  onHighContrastChange: (enabled: boolean) => void;
  onReduceMotionChange: (enabled: boolean) => void;
  onSwitchRole: () => void;
  onSignOutConfirmed: () => void;
  onDeleteConfirmed: () => void;
  onDataImported: () => void;
  onCreateAccountFromGuest: () => void;
  onNotify: (msg: string) => void;
}

const LANG_BCP47: Record<Language, string> = {
  en: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

export function ProfileScreen({
  t,
  user,
  language,
  textSize,
  highContrast,
  reduceMotion,
  isTeamMember = false,
  onBackToHome,
  onOpenTeam,
  onOpenPrivacy,
  onUserChange,
  onLanguageChange,
  onTextSizeChange,
  onHighContrastChange,
  onReduceMotionChange,
  onSignOutConfirmed,
  onDeleteConfirmed,
  onDataImported,
  onCreateAccountFromGuest,
  onNotify,
}: ProfileScreenProps) {
  const isOnline = useOnlineStatus();
  const updateAvailable = useServiceWorkerUpdate();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const [openSection, setOpenSection] = useState<ProfileSectionId>(null);
  const [editing, setEditing] = useState(false);

  // Profile edit fields
  const [lga, setLga] = useState(() => getSavedUserLga(user.id));
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [state, setState] = useState(user.state);
  const [farmLocation, setFarmLocation] = useState(user.farmer.farmLocation);
  const [farmsForFamily, setFarmsForFamily] = useState(user.farmer.farmsForFamily);
  const [businessName, setBusinessName] = useState(user.buyer.businessName);
  const [buyerType, setBuyerType] = useState<BuyerType>(user.buyer.buyerType);
  const [areasServed, setAreasServed] = useState(user.buyer.areasServed);
  const [cropsWanted, setCropsWanted] = useState<string[]>(user.buyer.cropsWanted);
  const [editError, setEditError] = useState('');

  // Voice settings & voices list
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() =>
    getSavedVoiceSettings(),
  );
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceStatusMsg, setVoiceStatusMsg] = useState('');

  // Plan & Limits
  const [proSavedDate, setProSavedDate] = useState<string | null>(() =>
    getProInterestSaved(),
  );
  const [testSwitchOn, setTestSwitchOn] = useState<boolean>(() =>
    getTestLimitsSwitch(),
  );
  const [limitsTick, setLimitsTick] = useState(0);

  // Backup / Restore / Delete
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingRestore, setPendingRestore] = useState<{
    payload: FullBackupPayload | BackupPayload;
    summary: FullBackupSummary;
  } | null>(null);
  const [restoreError, setRestoreError] = useState('');
  const [deleteStep, setDeleteStep] = useState<0 | 1 | 2>(0);
  const [deleteTyped, setDeleteTyped] = useState('');

  // Sign out dialog
  const [confirmSignOut, setConfirmSignOut] = useState(false);

  const lastUpdated = useMemo(() => getLastUpdatedDate(), []);

  useEffect(() => {
    setLga(getSavedUserLga(user.id));
  }, [user.id]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      try {
        setAvailableVoices(window.speechSynthesis.getVoices());
      } catch {
        setAvailableVoices([]);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const scanUsage = useMemo(
    () => getScanUsage(user.id, user.farmer.farmsForFamily),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user.id, user.farmer.farmsForFamily, limitsTick],
  );
  const cropUsage = useMemo(
    () => getCropUsageStatus(user.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user.id, limitsTick],
  );
  const farmUsage = useMemo(
    () => getFarmUsageStatus(user.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user.id, limitsTick],
  );

  const accountTypeLabel = isTeamMember
    ? t.prRoleTeamMember
    : user.role === 'buyer'
      ? t.roleBuyer
      : t.roleFarmer;

  const startEdit = () => {
    setFullName(user.fullName);
    setPhone(user.phone);
    setState(user.state);
    setLga(getSavedUserLga(user.id));
    setFarmLocation(user.farmer.farmLocation);
    setFarmsForFamily(user.farmer.farmsForFamily);
    setBusinessName(user.buyer.businessName);
    setBuyerType(user.buyer.buyerType);
    setAreasServed(user.buyer.areasServed);
    setCropsWanted(user.buyer.cropsWanted);
    setEditError('');
    setEditing(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setEditError('');
    if (!user.isGuest) {
      if (!fullName.trim()) {
        setEditError(t.errFullName);
        return;
      }
      if (!phone.trim()) {
        setEditError(t.errPhone);
        return;
      }
      if (!isValidPhone(phone)) {
        setEditError(t.errPhoneInvalid);
        return;
      }
    }

    const res = updateProfile(user.id, {
      fullName: fullName.trim() || user.fullName,
      phone: user.isGuest ? user.phone : phone.trim(),
      language,
      state,
      farmer: { farmLocation: farmLocation.trim(), farmsForFamily },
      buyer: {
        businessName: businessName.trim(),
        buyerType,
        areasServed: areasServed.trim(),
        cropsWanted,
      },
    });
    if (!res.ok) {
      setEditError(
        res.code === 'errPhoneExists'
          ? t.errPhoneExists
          : res.code === 'errPhoneInvalid'
            ? t.errPhoneInvalid
            : res.code === 'errPhone'
              ? t.errPhone
              : t.errFullName,
      );
      return;
    }
    saveUserLga(user.id, lga);
    onUserChange(res.data);
    setEditing(false);
    onNotify(t.profileSaved);
  };

  const updateVoice = (next: VoiceSettings) => {
    setVoiceSettings(next);
    saveVoiceSettings(next);
  };

  const speakText = (text: string, announceMissing = false) => {
    setVoiceStatusMsg('');
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (announceMissing) setVoiceStatusMsg(t.prVoiceUnsupported);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = language;
      const chosenByUser = voiceSettings.voiceUri
        ? voices.find((v) => v.voiceURI === voiceSettings.voiceUri)
        : undefined;
      const matchedLang = voices.find((v) =>
        v.lang.toLowerCase().startsWith(targetPrefix),
      );
      const pickedVoice = chosenByUser || matchedLang;

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = LANG_BCP47[language];
      utter.rate = VOICE_SPEED_RATES[voiceSettings.speed];
      if (pickedVoice) utter.voice = pickedVoice;

      if (announceMissing && !matchedLang && !chosenByUser) {
        setVoiceStatusMsg(t.prVoiceNoMatch);
      }
      window.speechSynthesis.speak(utter);
    } catch {
      if (announceMissing) setVoiceStatusMsg(t.prVoiceUnsupported);
    }
  };

  const handleBackupDownload = () => {
    downloadFullBackup(user);
    onNotify(t.prBackupDone);
  };

  const handleBackupFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setRestoreError('');
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseAnyBackupFile(text);
      if (!parsed.ok) {
        setRestoreError(t.prRestoreError);
        return;
      }
      setPendingRestore({ payload: parsed.payload, summary: parsed.summary });
    } catch {
      setRestoreError(t.prRestoreError);
    }
  };

  const handleConfirmRestore = () => {
    if (!pendingRestore) return;
    const res = restoreAnyBackup(user, pendingRestore.payload);
    setPendingRestore(null);
    if (!res.ok) {
      setRestoreError(t.prRestoreError);
      return;
    }
    if (res.language) onLanguageChange(res.language);
    if (res.textSize) onTextSizeChange(res.textSize);
    if (typeof res.highContrast === 'boolean') onHighContrastChange(res.highContrast);
    if (typeof res.reduceMotion === 'boolean') onReduceMotionChange(res.reduceMotion);
    setLga(getSavedUserLga(user.id));
    setLimitsTick((n) => n + 1);
    onDataImported();
    onNotify(t.prRestoreDone);
  };

  const handleFinalDelete = () => {
    if (deleteTyped.trim().toUpperCase() !== t.prDeleteWord.toUpperCase()) return;
    deleteAllUserDataOnDevice(user.id);
    setDeleteStep(0);
    setDeleteTyped('');
    onDeleteConfirmed();
  };

  const toggleSection = (id: ProfileSectionId) => {
    setOpenSection((cur) => (cur === id ? null : id));
  };

  const renderLimitBar = (title: string, used: number, limit: number, note?: string) => {
    const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
    const danger = used >= limit;
    const warn = !danger && limit - used <= 20;
    return (
      <div className="space-y-2 rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[18px] font-bold text-[#17201A]">{title}</span>
          <span className="text-[18px] font-extrabold text-[#14532D] tabular-nums">
            {formatMessage(t.prLimitsUsedOf, { used, limit })}
          </span>
        </div>
        <div className="h-3.5 w-full rounded-full bg-[#DCE3D8] overflow-hidden" aria-hidden="true">
          <div
            style={{ width: `${pct}%` }}
            className={`h-full rounded-full transition-all ${
              danger ? 'bg-[#991B1B]' : warn ? 'bg-[#B45309]' : 'bg-[#14532D]'
            }`}
          />
        </div>
        {note && <p className="text-base text-[#4C5950] font-semibold">{note}</p>}
      </div>
    );
  };

  const renderRow = (
    id: ProfileSectionId,
    label: string,
    Icon: typeof Globe,
    valueText?: string,
    customAction?: () => void,
    destructive = false,
  ) => {
    const expanded = id !== null && openSection === id && !customAction;
    return (
      <div className="rounded-2xl border border-[#DCE3D8] bg-white overflow-hidden">
        <button
          type="button"
          onClick={customAction ?? (() => toggleSection(id))}
          aria-expanded={customAction ? undefined : expanded}
          className={`w-full min-h-[64px] px-5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
            destructive
              ? 'text-[#991B1B] hover:bg-[#FEF2F2]'
              : 'text-[#17201A] hover:bg-[#F5F9F0]'
          }`}
        >
          <span className="flex items-center gap-3.5 min-w-0">
            <span
              className={`h-11 w-11 shrink-0 rounded-xl border flex items-center justify-center ${
                destructive
                  ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]'
                  : 'border-[#D9E7CE] bg-[#F5F9F0] text-[#4D7C0F]'
              }`}
            >
              <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-xl font-extrabold leading-tight truncate">
                {label}
              </span>
              {valueText && (
                <span className="block text-base text-[#4C5950] font-semibold truncate">
                  {valueText}
                </span>
              )}
            </span>
          </span>
          <ChevronRight
            className={`h-6 w-6 shrink-0 text-[#4C5950] transition-transform ${
              expanded ? 'rotate-90' : ''
            }`}
            aria-hidden="true"
          />
        </button>
        {expanded && (
          <div className="border-t border-[#ECEFE9] p-5 bg-white space-y-4">
            {sectionBody(id)}
          </div>
        )}
      </div>
    );
  };

  const sectionBody = (id: ProfileSectionId): ReactNode => {
    if (id === 'language') {
      return (
        <div className="space-y-3">
          <p className="text-[18px] text-[#4C5950]">{t.prLangHint}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLanguageChange(item.code)}
                  className={`min-h-[56px] rounded-xl border-2 px-5 text-[18px] font-bold flex items-center justify-between cursor-pointer ${
                    active
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#C9D2C5] bg-white text-[#17201A] hover:bg-[#F5F6F4]'
                  }`}
                >
                  <span>
                    {item.nativeName} ({item.label})
                  </span>
                  {active && <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (id === 'text') {
      const sizes: Array<{ value: TextSize; label: string }> = [
        { value: 'md', label: t.prTextNormal },
        { value: 'lg', label: t.prTextLarge },
        { value: 'xl', label: t.prTextXLarge },
      ];
      return (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {sizes.map((opt) => {
              const active = textSize === opt.value || (opt.value === 'md' && textSize === 'sm');
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onTextSizeChange(opt.value)}
                  className={`min-h-[56px] rounded-xl border-2 px-4 text-[18px] font-bold cursor-pointer ${
                    active
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#C9D2C5] bg-white text-[#17201A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <label className="min-h-[56px] rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 flex items-center justify-between gap-4 cursor-pointer">
            <span>
              <span className="block text-[18px] font-bold text-[#17201A]">
                {t.prHighContrast}
              </span>
              <span className="block text-base text-[#4C5950]">{t.prHighContrastHint}</span>
            </span>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={(e) => onHighContrastChange(e.target.checked)}
              className="h-7 w-7 shrink-0 accent-[#14532D]"
            />
          </label>

          <label className="min-h-[56px] rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 flex items-center justify-between gap-4 cursor-pointer">
            <span>
              <span className="block text-[18px] font-bold text-[#17201A]">
                {t.prReduceMotion}
              </span>
              <span className="block text-base text-[#4C5950]">{t.prReduceMotionHint}</span>
            </span>
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => onReduceMotionChange(e.target.checked)}
              className="h-7 w-7 shrink-0 accent-[#14532D]"
            />
          </label>
        </div>
      );
    }

    if (id === 'voice') {
      const speeds: Array<{ value: VoiceSpeed; label: string }> = [
        { value: 'slow', label: t.prSpeedSlow },
        { value: 'normal', label: t.prSpeedNormal },
        { value: 'fast', label: t.prSpeedFast },
      ];
      return (
        <div className="space-y-4">
          <label className="block space-y-1.5">
            <span className="block text-[18px] font-bold text-[#17201A]">
              {t.prVoiceLabel}
            </span>
            <select
              value={voiceSettings.voiceUri}
              onChange={(e) =>
                updateVoice({ ...voiceSettings, voiceUri: e.target.value })
              }
              className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
            >
              <option value="">{t.prVoiceAuto}</option>
              {availableVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="block text-[18px] font-bold text-[#17201A]">
              {t.prVoiceSpeed}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {speeds.map((sp) => {
                const active = voiceSettings.speed === sp.value;
                return (
                  <button
                    key={sp.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateVoice({ ...voiceSettings, speed: sp.value })}
                    className={`min-h-[56px] rounded-xl border-2 px-3 text-[18px] font-bold cursor-pointer ${
                      active
                        ? 'border-[#14532D] bg-[#14532D] text-white'
                        : 'border-[#C9D2C5] bg-white text-[#17201A]'
                    }`}
                  >
                    {sp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakText(t.prVoiceTestSentence, true)}
            className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer"
          >
            <Volume2 className="h-6 w-6" aria-hidden="true" />
            <span>{t.prVoiceTestBtn}</span>
          </button>

          {voiceStatusMsg && (
            <p className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-3.5 text-[18px] font-semibold text-[#78350F]">
              {voiceStatusMsg}
            </p>
          )}
        </div>
      );
    }

    if (id === 'plan') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border-2 border-[#14532D] bg-[#EEF6EC] p-4 space-y-1">
            <h3 className="font-display text-2xl font-extrabold text-[#14532D]">
              {t.prPlanFreeTitle}
            </h3>
            <p className="text-[18px] text-[#17201A]">{t.prPlanFreeDesc}</p>
          </div>

          <div className="rounded-xl border border-[#84CC16] bg-[#F5F9F0] p-5 space-y-3">
            <h3 className="font-display text-2xl font-extrabold text-[#17201A] flex items-center gap-2">
              <Crown className="h-6 w-6 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.prPlanProTitle}</span>
            </h3>
            <ul className="space-y-2 text-[18px] font-semibold text-[#17201A]">
              {[t.prPlanProB1, t.prPlanProB2, t.prPlanProB3, t.prPlanProB4].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {proSavedDate ? (
              <p className="rounded-xl border border-[#BBD4BF] bg-white p-3.5 text-[18px] font-bold text-[#14532D]">
                {formatMessage(t.prProNotifySaved, { date: proSavedDate })}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const date = saveProInterest();
                  setProSavedDate(date);
                  onNotify(formatMessage(t.prProNotifySaved, { date }));
                }}
                className="w-full min-h-[56px] rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[18px] font-bold text-white cursor-pointer"
              >
                {t.prProNotifyBtn}
              </button>
            )}
          </div>
        </div>
      );
    }

    if (id === 'limits') {
      return (
        <div className="space-y-4">
          {renderLimitBar(t.prLimitsScansTitle, scanUsage.used, scanUsage.limit, t.prLimitsScansReset)}
          {renderLimitBar(t.prLimitsCropTitle, cropUsage.used, cropUsage.limit)}
          {renderLimitBar(t.prLimitsFarmTitle, farmUsage.used, farmUsage.limit)}
          <p className="rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 text-[18px] font-bold text-[#14532D]">
            {t.prLimitsFreeNote}
          </p>

          <div className="rounded-xl border border-[#DCE3D8] bg-white p-4 space-y-3">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[18px] font-semibold text-[#17201A]">
                {t.prTestSwitchLabel}{' '}
                <span className="inline-block rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2 py-0.5 text-sm font-extrabold text-[#92400E]">
                  {t.prTestOnlyBadge}
                </span>
              </span>
              <input
                type="checkbox"
                checked={testSwitchOn}
                onChange={(e) => {
                  const next = e.target.checked;
                  setTestSwitchOn(next);
                  saveTestLimitsSwitch(next);
                }}
                className="h-6 w-6 shrink-0 accent-[#B45309]"
              />
            </label>

            {testSwitchOn && (
              <button
                type="button"
                onClick={() => {
                  resetAllTestLimits(user.id);
                  setLimitsTick((n) => n + 1);
                  onNotify(t.prResetTestLimitsDone);
                }}
                className="w-full min-h-[56px] rounded-xl border-2 border-[#B45309] bg-[#FFFBEB] px-5 text-[18px] font-bold text-[#92400E] cursor-pointer"
              >
                {t.prResetTestLimitsBtn} ({t.prTestOnlyBadge})
              </button>
            )}
          </div>
        </div>
      );
    }

    if (id === 'team') {
      if (isTeamMember) {
        return <p className="text-[18px] text-[#4C5950]">{t.prTeamMemberHint}</p>;
      }
      if (user.isGuest) {
        return (
          <div className="space-y-3">
            <p className="text-[18px] text-[#4C5950]">{t.prTeamGuestHint}</p>
            <button
              type="button"
              onClick={onCreateAccountFromGuest}
              className="w-full min-h-[56px] rounded-xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer"
            >
              {t.guestCreateAccountCta}
            </button>
          </div>
        );
      }
      return (
        <div className="space-y-3">
          <p className="text-[18px] text-[#4C5950]">{t.prTeamOwnerHint}</p>
          <button
            type="button"
            onClick={onOpenTeam}
            className="w-full min-h-[56px] rounded-xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer"
          >
            {t.prTeamOpenBtn}
          </button>
        </div>
      );
    }

    if (id === 'install') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 flex flex-wrap items-center justify-between gap-2 text-[18px]">
            <span className="inline-flex items-center gap-2 font-bold text-[#17201A]">
              {isOnline ? (
                <>
                  <Wifi className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
                  <span>{t.prStatusOnline}</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
                  <span>{t.prStatusOffline}</span>
                </>
              )}
            </span>
            <span className="text-base font-semibold text-[#4C5950]">
              {t.prLastUpdated}: {lastUpdated}
            </span>
          </div>

          {!isOnline && (
            <p className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-[18px] font-semibold text-[#78350F]">
              {t.prOfflineNotice}
            </p>
          )}

          {updateAvailable && (
            <button
              type="button"
              onClick={applyPendingServiceWorkerUpdate}
              className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-[#ECFCCB] px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
            >
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
              <span>{t.prUpdateAvailable}</span>
            </button>
          )}

          {isInstalled ? (
            <div className="rounded-xl border-2 border-[#14532D] bg-[#EEF6EC] p-4 flex items-center gap-3 text-[18px] font-bold text-[#14532D]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{t.prInstalledText}</span>
            </div>
          ) : isInstallable ? (
            <button
              type="button"
              onClick={() => void install()}
              className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer"
            >
              <Download className="h-6 w-6" aria-hidden="true" />
              <span>{t.prInstallBtn}</span>
            </button>
          ) : isIOS ? (
            <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F9F0] p-4 space-y-3">
              <h3 className="font-display text-xl font-extrabold text-[#17201A]">
                {t.prInstallIosTitle}
              </h3>
              <div className="flex items-center gap-3 text-[18px] font-semibold text-[#17201A]">
                <span className="h-10 w-10 rounded-xl bg-white border border-[#DCE3D8] flex items-center justify-center shrink-0">
                  <Share className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
                </span>
                <span>{t.prInstallIosStep1}</span>
              </div>
              <div className="flex items-center gap-3 text-[18px] font-semibold text-[#17201A]">
                <span className="h-10 w-10 rounded-xl bg-white border border-[#DCE3D8] flex items-center justify-center shrink-0">
                  <PlusSquare className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
                </span>
                <span>{t.prInstallIosStep2}</span>
              </div>
            </div>
          ) : (
            <p className="text-[18px] text-[#4C5950] leading-relaxed">
              {t.prInstallUnsupported}
            </p>
          )}
        </div>
      );
    }

    if (id === 'backup') {
      return (
        <div className="space-y-4">
          <p className="rounded-xl border border-[#FCD34D] bg-[#FFFBEB] p-4 text-[18px] font-semibold text-[#78350F]">
            {t.prBackupWarn}
          </p>

          <button
            type="button"
            onClick={handleBackupDownload}
            className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[18px] font-bold text-white cursor-pointer"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            <span>{t.prBackupBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-6 text-[18px] font-bold text-[#14532D] cursor-pointer"
          >
            <Upload className="h-5 w-5" aria-hidden="true" />
            <span>{t.prRestoreBtn}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleBackupFilePicked}
            className="hidden"
          />

          {restoreError && (
            <p role="alert" className="text-[18px] font-bold text-[#991B1B]">
              {restoreError}
            </p>
          )}

          <div className="pt-3 border-t border-[#ECEFE9] space-y-2">
            <button
              type="button"
              onClick={() => {
                setDeleteTyped('');
                setDeleteStep(1);
              }}
              className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#DC2626] bg-[#FEF2F2] px-6 text-[18px] font-bold text-[#991B1B] cursor-pointer"
            >
              <Trash2 className="h-5 w-5" aria-hidden="true" />
              <span>{t.prDeleteDataBtn}</span>
            </button>
          </div>
        </div>
      );
    }

    if (id === 'help') {
      const steps = [
        { title: t.prHelpScanTitle, body: t.prHelpScanBody },
        { title: t.prHelpMixTitle, body: t.prHelpMixBody },
        { title: t.prHelpRecordsTitle, body: t.prHelpRecordsBody },
        { title: t.prHelpMarketTitle, body: t.prHelpMarketBody },
      ];
      const fullText = `${t.prHelpTitle}. ${steps.map((s) => `${s.title}: ${s.body}`).join(' ')} ${t.prSafetyBody}`;
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-extrabold text-[#17201A]">
              {t.prHelpTitle}
            </h3>
            <button
              type="button"
              onClick={() => speakText(fullText, true)}
              className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-4 text-base font-bold text-[#14532D] cursor-pointer"
            >
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              <span>{t.prHelpListen}</span>
            </button>
          </div>

          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.title} className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4">
                <h4 className="font-display text-lg font-extrabold text-[#14532D]">
                  {s.title}
                </h4>
                <p className="mt-1 text-[18px] text-[#17201A] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border-2 border-[#B45309] bg-[#FFFBEB] p-4 flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#78350F]">
                {t.prSafetyTitle}
              </h4>
              <p className="text-[18px] text-[#78350F] leading-relaxed">
                {t.prSafetyBody}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (id === 'about') {
      return (
        <div className="space-y-4 text-[18px] text-[#17201A]">
          <div className="space-y-1">
            <p className="font-display text-2xl font-extrabold text-[#14532D]">
              {t.prAboutTagline}
            </p>
            <p className="font-semibold text-[#4C5950]">
              {t.prAboutVersion}: {BEE_APP_VERSION}
            </p>
          </div>
          <p className="leading-relaxed">{t.prAboutDraftNote}</p>
          <p className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 leading-relaxed">
            {t.prAboutPrivacySummary}
          </p>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="w-full min-h-[56px] rounded-xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
          >
            {t.prAboutPrivacyLink}
          </button>
          <div className="text-base text-[#4C5950]">
            <strong className="text-[#17201A]">{t.prAboutContactLabel}:</strong>{' '}
            {t.prAboutContactValue}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6 max-w-3xl pb-8">
      {/* Header */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[48px] inline-flex items-center gap-2 rounded-xl px-3 -ml-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          <span>{t.prBack}</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17201A]">
          {t.prTitleBefore}
          <span className="text-[#4D7C0F]">{t.prTitleHighlight}</span>
        </h1>
        <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-[#84CC16]" />
      </div>

      {user.isGuest && (
        <GuestBanner t={t} onCreateAccount={onCreateAccountFromGuest} />
      )}

      {/* Status bar (Online/Offline + Last updated) */}
      <div className="rounded-2xl border border-[#DCE3D8] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-base font-bold">
        <span className="inline-flex items-center gap-2 text-[#17201A]">
          {isOnline ? (
            <>
              <Wifi className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
              <span>{t.prStatusOnline}</span>
            </>
          ) : (
            <>
              <WifiOff className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
              <span>{t.prStatusOffline}</span>
            </>
          )}
        </span>
        <span className="text-[#4C5950] font-semibold">
          {t.prLastUpdated}: {lastUpdated}
        </span>
      </div>

      {updateAvailable && (
        <button
          type="button"
          onClick={applyPendingServiceWorkerUpdate}
          className="w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#14532D] bg-[#ECFCCB] px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
          <span>{t.prUpdateAvailable}</span>
        </button>
      )}

      {/* Profile Card */}
      <section className="rounded-2xl border border-[#DCE3D8] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
              {user.fullName}
            </h2>
            <p className="text-[18px] font-bold text-[#14532D]">
              {accountTypeLabel}
              {user.isGuest ? ` · ${t.guestBadge}` : ''}
            </p>
          </div>
          {!editing && (
            <button
              type="button"
              onClick={startEdit}
              className="min-h-[56px] inline-flex items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
            >
              <Pencil className="h-5 w-5" aria-hidden="true" />
              <span>{t.prEditBtn}</span>
            </button>
          )}
        </div>

        {!editing ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[18px] pt-2 border-t border-[#ECEFE9]">
            <div>
              <dt className="text-base font-bold text-[#4C5950]">{t.profilePhoneLabel}</dt>
              <dd className="font-semibold text-[#17201A] tabular-nums">
                {user.phone ? maskPhoneNumber(user.phone) : t.notSet}
              </dd>
            </div>
            <div>
              <dt className="text-base font-bold text-[#4C5950]">
                {t.profileStateLabel} / {t.prLgaLabel}
              </dt>
              <dd className="font-semibold text-[#17201A]">
                {user.state || t.notSet}
                {lga ? `, ${lga}` : ''}
              </dd>
            </div>
          </dl>
        ) : (
          <form onSubmit={handleSaveEdit} noValidate className="space-y-4 pt-2 border-t border-[#ECEFE9]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-[18px] font-bold text-[#17201A]">{t.fieldFullName}</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                />
              </label>

              {!user.isGuest && (
                <label className="block space-y-1">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.fieldPhone}</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px] tabular-nums"
                  />
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-[18px] font-bold text-[#17201A]">{t.fieldState}</span>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                >
                  <option value="">{t.selectStatePlaceholder}</option>
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-[18px] font-bold text-[#17201A]">{t.prLgaLabel}</span>
                <input
                  type="text"
                  value={lga}
                  onChange={(e) => setLga(e.target.value)}
                  className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                />
              </label>
            </div>

            {user.role === 'buyer' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-[18px] font-bold text-[#17201A]">{t.fieldBusinessName}</span>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[18px] font-bold text-[#17201A]">{t.fieldBuyerType}</span>
                    <select
                      value={buyerType}
                      onChange={(e) => setBuyerType(e.target.value as BuyerType)}
                      className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                    >
                      {BUYER_TYPES.map((bt) => (
                        <option key={bt} value={bt}>
                          {t.buyerTypes[bt]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {COMMON_CROPS.map((crop) => {
                    const active = cropsWanted.includes(crop);
                    return (
                      <button
                        key={crop}
                        type="button"
                        onClick={() =>
                          setCropsWanted((prev) =>
                            prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop],
                          )
                        }
                        className={`min-h-[44px] rounded-xl px-4 text-base font-bold cursor-pointer ${
                          active ? 'bg-[#14532D] text-white' : 'bg-[#ECEFE9] text-[#17201A]'
                        }`}
                      >
                        {crop}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {editError && (
              <p role="alert" className="text-[18px] font-bold text-[#991B1B]">
                {editError}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="min-h-[56px] rounded-xl bg-[#14532D] px-6 text-[20px] font-bold text-white cursor-pointer"
              >
                {t.save}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-6 text-[18px] font-bold text-[#17201A] cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Profile Rows List (no sideways scrolling) */}
      <div className="space-y-3">
        {renderRow(
          'language',
          t.prRowLanguage,
          Globe,
          LANGUAGES.find((l) => l.code === language)?.nativeName,
        )}
        {renderRow(
          'text',
          t.prRowTextSize,
          Type,
          textSize === 'xl'
            ? t.prTextXLarge
            : textSize === 'lg'
              ? t.prTextLarge
              : t.prTextNormal,
        )}
        {renderRow('voice', t.prRowVoice, Volume2)}
        {renderRow('plan', t.prRowPlan, Crown, t.prPlanFreeTitle)}
        {renderRow(
          'limits',
          t.prRowLimits,
          BarChart3,
          formatMessage(t.prLimitsUsedOf, { used: scanUsage.used, limit: scanUsage.limit }),
        )}
        {renderRow('team', t.prRowTeam, Users)}
        {renderRow(
          'install',
          t.prRowInstall,
          Smartphone,
          isInstalled ? t.prInstalledText : undefined,
        )}
        {renderRow('backup', t.prRowBackup, HardDriveDownload)}
        {renderRow('help', t.prRowHelp, HelpCircle)}
        {renderRow('about', t.prRowAbout, Info, `${t.prAboutVersion} ${BEE_APP_VERSION}`)}
        {renderRow(
          null,
          t.prRowSignOut,
          LogOut,
          undefined,
          () => setConfirmSignOut(true),
          true,
        )}
      </div>

      {/* Sign out confirmation (keeps data on phone) */}
      <ConfirmDialog
        open={confirmSignOut}
        title={t.prSignOutTitle}
        body={t.prSignOutBody}
        confirmLabel={t.prRowSignOut}
        cancelLabel={t.cancel}
        onConfirm={() => {
          setConfirmSignOut(false);
          onSignOutConfirmed();
        }}
        onCancel={() => setConfirmSignOut(false)}
      />

      {/* Restore summary confirmation */}
      <ConfirmDialog
        open={Boolean(pendingRestore)}
        title={t.prRestoreSummaryTitle}
        body={
          pendingRestore
            ? formatMessage(t.prRestoreSummaryBody, {
                date: pendingRestore.summary.exportedAt
                  ? pendingRestore.summary.exportedAt.slice(0, 10)
                  : '-',
                farm: pendingRestore.summary.farmRecordsCount,
                buyer: pendingRestore.summary.buyerRecordsCount,
                scans: pendingRestore.summary.scansCount,
                crops: pendingRestore.summary.cropRecordsCount,
                sectors: pendingRestore.summary.sectorsCount,
              })
            : ''
        }
        confirmLabel={t.prRestoreConfirmBtn}
        cancelLabel={t.cancel}
        onConfirm={handleConfirmRestore}
        onCancel={() => setPendingRestore(null)}
      />

      {/* Delete my data — Step 1 */}
      <ConfirmDialog
        open={deleteStep === 1}
        title={t.prDeleteDataTitle}
        body={t.prDeleteStep1Body}
        confirmLabel={t.prDeleteDataBtn}
        cancelLabel={t.cancel}
        destructive
        onConfirm={() => setDeleteStep(2)}
        onCancel={() => setDeleteStep(0)}
      />

      {/* Delete my data — Step 2 (type DELETE) */}
      {deleteStep === 2 && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#17201A]/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 shadow-xl">
            <h2 className="font-display text-2xl font-extrabold text-[#991B1B]">
              {t.prDeleteDataTitle}
            </h2>
            <p className="text-[18px] text-[#17201A]">{t.prDeleteStep2Prompt}</p>
            <input
              type="text"
              value={deleteTyped}
              onChange={(e) => setDeleteTyped(e.target.value)}
              placeholder={t.prDeleteWord}
              className="w-full min-h-[56px] rounded-xl border-2 border-[#DC2626] px-4 text-[20px] font-bold"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={deleteTyped.trim().toUpperCase() !== t.prDeleteWord.toUpperCase()}
                onClick={handleFinalDelete}
                className="flex-1 min-h-[56px] rounded-xl bg-[#991B1B] px-5 text-[18px] font-bold text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t.prDeleteConfirmFinal}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteStep(0);
                  setDeleteTyped('');
                }}
                className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-5 text-[18px] font-bold text-[#17201A] cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
