export interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  votes: string;
  genres: string[];
  language: string;
  releaseDate: string;
  duration: string;
  isFeatured?: boolean;
  description?: string;
}

export const featuredMovie: Movie = {
  id: 1,
  title: "Pushpa 2: The Rule",
  poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
  rating: 9.2,
  votes: "1.2M",
  genres: ["Action", "Thriller", "Drama"],
  language: "Telugu",
  releaseDate: "December 6, 2024",
  duration: "3h 20min",
  isFeatured: true,
  description: "The sequel follows Pushpa Raj as he rises to become the undisputed king of the red sandalwood smuggling syndicate."
};

export const nowShowingMovies: Movie[] = [
  {
    id: 2,
    title: "Mufasa: The Lion King",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80",
    rating: 8.5,
    votes: "450K",
    genres: ["Animation", "Adventure"],
    language: "English",
    releaseDate: "December 20, 2024",
    duration: "1h 58min"
  },
  {
    id: 3,
    title: "Baby John",
    poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&q=80",
    rating: 7.8,
    votes: "220K",
    genres: ["Action", "Drama"],
    language: "Hindi",
    releaseDate: "December 25, 2024",
    duration: "2h 45min"
  },
  {
    id: 4,
    title: "Marco",
    poster: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=80",
    rating: 8.9,
    votes: "180K",
    genres: ["Action", "Thriller"],
    language: "Malayalam",
    releaseDate: "December 20, 2024",
    duration: "2h 50min"
  },
  {
    id: 5,
    title: "Viduthalai Part 2",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80",
    rating: 9.0,
    votes: "95K",
    genres: ["Drama", "Thriller"],
    language: "Tamil",
    releaseDate: "December 20, 2024",
    duration: "2h 35min"
  },
  {
    id: 6,
    title: "Game Changer",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80",
    rating: 8.2,
    votes: "310K",
    genres: ["Action", "Political"],
    language: "Telugu",
    releaseDate: "January 10, 2025",
    duration: "2h 55min"
  }
];

export const upcomingMovies: Movie[] = [
  {
    id: 7,
    title: "War 2",
    poster: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=400&q=80",
    rating: 0,
    votes: "0",
    genres: ["Action", "Spy"],
    language: "Hindi",
    releaseDate: "March 14, 2025",
    duration: "TBA"
  },
  {
    id: 8,
    title: "Singham Again",
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
    rating: 0,
    votes: "0",
    genres: ["Action", "Drama"],
    language: "Hindi",
    releaseDate: "November 1, 2024",
    duration: "2h 45min"
  },
  {
    id: 9,
    title: "Bhool Bhulaiyaa 3",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80",
    rating: 0,
    votes: "0",
    genres: ["Horror", "Comedy"],
    language: "Hindi",
    releaseDate: "November 1, 2024",
    duration: "2h 30min"
  },
  {
    id: 10,
    title: "Devara Part 2",
    poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&q=80",
    rating: 0,
    votes: "0",
    genres: ["Action", "Drama"],
    language: "Telugu",
    releaseDate: "2025",
    duration: "TBA"
  }
];

export const trendingMovies: Movie[] = [
  {
    id: 11,
    title: "Deadpool & Wolverine",
    poster: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=400&q=80",
    rating: 8.7,
    votes: "2.1M",
    genres: ["Action", "Comedy", "Superhero"],
    language: "English",
    releaseDate: "July 26, 2024",
    duration: "2h 8min"
  },
  {
    id: 12,
    title: "Kalki 2898 AD",
    poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=80",
    rating: 8.4,
    votes: "1.8M",
    genres: ["Sci-Fi", "Action", "Mythology"],
    language: "Telugu",
    releaseDate: "June 27, 2024",
    duration: "3h 1min"
  },
  {
    id: 13,
    title: "Stree 2",
    poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&q=80",
    rating: 8.6,
    votes: "1.5M",
    genres: ["Horror", "Comedy"],
    language: "Hindi",
    releaseDate: "August 15, 2024",
    duration: "2h 30min"
  },
  {
    id: 14,
    title: "The Greatest Of All Time",
    poster: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&q=80",
    rating: 7.9,
    votes: "890K",
    genres: ["Action", "Sci-Fi"],
    language: "Tamil",
    releaseDate: "September 5, 2024",
    duration: "2h 53min"
  }
];
