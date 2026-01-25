import NavbarAuth from "@/components/NavbarAuth";
import HeroSectionDB from "@/components/HeroSectionDB";
import MovieSectionDB from "@/components/MovieSectionDB";
import Footer from "@/components/Footer";
import { useFeaturedMovie, useAvailableMovies, useUpcomingMovies } from "@/hooks/useMovies";

const Index = () => {
  const { data: featuredMovie, isLoading: featuredLoading } = useFeaturedMovie();
  const { data: availableMovies, isLoading: availableLoading } = useAvailableMovies();
  const { data: upcomingMovies, isLoading: upcomingLoading } = useUpcomingMovies();

  // Split available movies into sections
  const recommendedMovies = availableMovies?.slice(0, 6);
  const trendingMovies = availableMovies?.filter(m => parseFloat(m.votes.replace(/[KM]/g, '')) > 100);

  return (
    <div className="min-h-screen bg-background">
      <NavbarAuth />
      <HeroSectionDB movie={featuredMovie} isLoading={featuredLoading} />
      
      <main>
        <MovieSectionDB 
          title="Recommended Movies" 
          subtitle="Movies curated for you"
          movies={recommendedMovies} 
          isLoading={availableLoading}
        />
        
        <MovieSectionDB 
          title="Trending Now" 
          subtitle="Top picks from around the world"
          movies={trendingMovies} 
          isLoading={availableLoading}
        />
        
        <MovieSectionDB 
          title="Coming Soon" 
          subtitle="Exciting releases to look forward to"
          movies={upcomingMovies} 
          isLoading={upcomingLoading}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
