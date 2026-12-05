/**
 * GET method - for fetching all present movies in the database.
 * POST method - for adding a new movie into the database.
 * Both methods use the movies table with the columns id, Title, Actors, Year.
 */
import { supabase } from "@/lib/supabase";

export const GET = async () => {
  const { data, error } = await supabase.from("movies").select("*").order("id");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
};

export async function POST(request: Request) {
  const body = await request.json();
  const { title, actors, year } = body;

  const { data, error } = await supabase
    .from("movies")
    .insert([{ title, actors, year: Number(year) }])
    .select()
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
}
