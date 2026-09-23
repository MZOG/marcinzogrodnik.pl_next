import { Chat } from "@/components/chat";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { FinalCta } from "@/components/final-cta";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <main className="min-h-dvh bg-background">
      <div className="mx-auto grid min-h-dvh max-w-7xl lg:grid-cols-2">
        <Hero />
        <Chat />
      </div>
      <Services />
      <Process />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
