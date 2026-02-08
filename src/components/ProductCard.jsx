export default function ProductCard({ product }) {
  return (
    <div>
      {/* IMAGE CARD */}
      <div className="relative bg-gray-50 rounded-2xl p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain"
        />

        {/* PLUS BUTTON */}
        <button className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-lg">
          +
        </button>
      </div>

      {/* TITLE */}
      <h3 className="mt-4 text-sm font-medium">{product.title}</h3>

      {/* PRICE */}
      <div className="flex gap-2 mt-1 text-sm">
        <span className="font-semibold">
          ${product.price_after_discount ?? product.price}
        </span>

        {product.price_after_discount && (
          <span className="text-gray-400 line-through">
            ${product.price}
          </span>
        )}
      </div>
    </div>
  );
}
