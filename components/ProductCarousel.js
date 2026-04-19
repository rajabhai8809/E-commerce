import Link from "next/link";
import { getProducts } from "@/actions/useractions";

const ProductCarousel = async ({ title, gender }) => {
  const products = await getProducts();

  // 🛡️ Safety check (IMPORTANT)
  if (!products || products.length === 0) {
    return (
      <section className="py-16 text-center">
        <p className="text-gray-500">No products available</p>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white overflow-hidden border-t border-gray-100">
      
      {/* HEADER */}
      <div className="px-6 md:px-10 mb-10 flex flex-col md:flex-row justify-center text-center items-center md:items-end gap-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
            {gender}
          </span>

          <h2 className="text-2xl md:text-4xl font-light mt-1 tracking-tight">
            {title}
          </h2>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 max-w-[1450px] mx-auto px-4">
        {products.map((i) => (
          <Link
            href={`/product/${i._id}`}
            key={i._id}
            className="group cursor-pointer"
          >
            <div className="bg-[#f6f6f6] aspect-[4/5] overflow-hidden flex items-center justify-center">
              <img
                src={i.image?.split(",")[0] || "/fallback.jpg"} // 🛡️ safe image
                alt={i.name}
                className="w-full h-full object-cover transition-transform duration-700 "
              />
            </div>

            <div className="flex items-center text-center flex-col">
              <h1 className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium text-gray-800">
                {i.name}
              </h1>

              <p className="text-sm font-medium">
                ₹{i.price?.toLocaleString()}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* BUTTON */}
      <div className="flex items-center justify-center mt-10">
        <button className="group cursor-pointer relative px-8 py-4 border border-gray-400 rounded-full overflow-hidden transition-all duration-300 hover:border-black">
          
          <span className="absolute inset-0 border border-transparent rounded-full group-hover:border-black transition-all duration-300"></span>

          <span className="relative z-10 text-gray-800 tracking-wide">
            Discover the Selection
          </span>
        </button>
      </div>
    </section>
  );
};

export default ProductCarousel;