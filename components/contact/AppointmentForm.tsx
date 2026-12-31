"use client";

import { useState, useCallback, useId, cloneElement, isValidElement, type ReactElement } from "react";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICES, PRACTICE } from "@/lib/constants";
import { cn } from "@/lib/cn";

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  currentPatient: "yes" | "no";
  preferredDay: "mon-thu" | "friday" | "either";
  preferredTime: "morning" | "afternoon";
  service: string;
  insurance: string;
  message: string;
  consent: boolean;
}

const DAY_LABELS: Record<FormValues["preferredDay"], string> = {
  "mon-thu": "Mon to Thu",
  friday: "Friday",
  either: "Any weekday",
};

const inputBase =
  "w-full min-h-[52px] rounded-xl border bg-white px-4 py-3 text-navy placeholder:text-warmgray";

function serviceLabel(value: string) {
  if (value === "general-checkup") return "Checkup and cleaning";
  if (value === "not-sure") return "Not sure yet";
  return SERVICES.find((s) => s.slug === value)?.name ?? value;
}

export function AppointmentForm() {
  const [sent, setSent] = useState<FormValues | null>(null);
  const focusSuccess = useCallback((node: HTMLHeadingElement | null) => { node?.focus(); }, []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      currentPatient: "no",
      preferredDay: "either",
      preferredTime: "morning",
      service: "",
    },
  });

  /* Demo: nothing leaves the browser. A live site would post to the office here. */
  const onSubmit = (data: FormValues) => setSent(data);

  const fieldError = (name: keyof FormValues) =>
    errors[name] ? "border-red-700" : "border-navy/50";

  return (
    <div>
        {sent ? (
          <div className="py-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-teal-field text-white">
              <Check className="h-7 w-7" strokeWidth={3} aria-hidden="true" />
            </span>
            <h2 ref={focusSuccess} tabIndex={-1} className="mt-5 text-4xl font-extrabold">
              Demo request complete
            </h2>
            <p className="mt-3 max-w-[46ch] text-lg">
              Nothing was sent or saved, because Brightside is not a real office. On a live site the front desk would get
              this right away:
            </p>
            <dl className="mt-6 border-t-2 border-navy">
              {[
                ["Name", sent.fullName],
                ["Reason", serviceLabel(sent.service)],
                ["When", `${DAY_LABELS[sent.preferredDay]}, ${sent.preferredTime}`],
                ["Call back at", sent.phone],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-navy/15 py-3">
                  <dt>{k}</dt>
                  <dd className="text-right font-semibold text-navy [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
            <Button
              variant="outline"
              className="mt-7"
              onClick={() => {
                reset();
                setSent(null);
              }}
            >
              Start over
            </Button>
          </div>
        ) : (
          <form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold">
                Request an appointment
              </h2>
              <p className="mt-3 max-w-[52ch]">
                This is a demo form, so nothing you type is sent. For a dental
                emergency a real office would want you to call{" "}
                <a href={PRACTICE.phoneHref} className="font-medium text-teal-dark hover:underline">
                  {PRACTICE.phone}
                </a>
                .
              </p>
            </div>

            {/* Full name */}
            <Field label="Full name" required error={errors.fullName?.message}>
              <input
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                className={cn(inputBase, fieldError("fullName"))}
                {...register("fullName", { required: "Please enter your name" })}
              />
            </Field>

            {/* Phone + email */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Phone number"
                required
                error={errors.phone?.message}
              >
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="(916) 555-0100"
                  className={cn(inputBase, fieldError("phone"))}
                  {...register("phone", {
                    required: "Please enter a phone number",
                    minLength: { value: 7, message: "That number looks too short" },
                  })}
                />
              </Field>
              <Field label="Email address" required error={errors.email?.message}>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  className={cn(inputBase, fieldError("email"))}
                  {...register("email", {
                    required: "Please enter your email",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email",
                    },
                  })}
                />
              </Field>
            </div>

            {/* Current patient radios */}
            <fieldset>
              <legend className="mb-1.5 font-semibold text-navy">Are you a current patient?</legend>
              <div className="flex gap-3">
                {([
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ] as const).map((opt) => (
                  <label key={opt.value} className="flex-1">
                    <input
                      type="radio"
                      value={opt.value}
                      className="peer sr-only"
                      {...register("currentPatient")}
                    />
                    <span className="block cursor-pointer rounded-xl border-2 border-navy bg-white py-2.5 text-center font-semibold text-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-navy">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Preferred day + time */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Preferred day">
                <select
                  className={cn(inputBase, "border-navy/50")}
                  {...register("preferredDay")}
                >
                  <option value="mon-thu">Mon to Thu</option>
                  <option value="friday">Friday</option>
                  <option value="either">Any weekday</option>
                </select>
              </Field>
              <Field label="Preferred time">
                <select
                  className={cn(inputBase, "border-navy/50")}
                  {...register("preferredTime")}
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                </select>
              </Field>
            </div>

            {/* Service */}
            <Field label="What do you need?" required error={errors.service?.message}>
              <select
                className={cn(inputBase, fieldError("service"))}
                defaultValue=""
                {...register("service", { required: "Please choose a service" })}
              >
                <option value="" disabled>
                  Select a service…
                </option>
                <option value="general-checkup">Checkup and cleaning</option>
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
                <option value="not-sure">Not sure</option>
              </select>
            </Field>

            {/* Insurance */}
            <Field label="Dental insurance">
              <input
                type="text"
                placeholder="Plan name, or leave blank"
                className={cn(inputBase, "border-navy/50")}
                {...register("insurance")}
              />
            </Field>

            {/* Message */}
            <Field label="Anything we should know?">
              <textarea
                rows={4}
                placeholder="Tell us briefly what's going on…"
                className={cn(inputBase, "resize-none border-navy/50")}
                {...register("message")}
              />
            </Field>

            {/* Consent */}
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-1 h-5 w-5 shrink-0 accent-teal"
                  {...register("consent", {
                    required: "Please check this box so we can contact you",
                  })}
                />
                <span className="text-[0.95rem]">
                  I agree to be contacted by phone, text, or email about this
                  request. I will not include insurance ID numbers or detailed
                  medical history here.
                </span>
              </label>
              {errors.consent && (
                <p id="consent-error" role="alert" className="mt-1.5 text-sm text-red-700">
                  {errors.consent.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
            >
              Send request
            </Button>
          </form>
        )}
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  const control = isValidElement(children) ? cloneElement(children as ReactElement<Record<string, unknown>>, {
    id,
    "aria-required": required || undefined,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  }) : children;
  return (
    <div className="block">
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">
        {label}
        {required && <span className="text-teal"> *</span>}
      </label>
      {control}
      {error && <span id={`${id}-error`} role="alert" className="mt-1.5 block text-sm text-red-700">{error}</span>}
    </div>
  );
}
