"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { GREETING, respond } from "./receptionist";

export type ChatMessage = { id: number; role: "bot" | "user"; text: string };
export type ChatState = {
  messages: ChatMessage[];
  typing: boolean;
  chips: string[];
  send: (text: string) => void;
};

export function useChat(): ChatState {
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: "bot", text: GREETING.text }]);
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(GREETING.chips);
  const idRef = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const send = useCallback((raw: string) => {
    const text = raw.trim();
    if (!text) return;
    if (timer.current) clearTimeout(timer.current);
    const userId = idRef.current++;
    setMessages((m) => [...m, { id: userId, role: "user", text }]);
    setChips([]);
    setTyping(true);
    timer.current = setTimeout(() => {
      const r = respond(text);
      setMessages((m) => [...m, { id: idRef.current++, role: "bot", text: r.text }]);
      setChips(r.chips);
      setTyping(false);
    }, 800);
  }, []);

  return { messages, typing, chips, send };
}
