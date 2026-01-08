export default function BrandShowcase() {
  const brands = [
    { name: "American Tourister", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop" },
    { name: "Borosil", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop" },
    { name: "Adidas", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop" },
    { name: "Noise", image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=200&h=200&fit=crop" },
    { name: "JBL", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop" },
    { name: "Boat", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&h=200&fit=crop" },
    { name: "Puma", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop" },
    { name: "Cross", image: "https://images.unsplash.com/photo-1583484963886-cfe2bff2945f?w=200&h=200&fit=crop" },
  ];

  return (
    <section id="brands" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-brown-900 mb-2">
            Popular Brands for Gifting
          </h2>
          <p className="text-brown-600">Partner with trusted brands for premium corporate gifts</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 border border-brown-100"
            >
              <div className="aspect-square relative overflow-hidden mb-4 rounded-lg">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-center font-semibold text-brown-900 text-sm">{brand.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
