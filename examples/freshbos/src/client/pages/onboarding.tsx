/** @jsxImportSource react */
import { useMemo, useState, type FormEvent } from "react";
import { APP_NAME } from "../../shared/app-info";
import { apiSend, errorMessage } from "../lib/api";
import { browserTimezone } from "../lib/session";
import {
  browserCountry,
  browserLocale,
  countryOptions,
  currencyOptions,
  defaultCurrencyForCountry,
  localeOptions,
  timezoneOptions,
} from "../lib/locale-options";
import { AuthLayout, FormError } from "./login";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function OnboardingWizard({ onFinished }: { onFinished: () => Promise<void> }) {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const initialCountry = useMemo(() => browserCountry(), []);
  const [business, setBusiness] = useState({
    name: "",
    country: initialCountry,
    currency: defaultCurrencyForCountry(initialCountry),
    timezone: browserTimezone(),
    locale: browserLocale(),
    address1: "",
    city: "",
    province: "",
    postalCode: "",
    phone: "",
    email: "",
    taxNumber: "",
  });

  const countries = useMemo(() => countryOptions(), []);
  const currencies = useMemo(() => currencyOptions(), []);
  const timezones = useMemo(() => timezoneOptions(), []);
  const locales = useMemo(() => localeOptions(), []);

  const setBiz = (key: keyof typeof business, value: string) => setBusiness((b) => ({ ...b, [key]: value }));

  const submitBusiness = async (e: FormEvent) => {
    e.preventDefault();
    if (!business.name.trim()) return setError("Enter your business name.");
    if (!business.country) return setError("Choose your country.");
    if (!business.currency) return setError("Choose your base currency.");
    if (!business.timezone) return setError("Choose your timezone.");
    if (business.email.trim() && !EMAIL_RE.test(business.email.trim())) return setError("The business email doesn't look right.");
    setError(null);
    setSubmitting(true);
    try {
      const trimmed = Object.fromEntries(Object.entries(business).map(([k, v]) => [k, v.trim()]));
      const optional = (v: string) => (v ? v : undefined);
      await apiSend("/api/setup", "POST", {
        business: {
          name: trimmed.name,
          country: trimmed.country,
          currency: trimmed.currency,
          timezone: trimmed.timezone,
          locale: optional(trimmed.locale),
          address1: optional(trimmed.address1),
          city: optional(trimmed.city),
          province: optional(trimmed.province),
          postalCode: optional(trimmed.postalCode),
          phone: optional(trimmed.phone),
          email: optional(trimmed.email),
          taxNumber: optional(trimmed.taxNumber),
        },
      });
      await onFinished();
    } catch (err) {
      setError(errorMessage(err, "Setup failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout wide>
      <form className="auth-form" onSubmit={submitBusiness} noValidate>
        <h1 className="auth-title">Welcome to {APP_NAME}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Let's set up your business. You can change any of this later in Settings.
        </p>
        <FormError message={error} />
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="biz-name">Business name *</label>
            <input id="biz-name" className="input" autoFocus placeholder="Acme Inc." value={business.name} onChange={(e) => setBiz("name", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-country">Country *</label>
            <select
              id="biz-country"
              className="select"
              value={business.country}
              onChange={(e) => {
                const country = e.target.value;
                setBusiness((b) => ({ ...b, country, currency: defaultCurrencyForCountry(country) || b.currency }));
              }}
            >
              <option value="">Choose a country…</option>
              {countries.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="biz-currency">Base currency *</label>
            <select id="biz-currency" className="select" value={business.currency} onChange={(e) => setBiz("currency", e.target.value)}>
              <option value="">Choose a currency…</option>
              {currencies.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="biz-timezone">Timezone *</label>
            <select id="biz-timezone" className="select" value={business.timezone} onChange={(e) => setBiz("timezone", e.target.value)}>
              {timezones.map((z) => (
                <option key={z.value} value={z.value}>{z.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="biz-locale">Number & date format</label>
            <select id="biz-locale" className="select" value={business.locale} onChange={(e) => setBiz("locale", e.target.value)}>
              {locales.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="biz-address">Street address</label>
            <input id="biz-address" className="input" autoComplete="street-address" value={business.address1} onChange={(e) => setBiz("address1", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-city">City</label>
            <input id="biz-city" className="input" autoComplete="address-level2" value={business.city} onChange={(e) => setBiz("city", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-province">State / province / region</label>
            <input id="biz-province" className="input" autoComplete="address-level1" value={business.province} onChange={(e) => setBiz("province", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-postal">Postal / ZIP code</label>
            <input id="biz-postal" className="input" autoComplete="postal-code" value={business.postalCode} onChange={(e) => setBiz("postalCode", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-phone">Phone</label>
            <input id="biz-phone" className="input" type="tel" autoComplete="tel" value={business.phone} onChange={(e) => setBiz("phone", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-email">Business email</label>
            <input id="biz-email" className="input" type="email" placeholder="billing@example.com" value={business.email} onChange={(e) => setBiz("email", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="biz-tax">Tax registration number</label>
            <input id="biz-tax" className="input" placeholder="Optional (VAT / GST / sales tax ID)" value={business.taxNumber} onChange={(e) => setBiz("taxNumber", e.target.value)} />
          </div>
        </div>
        <div className="auth-actions">
          <button type="submit" className="btn primary" disabled={submitting}>{submitting ? "Saving…" : "Set up business"}</button>
        </div>
      </form>
    </AuthLayout>
  );
}
