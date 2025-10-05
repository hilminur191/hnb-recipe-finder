export async function getCategories() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  const data = await res.json();
  return data.categories || [];
}

export async function getRandomRecipes(count: number = 3) {
  // Jalankan beberapa fetch sekaligus
  const requests = Array.from({ length: count }, () =>
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
  );

  // Tunggu semua selesai
  const responses = await Promise.all(requests);
  const dataList = await Promise.all(responses.map((r) => r.json()));

  // Ambil semua meals
  const allMeals = dataList.map((d) => d.meals?.[0]).filter(Boolean);

  // Hilangkan duplikat berdasarkan idMeal
  const uniqueMeals = Array.from(
    new Map(allMeals.map((m) => [m.idMeal, m])).values()
  );

  return uniqueMeals.slice(0, count);
}

export async function getRecipeDetail(id: string) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}
