// components/Services.js
export default function Services() {
  return (
    <section className="border-t border-gray-200 py-16 bg-[#fcfcfc]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div>
          <h4 className="uppercase tracking-[0.2em] text-sm mb-4">Services</h4>
          <p className="text-xs text-gray-500 mb-4">Contact our Client Advisors for personalized help.</p>
          <a href="#" className="text-xs border-b border-black pb-1">Contact Us</a>
        </div>
        <div>
          <h4 className="uppercase tracking-[0.2em] text-sm mb-4">Art of Gifting</h4>
          <p className="text-xs text-gray-500 mb-4">Find the perfect gift for your loved ones.</p>
          <div className="space-x-4">
            <a href="#" className="text-xs border-b border-black pb-1">Gifts for Women</a>
            <a href="#" className="text-xs border-b border-black pb-1">Gifts for Men</a>
          </div>
        </div>
        <div>
          <h4 className="uppercase tracking-[0.2em] text-sm mb-4">Personalisation</h4>
          <p className="text-xs text-gray-500 mb-4">Make your items uniquely yours.</p>
          <a href="#" className="text-xs border-b border-black pb-1">Explore</a>
        </div>
      </div>
    </section>
  );
}