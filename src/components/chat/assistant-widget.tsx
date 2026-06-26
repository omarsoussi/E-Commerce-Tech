"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Ask me about laptops under 3000 DT, COD checkout, or product comparisons.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!input.trim() || loading) return;

    const nextMessages = [...messages, { role: "user" as const, text: input }];
    setMessages(nextMessages);
    setLoading(true);
    const payload = input;
    setInput("");

    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: payload,
        history: nextMessages.slice(-6),
      }),
    });

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let assistantText = "";

    if (!reader) {
      setLoading(false);
      return;
    }

    setMessages((state) => [...state, { role: "assistant", text: "" }]);

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      assistantText += decoder.decode(value);
      setMessages((state) => {
        const copy = [...state];
        copy[copy.length - 1] = { role: "assistant", text: assistantText };
        return copy;
      });
    }

    setLoading(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#7c3aed] text-white shadow-[0_24px_80px_rgba(124,58,237,0.45)] transition hover:scale-105"
      >
        {open ? <X className="size-5" /> : <Bot className="size-5" />}
      </button>

      {open ? (
        <div className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[360px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#101016] shadow-2xl">
          <div className="border-b border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">NEXORA AI Concierge</p>
            <p className="mt-1 text-xs text-white/55">Gemini 1.5 Flash streaming assistant</p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto bg-[#7c3aed] text-white"
                    : "bg-white/7 text-white/80"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about devices, orders, or accessories"
                className="h-12 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
              />
              <button type="submit" className="grid size-9 place-items-center rounded-full bg-[#a3e635] text-[#0f0f11]">
                <Send className="size-4" />
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
