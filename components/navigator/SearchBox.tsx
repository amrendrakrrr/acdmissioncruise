"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import type { SearchItem } from "@/lib/discovery";

export function SearchBox({ initial = "", compact = false }: { initial?: string; compact?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState(initial);
  const [items, setItems] = useState<SearchItem[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const showing = open && query.trim().length > 1;

  useEffect(() => {
    const value = query.trim();
    if (!open || value.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(value)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Search failed");
        const results: SearchItem[] = await response.json();
        if (controller.signal.aborted) return;
        setItems(results);
        setState("ready");
      } catch {
        if (!controller.signal.aborted) {
          setItems([]);
          setState("error");
        }
      }
    }, 160);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  function close() {
    setOpen(false);
    setActive(-1);
  }

  const options = state === "ready" ? items : [];
  return (
    <form className={`search-box ${compact ? "search-compact" : ""}`} action="/search" role="search" aria-label="Find universities, courses and guides"
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onSubmit={(event) => {
        const selected = showing && active >= 0 ? options[active] : undefined;
        if (selected) {
          event.preventDefault();
          router.push(selected.href);
        }
        close();
      }}>
      <div className="search-field">
        <Search size={21} aria-hidden="true" />
        <input id={`${id}-input`} name="q" value={query} placeholder="Find a university, course or city" autoComplete="off" maxLength={140}
          aria-label="Search universities, courses and locations" role="combobox" aria-autocomplete="list"
          aria-expanded={showing} aria-controls={`${id}-options`}
          aria-activedescendant={showing && active >= 0 && options[active] ? `${id}-option-${active}` : undefined}
          onFocus={() => { if (!open) { setState("loading"); setOpen(true); } }}
          onChange={(event) => { setQuery(event.target.value); setState("loading"); setOpen(true); setActive(-1); }}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            if (!open) { setState("loading"); setOpen(true); return; }
            if (!options.length) return;
            setActive((index) => event.key === "ArrowDown"
              ? (index + 1) % options.length
              : index <= 0 ? options.length - 1 : index - 1);
          }} />
        <button className="button" type="submit">Search <ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      <div className="suggestions" hidden={!showing}>
        <ul id={`${id}-options`} role="listbox" aria-label="Search suggestions">
          {options.map((item, index) => (
            <li id={`${id}-option-${index}`} key={item.href} role="option" aria-selected={index === active}>
              <Link href={item.href} tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={close}>
                <span><strong>{item.title}</strong><small>{item.description}</small></span>
                <span className="suggestion-kind">{item.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
        {state !== "ready" || options.length === 0 ? (
          <p role="status">{state === "loading" ? "Finding matches…" : state === "error" ? "Suggestions are unavailable. Submit to search." : "No suggestions. Submit to see search results."}</p>
        ) : null}
      </div>
    </form>
  );
}
