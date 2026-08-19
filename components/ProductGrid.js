// components/ProductGrid.js
export default function ProductGrid() {
  const categories = ["Women's Handbags", "Wallets", "Accessories", "Shoes", "Women's Handbags", "Wallets", "Accessories", "Shoes"];
  return (
    <section className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <h2 className="text-lg sm:text-xl md:text-2xl font-light text-center mb-8 sm:mb-10 md:mb-12 uppercase tracking-[0.15em] md:tracking-[0.2em] leading-relaxed max-w-4xl mx-auto">
        Explore a Selection of the Maison's <br /> Creations
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 max-w-[1450px] mx-auto">
        {categories.map((item, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="bg-[#f6f6f6] aspect-[4/5] overflow-hidden flex items-center justify-center">
              <img
                src={index % 2 === 0 ? "bag.webp" : "shose.webp"}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                alt={item}
              />
            </div>
            <p className="mt-3 sm:mt-4 text-center text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.12em] md:tracking-[0.15em] font-medium text-gray-800">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}