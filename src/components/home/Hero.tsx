
import { Search, MapPin, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center">
      {/* Background Image & Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
          Discover Your Next <span className="text-primary">Adventure</span>
        </h1>
        <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto drop-shadow">
          Explore breathtaking destinations, handpicked packages, and unforgettable experiences tailored just for you.
        </p>

        {/* Search Bar */}
        <div className="bg-white p-6 md:p-4 rounded-3xl md:rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-2">
          <div className="flex-1 flex items-center justify-center gap-3 w-full px-4 border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0">
            <MapPin className="text-primary shrink-0" />
            <div className="flex-1 text-center md:text-left">
              <p className="text-xs text-gray-500 font-medium">Destination</p>
              <input
                type="text"
                placeholder="Where to?"
                className="w-full focus:outline-none text-gray-800 font-medium bg-transparent text-center md:text-left"
              />
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center gap-3 w-full px-4 border-b md:border-b-0 md:border-r border-gray-200 pb-3 md:pb-0">
            <Search className="text-primary shrink-0" />
            <div className="flex-1 text-center">
              <p className="text-xs text-gray-500 font-medium">Theme</p>
              <select className="w-full focus:outline-none text-gray-800 font-medium bg-transparent appearance-none text-center cursor-pointer">
                <option value="">Any Theme</option>
                <option value="adventure">Adventure</option>
                <option value="pilgrimage">Pilgrimage</option>
                <option value="honeymoon">Honeymoon</option>
              </select>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center gap-3 w-full px-4 pb-3 md:pb-0">
            <Calendar className="text-primary shrink-0" />
            <div className="flex-1 text-center">
              <p className="text-xs text-gray-500 font-medium">Duration</p>
              <select className="w-full focus:outline-none text-gray-800 font-medium bg-transparent appearance-none text-center cursor-pointer">
                <option value="">Any Duration</option>
                <option value="3-5">3 - 5 Days</option>
                <option value="6-9">6 - 9 Days</option>
                <option value="10+">10+ Days</option>
              </select>
            </div>
          </div>

          <button className="bg-primary hover:bg-primary-dark text-white rounded-full p-4 w-full md:w-auto flex items-center justify-center transition-transform hover:scale-105 shadow-lg shadow-primary/30">
            <Search size={24} />
            <span className="md:hidden ml-2 font-medium">Search</span>
          </button>
        </div>
      </div>
    </section>
  );
}
