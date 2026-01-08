import Link from "next/link";

export default function CategoryShowcase() {
  const categories = [
    {
      name: "Joining Kits",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=400&fit=crop",
      link: "#joining-kits"
    },
    {
      name: "Logo Printed T-shirts",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      link: "#apparel"
    },
    {
      name: "Sustainable Gifts",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      link: "#sustainable"
    },
    {
      name: "Tech Gadgets",
      image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&h=400&fit=crop",
      link: "#gadgets"
    },
    {
      name: "Home & Living",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      link: "#home-living"
    },
    {
      name: "Bags & Luggage",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      link: "#bags"
    },
    {
      name: "Gift Combo Sets",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
      link: "#gift-sets"
    },
    {
      name: "Diwali Gifts",
      image: "https://images.unsplash.com/photo-1603574670818-3eb27aa71262?w=400&h=400&fit=crop",
      link: "#diwali"
    },
    {
      name: "Gift Hampers",
      image: "https://images.unsplash.com/photo-1599629979434-8fd53fd1e4c1?w=400&h=400&fit=crop",
      link: "#hampers"
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.link}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg group-hover:text-yellow-400 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
