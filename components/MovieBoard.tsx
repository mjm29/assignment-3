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

export interface Movie {
  id: number;
  title: string;
  actors: string[];
  year: number;
}

const MovieBoard = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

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

  const handleEdit = (movie: Movie) => {
    // TODO: Wire up PATCH /api/movies/[id] and update `movies` state
    console.log("TODO: Edit movie", movie);
  };

  const handleDelete = (id: number) => {
    // TODO: Wire up DELETE /api/movies/[id] and filter out `id` from `movies` state
    console.log("TODO: Delete movie", id);
  };

  const loadingText = loading ? "Loading movies…" : "";

  return (
    <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section className="lg:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Movies</h2>
        {loadingText && (
          <p className="text-sm text-muted-foreground mb-2">{loadingText}</p>
        )}

        <div className="rounded-md border">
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
              {movies.map((movie) => (
                <TableRow key={movie.id}>
                  <TableCell className="font-medium">{movie.title}</TableCell>
                  <TableCell>{movie.actors.join(", ")}</TableCell>
                  <TableCell>{movie.year}</TableCell>
                  <TableCell className="text-right space-x-2">
                    {/* TODO: Implement Edit handler */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(movie)}
                    >
                      Edit
                    </Button>
                    {/* TODO: Implement Delete handler */}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(movie.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Add a movie</h2>
        <AddMovieForm onMovieAdded={handleMovieAdded} />
      </section>
    </main>
  );
};

export default MovieBoard;
