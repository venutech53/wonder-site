import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { SpacesSection } from "@/components/sections/SpacesSection";
import { PassesSection } from "@/components/sections/PassesSection";

export const metadata: Metadata = {
  title: "Our Spaces — Wonder",
  description: "Hot desks, solo pods, a conversation room and a boardroom at Wonder, Colombo 05 — plus weekly and monthly passes.",
};

export default function SpacesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <SpacesSection />
        <PassesSection />
      </main>
      <Footer />
    </>
  );
}
