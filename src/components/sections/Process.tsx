import React from 'react';
import { 
  MessageCircle, 
  Search, 
  PenTool, 
  Rocket,
  ArrowRight,
  Clock,
  CheckCircle
} from 'lucide-react';
import Card from '../ui/Card';

const Process = () => {
  const steps = [
    {
      icon: MessageCircle,
      step: '01',
      title: 'Free Consultation',
      duration: '30 minutes',
      description: 'We discuss your business challenges, current systems, and goals. No cost, no obligation.',
      details: [
        'Understand your business needs',
        'Identify pain points',
        'Discuss budget and timeline',
        'Answer all your questions'
      ]
    },
    {
      icon: Search,
      step: '02',
      title: 'Needs Assessment',
      duration: '1-2 days',
      description: 'We analyze your requirements and create a detailed proposal with cost breakdown.',
      details: [
        'Technical requirements gathering',
        'System architecture planning',
        'Cost estimation',
        'Timeline development'
      ]
    },
    {
      icon: PenTool,
      step: '03',
      title: 'Custom Solution Design',
      duration: '3-5 days',
      description: 'We design the perfect solution for your business with your feedback every step.',
      details: [
        'UI/UX design mockups',
        'Database design',
        'Integration planning',
        'Client approval'
      ]
    },
    {
      icon: Rocket,
      step: '04',
      title: 'Build & Launch',
      duration: '2-6 weeks',
      description: 'We develop, test, and launch your solution with full training and support.',
      details: [
        'Development & testing',
        'User training',
        'Data migration',
        'Go-live support'
      ]
    }
  ];

  const advantages = [
    {
      title: 'Transparent Process',
      description: 'You know exactly what\'s happening at every stage'
    },
    {
      title: 'Regular Updates',
      description: 'Weekly progress reports and demos'
    },
    {
      title: 'Your Input Matters',
      description: 'Feedback incorporated throughout development'
    },
    {
      title: 'Local Support',
      description: 'Face-to-face meetings in Nairobi when needed'
    }
  ];

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our proven 4-step process ensures you get exactly what you need, 
            on time and within budget.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-20 bg-blue-200 hidden md:block"></div>
              )}
              
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Step Info */}
                  <div className="p-8 bg-blue-50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-blue-800 rounded-full p-4">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-orange-400 mb-1">
                          STEP {step.step}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Clock className="w-4 h-4 mr-1" />
                          {step.duration}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{step.description}</p>
                  </div>

                  {/* Step Details */}
                  <div className="md:col-span-2 p-8">
                    <h4 className="font-semibold text-gray-900 mb-4">What we'll do:</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{detail}</span>
                        </div>
                      ))}
                    </div>

                    {index < steps.length - 1 && (
                      <div className="flex items-center justify-end mt-6">
                        <div className="flex items-center text-blue-600 font-semibold">
                          <span>Next Step</span>
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Process Advantages */}
        <div className="bg-white rounded-2xl p-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Our Process Works
            </h3>
            <p className="text-gray-600">
              We've refined our approach based on 50+ successful projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="bg-orange-400 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{advantage.title}</h4>
                <p className="text-gray-600 text-sm">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Banner */}
        <div className="mt-16 bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-8 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              From Idea to Launch in Just 2-6 Weeks
            </h3>
            <p className="text-orange-100 mb-6">
              Most projects are delivered faster than traditional development companies. 
              We focus on what matters most to your business.
            </p>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold">Week 1</div>
                <div className="text-sm text-orange-200">Planning & Design</div>
              </div>
              <div>
                <div className="text-2xl font-bold">Weeks 2-5</div>
                <div className="text-sm text-orange-200">Development & Testing</div>
              </div>
              <div>
                <div className="text-2xl font-bold">Week 6</div>
                <div className="text-sm text-orange-200">Launch & Training</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;