import { useState } from "react";

const CTA = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Email tidak valid");
      return;
    }

    try {
      setLoading(true);
      await fetch("https://lumoshive-api-furniture.vercel.app/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      alert("Berhasil subscribe 🎉");
      setEmail("");
    } catch (error) {
      alert("Gagal subscribe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative h-[360px] flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1538404977010-d2438c28aec1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Content */}
      <div className="relative max-w-7xl mx-auto w-full px-6">
        <div className="ml-auto max-w-md text-white">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            Get more discount <br />
            Off your order
          </h2>

          <p className="text-sm text-gray-200 mt-3">
            Join our mailing list
          </p>

          <form
            onSubmit={submitHandler}
            className="mt-6 flex items-center gap-3"
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-md text-gray-800 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-md bg-gray-900 text-white hover:bg-gray-800 transition"
            >
              {loading ? "Loading..." : "Shop Now"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CTA;
