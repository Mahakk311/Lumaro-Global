export default function Occasions() {
  const occasions = [
    { month: "January", event: "New Year Appreciation", color: "orange" },
    { month: "February", event: "Valentine's Day & Team Love", color: "yellow" },
    { month: "March", event: "Women's Day & Spring Gifts", color: "orange" },
    { month: "April", event: "Easter & Q1 Achievements", color: "yellow" },
    { month: "May", event: "Mother's Day & Milestone Rewards", color: "orange" },
    { month: "June", event: "Father's Day & Mid-Year Recognition", color: "yellow" },
    { month: "July", event: "Independence Day & Summer Appreciation", color: "orange" },
    { month: "August", event: "Back-to-School & Team Building", color: "yellow" },
    { month: "September", event: "Fall Welcome & Project Launches", color: "orange" },
    { month: "October", event: "Halloween & Q3 Celebrations", color: "yellow" },
    { month: "November", event: "Thanksgiving & Gratitude Gifts", color: "orange" },
    { month: "December", event: "Holiday Season & Year-End Rewards", color: "yellow" },
  ];

  return (
    <section id="occasions" className="py-20 bg-gradient-to-b from-white via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-brown-900 mb-4">
            Gifts for Every Occasion
          </h2>
          <p className="text-xl text-brown-700 max-w-3xl mx-auto">
            We've got you covered for every event on your calendar throughout the year
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {occasions.map((occasion, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-l-4 ${
                occasion.color === "orange" 
                  ? "border-orange-500 hover:border-orange-600" 
                  : "border-yellow-500 hover:border-yellow-600"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className={`text-lg font-bold ${
                  occasion.color === "orange" ? "text-orange-600" : "text-yellow-600"
                }`}>
                  {occasion.month}
                </h3>
                <div className={`w-2 h-2 rounded-full ${
                  occasion.color === "orange" ? "bg-orange-500" : "bg-yellow-500"
                }`}></div>
              </div>
              <p className="text-brown-700 font-medium">
                {occasion.event}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-brown-700 text-lg mb-6">
            Don't see your occasion? We customize gifts for any event!
          </p>
          <a
            href="#contact"
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Contact Us for Custom Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
