import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 1998 by Chef Marco Bellacorte, Bella Vista has been serving authentic Italian cuisine with passion and dedication for over two decades. Our commitment to quality ingredients, traditional recipes, and exceptional service has made us a beloved destination for food enthusiasts.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every dish tells a story of our heritage, crafted with recipes passed down through generations and elevated with modern culinary techniques. We source the finest local ingredients and import specialty items directly from Italy to ensure an authentic dining experience.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <Award className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 mb-1">25+</div>
                <div className="text-gray-600">Awards Won</div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <Users className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 mb-1">50+</div>
                <div className="text-gray-600">Team Members</div>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop"
                  alt="Chef preparing food"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop"
                  alt="Restaurant interior"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.pexels.com/photos/3662136/pexels-photo-3662136.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop"
                  alt="Signature dish"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop"
                  alt="Wine selection"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                <Heart className="w-10 h-10 text-yellow-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Passion</h4>
              <p className="text-gray-600 leading-relaxed">
                Every dish is prepared with love and dedication, honoring traditional Italian cooking methods and family recipes.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                <Award className="w-10 h-10 text-yellow-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Quality</h4>
              <p className="text-gray-600 leading-relaxed">
                We use only the finest ingredients, from locally sourced produce to authentic Italian imports, ensuring exceptional quality.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                <Clock className="w-10 h-10 text-yellow-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Tradition</h4>
              <p className="text-gray-600 leading-relaxed">
                Our recipes have been passed down through generations, preserving the authentic flavors of traditional Italian cuisine.
              </p>
            </div>
          </div>
        </div>

        {/* Chef Section */}
        <div className="mt-20 bg-gray-50 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/4253312/pexels-photo-4253312.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop"
                alt="Chef Marco Bellacorte"
                className="w-full max-w-md mx-auto rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Meet Chef Marco
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Born and raised in Tuscany, Chef Marco Bellacorte brings over 30 years of culinary expertise to Bella Vista. After training in Milan and working in renowned restaurants across Italy, he founded Bella Vista with a mission to share authentic Italian flavors with the community.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                His philosophy centers on respecting traditional techniques while embracing creativity and seasonal ingredients. Chef Marco personally oversees every dish, ensuring that each meal meets his exacting standards.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Award className="w-5 h-5 text-yellow-600 mr-3" />
                  <span>James Beard Award Nominee</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Award className="w-5 h-5 text-yellow-600 mr-3" />
                  <span>Michelin Recommended</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Award className="w-5 h-5 text-yellow-600 mr-3" />
                  <span>Culinary Institute of America Graduate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;