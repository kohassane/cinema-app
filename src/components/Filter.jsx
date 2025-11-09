import { Search, Star } from "lucide-react";

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-lg bg-card p-6 shadow-[var(--shadow-card)] sm:flex-row">
      <div className="flex-1">
        <label className="mb-2 block text-sm font-medium text-foreground">
          Rechercher par titre
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={titleFilter}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Entrez un titre..."
            className="w-full rounded-lg border border-border bg-secondary py-2 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="w-full sm:w-48">
        <label className="mb-2 block text-sm font-medium text-foreground">
          Note minimale
        </label>
        <div className="relative">
          <Star className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
          <select
            value={ratingFilter}
            onChange={(e) => onRatingChange(Number(e.target.value))}
            className="w-full appearance-none rounded-lg border border-border bg-secondary py-2 pl-10 pr-4 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="0">Toutes les notes</option>
            <option value="1">1+ ⭐</option>
            <option value="2">2+ ⭐⭐</option>
            <option value="3">3+ ⭐⭐⭐</option>
            <option value="4">4+ ⭐⭐⭐⭐</option>
            <option value="5">5 ⭐⭐⭐⭐⭐</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filter;
