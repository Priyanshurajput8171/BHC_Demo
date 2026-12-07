import React, { useState } from "react";
import { CONTACT } from "../Data";

// Set VITE_ENQUIRY_ENDPOINT (e.g. a Formspree / form-backend URL) in .env to enable real delivery.
// Success is only shown after the endpoint confirms receipt. Without one, we say so honestly.
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT;
const input = "w-full bg-white/70 border border-navy/15 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-gold focus:bg-white transition";

const EnquiryForm = ({ id, title, subject, fields, submitLabel = "Submit Enquiry", success = "Thank you for your enquiry. We will connect with you to discuss your requirements." }) => {
  const [state, setState] = useState("idle"); // idle | sending | success | error
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return; // spam honeypot
    if (!ENDPOINT) {
      setState("error");
      setErr("Online submission is not connected yet. Your details are still in the form; please email us instead.");
      return;
    }
    setState("sending"); setErr("");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...data, _subject: subject, programme: id }) });
      if (!res.ok) throw new Error("bad status");
      form.reset(); setState("success");
    } catch {
      setState("error"); setErr("We could not send your enquiry. Your details are still here, so please try again or email us.");
    }
  };

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
  return (
    <form onSubmit={onSubmit} aria-labelledby={`${id}-t`} className="glass rounded-3xl p-6 md:p-8 grid md:grid-cols-2 gap-5">
      <h2 id={`${id}-t`} className="md:col-span-2 font-serif text-2xl font-bold">{title}</h2>
      <input type="hidden" name="programme_id" value={id} />
      <div className="hidden" aria-hidden="true"><label>Leave empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        return (
          <div key={f.name} className={f.full || f.type === "textarea" ? "md:col-span-2" : ""}>
            <label htmlFor={fid} className="block text-sm font-medium mb-1">{f.label}{f.req && <span className="text-eggplant" aria-hidden="true"> *</span>}{f.req && <span className="sr-only"> (required)</span>}</label>
            {f.type === "textarea"
              ? <textarea id={fid} name={f.name} rows={4} required={f.req} className={input} />
              : <input id={fid} name={f.name} type={f.type || "text"} min={f.type === "number" ? 1 : undefined} required={f.req} autoComplete={f.autoComplete} className={input} />}
          </div>
        );
      })}
      <label className="md:col-span-2 flex gap-3 text-sm items-start">
        <input type="checkbox" name="privacy_acknowledged" required className="mt-1 accent-[#39234f]" />
        <span>I agree to Bhavi Craft contacting me about this enquiry and to my details being used as described in the <a className="underline font-medium" href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span>
      </label>
      <div className="md:col-span-2">
        <button disabled={state === "sending"} className="bg-gold text-navy font-semibold px-8 py-3 rounded-full shadow-lg shadow-gold/30 hover:-translate-y-0.5 transition disabled:opacity-60">
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>
      <div className="md:col-span-2" aria-live="polite">
        {state === "success" && <p role="status" className="text-eggplant font-medium">{success}</p>}
        {state === "error" && <p role="alert" className="text-[#9b1c1c] text-sm font-medium">{err} <a className="underline" href={mailto}>Email {CONTACT.email}</a></p>}
      </div>
    </form>
  );
};
export default EnquiryForm;
