import React from 'react';
import { 
  Code, 
  Users, 
  MapPin, 
  Award,
  CheckCircle,
  Globe,
  Heart,
  Zap
} from 'lucide-react';
import Card from '../ui/Card';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Local First',
      description: 'We understand Kenyan businesses because we are one. Local challenges, local solutions.'
    },
    {
      icon: Zap,
      title: 'Results Driven',
      description: 'Every line of code we write serves a business purpose. No fluff, just results.'
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We\'re not just vendors, we\'re your technology partners invested in your success.'
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'International standards, local delivery. Quality that stands the test of time.'
    }
  ];

  const team = [
    {
      name: 'David Mwangi',
      role: 'Lead Developer',
      experience: '8 years',
      specialty: 'Full-stack development, System Architecture'
    },
    {
      name: 'Sarah Kimani',
      role: 'UI/UX Designer',
      experience: '6 years',
      specialty: 'User Experience, Mobile Design'
    },
    {
      name: 'Peter Ochieng',
      role: 'Project Manager',
      experience: '10 years',
      specialty: 'Agile Management, Client Relations'
    },
    {
      name: 'Grace Wanjiru',
      role: 'Business Analyst',
      experience: '7 years',
      specialty: 'Requirements Analysis, Process Optimization'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'Started with a vision to make technology accessible to Kenyan businesses'
    },
    {
      year: '2021',
      title: '10 Successful Projects',
      description: 'Reached our first milestone with satisfied clients across Kenya'
    },
    {
      year: '2022',
      title: 'Team Expansion',
      description: 'Grew to a team of 8+ specialists to serve growing demand'
    },
    {
      year: '2023',
      title: '50+ Happy Clients',
      description: 'Celebrating over 50 successful projects and counting'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About TechKonnect
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're a Kenyan technology consultancy dedicated to helping local businesses 
            leverage custom software solutions to compete and thrive in the digital age.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-2xl p-8 mb-16 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                To democratize technology for Kenyan businesses by providing world-class custom 
                software solutions at local prices, without the complexity and cost of international 
                alternatives.
              </p>
              <div className="space-y-3">
                {[
                  'Make technology accessible to all business sizes',
                  'Eliminate unnecessary software costs',
                  'Build solutions that fit local business needs',
                  'Create lasting partnerships with our clients'
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-800 rounded-2xl p-6 text-white text-center">
                <MapPin className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                <div className="text-2xl font-bold">Kenya</div>
                <div className="text-blue-200 text-sm">Born & Based</div>
              </div>
              <div className="bg-orange-400 rounded-2xl p-6 text-white text-center">
                <Code className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold">50+</div>
                <div className="text-orange-100 text-sm">Projects Delivered</div>
              </div>
              <div className="bg-green-500 rounded-2xl p-6 text-white text-center">
                <Users className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold">100%</div>
                <div className="text-green-100 text-sm">Client Satisfaction</div>
              </div>
              <div className="bg-purple-500 rounded-2xl p-6 text-white text-center">
                <Globe className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-purple-100 text-sm">Support Available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
            <p className="text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-blue-800 rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Meet Our Team</h3>
            <p className="text-gray-600">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-800 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-gray-900">{member.name}</h4>
                <p className="text-orange-400 font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-600 mb-3">{member.experience} experience</p>
                <p className="text-xs text-gray-500">{member.specialty}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Milestones */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Journey</h3>
            <p className="text-gray-600">
              Growing alongside Kenyan businesses since 2020
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-8 bottom-8 w-0.5 bg-orange-400"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  <div className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                  } ml-12 md:ml-0`}>
                    <Card className="p-6">
                      <div className="text-orange-400 font-bold text-lg mb-2">{milestone.year}</div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3">{milestone.title}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 bg-orange-400 rounded-full p-3">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Local Presence */}
        <div className="mt-16 bg-blue-800 rounded-2xl p-8 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Proudly Kenyan, Globally Minded
            </h3>
            <p className="text-blue-200 mb-6">
              Based in Nairobi with a deep understanding of the local market, 
              yet leveraging international best practices and standards.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <MapPin className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                <div className="font-semibold">Nairobi Office</div>
                <div className="text-blue-200 text-sm">Face-to-face meetings available</div>
              </div>
              <div>
                <Users className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                <div className="font-semibold">Local Team</div>
                <div className="text-blue-200 text-sm">Kenyan developers & designers</div>
              </div>
              <div>
                <Heart className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                <div className="font-semibold">Community Focus</div>
                <div className="text-blue-200 text-sm">Supporting local business growth</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;