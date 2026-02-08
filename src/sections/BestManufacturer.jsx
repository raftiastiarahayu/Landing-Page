import kitchen from "../assets/kitchen.png";

export default function BestManufacturer() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
      {/* TEXT */}
      <div>
        <h3 className="text-2xl font-semibold leading-snug">
          The Best Furniture <br />
          Manufacturer Of Your Choice
        </h3>

        <p className="text-gray-500 text-sm mt-6 leading-relaxed">
          Furniture power is a software as services for multipurpose
          business management system, especially for them who are
          running two or more business explore the future furniture
          power as a software as services.
        </p>
      </div>

      {/* IMAGE */}
      <img
        src={kitchen}
        alt="Furniture Interior"
        className="rounded-xl w-full object-cover"
      />
    </section>
  );
}
