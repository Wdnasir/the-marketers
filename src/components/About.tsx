import React from 'react';
import { Award, Users, Target, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target size={24} />,
      title: 'Results-Focused',
      description: 'Every campaign is designed with clear objectives and measurable outcomes.'
    },
    {
      icon: <Users size={24} />,
      title: 'Client-Centric',
      description: 'Your success is our success. We build long-term partnerships based on trust.'
    },
    {
      icon: <Award size={24} />,
      title: 'Industry Expertise',
      description: 'Deep knowledge across all social platforms and marketing channels.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Innovation-Driven',
      description: 'We stay ahead of trends to keep your brand at the forefront of digital marketing.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              About the Marketers
            </h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Based in the heart of "your city", The Marketers is a leading social media marketing agency 
              dedicated to helping businesses thrive in the digital landscape. With over 5 years of experience 
              and a proven track record of success, we've helped hundreds of companies transform their online presence.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Our team of digital marketing experts combines creativity with data-driven strategies to deliver 
              exceptional results. We believe in building authentic connections between brands and their audiences, 
              creating campaigns that not only look great but drive real business growth.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <div className="text-blue-600 dark:text-blue-400">
                      {value.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {value.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="LUKK Marketing team in modern office"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
            {/* Background decoration */}
            <div className="absolute -bottom-6 -left-6 w-full h-full bg-blue-100 dark:bg-blue-900/20 rounded-2xl -z-10"></div>
            
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 border border-gray-100 dark:border-gray-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">98%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;