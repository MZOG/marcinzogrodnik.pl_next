"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "@/components/ui/message";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatProps = {
  className?: string;
  introMessages?: string[];
  suggestions?: string[];
};

const DEFAULT_INTRO = [
  "Cześć 👋",
  "Co chciałbyś, żeby ta aplikacja robiła dla Twoich klientów?",
];

const DEFAULT_SUGGESTIONS = [
  "Aplikacja dla mojej firmy",
  "Własny SaaS / startup",
  "Panel dla klientów",
  "Nie wiem jeszcze, chcę się poradzić",
];

export function Chat({
  className,
  introMessages = DEFAULT_INTRO,
  suggestions = DEFAULT_SUGGESTIONS,
}: ChatProps) {
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const [leadSent, setLeadSent] = useState(false);
  const [leadEmail, setLeadEmail] = useState<string | null>(null);
  const [leadPhone, setLeadPhone] = useState<string | null>(null);

  const [introDone, setIntroDone] = useState(false);

  const showSuggestions =
  introDone && !messages.some((m) => m.role === "user");

  useEffect(() => {
    const container = messagesContainerRef.current;

    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping, introDone]);

  useEffect(() => {
    const initialMessages = introMessages;

    let cancelled = false;

    const run = async () => {
      for (const message of initialMessages) {
        if (cancelled) return;

        setIsTyping(true);

        await new Promise((resolve) => setTimeout(resolve, 900));

        if (cancelled) return;

        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: message,
          },
        ]);

        setIsTyping(false);

        await new Promise((resolve) => setTimeout(resolve, 300));
      }

      if (!cancelled) setIntroDone(true);
    };

    run();

    return () => {
      cancelled = true;
    };
    // Intro odtwarzamy tylko raz, przy pierwszym renderze.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = async (text?: string) => {
  const content = (text ?? input).trim();

  if (!content || isTyping) return;

  const userMessage: ChatMessage = {
    role: "user",
    content,
  };

  const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Chat request failed");
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.message.replace(/\s*—\s*/g, ", "),
      };

      const finalMessages = [...updatedMessages, assistantMessage];

      setMessages(finalMessages);

      const email = extractEmail(userMessage.content);
      const phone = extractPhone(userMessage.content);

      if (email && !leadEmail) {
        setLeadEmail(email);
      }

      if (phone && !leadPhone) {
        setLeadPhone(phone);
      }

      const finalEmail = email || leadEmail;
      const finalPhone = phone || leadPhone;

      if (finalEmail && finalPhone && !leadSent) {
        await sendLead(finalMessages, finalEmail, finalPhone);
      }
    } catch (error) {
      console.error(error);

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Coś poszło nie tak. Spróbuj jeszcze raz.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const sendLead = async (
    messages: ChatMessage[],
    email: string,
    phone: string,
  ) => {
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages,
          email,
          phone,
        }),
      });

      if (!response.ok) {
        throw new Error("Nie udało się wysłać leada");
      }

      setLeadSent(true);
    } catch (error) {
      console.error("LEAD ERROR:", error);
    }
  };

  const extractEmail = (text: string) => {
    return (
      text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)?.[0] ?? null
    );
  };

  const extractPhone = (text: string) => {
    const match = text.match(/(?:\+48\s?)?(?:\d[\s-]?){9}/);

    return match?.[0]?.replace(/\s+/g, " ").trim() ?? null;
  };

  return (
    <section id="chat" className={cn(className)}>
      <div className="flex h-[calc(85dvh-10rem)] w-full flex-col overflow-hidden rounded-xl shadow-xl border bg-card">
        {/* HEADER */}
        <div className="flex items-center gap-3 border-b px-5 py-4">
          <Avatar className="size-9">
            <AvatarFallback className="bg-foreground text-background">
              MZ
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="text-sm font-medium">Marcin Zogrodnik</div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Online
            </div>
          </div>
        </div>

        {/* MESSAGES */}
        <div
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
        >
          <BubbleGroup>
            {messages.map((message, index) => {
              const isUser = message.role === "user";

              return (
                <Message key={index} align={isUser ? "end" : "start"}>
                  {!isUser && (
                    <MessageAvatar>
                      <Avatar>
                        <AvatarFallback>MZ</AvatarFallback>
                      </Avatar>
                    </MessageAvatar>
                  )}

                  <MessageContent>
                    <Bubble variant={isUser ? "default" : "muted"}>
                      <BubbleContent>{message.content}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              );
            })}
          </BubbleGroup>

          {isTyping && (
            <Marker role="status" className="mt-3">
              <MarkerContent className="shimmer">Marcin pisze...</MarkerContent>
            </Marker>
          )}

          {showSuggestions && (
  <div className="mt-4 flex flex-wrap gap-2 pl-10 animate-in fade-in slide-in-from-bottom-1">
    {suggestions.map((suggestion) => (
      <Button
        key={suggestion}
        type="button"
        variant="outline"
        size="sm"
        className="rounded-full"
        onClick={() => sendMessage(suggestion)}
      >
        {suggestion}
      </Button>
    ))}
  </div>
)}
        </div>

        {/* INPUT */}
        <div className="border-t p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-2 rounded-2xl border bg-background p-0.5"
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Opowiedz o swoim pomyśle..."
              rows={1}
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-[16px] leading-6 outline-none placeholder:text-muted-foreground sm:text-sm"
            />

            <Button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowUp className="size-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
