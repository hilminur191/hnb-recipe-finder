import Image from "next/image";
import Link from "next/link";

interface RecipeCardProps {
  meal: {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory: string;
    strArea: string;
  };
}

export default function RecipeCard({ meal }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <Image
        src={meal.strMealThumb}
        alt={meal.strMeal}
        width={400}
        height={300}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{meal.strMeal}</h3>
        <p className="text-sm text-gray-500 mb-2">
          {meal.strCategory} • {meal.strArea}
        </p>
        <Link
          href={`/recipe/${meal.idMeal}`}
          className="text-green-600 font-medium hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
