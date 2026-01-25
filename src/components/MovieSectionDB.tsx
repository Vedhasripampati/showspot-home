import { ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import MovieCardDB from "./MovieCardDB";
import { Movie } from "@/hooks/useMovies";

interface MovieSectionDBProps {
  title: string;
  subtitle?: string;
  movies: Movie[] | undefined;
  isLoading?: boolean;
}

const MovieSectionDB = ({ title, subtitle, movies, isLoading }: MovieSectionDBProps) => {
  if (isLoading) {
    return (
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <Skeleton className="h-8 w-48 bg-secondary" />
            <Skeleton className="h-4 w-32 mt-2 bg-secondary" />
          </div>
          <div className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide pb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 w-[160px] md:w-[200px]">
                <Skeleton className="aspect-[2/3] rounded-lg bg-secondary" />
                <Skeleton className="h-4 w-3/4 mt-3 bg-secondary" />
                <Skeleton className="h-3 w-1/2 mt-2 bg-secondary" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              {title}
            </h2>
            {subtitle && (
              <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
            )}
          </div>
          <button className="flex items-center gap-1 text-primary text-sm font-medium hover:underline">
            See All
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Movies Scroll Container */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {movies.map((movie) => (
            <MovieCardDB key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieSectionDB;
