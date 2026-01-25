import { Play, Star, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { featuredMovie } from "@/data/movies";

const HeroSection = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${featuredMovie.poster})` }}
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
            {featuredMovie.genres.map((genre) => (
              <Badge key={genre} variant="secondary" className="bg-secondary/80">
                {genre}
              </Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
            {featuredMovie.title}
          </h1>

          {/* Description */}
          <p className="text-muted-foreground text-base md:text-lg mb-6 line-clamp-2">
            {featuredMovie.description}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
              <span className="text-foreground font-semibold">{featuredMovie.rating}/10</span>
              <span className="text-muted-foreground">({featuredMovie.votes} votes)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{featuredMovie.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{featuredMovie.releaseDate}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2 glow-effect">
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
  );
};

export default HeroSection;
