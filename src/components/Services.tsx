import React from 'react';
import { Share2, Target, BarChart3, Users, Megaphone, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Share2 size={40} />,
      title: 'Social Media Management',
      description: 'Complete social media strategy, content creation, and community management across all major platforms.',
      features: ['Content Planning', 'Community Management', 'Brand Consistency', '24/7 Monitoring']
    },
    {
      icon: <Target size={40} />,
      title: 'Targeted Advertising',
      description: 'Data-driven paid social campaigns that reach your ideal customers and maximize your advertising spend.',
      features: ['Audience Research', 'Campaign Optimization', 'A/B Testing', 'ROI Tracking']
    },
    {
      icon: <BarChart3 size={40} />,
      title: 'Analytics & Reporting',
      description: 'Comprehensive performance tracking with detailed insights and actionable recommendations.',
      features: ['Performance Metrics', 'Custom Dashboards', 'Monthly Reports', 'Strategy Insights']
    },
    {
      icon: <Users size={40} />,
      title: 'Influencer Marketing',
      description: 'Connect with the right influencers to amplify your brand message and reach new audiences.',
      features: ['Influencer Matching', 'Campaign Management', 'Performance Tracking', 'Relationship Building']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We offer comprehensive social media marketing solutions designed to grow your business and engage your audience effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <Megaphone size={40} className="mb-4" />
            <h3 className="text-2xl font-bold mb-4">Content Creation</h3>
            <p className="mb-4">Professional content that tells your brand story and engages your audience.</p>
            <ul className="text-sm space-y-2 opacity-90">
              <li>• Visual Design & Graphics</li>
              <li>• Video Production</li>
              <li>• Copywriting & Storytelling</li>
              <li>• Brand Voice Development</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white">
            <TrendingUp size={40} className="mb-4" />
            <h3 className="text-2xl font-bold mb-4">Growth Strategy</h3>
            <p className="mb-4">Scalable strategies that adapt to your business goals and market changes.</p>
            <ul className="text-sm space-y-2 opacity-90">
              <li>• Market Research & Analysis</li>
              <li>• Competitor Analysis</li>
              <li>• Growth Hacking Techniques</li>
              <li>• Long-term Planning</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;