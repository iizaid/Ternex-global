import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white w-full flex flex-col pt-4 md:pt-6 overflow-x-hidden">
      <div className="w-[calc(100vw-24px)] md:w-[calc(100vw-40px)] lg:w-[calc(100vw-80px)] max-w-[1760px] mx-auto flex flex-col gap-4 md:gap-6">
        <Navbar />
        <HeroSection />
      </div>
    </main>
  );
}
