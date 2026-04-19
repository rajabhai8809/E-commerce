// components/ProductGrid.js
export default function ProductGrid() {
  const categories = ["Women's Handbags", "Wallets", "Accessories", "Shoes","Women's Handbags", "Wallets", "Accessories", "Shoes"];
  
  return (
    <section className="py-12 md:py-24 px-4 bg-white">
      <h2 className="text-xl md:text-2xl font-light font-bold text-center mb-12 uppercase tracking-[0.2em] leading-relaxed max-w-4xl mx-auto">
        Explore a Selection of the Maison's <br /> Creations
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 max-w-[1450px] mx-10">
        {categories.map((item, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="bg-[#f6f6f6] aspect-[4/5] overflow-hidden flex items-center justify-center">
              <img 
                src={index % 2 === 0 ? "bag.webp" : "shose.webp"} 
                className="w-full h-full object-cover transition-transform duration-1000 " 
                alt={item}
              />
            </div>
            <p className="mt-4 text-center text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium text-gray-800">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}