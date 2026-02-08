import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50  backdrop-blur">
      <div className="max-w-7xl mx-auto px-10 py-6 flex justify-between items-center">
        <h1 className="text-white font-semibold text-xl">FurniShop</h1>

        <ul className="hidden md:flex gap-10 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Features</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>
      </div>
    </nav>
  );
}
