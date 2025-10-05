import Image from "next/image";
import Link from "next/link";

interface CategoryListProps {
  categories: {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
  }[];
}

export default function CategoryList({ categories }: CategoryListProps) {
  return (
    <section className="my-12">
      <h2 className="text-2xl font-bold mb-6">🍽️ Categories</h2>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.idCategory}
            href={`/search?category=${encodeURIComponent(cat.strCategory)}`}
            className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition block"
          >
            <Image
              src={cat.strCategoryThumb}
              alt={cat.strCategory}
              width={400}
              height={300}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{cat.strCategory}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">
                {cat.strCategoryDescription}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
