"use client";

import { Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ChatTurn } from "@/lib/counsellor";
import { company } from "@/lib/site";
import { LeadForm } from "./LeadForm";

type Message = ChatTurn & { links?: { title: string; href: string }[] };
const prompts = ["Which courses can I explore after Class 12?", "MBA ke liye kya eligibility chahiye?", "जर्मनी में पढ़ाई की तैयारी कैसे करूँ?"];

export function Chat({ available, leads }: { available: boolean; leads: boolean }) {
  const [open, setOpen] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [language, setLanguage] = useState("auto");
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const launcher = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const leadTitle = useRef<HTMLHeadingElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  useEffect(() => {
    if (open) closer.current?.focus();
  }, [open]);
  useEffect(() => {
    if (showLead) leadTitle.current?.focus();
  }, [showLead]);
  useEffect(() => {
    const body = scroll.current;
    if (body && !showLead) body.scrollTop = body.scrollHeight;
  }, [messages, busy, error, showLead, open]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }

  async function send(value: string) {
    const content = value.trim();
    if (!available || pending.current || !content) return;
    pending.current = true;
    const question: Message = { role: "user", content };
    setBusy(true);
    setText("");
    setError("");
    setMessages([...messages, question]);
    try {
      const turns = [...messages.slice(-6), question].map(({ role, content }) => ({ role, content }));
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ turns, language }) });
      const result = await response.json();
      if (!response.ok || typeof result.answer !== "string") throw new Error(result.error || "The AI Counsellor is temporarily unavailable.");
      setMessages([...messages, question, { role: "assistant", content: result.answer, links: result.links }]);
    } catch (failure) {
      setMessages(messages);
      setText(content);
      setError(failure instanceof Error ? failure.message : "The AI Counsellor is temporarily unavailable.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(text);
  }

  if (!open) {
    return <button ref={launcher} className="chat-launch" onClick={() => setOpen(true)} aria-haspopup="dialog"><Sparkles size={19} aria-hidden="true" /> AI Counsellor</button>;
  }

  return <section role="dialog" aria-labelledby="chat-title" className="chat-panel" onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
    <div className="chat-header"><div><h2 id="chat-title">AdmissionCruise AI Counsellor</h2><p>AI-powered education guidance</p></div><button ref={closer} className="icon-link" aria-label="Close AI Counsellor" onClick={close}><X size={21} aria-hidden="true" /></button></div>
    <div className="chat-body" ref={scroll}>
      {showLead ? <>
        <h3 ref={leadTitle} tabIndex={-1}>Request human counselling</h3>
        <LeadForm available={leads} source="chat" />
      </> : available ? <>
        <p>Ask about programmes, universities or studying abroad. Keep contact details and documents out of this chat.</p>
        <label className="field">Response language <select value={language} onChange={(event) => setLanguage(event.target.value)}><option value="auto">Detect automatically</option><option value="en">English</option><option value="hi">हिन्दी</option><option value="hinglish">Hinglish</option></select></label>
        {!messages.length && <div className="chat-suggestions">{prompts.map((prompt) => <button type="button" key={prompt} className="button button-outline" onClick={() => void send(prompt)}>{prompt}</button>)}</div>}
        <div className="chat-transcript" role="log" aria-label="Conversation">
          {messages.map((message, index) => <div className={`chat-message ${message.role === "user" ? "chat-message-user" : ""}`} key={index}>
            <p><span className="sr-only">{message.role === "user" ? "You: " : "AI Counsellor: "}</span>{message.content}</p>
            {message.links?.length ? <ul>{message.links.map(({ href, title }) => <li key={href}><Link href={href} onClick={close}>{title}</Link></li>)}</ul> : null}
          </div>)}
        </div>
        {busy && <p role="status">AI Counsellor is responding…</p>}
        {error && <p className="notice notice-error" role="alert">{error}</p>}
      </> : <p className="notice" role="status">The AI Counsellor is temporarily unavailable. You can reach a human counsellor below.</p>}
    </div>
    {available && !showLead && <form className="chat-input" onSubmit={submit}><label>Ask a question <input value={text} onChange={(event) => setText(event.target.value)} maxLength={1200} required /></label><button type="submit" className="button" disabled={busy} aria-label="Send message"><Send size={19} aria-hidden="true" /></button></form>}
    <div className="chat-human">
      {showLead ? <button type="button" onClick={() => { setShowLead(false); closer.current?.focus(); }}>Back to chat</button>
        : leads ? <button type="button" onClick={() => setShowLead(true)}>Request a callback</button>
          : <Link href="/contact" onClick={close}>Contact a counsellor</Link>}
      <a href={company.whatsapp}>Continue on WhatsApp</a>
      {available && messages.length > 0 && !showLead && <button type="button" disabled={busy} onClick={() => { setMessages([]); setText(""); setError(""); }}>Clear chat</button>}
    </div>
  </section>;
}
