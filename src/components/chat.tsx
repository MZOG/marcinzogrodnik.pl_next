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
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact";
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

// Pierwsza wiadomość zawsze mówi wprost, że odpowiada asystent AI (AI Act, art. 50).
const AI_DISCLOSURE =
  "Cześć! Jestem asystentem AI Marcina. Zbiorę kilka informacji o Twoim projekcie i przekażę je Marcinowi, a on odezwie się do Ciebie osobiście.";

const DEFAULT_INTRO = ["Co chcesz zbudować?"];

const DEFAULT_SUGGESTIONS = [
  "Strona internetowa dla firmy",
  "Aplikacja webowa lub panel dla klientów",
  "Automatyzacja w mojej firmie",
  "Nie wiem jeszcze, chcę się poradzić",
];

const CONTACT_FALLBACK = `Możesz też napisać bezpośrednio do Marcina: ${CONTACT_EMAIL} albo zadzwonić: ${CONTACT_PHONE}.`;

export function Chat({
  className,
  introMessages = DEFAULT_INTRO,
  suggestions = DEFAULT_SUGGESTIONS,
}: ChatProps) {
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    [AI_DISCLOSURE, ...introMessages].map((content) => ({
      role: "assistant" as const,
      content,
    })),
  );
  const [isTyping, setIsTyping] = useState(false);

  // Ostatnio wysłany zestaw danych kontaktowych, żeby nie dublować leadów.
  const [leadSignature, setLeadSignature] = useState<string | null>(null);
  const [leadEmail, setLeadEmail] = useState<string | null>(null);
  const [leadPhone, setLeadPhone] = useState<string | null>(null);

  const showSuggestions = !messages.some((m) => m.role === "user");

  useEffect(() => {
    const container = messagesContainerRef.current;

    // Przed pierwszą wiadomością klienta nie przewijamy, żeby było widać
    // początek rozmowy (w tym informację, że odpowiada asystent AI).
    if (!container || !messages.some((m) => m.role === "user")) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping]);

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
      const signature = `${finalEmail ?? ""}|${finalPhone ?? ""}`;

      // Lead idzie po pierwszym e-mailu albo telefonie, a ponownie,
      // gdy klient dopisze drugi kontakt.
      if ((finalEmail || finalPhone) && signature !== leadSignature) {
        const sent = await sendLead(finalMessages, finalEmail, finalPhone, {
          isUpdate: leadSignature !== null,
        });

        if (sent) {
          setLeadSignature(signature);
        } else {
          setMessages((current) => [
            ...current,
            {
              role: "assistant",
              content: `Nie udało się przekazać Twoich danych Marcinowi z powodu błędu po naszej stronie. ${CONTACT_FALLBACK}`,
            },
          ]);
        }
      }
    } catch (error) {
      console.error(error);

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `Nie udało się połączyć z asystentem, więc ta wiadomość nie dotarła. Spróbuj wysłać ją jeszcze raz za chwilę. ${CONTACT_FALLBACK}`,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const sendLead = async (
    messages: ChatMessage[],
    email: string | null,
    phone: string | null,
    { isUpdate }: { isUpdate: boolean },
  ): Promise<boolean> => {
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
          isUpdate,
        }),
      });

      if (!response.ok) {
        throw new Error("Nie udało się wysłać leada");
      }

      return true;
    } catch (error) {
      console.error("LEAD ERROR:", error);

      return false;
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
      <div className="flex h-[calc(85dvh-10rem)] w-full flex-col overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/30">
        {/* HEADER */}
        <div className="flex items-center gap-3 border-b px-5 py-4">
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary font-medium text-primary-foreground">
              MZ
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="text-sm font-medium">Asystent AI Marcina</div>

            <div className="text-xs text-muted-foreground">
              Marcin odpisze osobiście
            </div>
          </div>
        </div>

        {/* MESSAGES */}
        <div
          ref={messagesContainerRef}
          role="log"
          aria-live="polite"
          aria-label="Rozmowa z asystentem AI"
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
              <MarkerContent className="shimmer motion-reduce:animate-none">
                Asystent pisze...
              </MarkerContent>
            </Marker>
          )}

          {showSuggestions && (
  <div className="mt-4 flex flex-wrap gap-2 sm:pl-10">
    {suggestions.map((suggestion) => (
      <Button
        key={suggestion}
        type="button"
        variant="outline"
        size="sm"
        className="h-auto min-h-9 max-w-full shrink rounded-md py-1.5 text-left whitespace-normal"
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
            className="flex items-end gap-2 rounded-lg border border-input bg-background p-1.5 transition-[border-color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30"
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
              aria-label="Twoja wiadomość"
              placeholder="Opowiedz o swoim pomyśle..."
              rows={1}
              className="max-h-32 min-h-10 flex-1 resize-none rounded-none border-0 bg-transparent px-2.5 py-2 text-[16px] leading-6 shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0 sm:text-sm dark:bg-transparent"
            />

            <Button
              type="submit"
              aria-label="Wyślij wiadomość"
              disabled={!input.trim() || isTyping}
              className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
            >
              <ArrowUp className="size-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
