import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  CloudRain,
  Copy,
  Hammer,
  KeyRound,
  Lock,
  Package,
  Pause,
  Pencil,
  Play,
  Plus,
  ShieldCheck,
  Sprout,
  Trash2,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { formatMessage, type Translations } from '../lib/i18n';
import {
  ACCESS_LEVELS,
  addMember,
  formatTeamActivityTime,
  FREE_TEAM_MEMBER_LIMIT,
  getDefaultPermissions,
  getOrCreateFarmCode,
  getTeamActivity,
  getTeamMembers,
  removeMember,
  resetMemberPin,
  setMemberPaused,
  TEAM_ROLES,
  TEAM_SECTIONS,
  updatePermissions,
  type AccessLevel,
  type TeamMemberPublic,
  type TeamPermissions,
  type TeamRole,
  type TeamSection,
} from '../lib/teamService';
import { ConfirmDialog } from './ConfirmDialog';
import { PinInput } from './PinInput';

interface TeamAccessScreenProps {
  t: Translations;
  ownerId: string;
  isGuest: boolean;
  onBack: () => void;
  onNotify?: (msg: string) => void;
}

const SECTION_ICONS: Record<TeamSection, typeof Sprout> = {
  crops_scans: Sprout,
  plots: Sprout,
  inputs: Package,
  money: Wallet,
  workers: Users,
  equipment: Hammer,
  events: CloudRain,
};

export function TeamAccessScreen({
  t,
  ownerId,
  isGuest,
  onBack,
  onNotify,
}: TeamAccessScreenProps) {
  const [members, setMembers] = useState<TeamMemberPublic[]>(() =>
    isGuest ? [] : getTeamMembers(ownerId),
  );
  const [activity, setActivity] = useState(() => (isGuest ? [] : getTeamActivity(ownerId)));
  const farmCode = useMemo(() => (isGuest ? '' : getOrCreateFarmCode(ownerId)), [ownerId, isGuest]);

  const [notice, setNotice] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add member form state
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRole, setNewRole] = useState<TeamRole>('worker');
  const [newPin, setNewPin] = useState('');
  const [newPerms, setNewPerms] = useState<TeamPermissions>(() => getDefaultPermissions('worker'));
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  // Edit access modal/panel state
  const [editingMember, setEditingMember] = useState<TeamMemberPublic | null>(null);
  const [editRole, setEditRole] = useState<TeamRole>('worker');
  const [editPerms, setEditPerms] = useState<TeamPermissions>(() => getDefaultPermissions('worker'));

  // Reset PIN panel state
  const [pinMember, setPinMember] = useState<TeamMemberPublic | null>(null);
  const [resetPinValue, setResetPinValue] = useState('');
  const [resetPinError, setResetPinError] = useState('');

  // Confirm remove member
  const [removingMember, setRemovingMember] = useState<TeamMemberPublic | null>(null);

  const refresh = () => {
    setMembers(getTeamMembers(ownerId));
    setActivity(getTeamActivity(ownerId));
  };

  const flash = (msg: string) => {
    setNotice(msg);
    onNotify?.(msg);
    window.setTimeout(() => setNotice(''), 3500);
  };

  const roleLabel = (role: TeamRole | 'owner') => {
    if (role === 'manager') return t.tmRoleManager;
    if (role === 'worker') return t.tmRoleWorker;
    if (role === 'viewer') return t.tmRoleViewer;
    return t.tmRoleOwner;
  };

  const sectionLabel = (sec: TeamSection) => {
    switch (sec) {
      case 'crops_scans': return t.tmSecCropsScans;
      case 'plots': return t.tmSecPlots;
      case 'inputs': return t.tmSecInputs;
      case 'money': return t.tmSecMoney;
      case 'workers': return t.tmSecWorkers;
      case 'equipment': return t.tmSecEquipment;
      case 'events': return t.tmSecEvents;
    }
  };

  const levelLabel = (lvl: AccessLevel) => {
    if (lvl === 'add') return t.tmPermAdd;
    if (lvl === 'view') return t.tmPermView;
    return t.tmPermNone;
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(farmCode);
      flash(t.tmCodeCopied);
    } catch {
      flash(farmCode);
    }
  };

  const handleRoleChangeInAdd = (role: TeamRole) => {
    setNewRole(role);
    setNewPerms(getDefaultPermissions(role));
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSaving(true);
    const res = await addMember(ownerId, {
      fullName: newName,
      phone: newPhone,
      role: newRole,
      pin: newPin,
      permissions: newPerms,
    });
    setSaving(false);

    if (!res.ok) {
      if (res.reason === 'limit_reached') {
        setFormError(formatMessage(t.tmErrLimit, { limit: FREE_TEAM_MEMBER_LIMIT }));
      } else if (res.reason === 'invalid_name') {
        setFormError(t.tmErrName);
      } else if (res.reason === 'invalid_phone') {
        setFormError(t.tmErrPhone);
      } else if (res.reason === 'duplicate_phone') {
        setFormError(t.tmErrDupPhone);
      } else if (res.reason === 'invalid_pin') {
        setFormError(t.tmErrPin);
      } else {
        setFormError(t.tmErrInvalidCreds);
      }
      return;
    }

    setNewName('');
    setNewPhone('');
    setNewRole('worker');
    setNewPin('');
    setNewPerms(getDefaultPermissions('worker'));
    setShowAddForm(false);
    refresh();
    flash(t.tmMemberSaved);
  };

  const handleSaveEditAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    const res = updatePermissions(ownerId, editingMember.id, editPerms, editRole);
    if (res.ok) {
      setEditingMember(null);
      refresh();
      flash(t.tmAccessSaved);
    }
  };

  const handleConfirmResetPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinMember) return;
    setResetPinError('');
    const res = await resetMemberPin(ownerId, pinMember.id, resetPinValue);
    if (!res.ok) {
      setResetPinError(t.tmErrPin);
      return;
    }
    setPinMember(null);
    setResetPinValue('');
    refresh();
    flash(t.tmPinResetDone);
  };

  const handleTogglePause = (m: TeamMemberPublic) => {
    const res = setMemberPaused(ownerId, m.id, !m.paused);
    if (res.ok) {
      refresh();
      flash(m.paused ? t.tmMemberResumedToast : t.tmMemberPausedToast);
    }
  };

  const handleConfirmRemove = () => {
    if (!removingMember) return;
    const res = removeMember(ownerId, removingMember.id);
    setRemovingMember(null);
    if (res.ok) {
      refresh();
      flash(t.tmMemberRemovedToast);
    }
  };

  const renderPermissionTable = (
    perms: TeamPermissions,
    onChange: (sec: TeamSection, lvl: AccessLevel) => void,
    namePrefix: string,
  ) => (
    <div className="space-y-3">
      <p className="font-display text-[20px] font-black text-[#17201A]">
        {t.tmPermissionsTitle}
      </p>
      <div className="divide-y divide-[#E2E7DF] rounded-2xl border border-[#D9DFD6] bg-white overflow-hidden">
        {TEAM_SECTIONS.map((sec) => {
          const Icon = SECTION_ICONS[sec];
          const current = perms[sec];
          const isMoney = sec === 'money';
          return (
            <div key={sec} className="p-4 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Icon className="h-5 w-5 text-[#4D7C0F] shrink-0" aria-hidden="true" />
                <span className="text-[18px] font-bold text-[#17201A]">{sectionLabel(sec)}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ACCESS_LEVELS.map((lvl) => {
                  const active = current === lvl;
                  return (
                    <button
                      key={`${namePrefix}-${sec}-${lvl}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChange(sec, lvl)}
                      className={`min-h-[48px] rounded-xl px-3 text-[16px] font-bold border transition-colors cursor-pointer ${
                        active
                          ? isMoney && lvl !== 'none'
                            ? 'bg-[#B45309] text-white border-[#B45309]'
                            : 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#F5F6F4] text-[#17201A] border-[#D9DFD6] hover:bg-[#ECEFE9]'
                      }`}
                    >
                      {levelLabel(lvl)}
                    </button>
                  );
                })}
              </div>
              {isMoney && current !== 'none' && (
                <p className="rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] p-3 text-[16px] font-bold text-[#92400E] flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.tmMoneyWarning}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderAccentTitle = (title: string, accent: string) => {
    const idx = title.toLowerCase().indexOf(accent.toLowerCase());
    if (idx === -1) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="text-[#4D7C0F]">{title.slice(idx, idx + accent.length)}</span>
        {title.slice(idx + accent.length)}
      </>
    );
  };

  const canAddMore = members.length < FREE_TEAM_MEMBER_LIMIT;

  return (
    <section className="space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] px-3.5 py-2 text-sm font-black text-[#4D7C0F]">
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>{t.proLabel}</span>
        </span>
      </div>

      <header className="space-y-2">
        <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
          {renderAccentTitle(t.tmTitle, t.tmTitleAccent)}
        </h1>
        <div className="h-1 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
        <p className="text-[18px] text-[#4C5950] leading-relaxed">{t.tmSubtitle}</p>
      </header>

      {/* On-device honesty note */}
      <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] text-[#17201A] flex items-start gap-3">
        <ShieldCheck className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
        <p>{t.tmDeviceNote}</p>
      </div>

      {isGuest ? (
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 text-[18px] text-[#4C5950]">
          {t.tmGuestNotice}
        </div>
      ) : (
        <>
          {notice && (
            <div role="status" className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] font-bold text-[#17201A]">
              {notice}
            </div>
          )}

          {/* Farm Code card + Member count */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
              <p className="text-base font-bold text-[#4C5950]">{t.tmFarmCodeLabel}</p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-[32px] font-black tracking-[0.14em] text-[#14532D] tabular-nums">
                  {farmCode}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyCode()}
                  className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Copy className="h-5 w-5" aria-hidden="true" />
                  <span>{t.tmCopyCodeBtn}</span>
                </button>
              </div>
              <p className="text-[16px] text-[#4C5950]">{t.tmFarmCodeHelp}</p>
            </div>

            <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-[24px] font-black text-[#17201A] tabular-nums">
                  {formatMessage(t.tmMemberCount, {
                    count: members.length,
                    limit: FREE_TEAM_MEMBER_LIMIT,
                  })}
                </p>
                <p className="text-[16px] text-[#4C5950] flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-[#4D7C0F] shrink-0" aria-hidden="true" />
                  <span>{t.tmProNote}</span>
                </p>
              </div>
              <button
                type="button"
                disabled={!canAddMore}
                onClick={() => {
                  setFormError('');
                  setShowAddForm((prev) => !prev);
                }}
                className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="h-5 w-5 text-[#A3E635]" aria-hidden="true" />
                <span>{t.tmAddMemberBtn}</span>
              </button>
            </div>
          </div>

          {/* Add Member Form */}
          {showAddForm && (
            <form
              onSubmit={(e) => void handleAddMember(e)}
              className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5"
            >
              <h2 className="font-display text-[24px] font-black text-[#17201A]">
                {t.tmFormTitle}
              </h2>

              {formError && (
                <p role="alert" className="rounded-2xl bg-[#FEE2E2] border border-[#FECACA] p-3.5 text-[18px] font-bold text-[#991B1B]">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.tmFullNameLabel} *</span>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.tmPhoneLabel} *</span>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="0803 123 4567"
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.tmRoleLabel}</span>
                  <select
                    value={newRole}
                    onChange={(e) => handleRoleChangeInAdd(e.target.value as TeamRole)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]"
                  >
                    {TEAM_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {roleLabel(r)}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <PinInput
                    id="tm-new-pin"
                    label={t.tmPinLabel}
                    value={newPin}
                    onChange={setNewPin}
                    showLabel={t.show}
                    hideLabel={t.hide}
                  />
                </div>
              </div>

              {renderPermissionTable(
                newPerms,
                (sec, lvl) => setNewPerms((prev) => ({ ...prev, [sec]: lvl })),
                'add',
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                  <span>{t.tmSaveMemberBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {/* Member Cards */}
          <div className="space-y-4">
            {members.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 text-[18px] text-[#4C5950]">
                {t.tmNoMembers}
              </div>
            ) : (
              members.map((m) => {
                const allowed = TEAM_SECTIONS.filter((sec) => m.permissions[sec] !== 'none');
                return (
                  <article
                    key={m.id}
                    className={`rounded-3xl bg-white border p-5 sm:p-6 space-y-4 ${
                      m.paused ? 'border-[#F5D0A9]' : 'border-[#E2E7DF]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-[22px] font-black text-[#17201A]">
                            {m.fullName}
                          </h3>
                          <span className="inline-flex items-center rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] px-3 py-1 text-sm font-bold text-[#14532D]">
                            {roleLabel(m.role)}
                          </span>
                          {m.paused && (
                            <span className="inline-flex items-center rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-sm font-bold text-[#92400E]">
                              {t.tmPausedBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-[16px] text-[#4C5950] tabular-nums">
                          {m.phone} · {t.tmAddedOnLabel}: {m.addedAt.slice(0, 10)}
                        </p>
                      </div>
                    </div>

                    {/* Allowed sections as small labels with icons */}
                    <div className="flex flex-wrap gap-2">
                      {allowed.map((sec) => {
                        const Icon = SECTION_ICONS[sec];
                        return (
                          <span
                            key={sec}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F6F4] border border-[#D9DFD6] px-3 py-1.5 text-[15px] font-bold text-[#17201A]"
                          >
                            <Icon className="h-4 w-4 text-[#4D7C0F] shrink-0" aria-hidden="true" />
                            <span>
                              {sectionLabel(sec)} ({m.permissions[sec] === 'add' ? t.tmPermAdd : t.tmPermView})
                            </span>
                          </span>
                        );
                      })}
                    </div>

                    {/* Inline edit access panel */}
                    {editingMember?.id === m.id && (
                      <form
                        onSubmit={handleSaveEditAccess}
                        className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4"
                      >
                        <label className="space-y-1.5 block max-w-xs">
                          <span className="text-[18px] font-bold text-[#17201A]">{t.tmRoleLabel}</span>
                          <select
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value as TeamRole)}
                            className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]"
                          >
                            {TEAM_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {roleLabel(r)}
                              </option>
                            ))}
                          </select>
                        </label>
                        {renderPermissionTable(
                          editPerms,
                          (sec, lvl) => setEditPerms((prev) => ({ ...prev, [sec]: lvl })),
                          `edit-${m.id}`,
                        )}
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="submit"
                            className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer"
                          >
                            {t.tmSaveAccessBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingMember(null)}
                            className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Inline reset PIN panel */}
                    {pinMember?.id === m.id && (
                      <form
                        onSubmit={(e) => void handleConfirmResetPin(e)}
                        className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4 max-w-md"
                      >
                        <p className="font-display text-[20px] font-black text-[#17201A]">
                          {formatMessage(t.tmResetPinTitle, { name: m.fullName })}
                        </p>
                        <PinInput
                          id={`tm-reset-pin-${m.id}`}
                          label={t.tmNewPinLabel}
                          value={resetPinValue}
                          onChange={(v) => {
                            setResetPinValue(v);
                            setResetPinError('');
                          }}
                          error={resetPinError}
                          showLabel={t.show}
                          hideLabel={t.hide}
                        />
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="submit"
                            className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer"
                          >
                            {t.frSaveBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPinMember(null);
                              setResetPinValue('');
                              setResetPinError('');
                            }}
                            className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMember(m);
                          setEditRole(m.role);
                          setEditPerms({ ...m.permissions });
                          setPinMember(null);
                        }}
                        className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Pencil className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{t.tmEditAccessBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPinMember(m);
                          setResetPinValue('');
                          setResetPinError('');
                          setEditingMember(null);
                        }}
                        className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <KeyRound className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{t.tmResetPinBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTogglePause(m)}
                        className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
                      >
                        {m.paused ? (
                          <Play className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
                        ) : (
                          <Pause className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
                        )}
                        <span>{m.paused ? t.tmResumeBtn : t.tmPauseBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRemovingMember(m)}
                        className="min-h-[56px] rounded-2xl border border-[#FECACA] bg-white px-4 text-[18px] font-bold text-[#991B1B] hover:bg-[#FEF2F2] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Trash2 className="h-5 w-5" aria-hidden="true" />
                        <span>{t.tmRemoveBtn}</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Team Activity list */}
          <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A]">
                  {t.tmActivityTitle}
                </h2>
                <div className="mt-1 h-1 w-10 rounded-full bg-[#84CC16]" aria-hidden="true" />
              </div>
            </div>

            {activity.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.tmNoActivity}</p>
            ) : (
              <ul className="divide-y divide-[#ECEFE9]">
                {activity.slice(0, 50).map((entry) => (
                  <li key={entry.id} className="py-3 text-[18px] text-[#17201A] flex flex-wrap items-baseline justify-between gap-2">
                    <span>
                      <strong>{entry.actorName}</strong>: {entry.summary}
                    </span>
                    <span className="text-base text-[#4C5950] tabular-nums shrink-0">
                      {formatTeamActivityTime(entry.timestamp)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <ConfirmDialog
        open={Boolean(removingMember)}
        title={t.tmRemoveConfirmTitle}
        body={formatMessage(t.tmRemoveConfirmBody, { name: removingMember?.fullName || '' })}
        confirmLabel={t.tmRemoveBtn}
        cancelLabel={t.cancel}
        onConfirm={handleConfirmRemove}
        onCancel={() => setRemovingMember(null)}
      />
    </section>
  );
}
