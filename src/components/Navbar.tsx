import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-500 text-white py-4 z-10">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1 className="text-xl font-bold">🍴 Recipe Finder</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:font-bold">
            Home
          </Link>
          <Link href="/favorites" className="hover:font-bold">
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
