import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FlaskConical,
  LogIn,
  ScanLine,
  ShoppingBasket,
  UserPlus,
  UserRound,
  Users,
} from 'lucide-react';
import { IMAGES, type Language } from '../lib/constants';
import type { Translations } from '../lib/i18n';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';

interface WelcomeScreenProps {
  t: Translations;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onCreateAccount: () => void;
  onSignIn: () => void;
  onContinueGuest: () => void;
  onTeamSignIn: () => void;
}

export function WelcomeScreen({
  t,
  language,
  onLanguageChange,
  onCreateAccount,
  onSignIn,
  onContinueGuest,
  onTeamSignIn,
}: WelcomeScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const features = [
    {
      icon: ScanLine,
      title: t.featScanTitle,
      desc: t.featScanDesc,
    },
    {
      icon: FlaskConical,
      title: t.featMixTitle,
      desc: t.featMixDesc,
    },
    {
      icon: ShoppingBasket,
      title: t.featSellTitle,
      desc: t.featSellDesc,
    },
  ];

  const benefits = [t.whyPoint1, t.whyPoint2, t.whyPoint3];

  const steps = [
    { num: '1', label: t.step1Label },
    { num: '2', label: t.step2Label },
    { num: '3', label: t.step3Label },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#17201A] flex flex-col">
      {/* 1. Header: BEE on left, language switch on right, no empty space under it */}
      <header className="w-full bg-white border-b border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <BrandMark size="sm" />
          <LanguageSwitch
            value={language}
            onChange={onLanguageChange}
            ariaLabel={t.fieldLanguage}
            compact
          />
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* 2 & 3. HERO PHOTO + SIGN-IN CARD
            - Phones: full-width hero ~40% height right under header, sign-in card overlaps bottom by 40px
            - Desktop (lg+): two-column layout side by side, top-aligned */}
        <section className="w-full lg:max-w-6xl lg:mx-auto lg:px-8 lg:pt-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
            {/* Hero Photo */}
            <div className="relative w-full h-[38vh] min-h-[230px] max-h-[300px] lg:col-span-7 lg:h-[360px] lg:max-h-none lg:rounded-3xl overflow-hidden bg-[#14532D]">
              {!imgFailed ? (
                <img
                  src={IMAGES.welcomeFarm}
                  alt="Sunlit Nigerian maize and cassava farm"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#14532D] via-[#1B6638] to-[#0F3F22]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1C11]/90 via-[#0B1C11]/45 to-[#0B1C11]/20"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full flex flex-col justify-end px-5 pb-14 lg:p-9">
                <h1
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-white leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.heroPart1}
                  <span className="text-[#A3E635]">{t.heroHighlight}</span>
                  {t.heroPart2}
                </h1>
                <p className="mt-2.5 text-sm sm:text-base lg:text-lg text-white/95 leading-snug max-w-md">
                  {t.heroSubtitle}
                </p>
              </div>
            </div>

            {/* Sign-In Card: overlaps hero bottom by 40px on mobile, side-by-side top-aligned on desktop */}
            <div className="relative z-20 -mt-10 mx-4 sm:mx-6 lg:mx-0 lg:mt-0 lg:col-span-5">
              <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-7 shadow-md border border-[#E2E7DF]">
                <p className="hidden lg:block text-sm leading-relaxed text-[#4C5950] mb-5">
                  {t.welcomeLine}
                </p>

                <div className="space-y-2.5 lg:space-y-3">
                  <button
                    type="button"
                    onClick={onCreateAccount}
                    className="w-full min-h-[48px] lg:min-h-[54px] rounded-2xl bg-[#14532D] px-4 sm:px-5 py-3 text-[15px] sm:text-base font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                      <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{t.btnCreateAccount}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onSignIn}
                    className="w-full min-h-[48px] lg:min-h-[54px] rounded-2xl border-2 border-[#14532D] bg-white px-4 sm:px-5 py-3 text-[15px] sm:text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                      <LogIn className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{t.btnSignIn}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onContinueGuest}
                    className="w-full min-h-[48px] lg:min-h-[54px] rounded-2xl border border-[#C9D2C5] bg-[#F5F6F4] px-4 sm:px-5 py-3 text-[15px] sm:text-base font-bold text-[#17201A] hover:bg-[#ECEFE9] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2.5 text-left leading-tight">
                      <UserRound className="h-5 w-5 shrink-0 text-[#4C5950]" aria-hidden="true" />
                      <span>{t.btnContinueGuest}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#4C5950]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onTeamSignIn}
                    className="w-full min-h-[48px] lg:min-h-[54px] rounded-2xl border border-[#D9EDB8] bg-[#F0F9E4] px-4 sm:px-5 py-3 text-[15px] sm:text-base font-bold text-[#14532D] hover:bg-[#E4F4CD] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2.5 text-left leading-tight">
                      <Users className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                      <span>{t.tmSignInBtn}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-3.5 text-center text-xs text-[#4C5950]">
                  {t.onThisPhoneNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Below Hero + Card: even spacing (44-48px mobile, 72-80px desktop) */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-20 space-y-12 lg:space-y-20">
          {/* 4. WHAT BEE DOES */}
          <section aria-labelledby="what-bee-heading">
            <h2
              id="what-bee-heading"
              className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#17201A]"
            >
              {t.whatBeeBefore}
              <span className="text-[#4D7C0F]">BEE</span>
              {t.whatBeeAfter}
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl bg-white border border-[#E2E7DF] p-6 flex flex-col gap-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#F0F9E4] flex items-center justify-center shrink-0">
                      <Icon
                        className="h-6 w-6 text-[#4D7C0F]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#17201A]">
                      {feat.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4C5950]">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. WHY FARMERS USE IT */}
          <section
            aria-labelledby="why-farmers-heading"
            className="rounded-2xl bg-white border border-[#E2E7DF] px-6 py-6 lg:px-8 lg:py-7"
          >
            <h2 id="why-farmers-heading" className="sr-only">
              {t.whyTitle}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {benefits.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-base font-bold text-[#17201A]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D] text-[#A3E635] shrink-0">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. HOW IT WORKS */}
          <section aria-labelledby="how-it-works-heading">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#17201A]"
            >
              {t.howTitle}
            </h2>
            <ol className="mt-6 grid grid-cols-3 gap-3 sm:gap-6">
              {steps.map((step) => (
                <li
                  key={step.num}
                  className="rounded-2xl bg-white border border-[#E2E7DF] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                >
                  <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-[#A3E635] text-lg font-black shrink-0 tabular-nums">
                    {step.num}
                  </span>
                  <span className="font-display text-base sm:text-xl font-bold text-[#17201A]">
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>

      {/* 7. FOOTER */}
      <footer className="w-full bg-white border-t border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs sm:text-sm leading-relaxed text-[#4C5950]">
            {t.footerSafetyNote}
          </p>
        </div>
      </footer>
    </div>
  );
}
