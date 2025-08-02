'use client'

import React, { useState } from 'react'
import { MapPin, Calendar, ExternalLink, Users, Award, TrendingUp, ChevronRight, Download, Mail, Building, Clock } from 'lucide-react'

const experiences = [
  {
    id: 1,
    title: 'Lead Backend Developer',
    company: 'Chainshift',
    location: 'Remote',
    duration: '2023 - Present',
    period: '1+ year',
    type: 'Full-time',
    description: 'Leading the development of a comprehensive DeFi trading platform, managing a team of 5 developers and architecting scalable microservices.',
    achievements: [
      'Architected microservices handling 10M+ daily transactions',
      'Reduced API response time by 60% through optimization',
      'Led migration to cloud-native architecture',
      'Mentored 3 junior developers'
    ],
    technologies: ['Go', 'PostgreSQL', 'Kubernetes', 'AWS', 'Solidity'],
    current: true
  },
  {
    id: 2,
    title: 'Blockchain Developer Intern',
    company: 'Chainshift',
    location: 'Remote',
    duration: '2022 - 2023',
    period: '1 year',
    type: 'Internship',
    description: 'Developed smart contracts and DeFi protocols, contributing to core trading infrastructure and liquidity management systems.',
    achievements: [
      'Built automated market maker (AMM) smart contracts',
      'Implemented gas-optimized trading algorithms',
      'Created comprehensive test suites with 95% coverage',
      'Contributed to $2M+ TVL platform'
    ],
    technologies: ['Solidity', 'Web3.js', 'Hardhat', 'JavaScript', 'React'],
    current: false
  },
  {
    id: 3,
    title: 'Penetration Tester',
    company: 'TheCyberHost',
    location: 'Remote',
    duration: '2022',
    period: '6 months',
    type: 'Contract',
    description: 'Conducted security assessments and vulnerability testing for web applications and smart contracts.',
    achievements: [
      'Identified and reported 50+ security vulnerabilities',
      'Performed smart contract audits for 10+ projects',
      'Developed automated security testing tools',
      'Created security best practices documentation'
    ],
    technologies: ['Python', 'Burp Suite', 'Solidity', 'OWASP', 'Linux'],
    current: false
  }
]

const leadership = [
  {
    title: 'Technical Team Lead',
    organization: 'University Blockchain Club',
    duration: '2021 - 2022',
    description: 'Led a team of 15 students in organizing blockchain workshops and hackathons.',
    impact: 'Organized 5 workshops with 200+ participants'
  },
  {
    title: 'Open Source Contributor',
    organization: 'Various Projects',
    duration: '2020 - Present',
    description: 'Active contributor to blockchain and backend development projects.',
    impact: '100+ contributions across 20+ repositories'
  }
]

const certifications = [
  {
    name: 'AWS Solutions Architect',
    issuer: 'Amazon Web Services',
    year: '2023',
    credentialId: 'AWS-SA-2023-NK'
  },
  {
    name: 'Certified Ethereum Developer',
    issuer: 'Ethereum Foundation',
    year: '2022',
    credentialId: 'ETH-DEV-2022-NK'
  },
  {
    name: 'Go Programming Expert',
    issuer: 'Google',
    year: '2023',
    credentialId: 'GO-EXP-2023-NK'
  }
]

const SimpleCard = ({ children, className = '', hover = true }: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) => {
  return (
    <div className={`
      bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl
      ${hover ? 'hover:bg-white/8 hover:border-white/20 transition-all duration-300' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

const Badge = ({ children, variant = 'default' }: {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'primary'
}) => {
  const variants = {
    default: 'bg-white/10 text-white/70 border-white/20',
    success: 'bg-green-500/10 text-green-400 border-green-500/20',
    primary: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  )
}

export default function SimpleExperience() {
  const [selectedExp, setSelectedExp] = useState(experiences[0])

  return (
    <main className="min-h-screen text-white">

      {/* Minimal Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="px-6 py-12 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight">
            <span className="text-white/90">My Professional </span>
            <span className="font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            A timeline of growth, innovation, and impactful contributions across innovative companies and meaningful projects.
          </p>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-light text-white/90 mb-2">Professional Experience</h2>
            <p className="text-white/60">Building scalable solutions across different organizations</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Timeline Sidebar */}
            <div className="space-y-4">
              {experiences.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setSelectedExp(exp)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${selectedExp.id === exp.id
                      ? 'bg-white/10 border-blue-500/50 shadow-lg shadow-blue-500/10'
                      : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
                    }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">{exp.title}</h3>
                      {exp.current && (
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      )}
                    </div>
                    <p className="text-sm text-blue-400 font-medium">{exp.company}</p>
                    <div className="flex items-center space-x-3 text-xs text-white/60">
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Experience Details */}
            <div className="lg:col-span-2">
              <SimpleCard className="p-8">
                <div className="space-y-8">

                  {/* Header */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-2">{selectedExp.title}</h2>
                        <div className="flex items-center space-x-4 text-white/70">
                          <div className="flex items-center space-x-2">
                            <Building size={16} />
                            <span className="font-medium text-blue-400">{selectedExp.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin size={16} />
                            <span>{selectedExp.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end space-y-2">
                        <Badge variant={selectedExp.current ? 'success' : 'default'}>
                          {selectedExp.current ? 'Current Role' : selectedExp.type}
                        </Badge>
                        <div className="text-sm text-white/60">{selectedExp.duration}</div>
                      </div>
                    </div>

                    <p className="text-white/70 leading-relaxed">
                      {selectedExp.description}
                    </p>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <TrendingUp size={20} className="mr-2 text-blue-400" />
                      Key Achievements
                    </h3>
                    <div className="grid gap-3">
                      {selectedExp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-white/80 text-sm leading-relaxed">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Technologies & Tools</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExp.technologies.map((tech) => (
                        <Badge key={tech} variant="primary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </SimpleCard>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Community */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-light text-white/90 mb-2">Leadership & Community</h2>
            <p className="text-white/60">Contributing to the tech community and leading initiatives</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {leadership.map((role, index) => (
              <SimpleCard key={index} className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg">
                      <Users size={24} className="text-blue-400" />
                    </div>
                    <Badge>{role.duration}</Badge>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                    <p className="text-blue-400 font-medium">{role.organization}</p>
                    <p className="text-white/70 text-sm leading-relaxed">{role.description}</p>
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-purple-400 text-sm font-medium">{role.impact}</p>
                    </div>
                  </div>
                </div>
              </SimpleCard>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-light text-white/90 mb-2">Certifications</h2>
            <p className="text-white/60">Professional credentials and certifications</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <SimpleCard key={index} className="p-6 text-center group">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award size={28} className="text-blue-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-white">{cert.name}</h3>
                    <p className="text-blue-400 font-medium text-sm">{cert.issuer}</p>
                    <p className="text-white/60 text-sm">{cert.year}</p>
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-xs text-white/50 font-mono">{cert.credentialId}</p>
                    </div>
                  </div>
                </div>
              </SimpleCard>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <SimpleCard className="p-8 lg:p-12 text-center">
            <div className="space-y-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                <ExternalLink size={32} className="text-blue-400" />
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-light">
                  <span className="text-white/90">Let&apos;s </span>
                  <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    Collaborate
                  </span>
                </h2>
                <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
                  I&apos;m always interested in discussing new opportunities, innovative projects,
                  and ways to contribute to meaningful technology solutions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button className="group flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
                  <Download size={20} />
                  <span>View Resume</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="group flex items-center space-x-2 px-8 py-4 border border-white/20 rounded-lg font-medium hover:bg-white/5 transition-all duration-300">
                  <Mail size={20} />
                  <span>Get In Touch</span>
                </button>
              </div>
            </div>
          </SimpleCard>
        </div>
      </section>
    </main>
  )
}