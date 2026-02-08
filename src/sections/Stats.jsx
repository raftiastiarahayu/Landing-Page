import { useEffect, useState } from "react";

export default function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("https://lumoshive-api-furniture.vercel.app/api/data")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  if (!stats) return null;

  return (
    <section className="relative -mt-20 z-20">
      <div className="max-w-6xl mx-auto bg-[#2f7a73] rounded-xl px-10 py-8 grid grid-cols-2 md:grid-cols-4 text-white text-center shadow-xl">
        
        <div>
          <h2 className="text-3xl font-semibold">{stats.experience}</h2>
          <p className="text-sm opacity-80 mt-1">Year Experience</p>
        </div>

        <div>
          <h2 className="text-3xl font-semibold">{stats.country}</h2>
          <p className="text-sm opacity-80 mt-1">Opened in the country</p>
        </div>

        <div>
          <h2 className="text-3xl font-semibold">{stats.sold}</h2>
          <p className="text-sm opacity-80 mt-1">Furniture sold</p>
        </div>

        <div>
          <h2 className="text-3xl font-semibold">{stats.variant}</h2>
          <p className="text-sm opacity-80 mt-1">Variant Furniture</p>
        </div>

      </div>
    </section>
  );
}
