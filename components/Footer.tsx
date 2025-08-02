'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, Code2, Heart, Calendar, Star, Zap, Download, ExternalLink, Globe } from 'lucide-react'

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/namankumar',
    icon: Github,
    color: 'hover:bg-gray-700',
    gradient: 'from-gray-400 to-gray-600'
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/namankumar',
    icon: Linkedin,
    color: 'hover:bg-blue-600',
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    name: 'Email',
    href: 'mailto:naman@example.com',
    icon: Mail,
    color: 'hover:bg-purple-600',
    gradient: 'from-purple-400 to-purple-600'
  },
  {
    name: 'Portfolio',
    href: 'https://portfolio.com',
    icon: Globe,
    color: 'hover:bg-pink-600',
    gradient: 'from-pink-400 to-pink-600'
  },
]

const quickLinks = [
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '/experience' },
  { name: 'Contact', href: '/contact' }
]

const stats = [
  { number: '3+', label: 'Years Experience', icon: Calendar, color: 'from-blue-400 to-cyan-500' },
  { number: '15+', label: 'Projects Built', icon: Star, color: 'from-purple-400 to-pink-500' },
  { number: '5+', label: 'Technologies', icon: Zap, color: 'from-orange-400 to-red-500' }
]

const GlowingOrb = ({ size = 'w-2 h-2', color = 'bg-blue-400', className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <div className={`${size} ${color} rounded-full animate-pulse`} />
      <div className={`${size} ${color} rounded-full animate-ping absolute top-0 left-0 opacity-75`} />
    </div>
  )
}

const FloatingCard = ({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  return (
    <motion.div
      className={`transform transition-all duration-300 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      {children}
    </motion.div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Background Effects - Matching your page theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-pink-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />

        {/* Floating particles */}
        <div className="absolute top-20 left-20">
          <GlowingOrb size="w-2 h-2" color="bg-blue-400" />
        </div>
        <div className="absolute top-40 right-32">
          <GlowingOrb size="w-3 h-3" color="bg-purple-400" />
        </div>
        <div className="absolute bottom-40 left-32">
          <GlowingOrb size="w-2 h-2" color="bg-pink-400" />
        </div>
      </div>

      {/* Main footer content */}
      <div className="relative border-t border-gray-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
          >
            {/* Brand Section - Enhanced */}
            <motion.div  className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                  <span className="text-gray-300 text-sm font-medium">LET&apos;S CONNECT</span>
                </div>

                <motion.h3
                  className="text-4xl lg:text-5xl font-black leading-tight"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Naman
                  </span>
                  <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Kumar
                  </span>
                </motion.h3>

                <p className="text-gray-300 leading-relaxed text-lg max-w-md font-light">
                  Crafting <span className="text-blue-400 font-semibold">scalable backend systems</span> and
                  <span className="text-purple-400 font-semibold"> innovative blockchain solutions</span>.
                  Building the decentralized future.
                </p>
              </div>

              <motion.div
                className="flex items-center space-x-3 text-gray-300 group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl group-hover:bg-gray-700/50 transition-all duration-300">
                  <MapPin size={20} className="text-blue-400" />
                </div>
                <div>
                  <span className="font-semibold">Roorkee, Uttarakhand</span>
                  <div className="text-sm text-gray-400">Available for Remote Work</div>
                </div>
              </motion.div>

              {/* Enhanced Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <FloatingCard key={index} delay={index * 0.1}>
                      <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 text-center group hover:bg-gray-700/30 transition-all duration-300">
                        <div className="flex justify-center mb-2">
                          <Icon size={18} className={`bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                        </div>
                        <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                          {stat.number}
                        </div>
                        <div className="text-gray-400 text-xs font-medium">{stat.label}</div>
                      </div>
                    </FloatingCard>
                  )
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div  className="lg:col-span-3 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
                  <h4 className="text-xl font-bold text-white">Navigation</h4>
                </div>

                <ul className="space-y-4">
                  {quickLinks.map((link, index) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <motion.a
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-all duration-300 flex items-center space-x-3 group text-lg"
                        whileHover={{ x: 10 }}
                      >
                        <div className="w-2 h-2 bg-gray-600 rounded-full group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-300" />
                        <span className="font-medium">{link.name}</span>
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <motion.button
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <div className="flex items-center justify-center space-x-2 relative z-10">
                  <Download size={18} className="group-hover:animate-bounce" />
                  <span>Download Resume</span>
                </div>
              </motion.button>
            </motion.div>

            {/* Social Links & Back to Top */}
            <motion.div  className="lg:col-span-4 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-orange-500" />
                  <h4 className="text-xl font-bold text-white">Let&apos;s Connect</h4>
                </div>

                {/* Social icons grid */}
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative p-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl ${social.color} transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="flex flex-col items-center space-y-2">
                          <Icon size={24} className="relative z-10" />
                          <span className="text-sm font-medium">{social.name}</span>
                        </div>
                        <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom section */}
          <motion.div
            className="mt-16 pt-8 border-t border-gray-700/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
              <motion.div
                className="flex items-center space-x-3 text-gray-400"
                animate={{
                  y: [-2, 2, -2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span>© 2024 Naman Kumar.</span>
                <span className="hidden sm:inline">Built with</span>
                <Heart size={16} className="text-red-400 hidden sm:inline animate-pulse" />
                <span className="hidden sm:inline">Next.js & Tailwind CSS</span>
              </motion.div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3 text-sm">
                  <span className="px-4 py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-full text-gray-300 font-medium">
                    Open to Opportunities
                  </span>
                  <GlowingOrb size="w-3 h-3" color="bg-green-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute -top-6 left-1/4 p-3 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700/50 animate-bounce">
        <Code2 size={20} className="text-blue-400" />
      </div>

      <div className="absolute top-1/2 right-8 p-3 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700/50" style={{ animation: 'bounce 3s infinite 1s' }}>
        <ExternalLink size={20} className="text-purple-400" />
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0,-30px,0);
          }
          70% {
            transform: translate3d(0,-15px,0);
          }
          90% {
            transform: translate3d(0,-4px,0);
          }
        }
      `}</style>
    </footer>
  )
}