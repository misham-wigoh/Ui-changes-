"use client";

import { motion } from "framer-motion";
import { 
  Award, 
  Users, 
  TrendingUp, 
  Globe, 
  CheckCircle, 
  Target,
  Lightbulb,
  Rocket,
  Shield
} from "lucide-react";

const About = () => {
  const stats = [
    { number: "500+", label: "Happy Clients", icon: Users },
    { number: "99%", label: "Success Rate", icon: TrendingUp },
    { number: "50+", label: "Countries Served", icon: Globe },
    { number: "5+", label: "Years Experience", icon: Award },
  ];

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "We focus on delivering measurable results that directly impact your bottom line."
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "Cutting-edge AI technology combined with proven marketing strategies."
    },
    {
      icon: Rocket,
      title: "Rapid Deployment",
      description: "Get up and running quickly with our streamlined onboarding process."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security and compliance to protect your business data."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 mb-6 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200 shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Award className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">
              About Ai Marketing Technology
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Leading the <span className="gradient-text">AI Marketing</span> Revolution
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            We're pioneering the future of digital marketing with AI-powered solutions that 
            help businesses scale, engage customers, and drive unprecedented growth.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 group-hover:shadow-xl transition-all duration-300">
                <motion.div
                  className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl mb-4 text-white"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon size={24} />
                </motion.div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Transforming Businesses Through AI Innovation
            </h3>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              At Ai Marketing Technology, we believe in the power of artificial intelligence 
              to revolutionize how businesses connect with their customers. Our comprehensive 
              suite of AI-powered marketing solutions is designed to automate, optimize, and 
              accelerate your growth.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Advanced AI algorithms trained on millions of data points",
                "Seamless integration with existing business workflows",
                "Real-time analytics and performance monitoring",
                "24/7 dedicated support from AI marketing experts"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More About Us
            </motion.button>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center text-white shadow-lg"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <TrendingUp size={32} />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -right-20 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Target size={24} />
              </motion.div>

              {/* Main Visual Content */}
              <div className="text-center py-12">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl">
                  <Rocket size={48} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">
                  AI-Powered Growth Engine
                </h4>
                <p className="text-gray-600">
                  Our technology stack processes over 1M+ data points daily to optimize your marketing performance.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose <span className="gradient-text">Ai Marketing Technology</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 group-hover:shadow-xl transition-all duration-300">
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl mb-4 text-white"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <value.icon size={28} />
                  </motion.div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;