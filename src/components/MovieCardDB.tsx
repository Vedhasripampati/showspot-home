import { useState } from "react";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Movie } from "@/hooks/useMovies";
import BookingDialog from "./BookingDialog";

interface MovieCardDBProps {
  movie: Movie;
}

const MovieCardDB = ({ movie }: MovieCardDBProps) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const isUpcoming = !movie.is_available;

  return (
    <>
      <div className="group relative flex-shrink-0 w-[160px] md:w-[200px] cursor-pointer animate-scale-in">
        {/* Poster Container */}
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden card-shadow">
          <img 
            src={movie.poster_url || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80"} 
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 flex items-center justify-center">
              {!isUpcoming && (
                <Button 
                  size="sm" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Book Now
                </Button>
              )}
            </div>
          </div>
          
          {/* Rating Badge */}
          {!isUpcoming && movie.rating > 0 && (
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

          {/* Available Seats Badge */}
          {!isUpcoming && movie.available_seats <= 20 && (
            <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs">
              {movie.available_seats} left
            </Badge>
          )}
        </div>

        {/* Movie Info */}
        <div className="mt-3 space-y-1">
          <h3 className="font-medium text-foreground text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          <p className="text-muted-foreground text-xs md:text-sm">
            {movie.genres?.slice(0, 2).join("/")}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{movie.language}</span>
            {!isUpcoming && movie.duration && (
              <>
                <span>•</span>
                <span>{movie.duration}</span>
              </>
            )}
          </div>
          {!isUpcoming && (
            <p className="text-primary font-semibold text-sm">₹{movie.ticket_price}</p>
          )}
        </div>
      </div>

      <BookingDialog 
        movie={movie} 
        open={isBookingOpen} 
        onOpenChange={setIsBookingOpen} 
      />
    </>
  );
};

export default MovieCardDB;
