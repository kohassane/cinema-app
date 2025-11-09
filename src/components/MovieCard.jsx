import { Star } from "lucide-react";

const MovieCard = ({ movie }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-card transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-hover)]" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="aspect-[2/3] overflow-hidden">
        <img 
          src={movie.posterURL} 
          alt={movie.titre}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="mb-2 text-lg font-bold text-foreground">{movie.titre}</h3>
          <p className="mb-3 line-clamp-3 text-sm text-muted-foreground">{movie.description}</p>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold text-primary">{movie.note}/5</span>
          </div>
        </div>
      </div>

      <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 backdrop-blur-sm">
        <Star className="h-3 w-3 fill-primary text-primary" />
        <span className="text-sm font-semibold text-primary">{movie.note}</span>
      </div>
    </div>
  );
};

export default MovieCard;
