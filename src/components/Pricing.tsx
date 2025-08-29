import React from 'react';
import { Check, Star, Zap } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '£1,499',
      period: '/month',
      description: 'Perfect for small businesses looking to establish their social media presence.',
      features: [
        '2 Social Media Platforms',
        '12 Posts per Month',
        'Basic Analytics Report',
        'Community Management',
        'Content Calendar',
        'Email Support'
      ],
      popular: false,
      color: 'blue'
    },
    {
      name: 'Professional',
      price: '£2,999',
      period: '/month',
      description: 'Ideal for growing businesses that need comprehensive social media marketing.',
      features: [
        '4 Social Media Platforms',
        '24 Posts per Month',
        'Advanced Analytics & Reporting',
        'Paid Advertising Management',
        'Influencer Outreach',
        'Priority Support',
        'Monthly Strategy Calls',
        'A/B Testing'
      ],
      popular: true,
      color: 'purple'
    },
    {
      name: 'Enterprise',
      price: '£4,999',
      period: '/month',
      description: 'Complete social media marketing solution for established businesses.',
      features: [
        'All Social Media Platforms',
        '40+ Posts per Month',
        'Custom Analytics Dashboard',
        'Full Campaign Management',
        'Dedicated Account Manager',
        '24/7 Priority Support',
        'Weekly Strategy Sessions',
        'Custom Content Creation',
        'Competitor Analysis',
        'Crisis Management'
      ],
      popular: false,
      color: 'green'
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your business. All plans include our core services with no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border-2 p-8 ${
                plan.popular
                  ? 'border-purple-500 dark:border-purple-400 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-800'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
              } hover:shadow-2xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Star size={16} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {plan.description}
                </p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-300">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check size={20} className={`mr-3 text-${plan.color}-600 dark:text-${plan.color}-400`} />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-purple-600 text-white hover:bg-purple-700 transform hover:scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Custom Solutions */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white">
            <Zap size={48} className="mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-lg mb-6 opacity-90">
              Every business is unique. Let's create a tailored marketing strategy that fits your specific needs and budget.
            </p>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Contact Us for Custom Pricing
            </button>
          </div>
        </div>

        {/* Money-back guarantee */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            <strong>30-day money-back guarantee</strong> • Cancel anytime • No setup fees
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;