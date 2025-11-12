import React from 'react';
import { Users, Target, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Creative Design',
      description: 'We craft beautiful, user-centered designs that convert visitors into customers.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Strategic Development',
      description: 'Fast, responsive websites built with modern technologies and SEO best practices.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Marketing Excellence',
      description: 'Data-driven marketing strategies that deliver measurable growth for your business.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Team collaboration in office"
              className="rounded-2xl shadow-xl w-full h-auto"
              loading="lazy"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're a passionate team of designers, developers, and marketers who believe in the power of great digital experiences. 
              We combine creativity, cutting-edge technology, and strategic thinking to help businesses thrive online.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <button className="mt-8 bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-300">
              Let's Discuss Your Project
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;