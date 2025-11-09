import { useState } from "react";
import { Film, Plus } from "lucide-react";
import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovieForm from "../components/AddMovieForm";
import movie1 from "../assets/movie1.jpg";
import movie2 from "../assets/movie2.jpg";
import movie3 from "../assets/movie3.jpg";
import movie4 from "../assets/movie4.jpg";

const Index = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      titre: "Voyage Interstellaire",
      description: "Une aventure épique à travers l'espace et le temps, où une équipe d'explorateurs traverse un trou de ver à la recherche d'un nouveau foyer pour l'humanité.",
      posterURL: movie1,
      note: 4.5,
    },
    {
      id: 2,
      titre: "Le Royaume Mystique",
      description: "Dans un monde fantastique rempli de magie et de créatures légendaires, un jeune héros doit sauver son royaume d'une malédiction ancienne.",
      posterURL: movie2,
      note: 4,
    },
    {
      id: 3,
      titre: "Nuit Noire",
      description: "Un détective privé plonge dans les rues sombres de la ville pour résoudre une série de crimes mystérieux qui menacent de déchirer la communauté.",
      posterURL: movie3,
      note: 4.5,
    },
    {
      id: 4,
      titre: "Les Gardiens",
      description: "Une équipe de super-héros doit s'unir pour combattre une menace extraterrestre qui pourrait détruire toute la civilisation humaine.",
      posterURL: movie4,
      note: 5,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddMovie = (newMovie) => {
    const movie = {
      ...newMovie,
      id: Date.now(),
    };
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.titre
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const matchesRating = movie.note >= ratingFilter;
    return matchesTitle && matchesRating;
  });

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Film className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold text-gradient-gold md:text-5xl">
              CinéCollection
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Découvrez et gérez votre collection de films préférés
          </p>
        </header>

        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />

        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground">
            {filteredMovies.length} film{filteredMovies.length !== 1 ? "s" : ""} trouvé
            {filteredMovies.length !== 1 ? "s" : ""}
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-hover)]"
          >
            <Plus className="h-5 w-5" />
            Ajouter un film
          </button>
        </div>

        <MovieList movies={filteredMovies} />

        {showAddForm && (
          <AddMovieForm
            onAddMovie={handleAddMovie}
            onClose={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
