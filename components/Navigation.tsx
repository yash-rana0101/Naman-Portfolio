'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Home, User, FolderOpen, Briefcase, Mail, Zap } from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/about', label: 'About', icon: User },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/experience', label: 'Experience', icon: Briefcase },
  { href: '/contact', label: 'Contact', icon: Mail },
]

const cn = (...classes: string[]) => classes.filter(Boolean).join(' ')

export default function ModernNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('/')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    const handleMouseMove = (e : MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Set active tab based on current pathname
    const currentPath = window.location.pathname
    setActiveTab(currentPath)

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [activeTab])

  const handleNavClick = (href: string) => {
    setActiveTab(href)
    // Navigate to the page
    window.location.href = href
  }

  return (
    <>
      {/* Main Navigation */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out',
          scrolled
            ? 'backdrop-blur-xl bg-gray-900/80 border-b border-white/10 shadow-2xl shadow-black/20'
            : 'backdrop-blur-sm bg-gray-900/20'
        )}
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 hover:opacity-100 transition-opacity duration-700" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">

            {/* Enhanced Logo */}
            <Link
              href="/"
              className="group flex items-center space-x-3 cursor-pointer"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('/')
              }}
            >
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center font-black text-white text-lg lg:text-xl shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300 group-hover:scale-110">
                  NK
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900 animate-pulse" />
              </div>

              <div className="hidden sm:block">
                <div className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-300">
                  Naman Kumar
                </div>
                <div className="text-xs lg:text-sm text-gray-400 font-medium">
                  Blockchain Developer
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className={cn(
                      'group relative flex items-center space-x-2 px-4 py-2.5 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden',
                      isActive
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30 shadow-lg shadow-blue-500/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20'
                    )}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />
                    )}

                    <Icon size={18} className={cn(
                      'transition-all duration-300 relative z-10',
                      isActive ? 'text-blue-400' : 'group-hover:text-blue-400'
                    )} />
                    <span className="font-medium relative z-10">{item.label}</span>

                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  </a>
                )
              })}

              {/* CTA Button */}
              <div className="ml-4 pl-4 border-l border-gray-700">
                <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-2.5 rounded-2xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <div className="flex items-center space-x-2 relative z-10">
                    <Zap size={16} className="group-hover:animate-pulse" />
                    <span>Hire Me</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Mobile/Tablet Navigation Toggle */}
            <div className="flex items-center space-x-4 lg:hidden">
              {/* Mobile CTA */}
              <button className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-xl text-white font-medium text-sm">
                <Zap size={14} />
                <span>Hire</span>
              </button>

              {/* Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  'relative p-3 rounded-2xl backdrop-blur-sm border transition-all duration-300',
                  isOpen
                    ? 'bg-red-500/20 border-red-500/30 text-red-400'
                    : 'bg-gray-800/50 border-gray-700/50 text-gray-300 hover:text-white hover:bg-gray-700/50'
                )}
              >
                <div className="relative w-6 h-6">
                  <div className={cn(
                    'absolute inset-0 transition-all duration-300',
                    isOpen ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'
                  )}>
                    <Menu size={24} />
                  </div>
                  <div className={cn(
                    'absolute inset-0 transition-all duration-300',
                    isOpen ? 'rotate-0 opacity-100' : 'rotate-180 opacity-0'
                  )}>
                    <X size={24} />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Menu */}
        <div className={cn(
          'lg:hidden overflow-hidden transition-all duration-500 ease-out',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}>
          <div className="backdrop-blur-xl bg-gray-900/95 border-t border-white/10 shadow-2xl">
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon
                const isActive = activeTab === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className={cn(
                      'group flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-300 cursor-pointer relative overflow-hidden',
                      isActive
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30 shadow-lg'
                        : 'text-gray-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20'
                    )}
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: isOpen ? 'slideInFromRight 0.5s ease-out forwards' : 'none'
                    }}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r" />
                    )}

                    <div className={cn(
                      'p-2 rounded-xl transition-all duration-300',
                      isActive
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-gray-800/50 text-gray-400 group-hover:bg-blue-500/10 group-hover:text-blue-400'
                    )}>
                      <Icon size={20} />
                    </div>

                    <div className="flex-1">
                      <span className="font-semibold text-lg">{item.label}</span>
                      <div className="text-sm text-gray-500 font-medium">
                        {item.label === 'Home' && 'Welcome page'}
                        {item.label === 'About' && 'My story'}
                        {item.label === 'Projects' && 'My work'}
                        {item.label === 'Experience' && 'Career path'}
                        {item.label === 'Contact' && 'Get in touch'}
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <div className={cn(
                      'w-2 h-2 rounded-full transition-all duration-300',
                      isActive ? 'bg-blue-400' : 'bg-gray-600 group-hover:bg-blue-400'
                    )} />

                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  </a>
                )
              })}

              {/* Mobile CTA Section */}
              <div className="pt-4 mt-4 border-t border-gray-700/50">
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-4 rounded-2xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-blue-500/25 flex items-center justify-center space-x-2">
                  <Zap size={20} />
                  <span>Let&apos;s Work Together</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 lg:h-20" />

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @media (max-width: 640px) {
          .backdrop-blur-xl {
            backdrop-filter: blur(20px);
          }
        }
      `}</style>
    </>
  )
}