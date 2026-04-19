// components/Hero.js
export default function Hero() {
  return (
    <section className="relative h-[80vh] md:h-screen w-full overflow-hidden">
      <img 
        src="img2.jpg" 
        className="absolute inset-0 w-full h-full object-cover object-center"
        alt="LV Hero"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-end pb-12 md:pb-20 text-white px-4 text-center">
        <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs mb-3 font-medium">Women</span>
        <h1 className="text-3xl md:text-6xl font-light mb-6 max-w-3xl leading-tight">
          Early Access: LV Sneakerina
        </h1>
        <button className="border-b border-white pb-1 text-xs md:text-sm uppercase tracking-[0.2em] hover:opacity-70 transition">
          Discover the New Editions
        </button>
      </div>
    </section>
  );
}