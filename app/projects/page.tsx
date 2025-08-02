'use client'

import { useState, useEffect, SetStateAction } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Filter, Code2, Database, Blocks, Zap, Globe, Sparkles, Star, ChevronRight, Eye } from 'lucide-react'
import Navigation from '@/components/Navigation'
import BackToTop from '@/components/BackToTop'

const projects = [
  {
    id: 1,
    title: 'Twittube',
    description: 'A hybrid platform combining Twitter-like social features with YouTube-style video content. Built with modern microservices architecture for scalability and performance.',
    category: 'Full Stack',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://twittube.demo.com',
    githubUrl: 'https://github.com/naman/twittube',
    featured: true,
    status: 'Live',
    gradient: 'from-blue-500 to-cyan-500',
    icon: Globe
  },
  {
    id: 2,
    title: 'SaaS Subscription Service',
    description: 'Enterprise-grade subscription management system with clean architecture, built for scalability and performance with advanced payment processing.',
    category: 'Backend',
    technologies: ['Go', 'PostgreSQL', 'Docker', 'AWS', 'Stripe', 'Redis'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://saas-demo.com',
    githubUrl: 'https://github.com/naman/saas-service',
    featured: true,
    status: 'Live',
    gradient: 'from-purple-500 to-pink-500',
    icon: Database
  },
  {
    id: 3,
    title: 'AI Podcast Generator',
    description: 'Automated podcast generation platform using Gemini API and Firebase for content creation and distribution with voice synthesis.',
    category: 'AI/ML',
    technologies: ['Python', 'Gemini API', 'Firebase', 'React', 'TensorFlow'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://ai-podcast.demo.com',
    githubUrl: 'https://github.com/naman/ai-podcast',
    featured: false,
    status: 'Beta',
    gradient: 'from-orange-500 to-red-500',
    icon: Sparkles
  },
  {
    id: 4,
    title: 'DeFi Trading Platform',
    description: 'Decentralized trading platform with advanced order matching and liquidity management features for seamless crypto trading.',
    category: 'Blockchain',
    technologies: ['Solidity', 'Web3.js', 'React', 'Node.js', 'Hardhat'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://defi-trader.com',
    githubUrl: 'https://github.com/naman/defi-platform',
    featured: true,
    status: 'Live',
    gradient: 'from-green-500 to-emerald-500',
    icon: Blocks
  },
  {
    id: 5,
    title: 'Real-time Analytics Dashboard',
    description: 'High-performance analytics dashboard processing millions of events per second with real-time visualizations and insights.',
    category: 'Backend',
    technologies: ['Go', 'InfluxDB', 'WebSocket', 'D3.js', 'Redis'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://analytics.demo.com',
    githubUrl: 'https://github.com/naman/analytics-dashboard',
    featured: false,
    status: 'Live',
    gradient: 'from-indigo-500 to-purple-500',
    icon: Zap
  },
  {
    id: 6,
    title: 'Smart Contract Auditor',
    description: 'Automated smart contract security analysis tool with comprehensive vulnerability detection and reporting system.',
    category: 'Blockchain',
    technologies: ['Rust', 'Solidity', 'WASM', 'React', 'Docker'],
    image: '/api/placeholder/400/250',
    liveUrl: 'https://contract-auditor.com',
    githubUrl: 'https://github.com/naman/contract-auditor',
    featured: false,
    status: 'Development',
    gradient: 'from-yellow-500 to-orange-500',
    icon: Code2
  }
]

const categories = [
  { name: 'All', icon: Globe, count: projects.length },
  { name: 'Backend', icon: Database, count: projects.filter(p => p.category === 'Backend').length },
  { name: 'Blockchain', icon: Blocks, count: projects.filter(p => p.category === 'Blockchain').length },
  { name: 'Full Stack', icon: Code2, count: projects.filter(p => p.category === 'Full Stack').length },
  { name: 'AI/ML', icon: Sparkles, count: projects.filter(p => p.category === 'AI/ML').length }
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02, y: -8 }}
    >
      {children}
    </motion.div>
  )
}

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    description: string;
    category: string;
    technologies: string[];
    image: string;
    liveUrl: string;
    githubUrl: string;
    featured: boolean;
    status: string;
    gradient: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
  };
  index: number;
  isFeatured?: boolean;
}

const ProjectCard = ({ project, index, isFeatured = false }: ProjectCardProps) => {
  const Icon = project.icon

  return (
    <FloatingCard delay={index * 0.1} className={isFeatured ? 'lg:col-span-1' : ''}>
      <div className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl overflow-hidden hover:bg-gray-700/30 transition-all duration-500">

        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-20">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border ${project.status === 'Live' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
              project.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                'bg-blue-500/20 text-blue-400 border-blue-500/30'
            }`}>
            {project.status}
          </div>
        </div>

        {/* Project Image/Icon */}
        <div className="relative overflow-hidden">
          <div className={`w-full ${isFeatured ? 'h-56' : 'h-48'} bg-gradient-to-br ${project.gradient} opacity-20 flex items-center justify-center relative`}>
            <div className="absolute inset-0 bg-black/20" />
            <Icon size={isFeatured ? 64 : 48} className="text-white relative z-10" />

            {/* Floating particles */}
            <div className="absolute top-4 left-4">
              <GlowingOrb size="w-2 h-2" color="bg-white" />
            </div>
            <div className="absolute bottom-6 right-6">
              <GlowingOrb size="w-3 h-3" color="bg-white" />
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center space-x-4">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 rounded-2xl hover:bg-gray-700/80 transition-all duration-300 group/btn"
            >
              <Eye size={20} className="group-hover/btn:text-blue-400 transition-colors duration-300" />
            </motion.a>
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 rounded-2xl hover:bg-gray-700/80 transition-all duration-300 group/btn"
            >
              <Github size={20} className="group-hover/btn:text-purple-400 transition-colors duration-300" />
            </motion.a>
          </div>
        </div>

        {/* Project Content */}
        <div className={`p-6 ${isFeatured ? 'lg:p-8' : ''} space-y-4`}>
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <h3 className={`font-bold group-hover:text-white transition-colors duration-300 ${isFeatured ? 'text-2xl' : 'text-xl'}`}>
                {project.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-20 text-transparent bg-clip-text font-semibold text-sm rounded-lg border border-gray-600/30`}>
                  {project.category}
                </span>
                {project.featured && (
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-400 font-medium">Featured</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className={`text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 ${isFeatured ? 'text-base' : 'text-sm'}`}>
            {project.description}
          </p>

          {/* Technologies */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, isFeatured ? 6 : 4).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-gray-800/50 border border-gray-600/30 text-gray-300 text-xs rounded-lg hover:bg-gray-700/50 transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > (isFeatured ? 6 : 4) && (
                <span className="px-3 py-1 bg-gray-800/50 border border-gray-600/30 text-gray-400 text-xs rounded-lg">
                  +{project.technologies.length - (isFeatured ? 6 : 4)} more
                </span>
              )}
            </div>

            {/* Action button */}
            <motion.button
              whileHover={{ x: 5 }}
              className="flex items-center space-x-2 text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300 group/action"
            >
              <span>View Details</span>
              <ChevronRight size={16} className="group-hover/action:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </div>
      </div>
    </FloatingCard>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e : MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleCategoryChange = (category: SetStateAction<string>) => {
    setActiveCategory(category)
    if (category === 'All') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter(project => project.category === category))
    }
  }

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <main className="min-h-screen text-white overflow-hidden ">
      <Navigation />

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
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

      {/* Mouse follower */}
      <div
        className="fixed w-6 h-6 pointer-events-none z-50 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)'
        }}
      />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                <span className="text-gray-300 text-sm font-medium">MY WORK</span>
                <div className="w-12 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
              </div>

              <h1 className="text-5xl flex gap-2 sm:text-6xl justify-center lg:text-7xl font-black leading-tight">
                <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                  Featured
                </span>
                <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Projects
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light">
                A showcase of <span className="text-blue-400 font-semibold">innovative solutions</span> I&apos;ve built,
                from <span className="text-purple-400 font-semibold">scalable backend systems</span> to
                <span className="text-pink-400 font-semibold"> cutting-edge blockchain applications</span>.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto">
              {[
                { number: `${projects.length}+`, label: 'Projects Built', color: 'from-blue-400 to-cyan-500' },
                { number: `${featuredProjects.length}`, label: 'Featured Work', color: 'from-purple-400 to-pink-500' },
                { number: '15+', label: 'Technologies', color: 'from-orange-400 to-red-500' }
              ].map((stat, index) => (
                <FloatingCard key={index} delay={index * 0.1}>
                  <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:bg-gray-700/30 transition-all duration-300">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm font-medium mt-1">{stat.label}</div>
                  </div>
                </FloatingCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium">SPOTLIGHT</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Featured </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Work</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl">Highlighting my most impactful and innovative projects</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-20">
            {featuredProjects.slice(0, 4).map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} isFeatured={true} />
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">All </span>
                  <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
                </h2>
                <p className="text-gray-400">Explore my complete portfolio</p>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Filter size={18} />
                <span className="font-medium">Filter by category</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <motion.button
                    key={category.name}
                    onClick={() => handleCategoryChange(category.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-2xl transition-all duration-300 font-medium ${activeCategory === category.name
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-gray-300 hover:bg-gray-700/50 hover:border-gray-600/50'
                      }`}
                  >
                    <Icon size={16} />
                    <span>{category.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${activeCategory === category.name ? 'bg-white/20' : 'bg-gray-700/50'
                      }`}>
                      {category.count}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} isFeatured={false} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No projects message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gray-800/50 rounded-2xl flex items-center justify-center">
                  <Filter size={32} className="text-gray-500" />
                </div>
                <p className="text-gray-400 text-lg">No projects found in this category.</p>
                <button
                  onClick={() => handleCategoryChange('All')}
                  className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
                >
                  View all projects
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <BackToTop />
    </main>
  )
}