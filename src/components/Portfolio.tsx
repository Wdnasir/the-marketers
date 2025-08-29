import React from 'react';
import { ExternalLink, TrendingUp, Users, Heart } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Fashion Brand',
      description: 'Increased social media engagement by 450% and drove $2M in additional revenue through targeted Instagram and Facebook campaigns.',
      image: 'https://images.pexels.com/photos/934063/pexels-photo-934063.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: [
        { label: 'Engagement Increase', value: '450%', icon: <Heart size={16} /> },
        { label: 'Revenue Growth', value: '$2M+', icon: <TrendingUp size={16} /> },
        { label: 'New Followers', value: '75K', icon: <Users size={16} /> }
      ],
      category: 'E-Commerce'
    },
    {
      title: 'Tech Startup Launch',
      description: 'Successfully launched a B2B SaaS product with viral LinkedIn content strategy, generating 1000+ qualified leads in 6 months.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: [
        { label: 'Qualified Leads', value: '1000+', icon: <Users size={16} /> },
        { label: 'Conversion Rate', value: '15%', icon: <TrendingUp size={16} /> },
        { label: 'Brand Awareness', value: '300%', icon: <Heart size={16} /> }
      ],
      category: 'B2B Tech'
    },
    {
      title: 'Restaurant Chain Growth',
      description: 'Transformed a local restaurant into a regional chain through strategic social media marketing and influencer partnerships.',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: [
        { label: 'Store Locations', value: '12', icon: <TrendingUp size={16} /> },
        { label: 'Social Reach', value: '500K', icon: <Users size={16} /> },
        { label: 'Customer Growth', value: '250%', icon: <Heart size={16} /> }
      ],
      category: 'Food & Beverage'
    },
    {
      title: 'Healthcare Provider',
      description: 'Built trust and authority for a healthcare provider through educational content and patient success stories.',
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: [
        { label: 'Patient Inquiries', value: '300%', icon: <Users size={16} /> },
        { label: 'Trust Score', value: '95%', icon: <Heart size={16} /> },
        { label: 'Website Traffic', value: '400%', icon: <TrendingUp size={16} /> }
      ],
      category: 'Healthcare'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            See how we've helped businesses across various industries achieve remarkable growth through strategic social media marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/90 dark:bg-gray-900/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink size={16} className="text-gray-700 dark:text-gray-300" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {project.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <div className="text-blue-600 dark:text-blue-400">
                          {metric.icon}
                        </div>
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Be Our Next Success Story?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join hundreds of satisfied clients who have transformed their business with our proven marketing strategies.
            </p>
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Start Your Success Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;