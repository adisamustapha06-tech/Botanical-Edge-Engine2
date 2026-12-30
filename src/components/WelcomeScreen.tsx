import {
  ArrowRight,
  Check,
  FlaskConical,
  LogIn,
  ScanLine,
  ShoppingBasket,
  Sprout,
  UserPlus,
  UserRound,
  Users,
} from 'lucide-react';
import { IMAGES, type Language } from '../lib/constants';
import type { Translations } from '../lib/i18n';
import { AppPhoto } from './AppPhoto';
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
  const features = [
    {
      icon: ScanLine,
      photo: IMAGES.scanCrop,
      alt: t.imgScanCrop,
      title: t.featScanTitle,
      desc: t.featScanDesc,
    },
    {
      icon: FlaskConical,
      photo: IMAGES.mixQuantity,
      alt: t.imgMixQuantity,
      title: t.featMixTitle,
      desc: t.featMixDesc,
    },
    {
      icon: ShoppingBasket,
      photo: IMAGES.marketProduce,
      alt: t.imgMarketProduce,
      title: t.featSellTitle,
      desc: t.featSellDesc,
    },
  ];

  const benefits = [t.whyPoint1, t.whyPoint2, t.whyPoint3];

  const steps = [
    { num: '1', label: t.step1Label, photo: IMAGES.scanCrop, alt: t.imgStepPhoto, icon: ScanLine },
    { num: '2', label: t.step2Label, photo: IMAGES.mixQuantity, alt: t.imgStepAnswer, icon: FlaskConical },
    { num: '3', label: t.step3Label, photo: IMAGES.marketProduce, alt: t.imgStepSell, icon: ShoppingBasket },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#17201A] flex flex-col">
      {/* 1. Header: BEE on left, language switch on right */}
      <header className="w-full bg-white border-b border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandMark size="sm" subtitle={t.brandSubtitle} />
          <LanguageSwitch
            value={language}
            onChange={onLanguageChange}
            ariaLabel={t.fieldLanguage}
            compact
          />
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* 2 & 3. HERO PHOTO + SIGN-IN CARD */}
        <section className="w-full lg:max-w-6xl lg:mx-auto lg:px-8 lg:pt-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
            {/* Hero Photo */}
            <div className="relative w-full h-[38vh] min-h-[250px] max-h-[320px] lg:col-span-7 lg:h-[380px] lg:max-h-none lg:rounded-2xl overflow-hidden bg-[#14532D] shadow-sm">
              <div className="absolute inset-0">
                <AppPhoto
                  src={IMAGES.welcomeFarm}
                  alt={t.imgHeroFarmer}
                  width={896}
                  height={1200}
                  aspectClass="h-full w-full"
                  roundedClass="rounded-none"
                  objectPositionClass="object-[center_38%]"
                  priority
                  fallbackIcon={Sprout}
                  fallbackLabel={t.appName}
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#092415]/95 via-[#092415]/55 to-[#092415]/20"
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
                <p className="mt-2.5 text-[18px] sm:text-[19px] text-white leading-snug max-w-md">
                  {t.heroSubtitle}
                </p>
              </div>
            </div>

            {/* Sign-In Card: overlaps hero bottom by 40px on mobile, side-by-side top-aligned on desktop */}
            <div className="relative z-20 -mt-10 mx-4 sm:mx-6 lg:mx-0 lg:mt-0 lg:col-span-5">
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-[#E2E7DF]">
                <p className="hidden lg:block text-[18px] leading-relaxed text-[#4C5950] mb-5">
                  {t.welcomeLine}
                </p>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={onCreateAccount}
                    className="w-full min-h-[56px] rounded-2xl bg-[#14532D] px-5 py-3 text-[18px] font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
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
                    className="w-full min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 py-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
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
                    className="w-full min-h-[56px] rounded-2xl border border-[#C9D2C5] bg-[#F5F6F4] px-5 py-3 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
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
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9EDB8] bg-[#F0F9E4] px-5 py-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E4F4CD] active:scale-[0.99] transition-all flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-2.5 text-left leading-tight">
                      <Users className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                      <span>{t.tmSignInBtn}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-center text-sm text-[#4C5950]">
                  {t.onThisPhoneNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Below Hero + Card */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16 space-y-12 lg:space-y-16">
          {/* 4. WHAT BEE DOES — photo cards (16:10) with small lime icon in corner */}
          <section aria-labelledby="what-bee-heading">
            <h2
              id="what-bee-heading"
              className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#17201A]"
            >
              {t.whatBeeBefore}
              <span className="text-[#4D7C0F]">BEE</span>
              {t.whatBeeAfter}
            </h2>
            <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {features.map((feat) => (
                <article
                  key={feat.title}
                  className="rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden shadow-sm flex flex-col"
                >
                  <AppPhoto
                    src={feat.photo}
                    alt={feat.alt}
                    width={800}
                    height={500}
                    aspectClass="aspect-[16/10]"
                    roundedClass="rounded-none"
                    fallbackIcon={feat.icon}
                    fallbackLabel={feat.title}
                    cornerIcon={feat.icon}
                    cornerPosition="top-right"
                  />
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-display text-[22px] font-bold text-[#17201A] leading-tight">
                      {feat.title}
                    </h3>
                    <p className="text-[18px] leading-relaxed text-[#4C5950]">
                      {feat.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 5. WHY FARMERS USE IT */}
          <section
            aria-labelledby="why-farmers-heading"
            className="rounded-2xl bg-white border border-[#E2E7DF] px-6 py-6 lg:px-8 lg:py-7 shadow-sm"
          >
            <h2 id="why-farmers-heading" className="sr-only">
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

          {/* 6. HOW IT WORKS — 3 photo steps */}
          <section aria-labelledby="how-it-works-heading">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#17201A]"
            >
              {t.howTitle}
            </h2>
            <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />

            <ol className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
              {steps.map((step) => (
                <li
                  key={step.num}
                  className="rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden shadow-sm flex flex-col"
                >
                  <AppPhoto
                    src={step.photo}
                    alt={step.alt}
                    width={800}
                    height={500}
                    aspectClass="aspect-[16/10]"
                    roundedClass="rounded-none"
                    fallbackIcon={step.icon}
                    fallbackLabel={step.label}
                  />
                  <div className="p-4 sm:p-5 flex items-center gap-3">
                    <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-[#A3E635] text-lg font-black shrink-0 tabular-nums">
                      {step.num}
                    </span>
                    <span className="font-display text-[20px] sm:text-[22px] font-bold text-[#17201A] leading-tight">
                      {step.label}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>

      {/* 7. FOOTER */}
      <footer className="w-full bg-white border-t border-[#E2E7DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm sm:text-base leading-relaxed text-[#4C5950]">
            {t.footerSafetyNote}
          </p>
        </div>
      </footer>
    </div>
  );
}
