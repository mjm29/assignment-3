/**
 * PATCCH method - for editing movie fields.
 * DELETE method - for deleting specific row in the database.
 */
import { supabase } from "@/lib/supabase";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isInteger(movieId)) {
    return Response.json({ error: "Invalid movie id" }, { status: 400 });
  }

  const body = await request.json();
  const { title, actors, year } = body;

  // Only update the fields that were actually sent
  const updates: { title?: string; actors?: string[]; year?: number } = {};
  if (title !== undefined) updates.title = title;
  if (actors !== undefined) updates.actors = actors;
  if (year !== undefined) updates.year = Number(year);

  if (Object.keys(updates).length === 0) {
    return Response.json({ error: "No fields to update" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("movies")
    .update(updates)
    .eq("id", movieId)
    .select()
    .maybeSingle();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return Response.json({ error: "Movie not found" }, { status: 404 });
  }

  return Response.json(data);
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isInteger(movieId)) {
    return Response.json({ error: "Invalid movie id" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("movies")
    .delete()
    .eq("id", movieId)
    .select()
    .maybeSingle();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return Response.json({ error: "Movie not found" }, { status: 404 });
  }

  return Response.json({ message: "Movie deleted", id: movieId });
}
