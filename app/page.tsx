import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ScrollStatement } from "@/components/sections/ScrollStatement";
import { WhyUs } from "@/components/sections/WhyUs";
import { FounderNote } from "@/components/sections/FounderNote";
import { FindUs } from "@/components/sections/FindUs";
import { Footer } from "@/components/sections/Footer";
import { HashScroll } from "@/components/ui/HashScroll";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ScrollStatement />
        <WhyUs />
        <FounderNote />
        <FindUs />
      </main>
      <Footer />
      <HashScroll />
    </>
  );
}
