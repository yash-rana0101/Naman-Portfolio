'use client'

import React, { useState, useEffect } from 'react'
import { Database, Blocks, Server, Globe, Award, Users, BookOpen, Star, Zap, Target, TrendingUp, Heart, Coffee } from 'lucide-react'

const skills = [
  { name: 'Go', level: 90, category: 'Backend', color: 'from-blue-500 to-cyan-500' },
  { name: 'Rust', level: 85, category: 'Systems', color: 'from-orange-500 to-red-500' },
  { name: 'Node.js', level: 88, category: 'Backend', color: 'from-green-500 to-emerald-500' },
  { name: 'PostgreSQL', level: 85, category: 'Database', color: 'from-indigo-500 to-purple-500' },
  { name: 'Solidity', level: 80, category: 'Blockchain', color: 'from-purple-500 to-pink-500' },
  { name: 'Docker', level: 82, category: 'DevOps', color: 'from-blue-500 to-indigo-500' },
  { name: 'AWS', level: 75, category: 'Cloud', color: 'from-yellow-500 to-orange-500' },
  { name: 'Redis', level: 80, category: 'Database', color: 'from-red-500 to-pink-500' },
]

const achievements = [
  {
    icon: Award,
    title: 'Lead Backend Developer',
    description: 'At Chainshift - Led development of DeFi trading platform handling $10M+ volume',
    year: '2023',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    title: 'Team Leadership',
    description: 'Managed cross-functional teams and mentored 15+ junior developers',
    year: '2022',
    color: 'from-blue-500 to-purple-500'
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Multiple certifications in blockchain and cloud technologies',
    year: '2024',
    color: 'from-green-500 to-teal-500'
  },
]

const expertise = [
  {
    icon: Server,
    title: 'Backend Architecture',
    description: 'Designing scalable microservices and distributed systems with clean architecture patterns that handle millions of requests.',
    technologies: ['Go', 'Rust', 'Node.js', 'Python'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Blocks,
    title: 'Blockchain Development',
    description: 'Building DeFi protocols, smart contracts, and decentralized applications on various chains with security-first approach.',
    technologies: ['Solidity', 'Web3', 'Ethereum', 'Polygon'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Optimizing database performance and designing efficient data models for high-traffic applications with complex queries.',
    technologies: ['PostgreSQL', 'Redis', 'MongoDB', 'InfluxDB'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Globe,
    title: 'Cloud & DevOps',
    description: 'Deploying and maintaining production systems with modern DevOps practices, ensuring 99.9% uptime.',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    color: 'from-orange-500 to-red-500'
  },
]

const AnimatedCounter = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!isVisible) return

    let startTime: number | null = null
    const animate = (currentTime: number | null) => {
      if (currentTime === null) return
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * target))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, target, duration])

  return (
    <div
      className="text-center"
      onMouseEnter={() => setIsVisible(true)}
    >
      <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        {count}%
      </div>
    </div>
  )
}

const FloatingCard = ({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  return (
    <div
      className={`transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

const GlowingOrb = ({ size = 'w-4 h-4', color = 'bg-blue-500', className = '' }) => {
  return (
    <div className={`${size} ${color} rounded-full ${className} animate-pulse relative`}>
      <div className={`${size} ${color} rounded-full animate-ping absolute opacity-75`} />
    </div>
  )
}

export default function ModernAboutPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [activeSkill, setActiveSkill] = useState<string | null>(null)

  useEffect(() => {
    const handleMouseMove = (e : MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="min-h-screen text-white overflow-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-pink-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />

        {/* Floating particles */}
        <div className="absolute top-20 left-20">
          <GlowingOrb size="w-2 h-2" color="bg-blue-400" />
        </div>
        <div className="absolute top-1/3 right-32">
          <GlowingOrb size="w-3 h-3" color="bg-purple-400" />
        </div>
        <div className="absolute bottom-1/3 left-1/4">
          <GlowingOrb size="w-2 h-2" color="bg-pink-400" />
        </div>
      </div>

      {/* Mouse follower */}
      <div
        className="fixed w-8 h-8 pointer-events-none z-50 transition-all duration-300 ease-out rounded-full"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
        }}
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium uppercase tracking-wider">About Me</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Crafting Digital
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Excellence
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light">
              I&apos;m a passionate <span className="text-blue-400 font-semibold">Backend & Blockchain Developer</span> with over
              <span className="text-purple-400 font-semibold"> 3 years of experience</span> building scalable systems and
              innovative decentralized applications that power the future.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-16">
            {[
              { number: '50+', label: 'Projects Completed', icon: Target },
              { number: '3+', label: 'Years Experience', icon: TrendingUp },
              { number: '15+', label: 'Team Members Led', icon: Users },
              { number: '99.9%', label: 'Uptime Achieved', icon: Zap }
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <FloatingCard key={index} delay={index * 0.1}>
                  <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-6 lg:p-8 text-center group hover:bg-gray-700/30 transition-all duration-500">
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>
                    <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm lg:text-base font-medium">{stat.label}</div>
                  </div>
                </FloatingCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <FloatingCard>
            <div className="bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 lg:p-16 relative overflow-hidden shadow-2xl">

              {/* Card Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

              <div className="relative z-10">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center space-x-2 mb-6">
                    <Heart size={24} className="text-red-400" />
                    <h2 className="text-3xl lg:text-4xl font-bold">My Journey</h2>
                    <Coffee size={24} className="text-yellow-400" />
                  </div>
                </div>

                <div className="space-y-8 text-gray-300 leading-relaxed text-lg lg:text-xl">
                  <div className="relative pl-8 border-l-2 border-blue-500/50">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full" />
                    <p className="font-light">
                      My journey into technology began during my computer science studies, where I discovered
                      my passion for building <span className="text-blue-400 font-semibold">robust backend systems</span>.
                      What started as curiosity about how large-scale applications handle millions of users quickly
                      evolved into expertise in distributed systems and clean architecture.
                    </p>
                  </div>

                  <div className="relative pl-8 border-l-2 border-purple-500/50">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-500 rounded-full" />
                    <p className="font-light">
                      The emergence of <span className="text-purple-400 font-semibold">blockchain technology</span> captivated me,
                      leading to deep dives into smart contract development and DeFi protocols. I&apos;ve had the privilege of working
                      on projects that handle significant transaction volumes and have learned the importance of security,
                      scalability, and user experience in decentralized systems.
                    </p>
                  </div>

                  <div className="relative pl-8 border-l-2 border-pink-500/50">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-pink-500 rounded-full" />
                    <p className="font-light">
                      Today, I focus on <span className="text-pink-400 font-semibold">bridging traditional backend development</span> with
                      cutting-edge blockchain technologies, creating solutions that are not just functional but
                      truly innovative and forward-thinking. Every line of code I write aims to push the boundaries of what&apos;s possible.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FloatingCard>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium uppercase tracking-wider">Technical Skills</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">My </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Arsenal</span>
            </h2>
            <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto">
              Technologies I wield to build extraordinary digital experiences
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
            {skills.map((skill, index) => (
              <FloatingCard key={skill.name} delay={index * 0.1}>
                <div
                  className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-6 lg:p-8 text-center hover:bg-gray-700/30 transition-all duration-500 cursor-pointer"
                  onMouseEnter={() => setActiveSkill(skill.name)}
                  onMouseLeave={() => setActiveSkill(null)}
                >

                  {/* Card glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />

                  <div className="relative z-10">
                    <div className="mb-4">
                      <div className="text-xs lg:text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">
                        {skill.category}
                      </div>
                      <div className="text-lg lg:text-xl font-bold group-hover:text-white transition-colors duration-300">
                        {skill.name}
                      </div>
                    </div>

                    {/* Enhanced Progress Circle */}
                    <div className="relative w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="none"
                          className="text-gray-700"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          stroke="url(#gradient)"
                          strokeWidth="6"
                          fill="none"
                          strokeLinecap="round"
                          className="transition-all duration-1000 ease-out"
                          strokeDasharray={`${activeSkill === skill.name ? (skill.level / 100) * 283 : 0} 283`}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3B82F6" />
                            <stop offset="50%" stopColor="#8B5CF6" />
                            <stop offset="100%" stopColor="#EC4899" />
                          </linearGradient>
                        </defs>
                      </svg>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-sm lg:text-base font-bold text-white">
                            {activeSkill === skill.name ? (
                              <AnimatedCounter target={skill.level} />
                            ) : (
                              <span className="text-gray-400">{skill.level}%</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Skill level bar */}
                    <div className="w-full bg-gray-700 rounded-full h-1">
                      <div
                        className={`bg-gradient-to-r ${skill.color} h-1 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: activeSkill === skill.name ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium uppercase tracking-wider">Expertise</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Core </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Specializations</span>
            </h2>
            <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto">
              Deep knowledge and hands-on experience in cutting-edge technologies
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {expertise.map((area, index) => {
              const Icon = area.icon
              return (
                <FloatingCard key={area.title} delay={index * 0.2}>
                  <div className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 lg:p-10 hover:bg-gray-700/30 transition-all duration-500 overflow-hidden">

                    {/* Card glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    <div className="relative z-10">
                      <div className="flex items-start space-x-6 mb-6">
                        <div className={`p-4 bg-gradient-to-br ${area.color} rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon size={32} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl lg:text-3xl font-bold mb-3 group-hover:text-white transition-colors duration-300">
                            {area.title}
                          </h3>
                          <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed text-lg">
                            {area.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {area.technologies.map((tech, techIndex) => (
                          <span
                            key={tech}
                            className={`px-4 py-2 bg-gray-700/50 backdrop-blur-sm border border-gray-600/50 text-gray-300 text-sm lg:text-base rounded-xl font-medium transition-all duration-300 hover:bg-gradient-to-r ${area.color} hover:text-white hover:border-transparent hover:scale-105`}
                            style={{ animationDelay: `${techIndex * 100}ms` }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6">
                        <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${area.color} rounded-full transition-all duration-1000 delay-300`} />
                      </div>
                    </div>
                  </div>
                </FloatingCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium uppercase tracking-wider">Achievements</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Key </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Milestones</span>
            </h2>
            <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto">
              Significant accomplishments that shaped my professional journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <FloatingCard key={achievement.title} delay={index * 0.2}>
                  <div className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 lg:p-10 text-center hover:bg-gray-700/30 transition-all duration-500 overflow-hidden">

                    {/* Card glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    <div className="relative z-10">
                      <div className="relative mb-8">
                        <div className={`w-24 h-24 lg:w-28 lg:h-28 mx-auto bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon size={40} className="text-white" />
                        </div>

                        {/* Year badge */}
                        <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          {achievement.year.slice(-2)}
                        </div>

                        {/* Floating stars */}
                        <div className="absolute -top-4 -left-4">
                          <Star size={16} className="text-yellow-400 animate-pulse" />
                        </div>
                      </div>

                      <h3 className="text-xl lg:text-2xl font-bold mb-4 group-hover:text-white transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                        {achievement.description}
                      </p>

                      <div className="mt-6">
                        <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${achievement.color} rounded-full transition-all duration-1000 delay-300 mx-auto`} />
                      </div>
                    </div>
                  </div>
                </FloatingCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <FloatingCard>
            <div className="bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 lg:p-16 relative overflow-hidden">

              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5" />
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

              <div className="relative z-10">
                <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    Ready to Build Something Amazing?
                  </span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Let&apos;s collaborate and bring your innovative ideas to life with cutting-edge technology
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    <div className="flex items-center justify-center space-x-2 relative z-10">
                      <Zap size={20} className="group-hover:animate-pulse" />
                      <span>Start a Project</span>
                    </div>
                  </button>

                  <button className="group relative overflow-hidden border-2 border-gray-600 hover:border-blue-500 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 bg-gray-900/50 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="flex items-center justify-center space-x-2 relative z-10">
                      <BookOpen size={20} />
                      <span>View Resume</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </FloatingCard>
        </div>
      </section>

      {/* Enhanced CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #3B82F6, #8B5CF6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #2563EB, #7C3AED);
        }
        
        /* Mobile optimizations */
        @media (max-width: 640px) {
          .backdrop-blur-xl {
            backdrop-filter: blur(20px);
          }
          
          .backdrop-blur-sm {
            backdrop-filter: blur(10px);
          }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  )
}