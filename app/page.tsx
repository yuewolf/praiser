import { Header } from "@/components/Header";
import { PraiseGenerator } from "@/components/PraiseGenerator";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background selection:bg-purple-500/30">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <PraiseGenerator />
      </div>

      <footer className="py-6 text-center text-gray-400 text-xs tracking-wider uppercase opacity-60">
        <p>Powered by Praiser.ai</p>
      </footer>
    </main>
  );
}
