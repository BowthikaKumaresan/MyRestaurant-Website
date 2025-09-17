import React, { useEffect, useState } from "react";
import axios from "axios";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string; // optional (in case you want to store URLs later)
}

const Menu = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Fetch menu items from backend API
  useEffect(() => {
    axios
      .get<MenuItem[]>("http://localhost:5001/api/menu") // your server.js API
      .then((response) => {
        setMenuItems(response.data);
      })
      .catch((error) => {
        console.error("Error fetching menu:", error);
      });
  }, []);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our carefully curated selection of authentic dishes,
            prepared with the finest ingredients and traditional techniques.
          </p>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Image (optional, fallback if null) */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.jpg"}
                  alt={item.name}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                />

                {/* Price Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-black bg-opacity-70 text-white px-4 py-2 rounded-full text-lg font-bold">
                    ₹{item.price}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
                <button className="mt-4 w-full bg-yellow-600 text-white py-3 rounded-full font-semibold hover:bg-yellow-700 transition-colors duration-300 transform hover:scale-105">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Chef's Special Banner */}
        <div className="mt-20 bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Chef's Tasting Menu
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Experience our 7-course culinary journey featuring seasonal
            specialties
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <span className="text-3xl font-bold">₹7500 per person</span>
            <button className="bg-white text-yellow-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-300">
              Book Experience
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
