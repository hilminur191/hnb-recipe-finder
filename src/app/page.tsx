import SearchBar from "@/components/SearchBar";
import RecipeCard from "@/components/RecipeCard";
import CategoryList from "@/components/CategoryList";
import { getCategories, getRandomRecipes } from "@/lib/api";

export default async function Home() {
  const [categories, randomMeals] = await Promise.all([
    getCategories(),
    getRandomRecipes(3),
  ]);

  return (
    <>
      {/* 🧭 Hero Section */}
      <section
        className="min-h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-white max-w-2xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Delicious Recipes 🍲
          </h1>
          <p className="text-lg mb-6">
            Search your favorite meals by name or ingredients.
          </p>
          <SearchBar />
        </div>
      </section>

      {/* 🍽️ Category Section */}
      <div className="container mx-auto px-4">
        <CategoryList categories={categories} />

        {/* 🎲 Random Recipes */}
        <section className="my-12">
          <h2 className="text-2xl font-bold mb-6">🎲 Random Recipes</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {randomMeals.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
