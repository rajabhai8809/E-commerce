// components/Footer.js
export default function Footer() {
  const sections = [
    { title: "Help", links: ["Contact Us", "FAQ", "Product Care"] },
    { title: "Services", links: ["Repairs", "Personalisation", "Art of Gifting"] },
    { title: "About", links: ["Fashion Shows", "Sustainability", "La Maison"] }
  ];

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl tracking-[0.5em] uppercase font-light">Louis Vuitton</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-[11px] tracking-[0.15em] uppercase text-gray-600">
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="text-black font-bold mb-6 border-b border-gray-100 md:border-none pb-2 md:pb-0">{s.title}</h4>
              <ul className="space-y-4">
                {s.links.map(link => <li key={link} className="hover:text-black cursor-pointer transition">{link}</li>)}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-black font-bold mb-6 border-b border-gray-100 md:border-none pb-2 md:pb-0">Connect</h4>
            <div className="flex gap-4">
              <span className="cursor-pointer hover:text-black">Instagram</span>
              <span className="cursor-pointer hover:text-black">X</span>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 gap-6">
          <div className="flex gap-6 uppercase tracking-widest">
            <span>India</span>
            <span className="cursor-pointer">Legal & Privacy</span>
            <span className="cursor-pointer">Cookies</span>
          </div>
          <p className="uppercase tracking-widest">© 2026 Louis Vuitton Malletier</p>
        </div>
      </div>
    </footer>
  );
}