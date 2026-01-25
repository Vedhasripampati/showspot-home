import { useState } from "react";
import { Play, Star, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Movie } from "@/hooks/useMovies";
import BookingDialog from "./BookingDialog";

interface HeroSectionDBProps {
  movie: Movie | null | undefined;
  isLoading?: boolean;
}

const HeroSectionDB = ({ movie, isLoading }: HeroSectionDBProps) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (isLoading) {
    return (
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-secondary">
        <div className="container mx-auto px-4 h-full flex items-end pb-12 md:pb-16">
          <div className="max-w-2xl space-y-4">
            <Skeleton className="h-8 w-32 bg-muted" />
            <Skeleton className="h-16 w-full bg-muted" />
            <Skeleton className="h-4 w-3/4 bg-muted" />
            <Skeleton className="h-10 w-48 bg-muted" />
          </div>
        </div>
      </section>
    );
  }

  if (!movie) {
    return null;
  }

  return (
    <>
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${movie.poster_url || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80"})` }}
        >
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 h-full flex items-end pb-12 md:pb-16">
          <div className="max-w-2xl animate-slide-in">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="default" className="bg-primary text-primary-foreground">
                Featured
              </Badge>
              {movie.genres?.map((genre) => (
                <Badge key={genre} variant="secondary" className="bg-secondary/80">
                  {genre}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              {movie.title}
            </h1>

            {/* Description */}
            {movie.description && (
              <p className="text-muted-foreground text-base md:text-lg mb-6 line-clamp-2">
                {movie.description}
              </p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base text-muted-foreground mb-6">
              {movie.rating > 0 && (
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <span className="text-foreground font-semibold">{movie.rating}/10</span>
                  <span className="text-muted-foreground">({movie.votes} votes)</span>
                </div>
              )}
              {movie.duration && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{movie.duration}</span>
                </div>
              )}
              {movie.release_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{movie.release_date}</span>
                </div>
              )}
            </div>

            {/* Price & CTA */}
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-2xl font-bold text-primary">₹{movie.ticket_price}</p>
              <Button size="lg" className="gap-2 glow-effect" onClick={() => setIsBookingOpen(true)}>
                <Play className="h-5 w-5 fill-current" />
                Book Tickets
              </Button>
              <Button size="lg" variant="outline" className="border-muted-foreground/30 hover:bg-secondary">
                Watch Trailer
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BookingDialog 
        movie={movie} 
        open={isBookingOpen} 
        onOpenChange={setIsBookingOpen} 
      />
    </>
  );
};

export default HeroSectionDB;
