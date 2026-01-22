import { LandingPageClient } from "@/components/landing/LandingPageClient";
import Navbar from "@/components/Navbar";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <LandingPageClient />
    </main>
  );
}
