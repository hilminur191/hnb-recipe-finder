export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center py-4 mt-8 border-t z-10">
      <p className="text-sm text-gray-500">
        Data provided by{""}
        <a
          href="https://www.themealdb.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:underline-"
        >
          TheMealDB
        </a>
      </p>
    </footer>
  );
}
