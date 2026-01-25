import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MovieSection from "@/components/MovieSection";
import Footer from "@/components/Footer";
import { nowShowingMovies, upcomingMovies, trendingMovies } from "@/data/movies";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      
      <main>
        <MovieSection 
          title="Recommended Movies" 
          subtitle="Movies curated for you"
          movies={nowShowingMovies} 
        />
        
        <MovieSection 
          title="Trending Now" 
          subtitle="Top picks from around the world"
          movies={trendingMovies} 
        />
        
        <MovieSection 
          title="Coming Soon" 
          subtitle="Exciting releases to look forward to"
          movies={upcomingMovies} 
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
