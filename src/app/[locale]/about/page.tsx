"use client";

// import { motion } from "framer-motion";
// import { Users, Target, Lightbulb, Award, CheckCircle, ArrowRight, Star, Globe, Zap, Heart } from "lucide-react";

const AboutPage = () => {
  return <></>
  // const values = [
  //   {
  //     icon: Target,
  //     title: "Mission-Driven",
  //     description: "We're committed to helping local businesses thrive in the digital age through innovative AI-powered marketing solutions."
  //   },
  //   {
  //     icon: Lightbulb,
  //     title: "Innovation First",
  //     description: "We constantly push the boundaries of what's possible with AI and automation to deliver cutting-edge marketing tools."
  //   },
  //   {
  //     icon: Heart,
  //     title: "Customer Success",
  //     description: "Your success is our success. We're dedicated to providing exceptional support and results that drive real business growth."
  //   },
  //   {
  //     icon: Globe,
  //     title: "Global Impact",
  //     description: "From local businesses to enterprise clients, we're making marketing more intelligent and effective worldwide."
  //   }
  // ];

  // const stats = [
  //   { number: "25,000+", label: "Businesses Served" },
  //   { number: "500%", label: "Average ROI Increase" },
  //   { number: "50+", label: "AI Models Deployed" },
  //   { number: "99.9%", label: "Platform Uptime" }
  // ];

  // const team = [
  //   {
  //     name: "Sarah Johnson",
  //     role: "CEO & Founder",
  //     description: "Former Google AI researcher with 15+ years in marketing technology and artificial intelligence.",
  //     image: "/images/team/sarah.jpg"
  //   },
  //   {
  //     name: "Michael Chen",
  //     role: "CTO",
  //     description: "Ex-Tesla engineer specializing in machine learning and scalable AI infrastructure.",
  //     image: "/images/team/michael.jpg"
  //   },
  //   {
  //     name: "Emily Rodriguez",
  //     role: "Head of Marketing",
  //     description: "Marketing strategist who's helped 1000+ businesses achieve breakthrough growth.",
  //     image: "/images/team/emily.jpg"
  //   },
  //   {
  //     name: "David Kim",
  //     role: "Head of Product",
  //     description: "Product visionary with expertise in user experience and AI-driven automation.",
  //     image: "/images/team/david.jpg"
  //   }
  // ];

  // const milestones = [
  //   { year: "2020", title: "Company Founded", description: "Started with a vision to democratize AI marketing tools" },
  //   { year: "2021", title: "First AI Product", description: "Launched our revolutionary local SEO automation platform" },
  //   { year: "2022", title: "10,000 Customers", description: "Reached our first major milestone in customer growth" },
  //   { year: "2023", title: "Series A Funding", description: "Secured $15M to accelerate AI research and development" },
  //   { year: "2024", title: "Global Expansion", description: "Expanded to serve businesses in 50+ countries worldwide" }
  // ];

  // return (
  //   <div className="min-h-screen bg-white">
  //     {/* Hero Section */}
  //     <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-7xl mx-auto text-center">
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //         >
  //           <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
  //             Revolutionizing Marketing with 
  //             <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> AI Intelligence</span>
  //           </h1>
  //           <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-4xl mx-auto">
  //             We're on a mission to empower every business with intelligent marketing automation. 
  //             Our AI-powered platform helps companies of all sizes achieve unprecedented growth 
  //             through data-driven marketing strategies.
  //           </p>
  //         </motion.div>
  //       </div>
  //     </section>

  //     {/* Stats Section */}
  //     <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-7xl mx-auto">
  //         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
  //           {stats.map((stat, index) => (
  //             <motion.div
  //               key={index}
  //               className="text-center"
  //               initial={{ opacity: 0, y: 20 }}
  //               animate={{ opacity: 1, y: 0 }}
  //               transition={{ duration: 0.6, delay: index * 0.1 }}
  //             >
  //               <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">
  //                 {stat.number}
  //               </div>
  //               <div className="text-gray-600 font-medium">{stat.label}</div>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>

  //     {/* Our Story Section */}
  //     <section className="py-20 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-7xl mx-auto">
  //         <div className="grid lg:grid-cols-2 gap-12 items-center">
  //           <motion.div
  //             initial={{ opacity: 0, x: -30 }}
  //             animate={{ opacity: 1, x: 0 }}
  //             transition={{ duration: 0.8 }}
  //           >
  //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
  //               Our Story
  //             </h2>
  //             <p className="text-lg text-gray-600 mb-6 leading-relaxed">
  //               Founded in 2020, AI Marketing Technology emerged from a simple observation: 
  //               small and medium businesses were being left behind in the digital transformation. 
  //               While enterprise companies had access to sophisticated marketing tools and data scientists, 
  //               local businesses struggled with outdated, manual processes.
  //             </p>
  //             <p className="text-lg text-gray-600 mb-8 leading-relaxed">
  //               Our founders, veterans from Google AI and Tesla, decided to change this. They built 
  //               an AI-powered platform that democratizes advanced marketing automation, making it 
  //               accessible and affordable for businesses of all sizes.
  //             </p>
  //             <div className="flex items-center gap-4">
  //               <CheckCircle className="w-5 h-5 text-green-500" />
  //               <span className="text-gray-700">Trusted by 25,000+ businesses worldwide</span>
  //             </div>
  //           </motion.div>

  //           <motion.div
  //             initial={{ opacity: 0, x: 30 }}
  //             animate={{ opacity: 1, x: 0 }}
  //             transition={{ duration: 0.8, delay: 0.2 }}
  //             className="relative"
  //           >
  //             <div className="bg-gradient-to-br from-blue-50 to-purple-100 rounded-2xl p-8 h-96 flex items-center justify-center">
  //               <div className="text-center">
  //                 <Zap className="w-16 h-16 text-blue-600 mx-auto mb-4" />
  //                 <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation in Action</h3>
  //                 <p className="text-gray-600">Transforming marketing with AI since 2020</p>
  //               </div>
  //             </div>
  //           </motion.div>
  //         </div>
  //       </div>
  //     </section>

  //     {/* Values Section */}
  //     <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-7xl mx-auto">
  //         <motion.div
  //           className="text-center mb-16"
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //         >
  //           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  //             Our Values
  //           </h2>
  //           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
  //             These core principles guide everything we do and shape how we build products, 
  //             serve customers, and grow as a team.
  //           </p>
  //         </motion.div>

  //         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  //           {values.map((value, index) => (
  //             <motion.div
  //               key={index}
  //               className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
  //               initial={{ opacity: 0, y: 20 }}
  //               animate={{ opacity: 1, y: 0 }}
  //               transition={{ duration: 0.6, delay: index * 0.1 }}
  //             >
  //               <value.icon className="w-12 h-12 text-blue-600 mb-4" />
  //               <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
  //               <p className="text-gray-600">{value.description}</p>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>

  //     {/* Team Section */}
  //     <section className="py-20 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-7xl mx-auto">
  //         <motion.div
  //           className="text-center mb-16"
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //         >
  //           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  //             Meet Our Team
  //           </h2>
  //           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
  //             We're a diverse team of engineers, marketers, and AI researchers united by 
  //             our passion for helping businesses succeed.
  //           </p>
  //         </motion.div>

  //         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  //           {team.map((member, index) => (
  //             <motion.div
  //               key={index}
  //               className="text-center"
  //               initial={{ opacity: 0, y: 20 }}
  //               animate={{ opacity: 1, y: 0 }}
  //               transition={{ duration: 0.6, delay: index * 0.1 }}
  //             >
  //               <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-32 h-32 mx-auto mb-4 flex items-center justify-center">
  //                 <Users className="w-12 h-12 text-blue-600" />
  //               </div>
  //               <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
  //               <p className="text-blue-600 font-medium mb-3">{member.role}</p>
  //               <p className="text-sm text-gray-600 leading-relaxed">{member.description}</p>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>

  //     {/* Timeline Section */}
  //     <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-4xl mx-auto">
  //         <motion.div
  //           className="text-center mb-16"
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //         >
  //           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  //             Our Journey
  //           </h2>
  //           <p className="text-xl text-gray-600">
  //             From startup to industry leader - here's how we've grown and evolved.
  //           </p>
  //         </motion.div>

  //         <div className="space-y-8">
  //           {milestones.map((milestone, index) => (
  //             <motion.div
  //               key={index}
  //               className="flex gap-6 items-start"
  //               initial={{ opacity: 0, x: -20 }}
  //               animate={{ opacity: 1, x: 0 }}
  //               transition={{ duration: 0.6, delay: index * 0.1 }}
  //             >
  //               <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
  //                 {milestone.year}
  //               </div>
  //               <div className="flex-1">
  //                 <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
  //                 <p className="text-gray-600">{milestone.description}</p>
  //               </div>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>

  //     {/* CTA Section */}
  //     <section className="py-20 bg-blue-600 text-white px-4 sm:px-6 lg:px-8">
  //       <div className="max-w-4xl mx-auto text-center">
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //         >
  //           <h2 className="text-3xl lg:text-5xl font-bold mb-6">
  //             Ready to join our success story?
  //           </h2>
  //           <p className="text-xl mb-8 opacity-90">
  //             Discover how AI Marketing Technology can transform your business 
  //             with intelligent automation and data-driven insights.
  //           </p>
  //           {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
  //             <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
  //               Start Free Trial
  //             </button>
  //             <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
  //               Contact Us
  //             </button>
  //           </div> */}
  //         </motion.div>
  //       </div>
  //     </section>
  //   </div>
  // );
};

export default AboutPage;
