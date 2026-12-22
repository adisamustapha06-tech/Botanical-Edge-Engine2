import { useRef, useState } from 'react';
import { ArrowLeft, Plus, ShoppingBasket, Sprout, X } from 'lucide-react';
import {
  BUYER_TYPES,
  COMMON_CROPS,
  LANGUAGES,
  NIGERIAN_STATES,
  type AccountRole,
  type BuyerType,
  type Language,
} from '../lib/constants';
import {
  createAccount,
  getGuestRecordCount,
  isValidPhone,
  isValidPin,
  type UserProfile,
} from '../lib/accountService';
import { formatMessage, type Translations } from '../lib/i18n';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { PinInput } from './PinInput';

interface CreateAccountScreenProps {
  t: Translations;
  language: Language;
  initialRole?: AccountRole;
  onLanguageChange: (lang: Language) => void;
  onBack: () => void;
  onSuccess: (user: UserProfile, movedGuestCount: number) => void;
  onGoSignIn: () => void;
}

type FieldErrors = Partial<
  Record<
    | 'fullName'
    | 'phone'
    | 'pin'
    | 'confirmPin'
    | 'state'
    | 'businessName'
    | 'buyerType'
    | 'terms',
    string
  >
>;

export function CreateAccountScreen({
  t,
  language,
  initialRole = 'farmer',
  onLanguageChange,
  onBack,
  onSuccess,
  onGoSignIn,
}: CreateAccountScreenProps) {
  const guestCount = getGuestRecordCount();

  const [role, setRole] = useState<AccountRole>(initialRole);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [accountLang, setAccountLang] = useState<Language>(language);
  const [state, setState] = useState('');

  // Farmer extras
  const [farmLocation, setFarmLocation] = useState('');
  const [farmsForFamily, setFarmsForFamily] = useState(false);

  // Buyer extras
  const [businessName, setBusinessName] = useState('');
  const [buyerType, setBuyerType] = useState<BuyerType | ''>('');
  const [areasServed, setAreasServed] = useState('');
  const [cropsWanted, setCropsWanted] = useState<string[]>([]);
  const [customCrop, setCustomCrop] = useState('');

  // Consent & guest migration
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [moveGuestRecords, setMoveGuestRecords] = useState(guestCount > 0);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleTopLangChange = (nextLang: Language) => {
    setAccountLang(nextLang);
    onLanguageChange(nextLang);
  };

  const toggleCrop = (crop: string) => {
    setCropsWanted((prev) =>
      prev.includes(crop) ? prev.filter((item) => item !== crop) : [...prev, crop],
    );
  };

  const handleAddCustomCrop = () => {
    const clean = customCrop.trim();
    if (!clean) return;
    if (!cropsWanted.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      setCropsWanted((prev) => [...prev, clean.slice(0, 40)]);
    }
    setCustomCrop('');
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: FieldErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = t.errFullName;
    }
    if (!phone.trim()) {
      nextErrors.phone = t.errPhone;
    } else if (!isValidPhone(phone)) {
      nextErrors.phone = t.errPhoneInvalid;
    }
    if (!isValidPin(pin)) {
      nextErrors.pin = t.errPinLength;
    }
    if (!isValidPin(confirmPin)) {
      nextErrors.confirmPin = t.errPinLength;
    } else if (pin !== confirmPin) {
      nextErrors.confirmPin = t.errPinMismatch;
    }
    if (!state) {
      nextErrors.state = t.errState;
    }
    if (role === 'buyer') {
      if (!businessName.trim()) {
        nextErrors.businessName = t.errBusinessName;
      }
      if (!buyerType) {
        nextErrors.buyerType = t.errBuyerType;
      }
    }
    if (!termsAccepted) {
      nextErrors.terms = t.errTerms;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      const targetEl = formRef.current?.querySelector(`[data-field="${firstKey}"]`);
      if (targetEl instanceof HTMLElement) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setSubmitting(true);
    const result = await createAccount({
      role,
      fullName,
      phone,
      pin,
      language: accountLang,
      state,
      farmer: { farmLocation, farmsForFamily },
      buyer: {
        businessName,
        buyerType: (buyerType || 'market_trader') as BuyerType,
        areasServed,
        cropsWanted,
      },
      termsAccepted,
      moveGuestRecords: guestCount > 0 && moveGuestRecords,
    });
    setSubmitting(false);

    if (!result.ok) {
      if (result.code === 'errPhoneExists') {
        setErrors({ phone: t.errPhoneExists });
      } else if (result.code === 'errFullName') {
        setErrors({ fullName: t.errFullName });
      } else if (result.code === 'errPhone' || result.code === 'errPhoneInvalid') {
        setErrors({ phone: result.code === 'errPhone' ? t.errPhone : t.errPhoneInvalid });
      } else if (result.code === 'errPinLength') {
        setErrors({ pin: t.errPinLength });
      } else if (result.code === 'errState') {
        setErrors({ state: t.errState });
      } else if (result.code === 'errBusinessName') {
        setErrors({ businessName: t.errBusinessName });
      } else if (result.code === 'errBuyerType') {
        setErrors({ buyerType: t.errBuyerType });
      } else if (result.code === 'errTerms') {
        setErrors({ terms: t.errTerms });
      }
      return;
    }

    onSuccess(result.data.user, result.data.movedGuestCount);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F4] flex flex-col">
      <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.back}</span>
        </button>
        <LanguageSwitch
          value={language}
          onChange={handleTopLangChange}
          ariaLabel={t.fieldLanguage}
          compact
        />
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-4 pb-12">
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-sm border border-[#E2E7DF]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17201A]">
                {t.createTitle}
              </h1>
              <p className="mt-1 text-sm text-[#4C5950]">{t.createSubtitle}</p>
            </div>
            <div className="hidden sm:block">
              <BrandMark size="sm" />
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
            {/* Role selection */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#17201A] mb-2.5">
                {t.rolePrompt}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  aria-pressed={role === 'farmer'}
                  className={`min-h-[60px] rounded-2xl border-2 px-4 py-3 flex items-center gap-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-1 ${
                    role === 'farmer'
                      ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                      : 'border-[#D9DFD6] bg-white text-[#17201A] hover:border-[#9CA898]'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                      role === 'farmer' ? 'bg-[#14532D] text-white' : 'bg-[#ECEFE9] text-[#4C5950]'
                    }`}
                  >
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-base">{t.roleFarmer}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  aria-pressed={role === 'buyer'}
                  className={`min-h-[60px] rounded-2xl border-2 px-4 py-3 flex items-center gap-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-1 ${
                    role === 'buyer'
                      ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                      : 'border-[#D9DFD6] bg-white text-[#17201A] hover:border-[#9CA898]'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                      role === 'buyer' ? 'bg-[#14532D] text-white' : 'bg-[#ECEFE9] text-[#4C5950]'
                    }`}
                  >
                    <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-base">{t.roleBuyer}</span>
                </button>
              </div>
            </fieldset>

            {/* Offer to migrate existing guest records */}
            {guestCount > 0 && (
              <div className="rounded-2xl bg-[#FEF3E2] border border-[#F2D19A] p-4 space-y-2.5">
                <p className="text-sm font-semibold text-[#78350F]">{t.moveGuestTitle}</p>
                <p className="text-sm text-[#78350F]/90">
                  {formatMessage(t.moveGuestBody, { count: guestCount })}
                </p>
                <label className="inline-flex min-h-[40px] items-center gap-3 cursor-pointer text-sm font-semibold text-[#78350F]">
                  <input
                    type="checkbox"
                    checked={moveGuestRecords}
                    onChange={(e) => setMoveGuestRecords(e.target.checked)}
                    className="h-5 w-5 rounded border-[#B45309] accent-[#14532D]"
                  />
                  <span>{t.moveGuestCheckbox}</span>
                </label>
              </div>
            )}

            {/* Common account fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div data-field="fullName" className="space-y-1.5 sm:col-span-2">
                <label htmlFor="ca-name" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldFullName}
                </label>
                <input
                  id="ca-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError('fullName');
                  }}
                  placeholder={t.fieldFullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    errors.fullName ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div data-field="phone" className="space-y-1.5 sm:col-span-2">
                <label htmlFor="ca-phone" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldPhone}
                </label>
                <input
                  id="ca-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearFieldError('phone');
                  }}
                  placeholder={t.fieldPhonePlaceholder}
                  aria-invalid={Boolean(errors.phone)}
                  className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base tabular-nums text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    errors.phone ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                  }`}
                />
                {errors.phone && (
                  <div className="space-y-1">
                    <p role="alert" className="text-sm font-medium text-[#991B1B]">
                      {errors.phone}
                    </p>
                    {errors.phone === t.errPhoneExists && (
                      <button
                        type="button"
                        onClick={onGoSignIn}
                        className="text-sm font-semibold text-[#14532D] underline cursor-pointer"
                      >
                        {t.btnSignIn}
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div data-field="pin">
                <PinInput
                  id="ca-pin"
                  label={t.fieldPin}
                  value={pin}
                  onChange={(val) => {
                    setPin(val);
                    clearFieldError('pin');
                    if (errors.confirmPin && val === confirmPin) {
                      clearFieldError('confirmPin');
                    }
                  }}
                  error={errors.pin}
                  hint={t.fieldPinHint}
                  showLabel={t.show}
                  hideLabel={t.hide}
                  autoComplete="new-password"
                />
              </div>

              <div data-field="confirmPin">
                <PinInput
                  id="ca-confirm-pin"
                  label={t.fieldConfirmPin}
                  value={confirmPin}
                  onChange={(val) => {
                    setConfirmPin(val);
                    clearFieldError('confirmPin');
                  }}
                  error={errors.confirmPin}
                  showLabel={t.show}
                  hideLabel={t.hide}
                  autoComplete="new-password"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ca-lang" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldLanguage}
                </label>
                <select
                  id="ca-lang"
                  value={accountLang}
                  onChange={(e) => {
                    const next = e.target.value as Language;
                    setAccountLang(next);
                    onLanguageChange(next);
                  }}
                  className="w-full min-h-[50px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName} ({l.label})
                    </option>
                  ))}
                </select>
              </div>

              <div data-field="state" className="space-y-1.5">
                <label htmlFor="ca-state" className="block text-sm font-semibold text-[#17201A]">
                  {t.fieldState}
                </label>
                <select
                  id="ca-state"
                  value={state}
                  onChange={(e) => {
                    setState(e.target.value);
                    clearFieldError('state');
                  }}
                  aria-invalid={Boolean(errors.state)}
                  className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    errors.state ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                  }`}
                >
                  <option value="">{t.selectStatePlaceholder}</option>
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {errors.state}
                  </p>
                )}
              </div>
            </div>

            {/* Farmer Extras */}
            {role === 'farmer' && (
              <div className="pt-5 border-t border-[#E2E7DF] space-y-4">
                <h2 className="font-display text-lg font-bold text-[#17201A]">
                  {t.farmerExtrasTitle}
                </h2>
                <div className="space-y-1.5">
                  <label htmlFor="ca-farm-loc" className="block text-sm font-semibold text-[#17201A]">
                    {t.fieldFarmLocation}{' '}
                    <span className="font-normal text-[#4C5950]">({t.optional})</span>
                  </label>
                  <input
                    id="ca-farm-loc"
                    type="text"
                    value={farmLocation}
                    onChange={(e) => setFarmLocation(e.target.value)}
                    placeholder={t.fieldFarmLocationPlaceholder}
                    className="w-full min-h-[50px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-xl bg-[#F5F6F4] p-4 cursor-pointer min-h-[54px]">
                  <input
                    type="checkbox"
                    checked={farmsForFamily}
                    onChange={(e) => setFarmsForFamily(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#14532D]"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-[#17201A]">
                      {t.fieldFamilyFarm}
                    </span>
                    <span className="block text-xs text-[#4C5950] mt-0.5">
                      {t.fieldFamilyFarmHelp}
                    </span>
                  </span>
                </label>
              </div>
            )}

            {/* Buyer Extras */}
            {role === 'buyer' && (
              <div className="pt-5 border-t border-[#E2E7DF] space-y-4">
                <h2 className="font-display text-lg font-bold text-[#17201A]">
                  {t.buyerExtrasTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div data-field="businessName" className="space-y-1.5">
                    <label htmlFor="ca-biz" className="block text-sm font-semibold text-[#17201A]">
                      {t.fieldBusinessName}
                    </label>
                    <input
                      id="ca-biz"
                      type="text"
                      value={businessName}
                      onChange={(e) => {
                        setBusinessName(e.target.value);
                        clearFieldError('businessName');
                      }}
                      placeholder={t.fieldBusinessNamePlaceholder}
                      aria-invalid={Boolean(errors.businessName)}
                      className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                        errors.businessName ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                      }`}
                    />
                    {errors.businessName && (
                      <p role="alert" className="text-sm font-medium text-[#991B1B]">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div data-field="buyerType" className="space-y-1.5">
                    <label htmlFor="ca-btype" className="block text-sm font-semibold text-[#17201A]">
                      {t.fieldBuyerType}
                    </label>
                    <select
                      id="ca-btype"
                      value={buyerType}
                      onChange={(e) => {
                        setBuyerType(e.target.value as BuyerType | '');
                        clearFieldError('buyerType');
                      }}
                      aria-invalid={Boolean(errors.buyerType)}
                      className={`w-full min-h-[50px] rounded-xl border bg-white px-4 text-base text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                        errors.buyerType ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5]'
                      }`}
                    >
                      <option value="">{t.selectBuyerTypePlaceholder}</option>
                      {BUYER_TYPES.map((bt) => (
                        <option key={bt} value={bt}>
                          {t.buyerTypes[bt]}
                        </option>
                      ))}
                    </select>
                    {errors.buyerType && (
                      <p role="alert" className="text-sm font-medium text-[#991B1B]">
                        {errors.buyerType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label htmlFor="ca-areas" className="block text-sm font-semibold text-[#17201A]">
                      {t.fieldAreasServed}{' '}
                      <span className="font-normal text-[#4C5950]">({t.optional})</span>
                    </label>
                    <input
                      id="ca-areas"
                      type="text"
                      value={areasServed}
                      onChange={(e) => setAreasServed(e.target.value)}
                      placeholder={t.fieldAreasServedPlaceholder}
                      className="w-full min-h-[50px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="block text-sm font-semibold text-[#17201A]">
                    {t.fieldCropsWanted}{' '}
                    <span className="font-normal text-[#4C5950]">({t.optional})</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_CROPS.map((crop) => {
                      const active = cropsWanted.includes(crop);
                      return (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => toggleCrop(crop)}
                          aria-pressed={active}
                          className={`min-h-[40px] rounded-xl px-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                            active
                              ? 'bg-[#14532D] text-white'
                              : 'bg-[#ECEFE9] text-[#17201A] hover:bg-[#DFE5DA]'
                          }`}
                        >
                          {crop}
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom crops added by user */}
                  {cropsWanted.filter((c) => !COMMON_CROPS.includes(c)).length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {cropsWanted
                        .filter((c) => !COMMON_CROPS.includes(c))
                        .map((crop) => (
                          <button
                            key={crop}
                            type="button"
                            onClick={() => toggleCrop(crop)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#14532D] px-3 text-sm font-medium text-white cursor-pointer"
                          >
                            <span>{crop}</span>
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ))}
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={customCrop}
                      onChange={(e) => setCustomCrop(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomCrop();
                        }
                      }}
                      placeholder={t.fieldCustomCropPlaceholder}
                      className="flex-1 min-h-[46px] rounded-xl border border-[#C9D2C5] bg-white px-3.5 text-sm text-[#17201A] placeholder:text-[#8C9890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomCrop}
                      className="min-h-[46px] inline-flex items-center gap-1.5 rounded-xl bg-[#ECEFE9] px-4 text-sm font-semibold text-[#17201A] hover:bg-[#DFE5DA] cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t.btnAddCrop}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Plain-language privacy notice + Terms checkbox */}
            <div data-field="terms" className="pt-5 border-t border-[#E2E7DF] space-y-3">
              <div className="rounded-xl bg-[#F5F6F4] p-4">
                <p className="text-xs font-semibold text-[#17201A]">{t.privacyNoticeTitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4C5950]">
                  {t.privacyNoticeBody}
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => {
                    setTermsAccepted(e.target.checked);
                    clearFieldError('terms');
                  }}
                  aria-invalid={Boolean(errors.terms)}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#14532D]"
                />
                <span className="text-sm font-semibold text-[#17201A]">
                  {t.termsAgreeLabel}
                </span>
              </label>
              {errors.terms && (
                <p role="alert" className="text-sm font-medium text-[#991B1B]">
                  {errors.terms}
                </p>
              )}
            </div>

            {/* Submit button — always responds */}
            <button
              type="submit"
              className="w-full min-h-[54px] rounded-2xl bg-[#14532D] px-6 text-base font-semibold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
            >
              {submitting ? '…' : t.btnCreateAccount}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
