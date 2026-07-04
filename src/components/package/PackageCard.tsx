import { Link } from 'react-router-dom';
import { MapPin, Clock, Utensils, CheckCircle } from 'lucide-react';

interface PackageCardProps {
  pkg: {
    id: string;
    name: string;
    destinationName: string;
    duration: string;
    tourType: string;
    price: number;
    originalPrice: number;
    img: string;
    inclusions: string[];
  };
}

export default function PackageCard({ pkg }: PackageCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full group">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={pkg.img} 
          alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-gray-800 shadow-sm">
          {pkg.tourType}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <MapPin size={14} className="text-primary" />
          <span>{pkg.destinationName}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2">{pkg.name}</h3>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-gray-400" />
            <span>{pkg.duration}</span>
          </div>
        </div>

        {/* Inclusions */}
        <div className="mb-6 flex flex-wrap gap-4 text-gray-500 text-xs min-h-[40px]">
          {pkg.inclusions.map((inc, i) => {
            let Icon = CheckCircle; // Fallback
            if (inc === 'Meals') Icon = Utensils;
            else if (inc === 'Hotel' || inc === 'Houseboat' || inc === 'Camping') Icon = MapPin;
            else if (inc === 'Sightseeing' || inc === 'Guide') Icon = MapPin;
            else if (inc === 'Transport') Icon = CheckCircle;

            return (
              <div key={i} className="flex flex-col items-center gap-1 min-w-[45px]">
                <Icon size={16} className="text-gray-400" />
                <span className="text-[10px] text-center leading-tight">{inc}</span>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-500 line-through">₹{pkg.originalPrice.toLocaleString()}</p>
            <p className="text-2xl font-bold text-primary">₹{pkg.price.toLocaleString()}<span className="text-xs text-gray-500 font-normal"> / person</span></p>
          </div>
          <Link 
            to={`/packages/${pkg.id}`}
            className="bg-gray-900 hover:bg-primary text-white px-5 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
