import { GoogleGenAI } from "@google/genai";
import * as z from "zod";
import {
  generatedRecipeSchema,
  recipeInputSchema,
  type GeneratedRecipe,
  type RecipeInput,
} from "./schemas";

const MODEL = "gemini-3.5-flash-lite";

const ai = new GoogleGenAI({});

const EFFORT_HINTS: Record<RecipeInput["effort"], string> = {
  LAZY: "minimal effort: few steps, one pan or no cooking, no special technique",
  BALANCED: "a normal home-cooked meal: moderate number of steps",
  CHEF: "ambitious: refined technique and presentation are welcome",
};

export async function generateRecipe(input: RecipeInput): Promise<GeneratedRecipe> {
  const { ingredients, effort, maxTime, diets } = recipeInputSchema.parse(input);

  const prompt = [
    "Create one recipe from the ingredients the user has in their fridge.",
    `Ingredients: ${ingredients.join(", ")}`,
    `Effort level: ${effort} (${EFFORT_HINTS[effort]})`,
    `Total time must not exceed ${maxTime} minutes.`,
    diets.length
      ? `Dietary requirements (must all be respected): ${diets.join(", ")}`
      : "No dietary requirements.",
    "Use all the given ingredients when it makes sense. You may add common pantry staples (oil, salt, pepper, water, spices).",
    "In `ingredients`, list every ingredient of the recipe, with fromUser=true only for the ones the user provided.",
    "`steps` are short, ordered instructions.",
  ].join("\n");

  let text: string | undefined;
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(generatedRecipeSchema),
      },
    });
    text = response.text;
  } catch (error) {
    console.error("Gemini request failed:", error);
    throw new Error("Recipe generation is unavailable right now. Please try again.");
  }

  if (!text) throw new Error("The model returned an empty response.");

  const parsed = generatedRecipeSchema.safeParse(JSON.parse(text));
  if (!parsed.success) {
    console.error("Invalid recipe from model:", parsed.error);
    throw new Error("The model returned an invalid recipe. Please try again.");
  }
  return parsed.data;
}
