
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

function ChatOrb({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`relative shrink-0 ${
        small ? "h-10 w-10" : "h-28 w-28"
      }`}
    >
      <Image
        src="/ask-arul-assistant.png"
        alt="LURA AI assistant"
        fill
        sizes={small ? "40px" : "112px"}
        className="object-contain"
      />
    </div>
  );
}

function renderMessage(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  return text.split(urlRegex).map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[),.!?;]+$/, "");
      const trailing = part.slice(url.length);

      return (
        <span key={index}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-sky-400 underline hover:text-sky-300"
          >
            {url}
          </a>
          {trailing}
        </span>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export default function AskArul() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = input.trim();

    if (!message || isLoading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: message },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply || "Sorry, I couldn't generate a response.",
        },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Sorry, I'm temporarily unavailable. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 flex h-[500px] w-[360px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111214] shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <div className="flex items-center gap-3">
              <ChatOrb small />

              <div>
                <h3 className="font-semibold text-white">LURA</h3>
                <p className="text-xs text-gray-400">
                  Arul&apos;s AI Portfolio Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close LURA"
              className="text-gray-400 transition hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ChatOrb />

                <h4 className="mt-3 font-medium text-white">
                  Hello! I&apos;m LURA.
                </h4>

                <p className="mt-2 max-w-[250px] text-sm leading-6 text-gray-400">
                  I&apos;m Arul&apos;s AI portfolio assistant.
                  Ask me about his skills, projects, experience
                  and education.
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-white text-black"
                      : "border border-white/10 bg-[#1c1d22] text-gray-200"
                  }`}
                >
                  {renderMessage(message.text)}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-white/10 bg-[#1c1d22] px-4 py-3 text-sm text-gray-400">
                  LURA is thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#1c1d22] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/30"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="rounded-xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Label */}
      {!isOpen && (
        <div className="mb-1 rounded-full border border-white/10 bg-[#17181c] px-4 py-2 shadow-lg">
          <p className="text-xs font-medium text-white">
            ✨ Ask LURA AI
          </p>

          <p className="text-[10px] text-gray-400">
            Chat with my AI assistant
          </p>
        </div>
      )}

      {/* Floating Assistant Button */}
      <button
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close LURA" : "Open LURA"}
        className="rounded-full transition-transform duration-300 hover:scale-105"
      >
        <ChatOrb />
      </button>
    </div>
  );
}
