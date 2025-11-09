import { useState } from "react";
import { X, Plus } from "lucide-react";

const AddMovieForm = ({ onAddMovie, onClose }) => {
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    posterURL: "",
    note: 3,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.titre && formData.description && formData.posterURL) {
      onAddMovie(formData);
      setFormData({
        titre: "",
        description: "",
        posterURL: "",
        note: 3,
      });
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "note" ? Number(value) : value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-lg bg-card p-6 shadow-[var(--shadow-hover)]">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Ajouter un film</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 transition-colors hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Titre *
            </label>
            <input
              type="text"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-secondary px-4 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Le titre du film"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full rounded-lg border border-border bg-secondary px-4 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Description du film"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              URL du poster *
            </label>
            <input
              type="url"
              name="posterURL"
              value={formData.posterURL}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-secondary px-4 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="https://exemple.com/poster.jpg"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Note : {formData.note}/5
            </label>
            <input
              type="range"
              name="note"
              min="1"
              max="5"
              step="0.5"
              value={formData.note}
              onChange={handleChange}
              className="range range-warning w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2 font-medium transition-colors hover:bg-muted"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground transition-all hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMovieForm;
