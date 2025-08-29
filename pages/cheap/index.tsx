import { useState } from "react";

type Product = { id: string; title: string; price: number };

export default function CheapProductsPage() {
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("desc");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setProducts([]);

    try {
      const res = await fetch(
        `/api/products/cheap?maxPrice=${maxPrice}&sort=${sort}`
      );
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
      } else {
        setProducts(data.items);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-green-400 via-purple-400 to-blue-400 text-transparent bg-clip-text">
        Cheap Products
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 bg-gray-900 p-6 rounded-2xl shadow-lg w-full max-w-xl"
      >
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price..."
          required
          className="flex-1 rounded-lg px-4 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg px-4 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="asc">Sort: Asc</option>
          <option value="desc">Sort: Desc</option>
        </select>
        <button
          type="submit"
          className="rounded-lg px-6 py-2 font-semibold bg-gradient-to-r from-green-500 to-purple-500 hover:from-green-400 hover:to-purple-400 transition"
        >
          Search
        </button>
      </form>

      <div className="mt-6 w-full max-w-xl">
        {loading && <p className="text-blue-400">Loading...</p>}
        {error && <p className="text-red-400">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="text-gray-400">No products found.</p>
        )}

        <ul className="mt-4 space-y-3">
          {products.map((p) => (
            <li
              key={p.id}
              className="flex justify-between items-center bg-gray-900 px-4 py-3 rounded-xl shadow border border-gray-700 hover:border-green-400 transition"
            >
              <span className="font-medium">{p.title}</span>
              <span className="text-green-400 font-semibold">${p.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}