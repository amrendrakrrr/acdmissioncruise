"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { educationLevels, preferredCourses } from "@/lib/lead-fields";

export function LeadForm({ available, course = "", source, context = "" }: { available: boolean; course?: string; source: string; context?: string }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "saving") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState("saving");
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(formData), consent: formData.has("consent"), source, context }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Unable to save your enquiry. Please try again.");
      form.reset();
      setState("saved");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save your enquiry. Please try again.");
      setState("error");
    }
  }

  if (!available) return <p className="notice" role="status">Online enquiries are temporarily unavailable. Use the contact options on this page to reach a counsellor.</p>;
  if (state === "saved") return <div className="notice notice-success" role="status"><CheckCircle2 aria-hidden="true" size={21} /><strong>Enquiry received.</strong> The counselling team can use your contact details to follow up.</div>;

  return <form className="lead-form" method="post" action="/api/leads" onSubmit={submit} aria-label="Counselling enquiry" aria-busy={state === "saving"}>
    <div className="form-fields">
      <label className="field">Full name <input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label className="field">Email <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label className="field">Phone with country code <input name="phone" type="tel" autoComplete="tel" placeholder="+91 …" required minLength={8} maxLength={23} /></label>
      <label className="field">City or location <input name="location" autoComplete="address-level2" required minLength={2} maxLength={100} /></label>
      <label className="field">Current education level <select name="education" required defaultValue=""><option value="" disabled>Select education level</option>{educationLevels.map((level) => <option key={level}>{level}</option>)}</select></label>
      <label className="field">Preferred programme <select name="course" required defaultValue={preferredCourses.includes(course) ? course : ""}><option value="" disabled>Select a programme</option>{preferredCourses.map((name) => <option key={name}>{name}</option>)}</select></label>
    </div>
    <div className="trap" aria-hidden="true"><label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="consent"><input id={id} type="checkbox" name="consent" required aria-describedby={`${id}-privacy`} /><div><label htmlFor={id}>I agree to be contacted about this counselling enquiry.</label> <Link id={`${id}-privacy`} href="/privacy-policy">Privacy policy</Link></div></div>
    {state === "error" && <p className="notice notice-error" role="alert">{message}</p>}
    <button className="button" disabled={state === "saving"}>{state === "saving" ? "Saving enquiry…" : "Request counselling"} <ArrowRight size={17} aria-hidden="true" /></button>
  </form>;
}
