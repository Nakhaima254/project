import React from 'react';
import { 
  DollarSign, 
  MapPin, 
  CreditCard, 
  Users, 
  Clock, 
  Shield,
  Star,
  CheckCircle
} from 'lucide-react';
import Card from '../ui/Card';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Pay Only for What You Need',
      description: 'No unnecessary features, no hidden costs. Get exactly what your business requires.',
      highlight: 'One-time payment'
    },
    {
      icon: MapPin,
      title: 'Local Expertise, Global Standards',
      description: 'We understand Kenyan business challenges while delivering world-class solutions.',
      highlight: 'Nairobi-based team'
    },
    {
      icon: CreditCard,
      title: 'No Monthly Subscription Fees',
      description: 'Own your software outright. No recurring costs eating into your profits.',
      highlight: 'Zero subscriptions'
    },
    {
      icon: Users,
      title: 'Built for Kenyan Businesses',
      description: 'M-Pesa integration, KRA compliance, and local market understanding included.',
      highlight: 'Local compliance'
    }
  ];

  const stats = [
    {
      icon: Star,
      number: '4.9/5',
      label: 'Client Satisfaction',
      description: 'Based on 50+ reviews'
    },
    {
      icon: Clock,
      number: '2-6 weeks',
      label: 'Average Delivery',
      description: 'From concept to launch'
    },
    {
      icon: Shield,
      number: '99.9%',
      label: 'Uptime Guarantee',
      description: 'Reliable & secure systems'
    },
    {
      icon: Users,
      number: '50+',
      label: 'Happy Clients',
      description: 'Across Kenya'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Wanjiku',
      company: 'Nairobi Fashion Store',
      quote: 'Our custom e-commerce site increased sales by 150%. The M-Pesa integration works flawlessly.',
      rating: 5
    },
    {
      name: 'David Kiprotich',
      company: 'Eldoret Logistics',
      quote: 'They built us a fleet management system that saved us 60% compared to international alternatives.',
      rating: 5
    },
    {
      name: 'Grace Muthoni',
      company: 'Mombasa Restaurant Chain',
      quote: 'The custom POS system they developed handles our unique requirements perfectly.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose TechKonnect?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just another software company. We're your local technology partners 
            who understand the Kenyan market inside out.
          </p>
        </div>

        {/* Main Benefits */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-800 rounded-full p-3">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                    <span className="bg-orange-400 text-white text-xs px-2 py-1 rounded-full">
                      {benefit.highlight}
                    </span>
                  </div>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-700 rounded-2xl p-8 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Trusted by Businesses Across Kenya
            </h3>
            <p className="text-blue-200">
              Our track record speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-orange-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-orange-400 font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-blue-200 text-xs">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h3>
            <p className="text-gray-600">
              Real results from real Kenyan businesses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-orange-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.company}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Value Proposition Banner */}
        <div className="mt-20 bg-orange-50 rounded-2xl p-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Stop Overpaying for Software?
            </h3>
            <p className="text-gray-700 mb-6">
              Join 50+ Kenyan businesses who switched to custom solutions and never looked back. 
              Get a free consultation to see how much you could save.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              {[
                'Free consultation',
                'No obligation quote',
                'Local support team',
                'M-Pesa integration'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;