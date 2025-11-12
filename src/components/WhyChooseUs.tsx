import React from 'react';
import { Award, Zap, MessageCircle, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: <Award className="w-8 h-8" />,
      title: '2+ Years Experience',
      description: 'Proven track record of delivering successful digital solutions for businesses of all sizes.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Modern Tools & Fast Delivery',
      description: 'We use cutting-edge technologies and agile methodologies to deliver projects on time.'
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'Clear Communication',
      description: 'Transparent project updates and regular communication throughout the development process.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Clients',
      description: 'We work with clients worldwide, understanding diverse markets and business needs.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to delivering exceptional results that drive your business forward
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-shadow duration-300">
                <div className="text-indigo-500 group-hover:text-pink-500 transition-colors duration-300">
                  {reason.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6">
              Let's discuss your project and see how we can help bring your vision to life.
            </p>
            <button className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300">
              Let's Talk About Your Project
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;