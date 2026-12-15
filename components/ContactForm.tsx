"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { IconCheck, IconChevronDown, IconSend } from "./Icons";

const SUBJECTS = [
  { key: "particulier", label: "Je suis un particulier" },
  { key: "pro", label: "Je suis un professionnel / devenir partenaire" },
  { key: "autre", label: "Autre demande" },
];

const FALLBACK_ERROR =
  "Le message n'a pas pu être envoyé. Réessayez ou écrivez-nous directement à contact@vroompro.app.";

const EMPTY = { name: "", email: "", subject: "", message: "" };

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[15px] font-semibold text-white">
      {children} <span className="text-vroom-yellow">*</span>
    </label>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rgpd, setRgpd] = useState(false);
  const [form, setForm] = useState(EMPTY);

  // Sujet pré-rempli depuis les liens « Vous êtes un professionnel ? » (?sujet=pro)
  const sujet = useSearchParams().get("sujet");
  useEffect(() => {
    const subject = SUBJECTS.find((s) => s.key === sujet);
    if (subject) setForm((f) => ({ ...f, subject: subject.label }));
  }, [sujet]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rgpd || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
      } else if (res.status === 400 && data.error) {
        // erreur de saisie : on affiche la raison exacte renvoyée par le serveur
        setError(data.error);
      } else {
        setError(FALLBACK_ERROR);
      }
    } catch {
      setError(FALLBACK_ERROR);
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-vroom-yellow/15 text-vroom-yellow">
          <IconCheck className="h-7 w-7" />
        </span>
        <h3 className="text-xl font-extrabold">Message envoyé !</h3>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
          Merci {form.name.split(" ")[0]} ! Notre équipe vous répond dans les plus brefs délais.
        </p>
        <button
          className="btn-outline mt-2 !py-2.5"
          onClick={() => {
            setSent(false);
            setForm(EMPTY);
            setRgpd(false);
          }}
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <Label htmlFor="cf-name">Nom</Label>
        <input id="cf-name" required minLength={2} maxLength={100} type="text" placeholder="Votre nom" autoComplete="name" className="input-dark" value={form.name} onChange={set("name")} />
      </div>
      <div>
        <Label htmlFor="cf-email">E-mail</Label>
        <input id="cf-email" required maxLength={200} type="email" placeholder="votre@email.com" autoComplete="email" className="input-dark" value={form.email} onChange={set("email")} />
      </div>
      <div>
        <Label htmlFor="cf-subject">Sujet</Label>
        <div className="relative">
          <select id="cf-subject" className={`input-dark appearance-none pr-10 ${form.subject ? "" : "text-zinc-500"}`} required value={form.subject} onChange={set("subject")}>
            <option value="" disabled>
              Sélectionnez un sujet
            </option>
            {SUBJECTS.map((s) => (
              <option key={s.key} className="text-white">
                {s.label}
              </option>
            ))}
          </select>
          <IconChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-300" />
        </div>
      </div>
      <div>
        <Label htmlFor="cf-message">Message</Label>
        <textarea id="cf-message" required minLength={2} maxLength={5000} rows={5} placeholder="Votre message…" className="input-dark resize-none" value={form.message} onChange={set("message")} />
      </div>
      <label className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-400">
        <input
          type="checkbox"
          checked={rgpd}
          onChange={(e) => setRgpd(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#FFD60A]"
        />
        <span>
          J&apos;accepte que mes données soient utilisées pour traiter ma demande.{" "}
          <a href="/politique-de-confidentialite" target="_blank" className="text-vroom-yellow underline underline-offset-2">Voir la politique de confidentialité</a>.
        </span>
      </label>
      {error && (
        <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{error}</p>
      )}
      <button type="submit" className="btn-yellow w-full !py-4 !text-lg disabled:cursor-not-allowed disabled:opacity-60" disabled={!rgpd || loading}>
        {!loading && <IconSend className="h-5 w-5" />}
        {loading ? "Envoi en cours…" : "Envoyer"}
      </button>
    </form>
  );
}
