import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useBookings } from "@/hooks/useBookings";
import { useMovies } from "@/hooks/useMovies";
import NavbarAuth from "@/components/NavbarAuth";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, Ticket, Film } from "lucide-react";

const statusColors = {
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  confirmed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  paid: "bg-green-500/20 text-green-400 border-green-500/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
};

const Bookings = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const { data: movies } = useMovies();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const getMovieTitle = (movieId: string) => {
    const movie = movies?.find((m) => m.id === movieId);
    return movie?.title || "Unknown Movie";
  };

  const getMoviePoster = (movieId: string) => {
    const movie = movies?.find((m) => m.id === movieId);
    return movie?.poster_url || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80";
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavbarAuth />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Ticket className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
        </div>

        {bookingsLoading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-card border-border">
                <CardHeader className="pb-4">
                  <Skeleton className="h-6 w-3/4 bg-secondary" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-32 w-full bg-secondary rounded-lg" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : bookings && bookings.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bookings.map((booking) => (
              <Card key={booking.id} className="bg-card border-border overflow-hidden">
                <div className="relative h-32">
                  <img 
                    src={getMoviePoster(booking.movie_id)} 
                    alt={getMovieTitle(booking.movie_id)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <Badge 
                    className={`absolute top-2 right-2 ${statusColors[booking.status]}`}
                  >
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </Badge>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-foreground flex items-center gap-2">
                    <Film className="h-4 w-4 text-primary" />
                    {getMovieTitle(booking.movie_id)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{booking.show_date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{booking.show_time}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">
                      {booking.seats} {booking.seats === 1 ? "seat" : "seats"}
                    </span>
                    <span className="font-bold text-primary">₹{booking.total_amount}</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    ID: {booking.id.slice(0, 8).toUpperCase()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Ticket className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Bookings Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't booked any movies yet. Start exploring and book your first show!
            </p>
            <button 
              onClick={() => navigate("/")}
              className="text-primary hover:underline font-medium"
            >
              Browse Movies →
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Bookings;
