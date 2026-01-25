import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const isUpcoming = movie.rating === 0;

  return (
    <div className="group relative flex-shrink-0 w-[160px] md:w-[200px] cursor-pointer animate-scale-in">
      {/* Poster Container */}
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden card-shadow">
        <img 
          src={movie.poster} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating Badge */}
        {!isUpcoming && (
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
              <span className="text-foreground font-semibold text-sm">{movie.rating}/10</span>
              <span className="text-muted-foreground text-xs">({movie.votes})</span>
            </div>
          </div>
        )}

        {/* Upcoming Badge */}
        {isUpcoming && (
          <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">
            Coming Soon
          </Badge>
        )}
      </div>

      {/* Movie Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-medium text-foreground text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors">
          {movie.title}
        </h3>
        <p className="text-muted-foreground text-xs md:text-sm">
          {movie.genres.slice(0, 2).join("/")}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{movie.language}</span>
          {!isUpcoming && (
            <>
              <span>•</span>
              <span>{movie.duration}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
