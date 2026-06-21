import HeroSection from "@/components/shared/HeroSection";
import MovieCard from "@/components/shared/MovieCard";
import { movies } from "@/data/movies";

function HomePage() {
  return (
    <div className="space-y-12">
      <HeroSection />

      <section>
        <h2 className="mb-6 text-3xl font-bold text-white">
          Featured Movies
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;