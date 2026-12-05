import * as z from "zod";

export const recipeInputSchema = z.object({
  ingredients: z.array(z.string().trim().min(1)).min(1).max(5),
  effort: z.enum(["LAZY", "BALANCED", "CHEF"]),
  maxTime: z.number().int().positive(),
  diets: z.array(z.string()).default([]),
});

export const generatedRecipeSchema = z.object({
  title: z.string().min(1),
  emoji: z.string().min(1),
  timeMinutes: z.number().int().positive(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  tip: z.string().min(1),
  ingredients: z
    .array(
      z.object({
        name: z.string().min(1),
        fromUser: z.boolean(),
      }),
    )
    .min(1),
  steps: z.array(z.string().min(1)).min(1),
});

export type RecipeInput = z.infer<typeof recipeInputSchema>;
export type GeneratedRecipe = z.infer<typeof generatedRecipeSchema>;
