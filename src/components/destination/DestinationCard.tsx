import { Link } from 'react-router-dom';

interface DestinationCardProps {
  destination: {
    id: string;
    name: string;
    img: string;
    description: string;
    packageCount: number;
  };
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link 
      to={`/destinations/${destination.id}`}
      className="group block relative rounded-2xl overflow-hidden shadow-lg h-[400px] cursor-pointer"
    >
      <img 
        src={destination.img} 
        alt={destination.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300"></div>
      
      <div className="absolute bottom-0 left-0 w-full p-6 transform transition-transform duration-300 group-hover:-translate-y-2">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-3xl font-bold text-white relative z-10">{destination.name}</h3>
          <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full relative z-10">
            {destination.packageCount} Packages
          </span>
        </div>
        <p className="text-gray-300 text-sm font-medium mb-4 relative z-10 line-clamp-2">
          {destination.description}
        </p>
        <p className="text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 relative z-10">
          Explore Packages &rarr;
        </p>
      </div>
    </Link>
  );
}
