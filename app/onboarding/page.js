"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { updateProfile } from "@/actions/useractions";
import {
  User,
  Phone,
  MapPin,
  Building2,
  Map,
  Hash,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Validation rules                                                   */
/* ------------------------------------------------------------------ */

const validators = {
  name: (value) => {
    if (!value.trim()) return "Full name is required";
    if (value.trim().length < 3) return "Enter at least 3 characters";
    return "";
  },
  phone: (value) => {
    if (!value) return "Phone number is required";
    if (!/^\d+$/.test(value)) return "Only numbers are allowed";
    if (value.length !== 10) return "Enter exactly 10 digits";
    if (!/^[6-9]/.test(value)) return "Must start with 6, 7, 8 or 9";
    return "";
  },
  address: (value) => {
    if (!value.trim()) return "Address is required";
    if (value.trim().length < 10) return "Enter at least 10 characters";
    return "";
  },
  city: (value) => {
    if (!value.trim()) return "City is required";
    return "";
  },
  state: (value) => {
    if (!value.trim()) return "State is required";
    return "";
  },
  pincode: (value) => {
    if (!value) return "Pincode is required";
    if (!/^\d+$/.test(value)) return "Only numbers are allowed";
    if (value.length !== 6) return "Enter exactly 6 digits";
    return "";
  },
};

const initialValues = {
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

const fieldConfig = [
  { name: "name", label: "Full Name", icon: User, type: "text", placeholder: "Aarav Sharma", autoComplete: "name" },
  { name: "phone", label: "Phone Number", icon: Phone, type: "tel", placeholder: "98765 43210", autoComplete: "tel", inputMode: "numeric", maxLength: 10 },
  { name: "address", label: "Address", icon: MapPin, type: "textarea", placeholder: "Flat / House no., Street, Landmark", autoComplete: "street-address" },
  { name: "city", label: "City", icon: Building2, type: "text", placeholder: "Mumbai", autoComplete: "address-level2" },
  { name: "state", label: "State", icon: Map, type: "text", placeholder: "Maharashtra", autoComplete: "address-level1" },
  { name: "pincode", label: "Pincode", icon: Hash, type: "text", placeholder: "400001", autoComplete: "postal-code", inputMode: "numeric", maxLength: 6 },
];

/* ------------------------------------------------------------------ */
/*  Reusable field component                                           */
/* ------------------------------------------------------------------ */

function FormField({ config, value, error, touched, onChange, onBlur }) {
  const { name, label, icon: Icon, type, placeholder, autoComplete, inputMode, maxLength } = config;

  const isValid = touched && !error && value.length > 0;
  const isInvalid = touched && !!error;

  const baseClasses =
    "w-full rounded-2xl border bg-white px-4 py-3.5 pl-12 text-[15px] text-neutral-900 placeholder:text-neutral-400 outline-none transition-all duration-300 ease-out focus:ring-4";

  const stateClasses = isInvalid
    ? "border-red-400 focus:border-red-400 focus:ring-red-100"
    : isValid
    ? "border-emerald-400 focus:border-emerald-400 focus:ring-emerald-100"
    : "border-neutral-200 hover:border-neutral-300 focus:border-neutral-900 focus:ring-neutral-100";

  const InputTag = type === "textarea" ? "textarea" : "input";

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-500"
      >
        {label}
      </label>

      <div className="relative">
        <Icon
          className={`pointer-events-none absolute left-4 top-4 h-[18px] w-[18px] transition-colors duration-300 ${
            isInvalid ? "text-red-400" : isValid ? "text-emerald-500" : "text-neutral-400"
          }`}
        />

        <InputTag
          id={name}
          name={name}
          type={type === "textarea" ? undefined : type}
          rows={type === "textarea" ? 3 : undefined}
          inputMode={inputMode}
          maxLength={maxLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          className={`${baseClasses} ${stateClasses} ${type === "textarea" ? "resize-none pt-3.5" : ""}`}
        />

        {(isValid || isInvalid) && (
          <span className="absolute right-4 top-4">
            {isValid ? (
              <CheckCircle2 className="h-[18px] w-[18px] text-emerald-500 animate-[fadeIn_0.2s_ease-out]" />
            ) : (
              <AlertCircle className="h-[18px] w-[18px] text-red-400 animate-[fadeIn_0.2s_ease-out]" />
            )}
          </span>
        )}
      </div>

      <div className="min-h-[18px] px-1">
        {isInvalid && (
          <p className="text-xs text-red-500 animate-[slideDown_0.2s_ease-out]">{error}</p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

const Onboarding = () => {
  const router = useRouter();

  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const errors = useMemo(() => {
    return Object.keys(validators).reduce((acc, key) => {
      acc[key] = validators[key](values[key]);
      return acc;
    }, {});
  }, [values]);

  const isFormValid = useMemo(
    () => Object.values(errors).every((err) => err === ""),
    [errors]
  );

  const handleChange = useCallback((name, rawValue) => {
    let value = rawValue;
    if (name === "phone" || name === "pincode") {
      value = rawValue.replace(/\D/g, "");
    }
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
  }, [submitError]);

  const handleBlur = useCallback((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = Object.keys(validators).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    if (!isFormValid) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      await updateProfile({
        name: values.name.trim(),
        phone: values.phone,
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        pincode: values.pincode,
      });

      const callbackUrl = sessionStorage.getItem("callbackUrl") || "/";
      sessionStorage.removeItem("callbackUrl");
      router.replace(callbackUrl);
    } catch (err) {
      console.error(err);
      setSubmitError(
        "We couldn't save your details. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-lg">
        <div className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.02),0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-10">
          {/* HEADER */}
          <div className="mb-9 text-center">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900">
              <User className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-medium tracking-tight text-neutral-900 sm:text-3xl">
              Complete Your Profile
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
              A few details to personalize your delivery experience
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {fieldConfig.map((config) => (
              <FormField
                key={config.name}
                config={config}
                value={values[config.name]}
                error={errors[config.name]}
                touched={!!touched[config.name]}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            ))}

            {/* SUBMIT ERROR */}
            {submitError && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-red-100 bg-red-50/70 px-4 py-3.5 animate-[slideDown_0.25s_ease-out]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <p className="text-sm leading-relaxed text-red-600">{submitError}</p>
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={!isFormValid || submitting}
              className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-neutral-900 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 ease-out hover:bg-neutral-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400 disabled:active:scale-100"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving Details</span>
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* FOOTER */}
          <p className="mt-7 text-center text-xs leading-relaxed text-neutral-400">
            Your information is encrypted and used only for order delivery
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Onboarding;