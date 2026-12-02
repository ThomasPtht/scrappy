"use client";

import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@base-ui/react/separator";
import { Plus, X } from "lucide-react";
import { useState } from "react";

const MAX_INGREDIENTS = 5;
const SUGGESTIONS = ["Tomatoes", "Rice", "Cheese", "Spinach", "Onion"];

const CardGenerateRecipe = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [value, setValue] = useState("");

  const isFull = ingredients.length >= MAX_INGREDIENTS;

  const addIngredient = (raw: string) => {
    const name = raw.trim();
    if (!name || isFull) return;
    const exists = ingredients.some((i) => i.toLowerCase() === name.toLowerCase());
    if (!exists) setIngredients([...ingredients, name]);
    setValue("");
  };

  const removeIngredient = (name: string) =>
    setIngredients(ingredients.filter((i) => i !== name));

  const suggestions = SUGGESTIONS.filter(
    (s) => !ingredients.some((i) => i.toLowerCase() === s.toLowerCase()),
  );

  return (
    <div>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <CardTitle>What's in your fridge?</CardTitle>
          <span className="text-xs text-muted-foreground">
            {ingredients.length}/{MAX_INGREDIENTS}
          </span>
        </div>

        <form
          className="flex items-center gap-2 rounded-full border-2 border-emerald-500/60 px-3 py-2 focus-within:border-emerald-500"
          onSubmit={(e) => {
            e.preventDefault();
            addIngredient(value);
          }}
        >
          <div className="flex flex-1 flex-wrap items-center gap-2">
            {ingredients.map((name) => (
              <span
                key={name}
                className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900"
              >
                {name}
                <button
                  type="button"
                  onClick={() => removeIngredient(name)}
                  aria-label={`Remove ${name}`}
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !value && ingredients.length) {
                  removeIngredient(ingredients[ingredients.length - 1]);
                }
              }}
              disabled={isFull}
              placeholder={
                isFull ? "Maximum reached" : "Type an ingredient, press Enter"
              }
              className="min-w-40 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <button
            type="submit"
            disabled={!value.trim() || isFull}
            aria-label="Add ingredient"
            className="flex size-8 items-center justify-center rounded-full bg-emerald-500 text-white transition-opacity disabled:opacity-40"
          >
            <Plus className="size-4" />
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => addIngredient(name)}
              disabled={isFull}
              className="rounded-full border border-dashed px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
            >
              + {name}
            </button>
          ))}
        </div>

        <Separator className="my-4" />
      </Card>
    </div>
  );
};

export default CardGenerateRecipe;
