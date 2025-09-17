import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Users,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const CaseStudies = () => {
  const cases = [
    {
      title: 'E-commerce Platform for Fashion Retailer',
      client: 'Nairobi Fashion Store',
      industry: 'Retail',
      challenge: 'Needed online presence with M-Pesa integration',
      solution: 'Custom e-commerce platform with inventory management',
      results: [
        { metric: 'Sales Increase', value: '150%', icon: TrendingUp },
        { metric: 'Order Processing', value: '75% Faster', icon: Clock },
        { metric: 'Cost Savings', value: 'KSh 300K/year', icon: DollarSign }
      ],
      testimonial: 'The custom solution fits our business perfectly. M-Pesa integration works flawlessly.',
      timeline: '4 weeks',
      image: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      title: 'Fleet Management System',
      client: 'Eldoret Logistics',
      industry: 'Logistics',
      challenge: 'Managing 50+ vehicles manually was inefficient',
      solution: 'GPS-integrated fleet management with real-time tracking',
      results: [
        { metric: 'Efficiency Gain', value: '200%', icon: TrendingUp },
        { metric: 'Fuel Savings', value: '30%', icon: DollarSign },
        { metric: 'Response Time', value: '50% Faster', icon: Clock }
      ],
      testimonial: 'Saved us 60% compared to international alternatives and works exactly as we need.',
      timeline: '6 weeks',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      title: 'Restaurant POS & Management',
      client: 'Mombasa Restaurant Chain',
      industry: 'Hospitality',
      challenge: 'Multiple locations with no centralized system',
      solution: 'Cloud-based POS with inventory and staff management',
      results: [
        { metric: 'Order Accuracy', value: '95%', icon: TrendingUp },
        { metric: 'Staff Efficiency', value: '40% Better', icon: Users },
        { metric: 'Monthly Savings', value: 'KSh 45K', icon: DollarSign }
      ],
      testimonial: 'Finally, a system that understands our local needs and handles multiple currencies.',
      timeline: '3 weeks',
      image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real Kenyan businesses. See how custom solutions 
            have transformed operations and boosted profits.
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-12 mb-16">
          {cases.map((caseStudy, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className={`grid lg:grid-cols-2 gap-8 ${
                index % 2 === 1 ? 'lg:grid-cols-2' : ''
              }`}>
                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img 
                    src={caseStudy.image} 
                    alt={caseStudy.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className={`p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="bg-blue-800 text-white text-xs px-2 py-1 rounded-full">
                      {caseStudy.industry}
                    </span>
                    <span className="text-gray-500 text-sm">{caseStudy.timeline}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {caseStudy.title}
                  </h3>
                  <p className="text-orange-400 font-semibold mb-4">{caseStudy.client}</p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                      <p className="text-gray-600">{caseStudy.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                      <p className="text-gray-600">{caseStudy.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {caseStudy.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="text-center p-4 bg-gray-50 rounded-lg">
                        <result.icon className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                        <div className="text-lg font-bold text-gray-900">{result.value}</div>
                        <div className="text-xs text-gray-600">{result.metric}</div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial */}
                  <blockquote className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mb-6">
                    <p className="text-gray-700 italic">"{caseStudy.testimonial}"</p>
                  </blockquote>

                  <Button 
                    variant="outline" 
                    className="group"
                    onClick={scrollToContact}
                  >
                    Get Similar Results
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Results Summary */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-700 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Combined Impact Across All Projects</h3>
            <p className="text-blue-200">
              The measurable results our clients have achieved
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-400 mb-2">KSh 2.3M</div>
              <div className="text-blue-200">Total Cost Savings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-400 mb-2">165%</div>
              <div className="text-blue-200">Average Efficiency Gain</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-400 mb-2">4.2 weeks</div>
              <div className="text-blue-200">Average Delivery Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-400 mb-2">100%</div>
              <div className="text-blue-200">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join these successful Kenyan businesses who chose custom solutions over expensive off-shelf software.
          </p>
          <Button 
            variant="primary" 
            size="large"
            onClick={scrollToContact}
            className="group"
          >
            Start Your Project Today
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;