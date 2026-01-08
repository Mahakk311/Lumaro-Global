import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryShowcase from "@/components/CategoryShowcase";
import ProductShowcase from "@/components/ProductShowcase";
import TrustBadges from "@/components/TrustBadges";
import BrandShowcase from "@/components/BrandShowcase";
import BlogSection from "@/components/BlogSection";
import Newsletter from "@/components/Newsletter";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  // Sample product data
  const newArrivals = [
    {
      id: 1,
      name: "Amazon Echo Pop Alexa enabled Smart Speaker",
      category: "Smart Home Devices",
      price: "49.99",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=400&fit=crop",
      badge: "NEW"
    },
    {
      id: 2,
      name: "The Backbencher Transit Sling Bag",
      category: "Sling Bags",
      price: "39.99",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      badge: "NEW"
    },
    {
      id: 3,
      name: "Executive 4 In 1 Gift Set",
      category: "Gift sets",
      price: "79.99",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
      badge: "New"
    },
    {
      id: 4,
      name: "Rope Vaccum Steel Bottle",
      category: "Water Bottles",
      price: "29.99",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
      badge: "NEW"
    },
    {
      id: 5,
      name: "boAt Airdopes Unity ANC",
      category: "earpods",
      price: "89.99",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
      badge: "New"
    },
  ];

  const popularProducts = [
    {
      id: 6,
      name: "Premium Diwali Gift Hamper",
      category: "Gift Hampers",
      price: "149.99",
      originalPrice: "199.99",
      image: "https://images.unsplash.com/photo-1603574670818-3eb27aa71262?w=400&h=400&fit=crop"
    },
    {
      id: 7,
      name: "Noise Smart Watch",
      category: "Smart Watch",
      price: "129.99",
      originalPrice: "179.99",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
    },
    {
      id: 8,
      name: "Borosil Trek Flask",
      category: "Water Bottles",
      price: "34.99",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
    },
    {
      id: 9,
      name: "American Tourister Backpack",
      category: "Backpacks",
      price: "89.99",
      originalPrice: "119.99",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
    },
    {
      id: 10,
      name: "Wireless Power Bank",
      category: "Power Bank",
      price: "49.99",
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1f8?w=400&h=400&fit=crop"
    },
  ];

  const trendingProducts = [
    {
      id: 11,
      name: "Desk Lamps",
      category: "Office Supplies",
      price: "39.99",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop"
    },
    {
      id: 12,
      name: "Garment Steamer",
      category: "Home Appliances",
      price: "79.99",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop"
    },
    {
      id: 13,
      name: "Tech Organizer",
      category: "Accessories",
      price: "29.99",
      image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&h=400&fit=crop"
    },
    {
      id: 14,
      name: "Humidifier",
      category: "Home Appliances",
      price: "59.99",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
    },
    {
      id: 15,
      name: "4 in 1 Gift Set",
      category: "Gift Sets",
      price: "69.99",
      originalPrice: "99.99",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop"
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CategoryShowcase />
      <ProductShowcase title="New Arrivals" products={newArrivals} />
      <TrustBadges />
      <ProductShowcase title="Popular Products" products={popularProducts} />
      <BrandShowcase />
      <ProductShowcase title="Trending Products" products={trendingProducts} />
      <BlogSection />
      <Newsletter />
      <Contact />
      <Footer />
    </main>
  );
}
