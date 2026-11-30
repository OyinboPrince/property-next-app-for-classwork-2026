"use client";

import { useActionState, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaPaperPlane,
  FaCommentDots,
  FaCheckCircle,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaShieldAlt,
} from "react-icons/fa";
import { addMessage } from "@/app/actions/addMessage";

const initialState = {
  error: "",
  submitted: false,
  message: "",
  values: null,
};

// Wraps the server action so we can keep what the user typed.
// React 19 resets uncontrolled form fields after every action,
// which would wipe the form whenever validation fails.
async function submitMessage(prevState, formData) {
  const result = await addMessage(prevState, formData);

  return {
    ...result,
    values: {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      body: String(formData.get("body") ?? ""),
    },
  };
}

const inputBase =
  "w-full rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";
const inputWithIcon = `${inputBase} py-3 pl-11 pr-4`;
const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

function Required() {
  return <span className="text-red-500">*</span>;
}

function IconField({
  id,
  label,
  icon: Icon,
  required = false,
  optional = false,
  ...inputProps
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label} {required && <Required />}
        {optional && (
          <span className="font-normal text-slate-400">(optional)</span>
        )}
      </label>

      <div className="relative">
        <Icon
          aria-hidden="true"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          id={id}
          name={id}
          required={required}
          className={inputWithIcon}
          {...inputProps}
        />
      </div>
    </div>
  );
}

const alertStyles = {
  error: "border-red-200 bg-red-50 text-red-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  success: "border-green-200 bg-green-50 text-green-800",
};

function Alert({ variant, icon: Icon, children }) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex gap-3 rounded-xl border p-4 text-sm ${alertStyles[variant]}`}
    >
      <Icon className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

export default function PropertyContactForm({
  propertyId,
  propertyName = "this property",
  sellerName = "the property owner",
  userName = "",
  userEmail = "",
}) {
  const [state, formAction, isPending] = useActionState(
    submitMessage,
    initialState
  );
  const [dismissed, setDismissed] = useState(null);

  const showSuccess = state.submitted && state !== dismissed;
  const missingProperty = !propertyId;

  // After a successful send, go back to fresh defaults.
  // After an error, keep what the user typed.
  const values = state.submitted ? null : state.values;

  const defaultBody = `Hello ${sellerName}, I'm interested in ${propertyName}. Please share more details about it.`;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="bg-gradient-to-br from-slate-950 to-blue-950 px-6 py-7 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <FaCommentDots className="text-xl text-blue-300" />
          </div>

          <div>
            <h2 className="text-xl font-bold">Contact the owner</h2>
            <p className="mt-1 text-sm text-slate-300">
              Send an inquiry about {propertyName}.
            </p>
          </div>
        </div>
      </header>

      {showSuccess ? (
        <div className="space-y-5 p-6">
          <Alert variant="success" icon={FaCheckCircle}>
            <p className="font-semibold">Message sent!</p>
            <p className="mt-1">
              {state.message || "Your inquiry has been sent successfully."}
            </p>
          </Alert>

          <button
            type="button"
            onClick={() => setDismissed(state)}
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-500/20"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form action={formAction} className="space-y-5 p-6" aria-busy={isPending}>
          <input type="hidden" name="property" value={propertyId || ""} />

          {missingProperty && (
            <Alert variant="warning" icon={FaExclamationTriangle}>
              <p>
                This form can&apos;t send right now because the property
                details are missing. Please refresh the page and try again.
              </p>
            </Alert>
          )}

          {state.error && (
            <Alert variant="error" icon={FaExclamationCircle}>
              <p>{state.error}</p>
            </Alert>
          )}

          <IconField
            id="name"
            label="Full name"
            icon={FaUser}
            type="text"
            placeholder="Enter your full name"
            defaultValue={values?.name ?? userName}
            autoComplete="name"
            maxLength={100}
            required
          />

          <IconField
            id="email"
            label="Email address"
            icon={FaEnvelope}
            type="email"
            placeholder="you@example.com"
            defaultValue={values?.email ?? userEmail}
            autoComplete="email"
            maxLength={254}
            required
          />

          <IconField
            id="phone"
            label="Phone number"
            icon={FaPhone}
            type="tel"
            placeholder="Enter your phone number"
            defaultValue={values?.phone ?? ""}
            autoComplete="tel"
            maxLength={30}
            optional
          />

          <div>
            <label htmlFor="body" className={labelClass}>
              Your message <Required />
            </label>

            <textarea
              id="body"
              name="body"
              rows={5}
              minLength={10}
              maxLength={5000}
              required
              defaultValue={values?.body ?? defaultBody}
              placeholder="Tell the owner what you would like to know..."
              className={`${inputBase} resize-y p-4 leading-6`}
            />

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Please include any questions about availability, pricing, or
              viewing arrangements.
            </p>
          </div>

          <button
            type="submit"
            disabled={isPending || missingProperty}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending message...
              </>
            ) : (
              <>
                <FaPaperPlane />
                Send inquiry
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
            <FaShieldAlt className="text-green-600" />
            Your contact details are shared with the recipient.
          </p>
        </form>
      )}
    </section>
  );
}