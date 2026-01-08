export default function BlogSection() {
  const blogPosts = [
    {
      title: "115 Most Popular Unique Corporate Gift Ideas in 2026",
      category: "Popular Corporate Gifts in 2026",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
      date: "Jan 15, 2026"
    },
    {
      title: "Go Green: Sustainable Corporate Gifting Solutions",
      category: "Sustainable Corporate Gifting Solutions",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      date: "Jan 10, 2026"
    },
    {
      title: "10 Welcome Kit Ideas to amaze your new joining employees",
      category: "Most Popular Welcome Kits",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
      date: "Jan 5, 2026"
    },
    {
      title: "Key Factors to Consider When Selecting Corporate Gifts",
      category: "Key Factors to Consider When Selecting Corporate Gifts",
      image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&h=400&fit=crop",
      date: "Dec 28, 2025"
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-brown-900">Latest Blogs</h2>
          <button className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
            View more
            <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-brown-500 mb-2">{post.date}</p>
                <h3 className="font-bold text-brown-900 mb-3 line-clamp-2 hover:text-orange-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <button className="text-orange-600 hover:text-orange-700 font-semibold text-sm flex items-center">
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
