"use client";
import { useEffect, useId, useRef, useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";
import type { ChatState } from "./useChat";

export default function ChatPanel({ chat, onClose, compact = false }: { chat: ChatState; onClose?: () => void; compact?: boolean }) {
  const uid = useId();
  const [text, setText] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat.messages, chat.typing]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    chat.send(text);
    setText("");
  };

  return (
    <div className="ai-border-glow flex w-full flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/40" data-testid="chat-panel">
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="ai-pulse flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-sm font-bold text-accent-fg" aria-hidden="true">
          N
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-semibold">NexBuild Receptionist</p>
          <p className="text-xs text-muted">Simulated AI, no real model</p>
        </div>
        <SimulatedBadge label="Simulated" />
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close chat" className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted hover:text-fg">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" /></svg>
          </button>
        )}
      </div>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation with the simulated AI receptionist"
        data-testid="chat-log"
        className={`flex flex-col gap-3 overflow-y-auto px-4 py-4 ${compact ? "h-64" : "h-80"}`}
      >
        {chat.messages.map((m) => (
          <p
            key={m.id}
            data-role={m.role}
            className={`ai-rise max-w-[85%] break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
              m.role === "user" ? "self-end rounded-br-sm bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-accent-fg" : "self-start rounded-bl-sm border border-border bg-bg"
            }`}
          >
            <span className="sr-only">{m.role === "user" ? "You: " : "NexBuild: "}</span>
            {m.text}
          </p>
        ))}
        {chat.typing && (
          <p className="self-start rounded-2xl rounded-bl-sm border border-border bg-bg px-4 py-3" data-testid="typing-indicator">
            <span className="sr-only">NexBuild is typing</span>
            <span aria-hidden="true" className="flex gap-1"><span className="ai-dot" /><span className="ai-dot" /><span className="ai-dot" /></span>
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3" aria-label="Quick replies" role="group">
        {chat.chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => chat.send(c)}
            className="rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {c}
          </button>
        ))}
        {chat.chips.length === 0 && <span className="py-1.5 text-xs text-muted">Quick replies appear after each answer</span>}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-border p-3">
        <label htmlFor={`${uid}-msg`} className="sr-only">Type a message to the receptionist</label>
        <input
          id={`${uid}-msg`}
          data-testid="chat-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about estimates, booking, hours…"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <button type="submit" data-testid="chat-send" className="ai-btn !px-4 !py-2.5 !text-sm">Send</button>
      </form>
    </div>
  );
}
