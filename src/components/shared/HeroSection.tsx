import { Button } from "@/components/ui/button";

function HeroSection() {
  return (
    <section className="mb-12 rounded-2xl bg-zinc-900 px-8 py-20 text-center">
      <h1 className="mb-4 text-5xl font-bold text-white">
        Welcome to CineSpoilerS
      </h1>

      <p className="mx-auto mb-8 max-w-2xl text-lg text-zinc-400">
        Discover the best movies and book your tickets instantly.
      </p>

      <Button size="lg">Explore Movies</Button>
    </section>
  );
}

export default HeroSection;