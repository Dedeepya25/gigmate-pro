import { createFileRoute } from "@tanstack/react-router";
import { Bot, Send } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { askAssistant, suggestedPrompts } from "@/lib/ai";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "AI Assistant — GigShield" },
      {
        name: "description",
        content: "Ask GigShield's assistant about fair pay, savings, complaints and safety.",
      },
      { property: "og:title", content: "AI Assistant — GigShield" },
      {
        property: "og:description",
        content: "Ask GigShield's assistant about fair pay, savings, complaints and safety.",
      },
    ],
  }),
  component: AssistantPage,
});

type Message = { role: "user" | "assistant"; text: string };

function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    const reply = await askAssistant(text);
    setMessages((m) => [...m, { role: "assistant", text: reply }]);
    setLoading(false);
  };

  return (
    <AppShell title="AI Assistant" subtitle="Your personal work companion.">
      <div className="flex min-h-[70vh] flex-col rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Bot className="size-[18px]" />
            </span>
            <div className="rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm">
              How can I help you today, Ravi? 😊
            </div>
          </div>

          {messages.length === 0 ? (
            <div className="space-y-2 pl-12">
              <p className="text-xs font-medium text-muted-foreground">
                Here are some things you can ask me:
              </p>
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => send(prompt)}
                  className="block w-full rounded-2xl border border-border bg-background px-4 py-3 text-left text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex",
                message.role === "user" ? "justify-end" : "items-start gap-3",
              )}
            >
              {message.role === "assistant" ? (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Bot className="size-[18px]" />
                </span>
              ) : null}
              <div
                className={cn(
                  "max-w-[85%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                  message.role === "user"
                    ? "rounded-2xl rounded-tr-sm bg-primary text-primary-foreground"
                    : "rounded-2xl rounded-tl-sm bg-secondary",
                )}
              >
                {message.text}
              </div>
            </motion.div>
          ))}

          {loading ? (
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Bot className="size-[18px]" />
              </span>
              <div className="w-56 space-y-2 rounded-2xl bg-secondary p-4">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          ) : null}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void send(input);
          }}
          className="mt-5 flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your message..."
            className="h-12 rounded-xl"
          />
          <Button type="submit" size="icon" className="size-12 shrink-0 rounded-xl">
            <Send className="size-5" />
          </Button>
        </form>
      </div>
    </AppShell>
  );
}