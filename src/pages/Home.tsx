
import Hero from '../components/home/Hero';
import TopDestinations from '../components/home/TopDestinations';
import TopPackages from '../components/home/TopPackages';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TopDestinations />
      <TopPackages />
      {/* 
        Remaining sections to build:
        - WhyChooseUs
        - Reviews
      */}
      
      {/* Placeholder for Why Booking With Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-10">Why Booking With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold mb-4">Best Price Guarantee</h3>
              <p className="text-gray-600">We offer the best prices in the market without compromising on quality or experience.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold mb-4">Dedicated Tour Planner</h3>
              <p className="text-gray-600">A personal tour planner will be assigned to you to ensure your trip is perfect.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold mb-4">24/7 Support</h3>
              <p className="text-gray-600">Our customer support team is available 24/7 to help you with any queries.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
