import RecipeCard from "@/components/RecipeCard";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

async function getRecipesByName(query: string): Promise<Meal[]> {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );
  const data = await res.json();
  return data.meals || [];
}

async function getRecipesByCategory(category: string): Promise<Meal[]> {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  const data = await res.json();
  return data.meals || [];
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; category?: string }>;
}) {
  // Next.js 15: unwrap Promise
  const resolvedParams = await searchParams;
  const { query, category } = resolvedParams;

  let meals: Meal[] = [];

  if (query) {
    meals = await getRecipesByName(query);
  } else if (category) {
    meals = await getRecipesByCategory(category);
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">
        {query ? (
          <>
            Search results for:{""}{" "}
            <span className="text-green-600">{query}</span>
          </>
        ) : category ? (
          <>
            Recipes in category:{" "}
            <span className="text-green-600">{category}</span>
          </>
        ) : (
          "Search Recipes"
        )}
      </h1>

      {meals.length === 0 ? (
        <p className="text-gray-500">No recipes found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {meals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </section>
  );
}
