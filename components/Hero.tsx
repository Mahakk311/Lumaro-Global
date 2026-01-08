import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-brown-900 via-orange-900 to-brown-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Most Trusted Corporate Gifting
            <span className="block text-yellow-400 mt-2">Company Worldwide</span>
          </h1>
          <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Premium corporate gifting solutions for every occasion. Where Value Meets Vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-brown-900 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Enquire Now
            </Link>
            <Link
              href="/products"
              className="bg-transparent border-2 border-yellow-400 hover:bg-yellow-400 hover:text-brown-900 text-yellow-400 px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              View Products
            </Link>
          </div>
        </div>

        {/* Hero Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-12">
          {[
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
          ].map((img, index) => (
            <div key={index} className="relative rounded-xl overflow-hidden shadow-2xl aspect-square">
              <img
                src={img}
                alt={`Corporate gift ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/60 to-transparent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
