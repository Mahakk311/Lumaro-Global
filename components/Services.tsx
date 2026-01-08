export default function Services() {
  const services = [
    {
      title: "Employee Appreciation",
      description: "Show gratitude to your team with curated gifts that acknowledge their hard work and dedication.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
      occasions: ["Year-end rewards", "Team achievements", "Performance recognition", "Anniversary celebrations"],
    },
    {
      title: "Milestone Celebrations",
      description: "Commemorate company achievements, anniversaries, and significant business milestones with premium gifts.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      occasions: ["Company anniversaries", "Project completions", "Sales milestones", "Growth celebrations"],
    },
    {
      title: "Joining Kits",
      description: "Welcome new employees with comprehensive onboarding packages that make them feel valued from day one.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
      occasions: ["New hire welcome", "First day packages", "Onboarding essentials", "Branded merchandise"],
    },
    {
      title: "Seasonal & Holiday Gifts",
      description: "Celebrate holidays and seasons throughout the year with thoughtfully selected corporate gifts.",
      image: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=600&h=400&fit=crop",
      occasions: ["Holiday seasons", "Festive occasions", "Year-end gifts", "Seasonal appreciation"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-brown-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-xl text-orange-100 max-w-3xl mx-auto">
            Comprehensive corporate gifting solutions for every need
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-brown-800 to-brown-700 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/20 transition-all transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-brown-900/50 to-transparent"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-3xl font-bold text-yellow-400 mb-4">
                  {service.title}
                </h3>
                <p className="text-orange-100 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-yellow-300 mb-3">Perfect for:</h4>
                  <ul className="space-y-2">
                    {service.occasions.map((occasion, idx) => (
                      <li key={idx} className="flex items-center text-orange-100">
                        <svg className="w-5 h-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {occasion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
