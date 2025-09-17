import React from 'react';
import { ArrowRight, CheckCircle, Code, Smartphone, TrendingUp } from 'lucide-react';
import Button from '../ui/Button';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-20 h-20 border-2 border-orange-400 rotate-45"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border-2 border-orange-400 rotate-12"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 border-2 border-orange-400 rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-orange-400 rotate-12"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-orange-400/20 px-4 py-2 rounded-full text-orange-300 text-sm">
                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                <span>Trusted by 50+ Kenyan Businesses</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Stop Overpaying for{' '}
                <span className="text-orange-400">Systems</span> That Don't Fit
              </h1>
              
              <p className="text-xl text-blue-100 max-w-lg">
                Get custom software solutions built specifically for your Kenyan business. 
                Pay only for what you need, not for features you'll never use.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3">
              {[
                'No monthly subscription fees',
                'M-Pesa integration included',
                'Built for Kenyan businesses',
                'Local support in Nairobi'
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                  <span className="text-blue-100">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="secondary" 
                size="large"
                onClick={() => scrollToSection('contact')}
                className="group"
              >
                Get Free Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="large"
                onClick={() => scrollToSection('services')}
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-blue-600/30">
              <div>
                <div className="text-2xl font-bold text-orange-400">60%</div>
                <div className="text-sm text-blue-200">Average Cost Savings</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-400">200%</div>
                <div className="text-sm text-blue-200">Efficiency Increase</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-400">50+</div>
                <div className="text-sm text-blue-200">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Visual Elements */}
          <div className="relative lg:pl-8">
            <div className="relative">
              {/* Main Visual */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Custom vs Off-Shelf</h3>
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-200">Initial Cost</span>
                    <div className="flex space-x-2">
                      <div className="w-8 h-2 bg-orange-400 rounded"></div>
                      <div className="w-16 h-2 bg-red-400 rounded"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-200">Monthly Fees</span>
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded"></div>
                      <div className="w-20 h-2 bg-red-400 rounded"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-200">Perfect Fit</span>
                    <div className="flex space-x-2">
                      <div className="w-20 h-2 bg-green-400 rounded"></div>
                      <div className="w-8 h-2 bg-yellow-400 rounded"></div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="text-sm text-blue-200 mb-2">Total 3-Year Cost</div>
                  <div className="flex items-center space-x-4">
                    <div>
                      <div className="text-lg font-bold text-green-400">KSh 400K</div>
                      <div className="text-xs text-blue-300">Custom</div>
                    </div>
                    <div className="text-blue-300">vs</div>
                    <div>
                      <div className="text-lg font-bold text-red-400">KSh 1.2M</div>
                      <div className="text-xs text-blue-300">Off-shelf</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <div className="absolute -top-4 -right-4 bg-orange-400 rounded-full p-3">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-600 rounded-full p-3">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;