/**
 * Authors: Alexandru Josu, Marc Millare
 * MovieBoard component renders a list of movies from the database and supports
 * adding, inline editing, and deleting individual rows using shadcn/ui components.
 *
 * Input details:
 * - Fetches initial movie records from GET /api/movies on mount and handles
 *   newly added movies via AddMovieForm's onMovieAdded callback.
 * - Accepts inline edit drafts (title, comma-separated actorsInput, and numeric
 *   year) and triggers id-specific PATCH /api/movies/[id] and DELETE /api/movies/[id] requests.
 *
 * Processing details:
 * - Tracks movies list, loading state, active editingId, draft values, saving state,
 *   and errorMessage in component state.
 * - Validates edit drafts against addMovieSchema from @/schemas/movies, normalizes
 *   comma-separated actor names into a trimmed non-empty string array, and sends JSON
 *   payloads to /api/movies/[id] for PATCH or deletes after confirmation for DELETE.
 *
 * Output details:
 * - Renders a responsive layout containing a shadcn Table (displaying movie rows or
 *   inline edit inputs with Save/Cancel and Edit/Delete actions), error/loading feedback,
 *   and AddMovieForm alongside the list.
 */
"use client";

import { useState, useEffect } from "react";
import { AddMovieForm } from "@/components/AddMovieForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addMovieSchema } from "@/schemas/movies";

export interface Movie {
  id: number;
  title: string;
  actors: string[];
  year: number;
}

interface EditDraft {
  title: string;
  actorsInput: string;
  year: string;
}

const MovieBoard = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<EditDraft>({
    title: "",
    actorsInput: "",
    year: "",
  });
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  //loads movies ffrom db
  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      const response = await fetch("/api/movies");
      const data = await response.json();
      setMovies(Array.isArray(data) ? data : (data.movies ?? []));
      setLoading(false);
    };

    loadMovies();
  }, []);
  //Executed when a new movie is added
  const handleMovieAdded = (movie?: Movie) => {
    if (movie) {
      setMovies((prev) => [...prev, movie]);
      return;
    }

    // Fallback if POST response doesn't return the created Movie object
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) =>
        setMovies(Array.isArray(data) ? data : (data.movies ?? [])),
      );
  };

  // Clicking "Edit" switches that row into edit mode
  const handleEdit = (movie: Movie) => {
    setErrorMessage("");
    setEditingId(movie.id);
    setDraft({
      title: movie.title,
      actorsInput: movie.actors.join(", "),
      year: String(movie.year),
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setErrorMessage("");
  };

  // Clicking "Save" validates, sends PATCH /api/movies/[id], then updates state
  const handleSave = async (id: number) => {
    const parsed = addMovieSchema.safeParse({
      title: draft.title,
      actorsInput: draft.actorsInput,
      year: Number(draft.year),
    });

    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0].message);
      return;
    }

    const actors = parsed.data.actorsInput
      .split(",")
      .map((actor) => actor.trim())
      .filter(Boolean);

    setSaving(true);
    setErrorMessage("");

    const res = await fetch(`/api/movies/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: parsed.data.title,
        actors,
        year: parsed.data.year,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setErrorMessage(data?.error ?? "Failed to update movie");
      return;
    }

    const updated: Movie = await res.json();
    setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setEditingId(null);
  };

  // Clicking "Delete" sends DELETE /api/movies/[id], then removes it from state
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) {
      return;
    }

    setErrorMessage("");

    const res = await fetch(`/api/movies/${id}`, { method: "DELETE" });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setErrorMessage(data?.error ?? "Failed to delete movie");
      return;
    }

    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const loadingText = loading ? "Loading movies…" : "";

  return (
    <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section className="lg:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Movies</h2>
        {loadingText && (
          <p className="text-sm text-muted-foreground mb-2">{loadingText}</p>
        )}
        {errorMessage && (
          <p className="text-sm text-destructive mb-2">{errorMessage}</p>
        )}

        <div className="rounded-md border">
          {/**Main table where movies are listed */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Actors</TableHead>
                <TableHead>Year</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movies.map((movie) =>
                editingId === movie.id ? (
                  <TableRow key={movie.id}>
                    <TableCell>
                      <Input
                        className="min-w-32"
                        value={draft.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        className="min-w-44"
                        value={draft.actorsInput}
                        placeholder="Comma-separated"
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            actorsInput: e.target.value,
                          }))
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        className="min-w-20"
                        type="number"
                        value={draft.year}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            year: e.target.value,
                          }))
                        }
                      />
                    </TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowarp">
                      <Button
                        size="sm"
                        onClick={() => handleSave(movie.id)}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelEdit}
                        disabled={saving}
                      >
                        Cancel
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={movie.id}>
                    <TableCell className="font-medium">{movie.title}</TableCell>
                    <TableCell>{movie.actors.join(", ")}</TableCell>
                    <TableCell>{movie.year}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(movie)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(movie.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        </div>
      </section>
      {/**AddMovieForm*/}
      <section>
        <h2 className="text-2xl font-bold mb-4">Add a movie</h2>
        <AddMovieForm onMovieAdded={handleMovieAdded} />
      </section>
    </main>
  );
};

export default MovieBoard;
