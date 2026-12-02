import { ChefHat } from "lucide-react";
import CardGenerateRecipe from "./components/card-generate-recipe";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-24">
      <div className="w-full max-w-xl ">
        <h1 className="mb-4 flex items-center justify-center gap-1 text-4xl font-bold">
          <ChefHat className="size-8" /> Scrappy
        </h1>
        <CardGenerateRecipe />
      </div>
    </main>
  );
}
