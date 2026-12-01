import z from "zod";

const maxYear = new Date().getFullYear() + 5;

//zod schema for the add movie form
export const addMovieSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  actorsInput: z
    .string()
    .trim()
    .min(1, "Enter at least one actor")
    .refine(
      (val) =>
        val
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean).length > 0,
      "Enter at least one valid actor name",
    ),
  year: z
    .number({ message: "Year must be a number" })
    .int("Year must be a whole number")
    .min(1900, "Year must be 1900 or later")
    .max(maxYear, `Year cannot be after ${maxYear}`),
});

export type AddMovieFormValues = z.infer<typeof addMovieSchema>;
