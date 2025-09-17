import React from 'react';
import { 
  Search, 
  Code2, 
  Globe, 
  TrendingUp, 
  Settings, 
  HeadphonesIcon,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Technology Assessment & Strategy',
      description: 'We analyze your current systems and create a roadmap for digital transformation.',
      features: [
        'System audit and analysis',
        'Technology roadmap planning',
        'ROI assessment',
        'Risk analysis'
      ],
      price: 'From KSh 50K',
      popular: false
    },
    {
      icon: Code2,
      title: 'Custom Software Development',
      description: 'Bespoke software solutions built specifically for your business needs.',
      features: [
        'Custom business applications',
        'Database design & development',
        'API development & integration',
        'Mobile app development'
      ],
      price: 'From KSh 200K',
      popular: true
    },
    {
      icon: Globe,
      title: 'Web Development & Digital Presence',
      description: 'Modern, responsive websites that convert visitors into customers.',
      features: [
        'Responsive web design',
        'E-commerce development',
        'CMS development',
        'Progressive Web Apps'
      ],
      price: 'From KSh 80K',
      popular: false
    },
    {
      icon: TrendingUp,
      title: 'Search Engine Optimization (SEO)',
      description: 'Increase your online visibility and attract more customers from Google.',
      features: [
        'Local SEO optimization',
        'Keyword research & strategy',
        'Content optimization',
        'Performance tracking'
      ],
      price: 'From KSh 30K',
      popular: false
    },
    {
      icon: Settings,
      title: 'System Integration & Solutions',
      description: 'Connect your existing systems and streamline your business processes.',
      features: [
        'M-Pesa integration',
        'ERP system integration',
        'Third-party API connections',
        'Workflow automation'
      ],
      price: 'From KSh 100K',
      popular: false
    },
    {
      icon: HeadphonesIcon,
      title: 'Ongoing Support & Maintenance',
      description: 'Keep your systems running smoothly with our dedicated support team.',
      features: [
        '24/7 monitoring',
        'Regular updates & patches',
        'Performance optimization',
        'Technical support'
      ],
      price: 'From KSh 15K/month',
      popular: false
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From consultation to custom development, we provide end-to-end solutions 
            that help Kenyan businesses thrive in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="relative">
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <Card className={`h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                service.popular ? 'ring-2 ring-orange-400 border-orange-400' : ''
              }`}>
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-full ${
                      service.popular ? 'bg-orange-400' : 'bg-blue-800'
                    }`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                      <p className="text-orange-400 font-semibold">{service.price}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant={service.popular ? "primary" : "outline"} 
                    className="w-full group"
                    onClick={scrollToContact}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Custom vs Off-Shelf Comparison */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Custom Solutions Make Sense
            </h3>
            <p className="text-gray-600">
              See how custom development compares to off-the-shelf solutions over 3 years
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-3 h-3 bg-red-400 rounded-full mr-3"></span>
                Off-Shelf Solutions
              </h4>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Software License (3 years)</span>
                  <span className="font-semibold">KSh 600K</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Subscriptions (36 months)</span>
                  <span className="font-semibold">KSh 540K</span>
                </div>
                <div className="flex justify-between">
                  <span>Customization & Integration</span>
                  <span className="font-semibold">KSh 200K</span>
                </div>
                <div className="flex justify-between">
                  <span>Training & Support</span>
                  <span className="font-semibold">KSh 150K</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-red-600">
                  <span>Total Cost</span>
                  <span>KSh 1,490K</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                Custom Development
              </h4>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Development (One-time)</span>
                  <span className="font-semibold">KSh 400K</span>
                </div>
                <div className="flex justify-between">
                  <span>Maintenance (36 months)</span>
                  <span className="font-semibold">KSh 180K</span>
                </div>
                <div className="flex justify-between">
                  <span>Updates & Enhancements</span>
                  <span className="font-semibold">KSh 100K</span>
                </div>
                <div className="flex justify-between">
                  <span>Training & Documentation</span>
                  <span className="font-semibold">KSh 50K</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-green-600">
                  <span>Total Cost</span>
                  <span>KSh 730K</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 p-6 bg-green-50 rounded-xl">
            <div className="text-2xl font-bold text-green-600 mb-2">
              Save KSh 760K (51% savings)
            </div>
            <p className="text-green-700">
              Plus you get exactly what you need, when you need it!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;