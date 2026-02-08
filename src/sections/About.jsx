import sofa from "../assets/sofa2.png";

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
      <img
        src={sofa}
        alt="About"
        className="rounded-lg w-full"
      />

      <div>
        <h2 className="text-2xl font-semibold mb-4">
          We Create Your Home <br /> More Aesthetic
        </h2>

        <p className="text-gray-600 text-sm mb-6">
          Furniture power is a software as services for multipurpose
          business management system.
        </p>

        <ul className="space-y-4 text-sm">
          <li className="flex gap-3">
            <span className="text-green-600">✔</span>
            <div>
              <p className="font-medium">Valuation Services</p>
              <p className="text-gray-500">
                Sometimes features require a short description.
              </p>
            </div>
          </li>

          <li className="flex gap-3">
            <span className="text-green-600">✔</span>
            <div>
              <p className="font-medium">Development of Furniture Models</p>
              <p className="text-gray-500">
                Sometimes features require a short description.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
