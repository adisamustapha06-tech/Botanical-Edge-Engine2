import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, KeyRound, RotateCcw } from 'lucide-react';
import type { Language } from '../lib/constants';
import {
  getLockoutInfo,
  isValidPin,
  resetPinForAccount,
  signIn,
  verifyAccountForReset,
  type UserProfile,
} from '../lib/accountService';
import { formatMessage, type Translations } from '../lib/i18n';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { PinInput } from './PinInput';

interface SignInScreenProps {
  t: Translations;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBack: () => void;
  onSuccess: (user: UserProfile) => void;
  onGoCreateAccount: () => void;
}

export function SignInScreen({
  t,
  language,
  onLanguageChange,
  onBack,
  onSuccess,
  onGoCreateAccount,
}: SignInScreenProps) {
  const [mode, setMode] = useState<'signin' | 'forgot'>('signin');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [pinError, setPinError] = useState('');
  const [authError, setAuthError] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lockSeconds, setLockSeconds] = useState(() => getLockoutInfo().remainingSeconds);
  const [submitting, setSubmitting] = useState(false);
  const [resetBanner, setResetBanner] = useState('');

  // Forgot PIN state
  const [forgotName, setForgotName] = useState('');
  const [forgotPhone, setForgotPhone] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [verifiedAccount, setVerifiedAccount] = useState<{
    accountId: string;
    fullName: string;
  } | null>(null);
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [newPinError, setNewPinError] = useState('');
  const [confirmNewPinError, setConfirmNewPinError] = useState('');

  const pinInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const syncLockout = () => {
      const info = getLockoutInfo();
      setLockSeconds(info.remainingSeconds);
      if (info.remainingSeconds === 0 && authError && info.failedAttempts === 0) {
        setAuthError('');
      }
    };
    syncLockout();
    const timer = window.setInterval(syncLockout, 500);
    return () => window.clearInterval(timer);
  }, [authError]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setResetBanner('');

    const currentLock = getLockoutInfo();
    if (currentLock.remainingSeconds > 0) {
      setLockSeconds(currentLock.remainingSeconds);
      setAuthError(formatMessage(t.errLockout, { seconds: currentLock.remainingSeconds }));
      return;
    }

    let hasEmpty = false;
    if (!phone.trim()) {
      setPhoneError(t.errPhone);
      hasEmpty = true;
    } else {
      setPhoneError('');
    }
    if (!isValidPin(pin)) {
      setPinError(t.errPinLength);
      hasEmpty = true;
    } else {
      setPinError('');
    }
    if (hasEmpty) return;

    setSubmitting(true);
    const result = await signIn(phone, pin);
    setSubmitting(false);

    if (result.ok) {
      onSuccess(result.data);
      return;
    }

    if (result.code === 'errLockout') {
      const secs = result.remainingSeconds ?? 60;
      setLockSeconds(secs);
      setAttemptsLeft(0);
      setAuthError(formatMessage(t.errLockout, { seconds: secs }));
      return;
    }

    setAttemptsLeft(result.attemptsLeft ?? null);
    setAuthError(t.errSignInWrong);
  };

  const handleTryAgain = () => {
    setPin('');
    setPinError('');
    setAuthError('');
    window.setTimeout(() => pinInputRef.current?.focus(), 40);
  };

  const openForgot = () => {
    setMode('forgot');
    setForgotName('');
    setForgotPhone(phone);
    setForgotError('');
    setVerifiedAccount(null);
    setNewPin('');
    setConfirmNewPin('');
    setNewPinError('');
    setConfirmNewPinError('');
    setResetBanner('');
  };

  const handleVerifyIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError('');
    if (!forgotName.trim()) {
      setForgotError(t.errFullName);
      return;
    }
    if (!forgotPhone.trim()) {
      setForgotError(t.errPhone);
      return;
    }
    const res = verifyAccountForReset(forgotName, forgotPhone);
    if (!res.ok) {
      setForgotError(t.errResetMismatch);
      return;
    }
    setVerifiedAccount(res.data);
  };

  const handleSaveNewPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifiedAccount) return;

    let invalid = false;
    if (!isValidPin(newPin)) {
      setNewPinError(t.errPinLength);
      invalid = true;
    } else {
      setNewPinError('');
    }
    if (!isValidPin(confirmNewPin)) {
      setConfirmNewPinError(t.errPinLength);
      invalid = true;
    } else if (newPin !== confirmNewPin) {
      setConfirmNewPinError(t.errPinMismatch);
      invalid = true;
    } else {
      setConfirmNewPinError('');
    }
    if (invalid) return;

    const res = await resetPinForAccount(
      verifiedAccount.accountId,
      forgotName,
      forgotPhone,
      newPin,
    );
    if (!res.ok) {
      setForgotError(t.errResetMismatch);
      return;
    }

    setPhone(forgotPhone);
    setPin('');
    setAuthError('');
    setAttemptsLeft(null);
    setLockSeconds(0);
    setResetBanner(t.forgotSuccessMessage);
    setMode('signin');
  };

  return (
    <div className="min-h-screen bg-[#F5F6F4] flex flex-col">
      <header className="w-full max-w-xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={mode === 'forgot' ? () => setMode('signin') : onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.back}</span>
        </button>
        <LanguageSwitch
          value={language}
          onChange={onLanguageChange}
          ariaLabel={t.fieldLanguage}
          compact
        />
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-12 flex items-start">
        <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E2E7DF]">
          <div className="mb-6">
            <BrandMark size="sm" />
            <h1 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#17201A]">
              {mode === 'signin' ? t.signInTitle : t.forgotTitle}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4C5950]">
              {mode === 'signin' ? t.signInSubtitle : t.forgotExplain}
            </p>
          </div>

          {resetBanner && mode === 'signin' && (
            <div
              role="status"
              className="mb-5 flex items-start gap-2.5 rounded-2xl bg-[#E8F1EC] p-4 text-sm font-medium text-[#14532D]"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{resetBanner}</span>
            </div>
          )}

          {mode === 'signin' ? (
            <form onSubmit={handleSignIn} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="si-phone" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldPhone}
                </label>
                <input
                  id="si-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setPhoneError('');
                    setAuthError('');
                  }}
                  placeholder={t.fieldPhonePlaceholder}
                  aria-invalid={Boolean(phoneError)}
                  className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base tabular-nums text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    phoneError ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                  }`}
                />
                {phoneError && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {phoneError}
                  </p>
                )}
              </div>

              <PinInput
                id="si-pin"
                label={t.fieldPin}
                value={pin}
                onChange={(val) => {
                  setPin(val);
                  setPinError('');
                  setAuthError('');
                }}
                error={pinError}
                showLabel={t.show}
                hideLabel={t.hide}
                autoComplete="current-password"
                inputRef={pinInputRef}
              />

              {/* Error / Lockout banner */}
              {(authError || lockSeconds > 0) && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#F5B5B5] bg-[#FEE2E2]/60 p-4 space-y-2.5"
                >
                  <p className="text-sm font-semibold text-[#991B1B] tabular-nums">
                    {lockSeconds > 0
                      ? formatMessage(t.errLockout, { seconds: lockSeconds })
                      : authError}
                  </p>
                  {lockSeconds === 0 && attemptsLeft !== null && attemptsLeft > 0 && (
                    <p className="text-xs text-[#7F1D1D] tabular-nums">
                      {formatMessage(t.attemptsLeftLabel, { count: attemptsLeft })}
                    </p>
                  )}
                  {lockSeconds === 0 && (
                    <button
                      type="button"
                      onClick={handleTryAgain}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-white border border-[#991B1B]/30 px-4 text-sm font-semibold text-[#991B1B] hover:bg-[#FEF2F2] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{t.btnTryAgain}</span>
                    </button>
                  )}
                </div>
              )}

              <button
                type="submit"
                className={`w-full min-h-[54px] rounded-2xl px-6 text-base font-semibold transition-all cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
                  lockSeconds > 0
                    ? 'bg-[#6B786F] text-white'
                    : 'bg-[#14532D] text-white hover:bg-[#0F3F22] active:scale-[0.99]'
                }`}
              >
                {lockSeconds > 0
                  ? formatMessage(t.signInWaitButton, { seconds: lockSeconds })
                  : submitting
                    ? '…'
                    : t.btnSignIn}
              </button>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
                <button
                  type="button"
                  onClick={openForgot}
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#14532D] hover:underline cursor-pointer"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>{t.btnForgotPin}</span>
                </button>
                <button
                  type="button"
                  onClick={onGoCreateAccount}
                  className="min-h-[44px] font-semibold text-[#4C5950] hover:text-[#17201A] hover:underline cursor-pointer"
                >
                  {t.btnCreateAccount}
                </button>
              </div>
            </form>
          ) : !verifiedAccount ? (
            <form onSubmit={handleVerifyIdentity} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="fp-name" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldFullName}
                </label>
                <input
                  id="fp-name"
                  type="text"
                  autoComplete="name"
                  value={forgotName}
                  onChange={(e) => {
                    setForgotName(e.target.value);
                    setForgotError('');
                  }}
                  placeholder={t.fieldFullNamePlaceholder}
                  className="w-full min-h-[50px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="fp-phone" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldPhone}
                </label>
                <input
                  id="fp-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={forgotPhone}
                  onChange={(e) => {
                    setForgotPhone(e.target.value);
                    setForgotError('');
                  }}
                  placeholder={t.fieldPhonePlaceholder}
                  className="w-full min-h-[50px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base tabular-nums text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
              </div>

              {forgotError && (
                <p role="alert" className="text-sm font-medium text-[#991B1B]">
                  {forgotError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[54px] rounded-2xl bg-[#14532D] px-6 text-base font-semibold text-white hover:bg-[#0F3F22] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
              >
                {t.btnVerifyIdentity}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSaveNewPin} noValidate className="space-y-5">
              <div className="rounded-2xl bg-[#E8F1EC] p-4 text-sm font-medium text-[#14532D]">
                {formatMessage(t.forgotVerifiedMessage, { name: verifiedAccount.fullName })}
              </div>

              <PinInput
                id="fp-new-pin"
                label={t.newPinLabel}
                value={newPin}
                onChange={(val) => {
                  setNewPin(val);
                  setNewPinError('');
                }}
                error={newPinError}
                showLabel={t.show}
                hideLabel={t.hide}
                autoComplete="new-password"
              />

              <PinInput
                id="fp-confirm-pin"
                label={t.confirmNewPinLabel}
                value={confirmNewPin}
                onChange={(val) => {
                  setConfirmNewPin(val);
                  setConfirmNewPinError('');
                }}
                error={confirmNewPinError}
                showLabel={t.show}
                hideLabel={t.hide}
                autoComplete="new-password"
              />

              <button
                type="submit"
                className="w-full min-h-[54px] rounded-2xl bg-[#14532D] px-6 text-base font-semibold text-white hover:bg-[#0F3F22] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
              >
                {t.btnSetNewPin}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
