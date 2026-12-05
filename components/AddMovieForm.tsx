/**
 * Authors: Marc Millare
 * AddMovieForm renders an interface where the user can add movies to Supabase,
 * validating inputs with Zod and styling controls with shadcn/ui components.
 *
 * Input details:
 * - Receives an `onMovieAdded` callback prop (() => void | Promise<void>) called
 *   after a successful movie creation request.
 * - Collects user inputs for title, comma-separated actorsInput, and numeric
 *   year (default val is 2026).
 *
 * Processing details:
 * - Manages form state and submission status with React Hook Form and validates
 *   values against addMovieSchema (AddMovieFormValues) via zod.
 * - Splits actorsInput on commas, trims whitespace, filters empty entries into an
 *   actors string array, and sends a POST JSON request to "/api/movies".
 * - Resets form fields to default values and awaits onMovieAdded() when the
 *   response ok.
 *
 * Output details:
 * - Renders a shadcn card containing Label, Input, validation error messages,
 *   and a submit button ("Add Movie" / "Adding...").
 */
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addMovieSchema, type AddMovieFormValues } from "@/schemas/movies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AddMovieFormProps {
  onMovieAdded: () => void | Promise<void>;
}

export function AddMovieForm({ onMovieAdded }: AddMovieFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddMovieFormValues>({
    resolver: zodResolver(addMovieSchema),
    defaultValues: {
      title: "",
      actorsInput: "",
      year: 2026,
    },
  });

  async function onSubmit(values: AddMovieFormValues) {
    const actors = values.actorsInput
      .split(",")
      .map((actor) => actor.trim())
      .filter(Boolean);

    const res = await fetch("/api/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: values.title,
        actors,
        year: values.year,
      }),
    });

    if (res.ok) {
      reset({
        title: "",
        actorsInput: "",
        year: 2026,
      });
      await onMovieAdded();
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Movie</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g. Interstellar"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="actorsInput">Actors (comma-separated)</Label>
            <Input
              id="actorsInput"
              placeholder="e.g. Matthew McConaughey, Anne Hathaway"
              {...register("actorsInput")}
            />
            {errors.actorsInput && (
              <p className="text-sm text-destructive">
                {errors.actorsInput.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="year">Year</Label>
            <Input
              id="year"
              type="number"
              placeholder="e.g. 2014"
              {...register("year", { valueAsNumber: true })}
            />
            {errors.year && (
              <p className="text-sm text-destructive">{errors.year.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Movie"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
