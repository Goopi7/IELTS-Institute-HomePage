import React from 'react';

const Features = () => {
  const features = [
    {
      icon: "🗣️",
      title: "AI-Powered Speaking Practice",
      description: "Practice speaking with our advanced AI system that provides real-time feedback on pronunciation, fluency, and grammar. Get detailed analysis and improvement suggestions.",
      highlights: ["Real-time feedback", "Accent training", "Pronunciation scoring"]
    },
    {
      icon: "📝",
      title: "Comprehensive Mock Tests",
      description: "Take full-length IELTS practice tests that simulate the real exam experience. Get detailed score reports and identify areas for improvement.",
      highlights: ["Full-length tests", "Real exam format", "Detailed analytics"]
    },
    {
      icon: "🤖",
      title: "AI Band Score Predictor",
      description: "Our intelligent system analyzes your performance across all skills and predicts your likely IELTS band score with 95% accuracy.",
      highlights: ["95% accuracy", "Skill-wise analysis", "Progress tracking"]
    },
    {
      icon: "📚",
      title: "Personalized Study Plans",
      description: "Get customized study schedules based on your current level, target score, and available time. Optimize your preparation with smart recommendations.",
      highlights: ["Custom schedules", "Adaptive learning", "Goal-oriented"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
              🚀 Our Features
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to
            <span className="text-blue-600"> Excel in IELTS</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge AI technology with proven teaching methods 
            to give you the best IELTS preparation experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-6">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>
              
              {/* Feature highlights */}
              <div className="space-y-3">
                {feature.highlights.map((highlight, highlightIndex) => (
                  <div key={highlightIndex} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-700 font-medium">{highlight}</span>
                  </div>
                ))}
              </div>
              
              {/* CTA Button */}
              <div className="mt-8">
                <button className="w-full bg-blue-50 text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA  */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Start Your IELTS Journey?</h3>
            <p className="text-blue-100 mb-6 text-lg">
              Join thousands of successful students who achieved their target scores with our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
