"use client";

import { motion } from "framer-motion";
import { 
  MessageCircle, 
  TrendingUp, 
  Users, 
  Star, 
  Share2, 
  Search, 
  Bot,
  Brain,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: MessageCircle,
      title: "AI Web Chat",
      description: "Intelligent chatbots that engage visitors 24/7 and convert leads automatically",
      features: ["24/7 Customer Support", "Lead Generation", "Multi-language Support", "Smart Routing"],
      color: "from-blue-600 to-cyan-500",
      delay: 0.1
    },
    {
      icon: Bot,
      title: "ConversationsAI",
      description: "Advanced AI receptionist that handles calls, books appointments, and qualifies leads",
      features: ["AI Voice Assistant", "Appointment Booking", "Lead Qualification", "CRM Integration"],
      color: "from-purple-600 to-pink-500",
      delay: 0.2
    },
    {
      icon: TrendingUp,
      title: "CampaignsPro",
      description: "Data-driven marketing campaigns that deliver measurable results across all channels",
      features: ["Multi-channel Campaigns", "Performance Analytics", "A/B Testing", "ROI Tracking"],
      color: "from-green-600 to-emerald-500",
      delay: 0.3
    },
    {
      icon: Search,
      title: "Local SEO Pro",
      description: "Dominate local search results and attract more customers in your area",
      features: ["Local SEO Management", "Review Optimization", "Citation Building", "Map Pack Rankings"],
      color: "from-orange-600 to-red-500",
      delay: 0.4
    },
    {
      icon: Star,
      title: "RepMan",
      description: "Comprehensive reputation management to build trust and credibility online",
      features: ["Review Monitoring", "Reputation Repair", "Customer Feedback", "Brand Protection"],
      color: "from-indigo-600 to-purple-500",
      delay: 0.5
    },
    {
      icon: Share2,
      title: "Social Marketing",
      description: "Automated social media management that builds engagement and grows your audience",
      features: ["Content Automation", "Engagement Tracking", "Audience Growth", "Brand Consistency"],
      color: "from-pink-600 to-rose-500",
      delay: 0.6
    },

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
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
            className="inline-flex items-center px-4 py-2 mb-6 bg-blue-50 rounded-full border border-blue-200"
            whileHover={{ scale: 1.05 }}
          >
            <Bot className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">
              Our AI-Powered Solutions
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete <span className="gradient-text">Marketing Technology</span> Suite
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            Transform every aspect of your marketing with our comprehensive AI-powered solutions. 
            From customer engagement to reputation management, we've got you covered.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-transparent shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <motion.div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl mb-6 text-white shadow-lg`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <service.icon size={28} />
              </motion.div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    className="flex items-center text-sm text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: service.delay + featureIndex * 0.1 }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors"
                whileHover={{ x: 5 }}
              >
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Hover Effect Elements */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                <service.icon size={80} className="text-gray-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.a
            href="tel:+919677331991"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center mx-auto group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started with All Services
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </motion.a>
          
          <p className="text-gray-500 mt-4">
            No setup fees • 30-day free trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;