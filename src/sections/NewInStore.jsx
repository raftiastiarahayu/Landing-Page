import React, { useState, useEffect } from "react";

export default function NewInStore() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://lumoshive-api-furniture.vercel.app/api/category")
      .then(res => res.json())
      .then(data => setCategories(data.category))
      .catch(err => console.error("Failed to fetch categories:", err));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-[280px_1fr] gap-10">
        {/* LEFT */}
        <div>
          <h3 className="text-2xl font-semibold leading-snug">
            New In <br /> Store Now
          </h3>
          <p className="text-gray-500 text-sm mt-4">
            Get the latest items immediately <br />
            with promo prices
          </p>
          <button className="mt-6 flex items-center gap-2 text-sm font-medium hover:underline">
            Check All →
          </button>
        </div>

        {/* RIGHT */}
        <div className="flex gap-6 overflow-x-auto pb-2">
          {categories.map((cat, i) => (
            <div key={i} className="min-w-[220px] relative rounded-xl overflow-hidden">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-[300px] object-cover"
              />
              <span className="absolute bottom-4 left-4 text-white text-lg font-semibold">
                {cat.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
