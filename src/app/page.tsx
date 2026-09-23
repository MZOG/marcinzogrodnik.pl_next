"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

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

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function LandingPage() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadEmail, setLeadEmail] = useState<string | null>(null);
  const [leadPhone, setLeadPhone] = useState<string | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    const initialMessages = [
      "Cześć 👋",
      "Co chciałbyś stworzyć?",
      "Nie musisz znać się na technologii. Opowiedz mi po prostu o swoim pomyśle.",
    ];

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

        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: input.trim(),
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

      // Sprawdź, czy użytkownik podał dane kontaktowe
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
    <main className="min-h-dvh bg-background">
      <div className="mx-auto grid min-h-dvh max-w-7xl lg:grid-cols-2">
        {/* HERO */}

        <section className="flex flex-col justify-center px-6 py-8 lg:px-12 xl:px-20">
          <h1 className="max-w-xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Masz pomysł?
            <br />
            <span className="shimmer">Zbudujmy go.</span>
          </h1>

          {/* Description hidden on mobile */}
          <p className="mt-6 hidden max-w-lg text-lg leading-8 text-muted-foreground lg:block">
            Opowiedz mi, co chcesz stworzyć. Razem określimy zakres,
            najważniejsze funkcje i najlepszy sposób na realizację.
          </p>

          <div className="mt-8 hidden items-center gap-6 text-sm text-muted-foreground lg:flex">
            <span>01 Pomysł</span>
            <span className="text-border">—</span>
            <span>02 Zakres</span>
            <span className="text-border">—</span>
            <span>03 MVP</span>
          </div>
        </section>

        {/* CHAT */}

        <section className="flex min-h-0 items-center px-4 pb-4 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex h-[calc(100dvh-10rem)] w-full flex-col overflow-hidden rounded-xl border bg-card lg:h-180">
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

            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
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
                  <MarkerContent className="shimmer">
                    Marcin pisze...
                  </MarkerContent>
                </Marker>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* INPUT */}

            <div className="border-t p-3 sm:p-4">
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

              {/* <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Rozmowa zajmie około 2–3 minut
              </p> */}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
