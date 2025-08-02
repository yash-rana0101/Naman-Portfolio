'use client'

import React, { useState, useEffect } from 'react'
import { Download, Github, ExternalLink, Code2, Database, Blocks, Mail, MapPin, Calendar, Star, Zap, Globe } from 'lucide-react'
import BackToTop from '@/components/BackToTop'

const skills = [
  { name: 'Backend Development', icon: Database, desc: 'Go, Rust, Node.js', color: 'from-blue-500 to-cyan-500' },
  { name: 'Blockchain', icon: Blocks, desc: 'Smart Contracts, DeFi', color: 'from-purple-500 to-pink-500' },
  { name: 'System Design', icon: Code2, desc: 'Scalable Architecture', color: 'from-orange-500 to-red-500' },
]

const TypingEffect = ({ texts }: { texts: string[] }) => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentIndex]
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1))
      } else {
        setCurrentText(current.substring(0, currentText.length + 1))
      }

      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 1000)
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false)
        setCurrentIndex((currentIndex + 1) % texts.length)
      }
    }, isDeleting ? 50 : 150)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentIndex, texts])

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

const FloatingCard = ({ children, className = '', delay = 0 }: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number 
}) => {
  return (
    <div 
      className={`transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

const GlowingOrb = ({ size = 'w-4 h-4', color = 'bg-blue-500', className = '' }) => {
  return (
    <div className={`${size} ${color} rounded-full ${className} animate-pulse`}>
      <div className={`${size} ${color} rounded-full animate-ping absolute`} />
    </div>
  )
}

export default function ModernPortfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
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
      <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Column - Enhanced Text Content */}
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-4 lg:space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                  <p className="text-gray-300 text-sm sm:text-base lg:text-lg font-medium">Welcome to my universe</p>
                </div>
                
                <h1 className="text-4xl flex gap-2 sm:text-5xl lg:text-7xl xl:text-8xl font-black leading-tight">
                  <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Naman
                  </span>
                  <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Kumar
                  </span>
                </h1>
                
                <div className="text-xl sm:text-2xl lg:text-4xl font-bold h-12 sm:h-16 lg:h-20">
                  <TypingEffect
                    texts={[
                      'Backend Developer',
                      'Blockchain Engineer', 
                      'System Architect',
                      'DeFi Specialist'
                    ]}
                  />
                </div>
              </div>

              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl font-light">
                Crafting <span className="text-blue-400 font-semibold">scalable backend systems</span> and 
                <span className="text-purple-400 font-semibold"> innovative blockchain solutions</span>. 
                Building the decentralized future, one line of code at a time.
              </p>

              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6">
                <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <div className="flex items-center justify-center space-x-2 relative z-10">
                    <Download size={20} className="group-hover:animate-bounce" />
                    <span>Download Resume</span>
                  </div>
                </button>
                
                <button className="group relative overflow-hidden border-2 border-gray-600 hover:border-blue-500 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 bg-gray-900/50 backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex items-center justify-center space-x-2 relative z-10">
                    <Mail size={20} />
                    <span>Contact Me</span>
                  </div>
                </button>
              </div>

              {/* Redesigned Stats */}
              <div className="grid grid-cols-3 gap-4 lg:gap-8">
                {[
                  { number: '3+', label: 'Years Experience', icon: Calendar },
                  { number: '15+', label: 'Projects Built', icon: Star },
                  { number: '5+', label: 'Technologies', icon: Zap }
                ].map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <FloatingCard key={index} delay={index * 0.1}>
                      <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 lg:p-6 text-center group hover:bg-gray-700/30 transition-all duration-300">
                        <div className="flex justify-center mb-2">
                          <Icon size={20} className="text-blue-400 group-hover:text-purple-400 transition-colors duration-300" />
                        </div>
                        <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                          {stat.number}
                        </div>
                        <div className="text-gray-400 text-xs lg:text-sm font-medium">{stat.label}</div>
                      </div>
                    </FloatingCard>
                  )
                })}
              </div>
            </div>

            {/* Right Column - Redesigned 3D Card */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-lg">
                
                {/* Main Profile Card */}
                <FloatingCard className="relative">
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-2xl">
                    
                    {/* Card Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
                    
                    <div className="relative z-10 text-center space-y-6">
                      {/* Enhanced Profile Image */}
                      <div className="relative inline-block">
                        <div className="w-32 h-32 lg:w-40 lg:h-40 mx-auto bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-4xl lg:text-5xl font-black text-white shadow-2xl">
                          NK
                        </div>
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-gray-800 animate-pulse" />
                        <div className="absolute -bottom-2 -left-2">
                          <GlowingOrb size="w-4 h-4" color="bg-blue-400" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-2xl lg:text-3xl font-bold">Naman Kumar</h3>
                        <p className="text-gray-300 font-medium">Full-Stack Blockchain Developer</p>
                        <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
                          <MapPin size={16} />
                          <span>Available for Remote Work</span>
                        </div>
                      </div>

                      {/* Social Links */}
                      <div className="flex justify-center space-x-4 pt-4">
                        {[
                          { icon: Github, href: 'https://github.com', color: 'hover:bg-gray-700' },
                          { icon: ExternalLink, href: 'https://linkedin.com', color: 'hover:bg-blue-600' },
                          { icon: Globe, href: 'https://portfolio.com', color: 'hover:bg-purple-600' }
                        ].map((social, index) => {
                          const Icon = social.icon
                          return (
                            <a
                              key={index}
                              href={social.href}
                              className={`p-3 bg-gray-800/50 rounded-xl ${social.color} transition-all duration-300 transform hover:scale-110 hover:shadow-lg border border-gray-700/50`}
                            >
                              <Icon size={20} />
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </FloatingCard>

                {/* Floating Tech Icons */}
                <div className="absolute -top-6 -right-6 p-4 bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 animate-bounce">
                  <Code2 size={24} className="text-blue-400" />
                </div>

                <div className="absolute -bottom-6 -left-6 p-4 bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-700/50" style={{ animation: 'bounce 3s infinite 1s' }}>
                  <Database size={24} className="text-purple-400" />
                </div>

                <div className="absolute top-1/2 -right-8 p-3 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700/50" style={{ animation: 'bounce 2s infinite 0.5s' }}>
                  <Blocks size={20} className="text-pink-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section */}
      <section className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="text-gray-400 font-medium">EXPERTISE</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">What I </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Create</span>
            </h2>
            <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
              Specialized in building robust, scalable solutions that push the boundaries of modern technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <FloatingCard key={skill.name} delay={index * 0.2}>
                  <div className="group relative overflow-hidden bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 hover:bg-gray-700/30 transition-all duration-500 transform hover:scale-105">
                    
                    {/* Card glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    <div className="text-center space-y-6 relative z-10">
                      <div className="relative inline-block">
                        <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${skill.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon size={36} className="text-white" />
                        </div>
                        <div className="absolute -top-1 -right-1">
                          <GlowingOrb size="w-3 h-3" color="bg-white" />
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-xl lg:text-2xl font-bold group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </h3>
                        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 font-medium">
                          {skill.desc}
                        </p>
                      </div>
                      
                      <div className="pt-4">
                        <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-500`} />
                      </div>
                    </div>
                  </div>
                </FloatingCard>
              )
            })}
          </div>
        </div>
      </section>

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

      <BackToTop />
    </main>
  )
}