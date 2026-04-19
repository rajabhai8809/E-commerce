// components/WomenCarousel.js
const womenProducts = [
  { id: 21, name: 'CarryAll East West', price: '₹2,57,000.00', img: '/women-bag1.jpg' },
  { id: 22, name: 'All In BB', price: '₹2,42,000.00', img: '/women-bag2.jpg' },
  { id: 23, name: 'Speedy Trunk 20', price: '₹3,10,000.00', img: '/women-bag3.jpg' },
  { id: 24, name: 'Multipass', price: '₹2,53,000.00', img: '/women-bag4.jpg' },
];

export default function WomenCarousel() {
  return (
    <section className="py-16 bg-white">
      <div className="px-10 mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Women</span>
        <h2 className="text-4xl font-light mt-2">Monogram Signature Bags</h2>
      </div>

      <div className="flex gap-6 overflow-x-auto px-10 no-scrollbar pb-10">
        {womenProducts.map((p) => (
          <div key={p.id} className="min-w-[320px] cursor-pointer group">
            <div className="bg-[#f6f6f6] aspect-[4/5] flex items-center justify-center overflow-hidden">
              <img src={p.img} alt={p.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-all duration-700" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm tracking-tight">{p.name}</h3>
              <p className="text-sm font-semibold mt-1">{p.price}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <button className="border border-black px-10 py-3 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
          Discover the Selection
        </button>
      </div>
    </section>
  );
}