import { useEffect, useState } from "react";

const Testimonial = () => {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 1;

  useEffect(() => {
    fetch(
      `https://lumoshive-api-furniture.vercel.app/api/testimonials?page=${page}&limit=${limit}`
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.testimonials.length > 0) {
          setData(res.testimonials[0]);
        }
      });
  }, [page]);

  if (!data) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-semibold mb-10">
            What People Are Saying About Us
          </h2>

          {/* PROFILE */}
          <div className="flex items-center gap-4 mb-6">
            <img
              src={data.image}
              alt={data.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-medium">{data.name}</p>
              <p className="text-sm text-gray-500">{data.title}</p>
            </div>
          </div>

          {/* MESSAGE */}
          <p className="text-gray-600 leading-relaxed max-w-md mb-10">
            “{data.message}”
          </p>

          {/* CONTROLS */}
          <div className="flex gap-4">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            >
              ←
            </button>

            <button
              onClick={() => setPage((p) => p + 1)}
              className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center hover:bg-emerald-800 transition"
            >
              →
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx2aXN1YWwtc2VhcmNofDF8fHxlbnwwfHx8fHw%3D"
            alt="Living Room"
            className="rounded-2xl w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
