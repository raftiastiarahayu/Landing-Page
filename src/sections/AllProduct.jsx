import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function AllProduct() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const limit = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://lumoshive-api-furniture.vercel.app/api/products?page=${page}&limit=${limit}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      {/* HEADER */}
      <div className="text-center max-w-xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          All Product
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed">
          The products we provide only for you as our service are selected from
          the best products with number 1 quality in the world
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-center text-red-500 mb-10">
          {error}
        </p>
      )}

      {/* LOADING */}
      {loading && (
        <p className="text-center text-gray-400 mb-10">
          Loading products...
        </p>
      )}

      {/* GRID */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-6 mt-16">
        {/* PREV */}
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 disabled:opacity-40 transition"
        >
          ‹
        </button>

        {/* DOTS */}
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                page === p ? "bg-gray-800" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* NEXT */}
        <button
          onClick={() => setPage((p) => p + 1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 transition"
        >
          ›
        </button>
      </div>
    </section>
  );
}
