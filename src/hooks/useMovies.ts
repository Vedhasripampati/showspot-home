import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Movie {
  id: string;
  title: string;
  poster_url: string | null;
  rating: number;
  votes: string;
  genres: string[];
  language: string;
  release_date: string | null;
  duration: string | null;
  description: string | null;
  is_featured: boolean;
  available_seats: number;
  ticket_price: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export const useMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Movie[];
    },
  });
};

export const useFeaturedMovie = () => {
  return useQuery({
    queryKey: ["featured-movie"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("is_featured", true)
        .maybeSingle();

      if (error) throw error;
      return data as Movie | null;
    },
  });
};

export const useAvailableMovies = () => {
  return useQuery({
    queryKey: ["available-movies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("is_available", true)
        .order("rating", { ascending: false });

      if (error) throw error;
      return data as Movie[];
    },
  });
};

export const useUpcomingMovies = () => {
  return useQuery({
    queryKey: ["upcoming-movies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("is_available", false)
        .order("release_date", { ascending: true });

      if (error) throw error;
      return data as Movie[];
    },
  });
};
