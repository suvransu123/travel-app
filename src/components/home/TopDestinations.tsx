
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const destinations = [
  { id: 'sikkim', name: 'Sikkim', img: 'https://images.unsplash.com/photo-1544390509-322ce3f46f49?auto=format&fit=crop&w=600&q=80' },
  { id: 'meghalaya', name: 'Meghalaya', img: 'https://images.unsplash.com/photo-1621258673836-e630cc67ea8d?auto=format&fit=crop&w=600&q=80' },
  { id: 'gujrat', name: 'Gujarat', img: 'https://images.unsplash.com/photo-1584824368144-8d4bc9e8eb3f?auto=format&fit=crop&w=600&q=80' },
  { id: 'himachal', name: 'Himachal', img: 'https://images.unsplash.com/photo-1605649487212-4d4ce7b70868?auto=format&fit=crop&w=600&q=80' },
  { id: 'uttarakhand', name: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1626715694883-999086f05b10?auto=format&fit=crop&w=600&q=80' },
];

export default function TopDestinations() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Explore Top Destinations</h2>
            <p className="text-gray-600 max-w-2xl">Discover handpicked destinations that will take your breath away.</p>
          </div>
          <Link to="/destinations" className="hidden md:flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors">
            See All <ArrowRight size={20} />
          </Link>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide">
          {destinations.map((dest) => (
            <Link 
              key={dest.id} 
              to={`/destinations/${dest.id}`}
              className="relative min-w-[280px] h-[360px] rounded-2xl overflow-hidden snap-center group cursor-pointer shadow-lg"
            >
              <img 
                src={dest.img} 
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-2xl font-bold text-white mb-1 z-10 relative">{dest.name}</h3>
                <p className="text-gray-300 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 z-10 relative">
                  Explore Tours &rarr;
                </p>
              </div>
            </Link>
          ))}
        </div>
        
        <Link to="/destinations" className="md:hidden flex items-center justify-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors mt-4">
            See All Destinations <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}
