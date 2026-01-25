import { Search, Menu, MapPin, ChevronDown, User, LogOut, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const NavbarAuth = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    });
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold text-primary">
              book<span className="text-foreground">my</span>show
            </Link>
            
            {/* Search - Desktop */}
            <div className="hidden md:flex items-center relative">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                className="w-[400px] pl-10 bg-secondary border-none focus-visible:ring-primary"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Location - Desktop */}
            <button className="hidden md:flex items-center gap-1 text-sm text-foreground hover:text-primary transition-colors">
              <MapPin className="h-4 w-4" />
              <span>Mumbai</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden md:flex gap-2">
                    <User className="h-4 w-4" />
                    <span className="max-w-[100px] truncate">
                      {user.user_metadata?.full_name || user.email?.split("@")[0]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-border">
                  <DropdownMenuItem onClick={() => navigate("/bookings")} className="cursor-pointer">
                    <Ticket className="mr-2 h-4 w-4" />
                    My Bookings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="default" size="sm" className="hidden md:flex" asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search movies, events..."
                className="w-full pl-10 bg-secondary border-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <button className="flex items-center gap-1 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Mumbai</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {user ? (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate("/bookings")}>
                    <Ticket className="h-4 w-4" />
                  </Button>
                  <Button variant="destructive" size="sm" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button variant="default" size="sm" asChild>
                  <Link to="/auth">Sign In</Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Categories Bar - Desktop */}
      <div className="hidden md:block bg-secondary/50 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-8 h-10 text-sm">
            <span className="text-foreground hover:text-primary cursor-pointer transition-colors">Movies</span>
            <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">Stream</span>
            <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">Events</span>
            <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">Plays</span>
            <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">Sports</span>
            <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">Activities</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarAuth;
