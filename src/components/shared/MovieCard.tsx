import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="overflow-hidden border-zinc-800 bg-zinc-900">
      <img
        src={movie.poster}
        alt={movie.title}
        className="h-64 w-full object-cover"
      />

      <CardContent className="space-y-3 p-4">
        <h3 className="text-lg font-bold text-white">{movie.title}</h3>

        <p className="text-sm text-zinc-400">{movie.genre}</p>

        <p className="text-lg font-semibold text-white">
          ${movie.price}
        </p>

        <Button className="w-full">Buy Ticket</Button>
      </CardContent>
    </Card>
  );
}

export default MovieCard;