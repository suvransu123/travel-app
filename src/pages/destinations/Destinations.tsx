import { destinations } from '../../data/destinations';
import DestinationCard from '../../components/destination/DestinationCard';

export default function Destinations() {
  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 mb-12">
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">All Destinations</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the perfect destination for your next getaway. Explore our curated list of incredible places.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map(dest => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </div>
  );
}
