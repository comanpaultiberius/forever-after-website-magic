
import { Map, MapPin, Clock, Car } from "lucide-react";

const Locations = () => {
  const locations = [
    {
      title: "Ceremony",
      name: "St. Mary's Cathedral",
      address: "123 Cathedral Street, Downtown",
      time: "4:00 PM",
      description: "Join us for our wedding ceremony in this beautiful historic cathedral.",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Reception",
      name: "The Grand Ballroom",
      address: "456 Celebration Avenue, Uptown",
      time: "6:30 PM",
      description: "Dinner, dancing, and celebration await at this elegant venue.",
      image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Day Two Brunch",
      name: "Riverside Garden Cafe",
      address: "789 River Walk, Garden District",
      time: "11:00 AM",
      description: "Join us for a casual brunch the day after our wedding.",
      image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="locations" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-rose-900 mb-4">
            Wedding Details
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            All the important information about our special day
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-rose-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {location.title}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-serif text-rose-900 mb-2">{location.name}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-600 text-sm">{location.address}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      <p className="text-gray-600 text-sm">{location.time}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{location.description}</p>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-rose-50 text-rose-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-rose-100 transition-colors flex items-center justify-center gap-2">
                      <Map className="w-4 h-4" />
                      View Map
                    </button>
                    <button className="flex-1 bg-gray-50 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                      <Car className="w-4 h-4" />
                      Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-rose-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-serif text-rose-900 mb-4">Important Notes</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-medium text-rose-800 mb-2">Parking</h4>
                <p className="text-gray-600 text-sm">Free parking is available at all venues. Valet service at the reception.</p>
              </div>
              <div>
                <h4 className="font-medium text-rose-800 mb-2">Dress Code</h4>
                <p className="text-gray-600 text-sm">Cocktail attire requested. Garden party chic for day two brunch.</p>
              </div>
              <div>
                <h4 className="font-medium text-rose-800 mb-2">Weather</h4>
                <p className="text-gray-600 text-sm">June weather is typically warm. Ceremony and reception are indoors.</p>
              </div>
              <div>
                <h4 className="font-medium text-rose-800 mb-2">Contact</h4>
                <p className="text-gray-600 text-sm">Questions? Call our wedding coordinator at (555) 123-4567.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
