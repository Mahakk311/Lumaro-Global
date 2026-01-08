export default function TrustBadges() {
  const stats = [
    { number: "1000+", label: "Trusted Clients" },
    { number: "5000+", label: "Products" },
    { number: "50+", label: "Brands" },
    { number: "24/7", label: "Support" },
  ];

  const clients = [
    { name: "Tech Corp", logo: "TC" },
    { name: "Global Inc", logo: "GI" },
    { name: "Solutions Ltd", logo: "SL" },
    { name: "Enterprise Co", logo: "EC" },
    { name: "Business Hub", logo: "BH" },
    { name: "Corporate Plus", logo: "CP" },
    { name: "Market Leaders", logo: "ML" },
    { name: "Industry Giants", logo: "IG" },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-orange-100 via-yellow-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-brown-900 mb-4">
            Trusted by 1000+ Clients
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-orange-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-brown-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-6 items-center">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow flex items-center justify-center aspect-square"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-brown-800 mb-1">{client.logo}</div>
                <div className="text-xs text-brown-600">{client.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
