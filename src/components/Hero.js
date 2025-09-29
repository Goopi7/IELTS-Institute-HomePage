import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="mb-6">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                🎯 #1 IELTS Preparation Platform
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Achieve Your Dream 
              <span className="text-blue-600"> IELTS Score</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Master all four IELTS skills with our comprehensive preparation program. 
              Get personalized feedback, practice with real exam scenarios, and boost 
              your band score with AI-powered learning tools.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                Start Free Trial
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
                View Demo
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-gray-600">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">8.5</div>
                <div className="text-gray-600">Average Band Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image/Banner */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Main Image Placeholder */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl h-80 flex items-center justify-center mb-6">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">📚</div>
                    <div className="text-2xl font-bold">IELTS</div>
                    <div className="text-lg">Excellence</div>
                  </div>
                </div>
                
                {/* Sample Score Card */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-semibold">Practice Test Result</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">8.5</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-3 text-sm">
                    <div className="text-center">
                      <div className="text-gray-600">Reading</div>
                      <div className="font-bold">8.0</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600">Writing</div>
                      <div className="font-bold">8.5</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600">Listening</div>
                      <div className="font-bold">9.0</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600">Speaking</div>
                      <div className="font-bold">8.5</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg font-semibold shadow-lg">
                🏆 Top Rated
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
                ✅ Guaranteed Results
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
