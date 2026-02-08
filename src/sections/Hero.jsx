import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Hero() {
  const [header, setHeader] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHeader = async () => {
      try {
        const res = await fetch(
          "https://lumoshive-api-furniture.vercel.app/api/header"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch header");
        }

        const data = await res.json();
        setHeader(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHeader();
  }, []);

  if (loading) return null;
  if (error) return null;

  return (
    <section
      className="relative h-[90vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${header.banner})` }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-white text-4xl md:text-5xl font-semibold">
          {header.title}
        </h1>

        <p className="text-gray-300 max-w-xl mt-6 text-sm md:text-base">
          {header.description}
        </p>

        <button className="mt-8 bg-[#d6c09a] px-10 py-3 rounded-md">
          Shop Now
        </button>
      </div>
    </section>
  );
}
