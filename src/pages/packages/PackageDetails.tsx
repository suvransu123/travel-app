import { useParams, Link } from 'react-router-dom';
import { packages } from '../../data/packages';
import { MapPin, Clock, CheckCircle, Utensils, Calendar, ChevronRight } from 'lucide-react';

export default function PackageDetails() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find(p => p.id === slug);

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Package Not Found</h2>
          <Link to="/packages" className="text-primary hover:underline">Return to Packages</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px]">
        <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
              <Link to="/" className="hover:text-white">Home</Link>
              <ChevronRight size={14} />
              <Link to="/packages" className="hover:text-white">Packages</Link>
              <ChevronRight size={14} />
              <span className="text-white">{pkg.name}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{pkg.name}</h1>
            <div className="flex flex-wrap gap-4 text-white">
              <span className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full">
                <MapPin size={18} /> {pkg.destinationName}
              </span>
              <span className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full">
                <Clock size={18} /> {pkg.duration}
              </span>
              <span className="flex items-center gap-2 bg-primary px-4 py-2 rounded-full">
                {pkg.tourType}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Overview */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed">{pkg.overview}</p>
            </div>

            {/* Inclusions */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Inclusions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {pkg.inclusions.map((inc, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700 bg-gray-50 p-4 rounded-xl">
                    <CheckCircle className="text-primary" size={20} />
                    <span className="font-medium">{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Itinerary</h2>
              <div className="space-y-6">
                {pkg.itinerary?.map((item, i) => (
                  <div key={i} className="flex gap-4 relative">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                        {item.day}
                      </div>
                      {i !== pkg.itinerary.length - 1 && <div className="w-px h-full bg-gray-200 my-2"></div>}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Day {item.day}: {item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            {pkg.gallery && (
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {pkg.gallery.map((img, i) => (
                    <img key={i} src={img} alt={`Gallery ${i}`} className="w-full h-32 md:h-48 object-cover rounded-xl shadow-sm" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar / Booking */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
              <div className="text-gray-500 line-through mb-1">₹{pkg.originalPrice.toLocaleString()}</div>
              <div className="text-4xl font-bold text-primary mb-6">
                ₹{pkg.price.toLocaleString()} <span className="text-sm text-gray-500 font-normal">/ person</span>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 text-gray-600">
                  <span className="flex items-center gap-2"><Calendar size={18} /> Duration</span>
                  <span className="font-semibold text-gray-900">{pkg.duration}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 text-gray-600">
                  <span className="flex items-center gap-2"><MapPin size={18} /> Destination</span>
                  <span className="font-semibold text-gray-900">{pkg.destinationName}</span>
                </div>
              </div>

              <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-colors mb-4">
                Book Now
              </button>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                Enquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
