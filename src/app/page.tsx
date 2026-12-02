import CardGenerateRecipe from "./components/card-generate-recipe";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-24">
      <div className="w-full max-w-xl">
        <CardGenerateRecipe />
      </div>
    </main>
  );
}
