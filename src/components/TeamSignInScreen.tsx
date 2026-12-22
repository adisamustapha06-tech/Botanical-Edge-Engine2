import { useState } from 'react';
import { ArrowLeft, LogIn, Users } from 'lucide-react';
import type { Language } from '../lib/constants';
import type { Translations } from '../lib/i18n';
import { signInMember, type TeamSession } from '../lib/teamService';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { PinInput } from './PinInput';

interface TeamSignInScreenProps {
  t: Translations;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBack: () => void;
  onSuccess: (session: TeamSession) => void;
}

export function TeamSignInScreen({
  t,
  language,
  onLanguageChange,
  onBack,
  onSuccess,
}: TeamSignInScreenProps) {
  const [farmCode, setFarmCode] = useState('');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await signInMember(farmCode, phone, pin);
    setSubmitting(false);

    if (!res.ok) {
      if (res.reason === 'invalid_code') setError(t.tmErrInvalidCode);
      else if (res.reason === 'paused') setError(t.tmErrPaused);
      else setError(t.tmErrInvalidCreds);
      return;
    }

    onSuccess(res.session);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#17201A] flex flex-col">
      <header className="w-full bg-white border-b border-[#E2E7DF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandMark size="sm" />
          <LanguageSwitch
            value={language}
            onChange={onLanguageChange}
            ariaLabel={t.fieldLanguage}
            compact
          />
        </div>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="h-12 w-12 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center">
              <Users className="h-6 w-6 text-[#4D7C0F]" aria-hidden="true" />
            </div>
            <h1 className="font-display text-[28px] sm:text-[32px] font-black text-[#17201A]">
              {t.tmSignInTitle}
            </h1>
            <p className="text-[18px] text-[#4C5950]">{t.tmSignInSubtitle}</p>
          </div>

          <p className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-3.5 text-[16px] text-[#17201A]">
            {t.tmDeviceNote}
          </p>

          {error && (
            <p
              role="alert"
              className="rounded-2xl bg-[#FEE2E2] border border-[#FECACA] p-4 text-[18px] font-bold text-[#991B1B]"
            >
              {error}
            </p>
          )}

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.tmFarmCodeLabel}</span>
              <input
                type="text"
                required
                autoCapitalize="characters"
                value={farmCode}
                onChange={(e) => setFarmCode(e.target.value.toUpperCase())}
                placeholder={t.tmFarmCodePlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[20px] font-bold tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.tmPhoneLabel}</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0803 123 4567"
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <PinInput
              id="team-signin-pin"
              label={t.tmPinLabel}
              value={pin}
              onChange={setPin}
              showLabel={t.show}
              hideLabel={t.hide}
            />

            <button
              type="submit"
              disabled={submitting || pin.length !== 4 || !farmCode.trim() || !phone.trim()}
              className="w-full min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] disabled:opacity-50 inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <LogIn className="h-5 w-5 text-[#A3E635]" aria-hidden="true" />
              <span>{t.tmSignInBtn}</span>
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
