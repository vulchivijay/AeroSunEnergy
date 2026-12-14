"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Handshake,
  IndianRupee,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sun,
  UserRound,
  Zap,
} from "lucide-react";
import { FormDataNotice } from "@/app/components/forms/FormDataNotice";
import { useToast } from "@/app/components/ui/ToastContext";
import { useLocale, type Locale, type Translations } from "@/lib/LocaleContext";
import {
  electricityBillOptions,
  financingOptions,
  indianStates,
  solarNeedOptions,
} from "@/lib/contactFormOptions";
import { trackGoogleAdsConversion } from "@/lib/googleAdsConversion";
import { isDuplicateSubmissionError, submitWebsiteForm } from "@/lib/websiteFormSubmission";

type ContactFormContent = Translations["contact"]["form"];

const controlClasses =
  "mt-1.5 min-h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";
const selectClasses = `${controlClasses} appearance-none pr-10`;
const trustIcons = [BadgeCheck, Leaf, Landmark];

export default function ContactForm({
  content,
}: {
  content: ContactFormContent;
}) {
  const { locale, t } = useLocale();
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedSubmit, setSelectedSubmit] = useState<{
    locale: Locale;
    label: string;
  } | null>(null);
  const submitLabel =
    selectedSubmit?.locale === locale ? selectedSubmit.label : content.submit;

  useEffect(() => {
    const randomIndex = Math.floor(
      Math.random() * content.submitVariants.length,
    );
    // Keep the server-rendered label deterministic and choose a variant after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedSubmit({
      locale,
      label: content.submitVariants[randomIndex],
    });
  }, [content.submitVariants, locale]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);

    try {
      const referenceCode = await submitWebsiteForm("contact", {
        fullName: String(formData.get("fullName") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        solarNeed: String(formData.get("solarNeed") ?? "").trim(),
        state: String(formData.get("state") ?? "").trim(),
        townCity: String(formData.get("townCity") ?? "").trim(),
        monthlyAverageElectricityBill: String(
          formData.get("monthlyAverageElectricityBill") ?? "",
        ).trim(),
        interestedInFinancing: String(
          formData.get("interestedInFinancing") ?? "",
        ).trim(),
      });
      trackGoogleAdsConversion();
      toast.success(
        `${content.success} ${t.formSubmission.referenceLabel}: ${referenceCode}`,
      );
      form.reset();
    } catch (error) {
      toast.error(isDuplicateSubmissionError(error) ? t.formSubmission.duplicate : t.formSubmission.error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="relative isolate grid content-start gap-2 bg-gradient-to-br from-white to-[#f8fbff] p-5 sm:p-7 lg:p-8 xl:p-9"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center gap-3 pb-1">
        <span className="h-px flex-1 bg-emerald-200" aria-hidden="true" />
        <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-center text-xs font-bold leading-5 text-emerald-800 sm:text-sm">
          <Handshake className="h-5 w-5 shrink-0" aria-hidden="true" />
          {content.sustainableFuture}
        </span>
        <span className="h-px flex-1 bg-emerald-200" aria-hidden="true" />
      </div>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <UserRound className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.fullName}
          <span className="text-red-600" aria-hidden="true">*</span>
        </span>
        <div className="sm:ml-9">
          <input
            className={controlClasses}
            name="fullName"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            placeholder={content.fullNamePlaceholder}
          />
        </div>
      </label>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <Phone className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.phone}
          <span className="text-red-600" aria-hidden="true">*</span>
        </span>
        <div className="sm:ml-9">
          <input
            className={controlClasses}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="(?:\+?91)?[6-9][0-9]{9}"
            maxLength={13}
            required
            placeholder={content.phonePlaceholder}
          />
        </div>
      </label>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <Sun className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.solarNeed}
          <span className="text-red-600" aria-hidden="true">*</span>
        </span>
        <div className="relative sm:ml-9">
          <select
            className={selectClasses}
            name="solarNeed"
            required
            defaultValue=""
          >
            <option value="" disabled>
              {content.solarNeedPlaceholder}
            </option>
            {solarNeedOptions.map((option, index) => (
              <option key={option.value} value={option.value}>
                {content.solarNeedOptions[index]}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
        </div>
      </label>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
          <span className="flex items-center gap-2">
            <MapPin className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
            {content.townCity}
            <span className="text-red-600" aria-hidden="true">*</span>
          </span>
          <div className="sm:ml-9">
            <input
              className={controlClasses}
              name="townCity"
              type="text"
              autoComplete="address-level2"
              minLength={2}
              maxLength={100}
              required
              placeholder={content.townCityPlaceholder}
            />
          </div>
        </label>

        <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
          <span className="flex items-center gap-2">
            <MapPin className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
            {content.state}
            <span className="text-red-600" aria-hidden="true">*</span>
          </span>
          <div className="relative sm:ml-9">
            <select
              className={selectClasses}
              name="state"
              required
              defaultValue=""
            >
              <option value="" disabled>
                {content.statePlaceholder}
              </option>
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
          </div>
        </label>
      </div>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <Zap className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.monthlyAverageElectricityBill}
          <span className="text-red-600" aria-hidden="true">*</span>
        </span>
        <div className="relative sm:ml-9">
          <select
            className={selectClasses}
            name="monthlyAverageElectricityBill"
            required
            defaultValue=""
          >
            <option value="" disabled>
              {content.monthlyAverageElectricityBillPlaceholder}
            </option>
            {electricityBillOptions.map((option, index) => (
              <option key={option.value} value={option.value}>
                {content.electricityBillOptions[index]}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
        </div>
      </label>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <IndianRupee className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.interestedInFinancing}
        </span>
        <div className="relative sm:ml-9">
          <select
            className={selectClasses}
            name="interestedInFinancing"
            defaultValue=""
          >
            <option value="" disabled>
              {content.interestedInFinancingPlaceholder}
            </option>
            {financingOptions.map((option, index) => (
              <option key={option.value} value={option.value}>
                {content.financingOptions[index]}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" aria-hidden="true" />
        </div>
      </label>

      <label className="block min-w-0 text-xs font-bold leading-5 text-slate-900 sm:text-sm">
        <span className="flex items-center gap-2">
          <Mail className="h-5 w-5 shrink-0 text-[#0b4385]" aria-hidden="true" />
          {content.email}
          <span className="text-red-600" aria-hidden="true">*</span>
        </span>
        <div className="sm:ml-9">
          <input
            className={controlClasses}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder={content.emailPlaceholder}
          />
        </div>
      </label>

      <div className="grid gap-2 pt-1">
        <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
          <ShieldCheck className="h-7 w-7 shrink-0 text-emerald-700" aria-hidden="true" />
          <FormDataNotice className="text-slate-700" />
        </div>
        <button
          className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-lime-500 via-emerald-600 to-emerald-800 px-5 py-3 text-base font-bold text-white shadow-[0_8px_18px_-8px_rgba(5,150,105,0.65)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(5,150,105,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 disabled:cursor-wait disabled:opacity-70 tracking-normal"
          type="submit"
          disabled={isSubmitting}
        >
          <Send className="h-5 w-5 -rotate-12" aria-hidden="true" />
          {isSubmitting ? t.formSubmission.saving : submitLabel}
          <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>

      <div className="relative isolate grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 pt-4">

        {content.trustBadges.map((badge, index) => {
          const Icon = trustIcons[index] ?? BadgeCheck
          return (
            <div key={badge} className="relative z-10 flex min-w-0 items-center justify-center gap-1.5 px-2 text-center text-[10px] font-semibold leading-4 text-slate-700 sm:gap-2 sm:text-xs">
              <Icon className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{badge}</span>
            </div>
          )
        })}
      </div>

      
    </form>
  );
}
