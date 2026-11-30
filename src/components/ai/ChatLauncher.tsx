"use client";
import { useEffect, useState } from "react";
import ChatPanel from "./ChatPanel";
import type { Lang } from "./receptionist";
import type { ChatState } from "./useChat";

export default function ChatLauncher({ chat, lang = "en" }: { chat: ChatState; lang?: Lang }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3">
      {open && (
        <div id="floating-chat" role="dialog" aria-label="Chat with NexBuild receptionist" className="pointer-events-auto w-[22rem] max-w-full">
          <ChatPanel chat={chat} lang={lang} compact onClose={() => setOpen(false)} />
        </div>
      )}
      <button
        type="button"
        data-testid="chat-launcher"
        aria-label={open ? "Close chat" : "Open chat with AI receptionist"}
        aria-expanded={open}
        aria-controls="floating-chat"
        onClick={() => setOpen((o) => !o)}
        className="ai-pulse pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-accent-fg shadow-lg shadow-black/40 transition-transform hover:scale-105"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />}
        </svg>
      </button>
    </div>
  );
}
