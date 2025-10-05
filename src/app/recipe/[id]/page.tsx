import Image from "next/image";
import { getRecipeDetail } from "@/lib/api";
import FavoriteButton from "@/components/FavoriteButton";

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 🧩 Next.js 15: params adalah Promise, jadi perlu di-await
  const { id } = await params;

  const meal = await getRecipeDetail(id);
  if (!meal) {
    return <p className="text-gray-500">Recipe not found.</p>;
  }

  // Buat daftar bahan dan takaran
  const ingredients = Array.from({ length: 20 }, (_, i) => {
    const ingredient = meal[`strIngredient${i + 1}`];
    const measure = meal[`strMeasure${i + 1}`];
    return ingredient ? `${ingredient} - ${measure}` : null;
  }).filter(Boolean);

  return (
    <section className="max-w-4xl mx-auto">
      {/* Gambar utama */}
      <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden mb-6">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          className="object-cover"
        />
      </div>

      {/* Judul & tombol Favorite */}
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-3xl font-bold">{meal.strMeal}</h1>
        <FavoriteButton meal={meal} />
      </div>

      <p className="text-gray-500 mb-4">
        {meal.strCategory} • {meal.strArea}
      </p>

      {/* Daftar bahan */}
      <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc list-inside mb-6 space-y-1">
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Instruksi memasak */}
      <h2 className="text-xl font-semibold mb-2">Instructions</h2>
      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
        {meal.strInstructions}
      </p>
    </section>
  );
}
