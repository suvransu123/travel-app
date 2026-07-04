
import { Link } from 'react-router-dom';

const packageTypes = [
  { id: 'pilgrimage', name: 'Pilgrimage Packages', img: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=400&q=80' },
  { id: 'adventure', name: 'Adventure Packages', img: 'https://images.unsplash.com/photo-1533587851505-d119e1313b77?auto=format&fit=crop&w=400&q=80' },
  { id: 'helicopter', name: 'Helicopter Packages', img: 'https://images.unsplash.com/photo-1518086053303-9e4ebce56272?auto=format&fit=crop&w=400&q=80' },
  { id: 'wildlife', name: 'Wildlife Packages', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=400&q=80' },
  { id: 'yoga', name: 'Yoga Retreat', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80' },
];

export default function TopPackages() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Explore Top Packages</h2>
            <p className="text-gray-600 max-w-2xl">Curated experiences tailored to your interests and passions.</p>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory scrollbar-hide">
          {packageTypes.map((pkg) => (
            <Link 
              key={pkg.id} 
              to={`/packages?theme=${pkg.id}`}
              className="flex flex-col items-center min-w-[200px] snap-center group cursor-pointer"
            >
              <div className="w-[180px] h-[180px] rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white outline outline-2 outline-gray-100 group-hover:outline-primary transition-all duration-300 relative">
                <img 
                  src={pkg.img}
                  alt={pkg.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center group-hover:text-primary transition-colors">{pkg.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
