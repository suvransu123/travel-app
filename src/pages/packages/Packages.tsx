import { useState } from 'react';
import { packages } from '../../data/packages';
import PackageCard from '../../components/package/PackageCard';
import { Filter } from 'lucide-react';

export default function Packages() {
  const [selectedTheme, setSelectedTheme] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');

  // Simple filtering logic
  const filteredPackages = packages.filter(p => {
    const matchesTheme = selectedTheme ? p.theme === selectedTheme : true;
    
    // Add simple duration logic if needed, currently mocked by selecting specific strings
    // In a real app, you'd parse the duration days
    const matchesDuration = selectedDuration ? p.duration.includes(selectedDuration) : true;
    
    return matchesTheme && matchesDuration;
  });

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 mb-8">
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Tour Packages</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our curated selection of tour packages designed to give you the best experience.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Top Filters */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-lg text-gray-800 shrink-0">
            <Filter size={20} className="text-primary" />
            Filters
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500 shrink-0">Theme:</span>
              <select 
                className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary min-w-[150px] cursor-pointer"
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
              >
                <option value="">All Themes</option>
                <option value="adventure">Adventure</option>
                <option value="pilgrimage">Pilgrimage</option>
                <option value="honeymoon">Honeymoon</option>
                <option value="nature">Nature</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500 shrink-0">Duration:</span>
              <select 
                className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary min-w-[150px] cursor-pointer"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
              >
                <option value="">Any Duration</option>
                <option value="4">3-4 Days</option>
                <option value="5">5-6 Days</option>
                <option value="6">7+ Days</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6 flex justify-between items-center text-sm text-gray-500">
          <span>Showing <span className="font-bold text-gray-900">{filteredPackages.length}</span> packages</span>
        </div>
        
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map(pkg => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-2">No packages found</h3>
            <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
}
