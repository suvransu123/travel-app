import { useParams, Link } from 'react-router-dom';
import { destinations } from '../../data/destinations';
import { packages } from '../../data/packages';
import PackageCard from '../../components/package/PackageCard';
import { ChevronRight, MapPin } from 'lucide-react';

export default function DestinationDetails() {
  const { slug } = useParams<{ slug: string }>();
  const destination = destinations.find(d => d.id === slug);
  const destinationPackages = packages.filter(p => p.destinationId === slug);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Destination Not Found</h2>
          <Link to="/destinations" className="text-primary hover:underline">Return to Destinations</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px]">
        <img src={destination.img} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 mt-20">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
              <Link to="/" className="hover:text-white">Home</Link>
              <ChevronRight size={14} />
              <Link to="/destinations" className="hover:text-white">Destinations</Link>
              <ChevronRight size={14} />
              <span className="text-white">{destination.name}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">{destination.name}</h1>
            <p className="text-xl text-gray-200 max-w-2xl drop-shadow">{destination.description}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-end mb-8 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl font-bold text-primary flex items-center gap-3">
              <MapPin className="text-primary" size={28} />
              Packages in {destination.name}
            </h2>
          </div>
          <div className="text-gray-500 font-medium">
            Showing {destinationPackages.length} packages
          </div>
        </div>

        {/* Packages Grid */}
        {destinationPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinationPackages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-2">No packages available</h3>
            <p className="text-gray-500">We are currently updating our packages for {destination.name}. Please check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
