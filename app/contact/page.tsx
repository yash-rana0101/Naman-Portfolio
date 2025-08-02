'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle, Clock, CheckCircle, AlertCircle, User } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'naman.kumar@example.com',
    href: 'mailto:naman.kumar@example.com',
    description: 'Send me an email anytime',
    available: '24/7'
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    description: 'Let\'s have a quick call',
    available: 'Mon-Fri, 9AM-6PM IST'
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Roorkee, Uttarakhand',
    href: 'https://maps.google.com/?q=Roorkee,Uttarakhand',
    description: 'Open to remote work',
    available: 'Worldwide'
  }
]

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/namankumar',
    username: '@namankumar'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/namankumar',
    username: '/in/namankumar'
  },
  {
    name: 'Twitter',
    icon: Twitter,
    href: 'https://twitter.com/namankumar',
    username: '@namankumar'
  }
]

const faqs = [
  {
    q: "What's your typical response time?",
    a: "I usually respond to emails and messages within 24 hours, often much sooner during business days."
  },
  {
    q: "Do you work on freelance projects?",
    a: "Yes, I'm open to freelance opportunities, especially for blockchain and backend development projects."
  },
  {
    q: "What time zone are you in?",
    a: "I'm based in India (IST), but I'm flexible with meeting times for international collaborations."
  },
  {
    q: "Do you provide consulting services?",
    a: "Absolutely! I offer consulting for blockchain architecture, backend system design, and technical strategy."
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

export default function SimpleContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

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
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm mb-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Available for new projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight">
            <span className="text-white/90">Let&apos;s Start a </span>
            <span className="font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Conversation
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Ready to discuss your next project or explore collaboration opportunities?
            I&apos;d love to hear from you and bring your ideas to life.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Contact Information - Left Sidebar */}
            <div className="lg:col-span-2 space-y-8">

              {/* Contact Methods */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white/90 mb-6">Get In Touch</h2>

                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <SimpleCard key={index} className="group">
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block p-6"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                            <Icon size={20} className="text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white mb-1">{info.title}</h3>
                            <p className="text-blue-400 font-medium text-sm mb-1 break-all">{info.value}</p>
                            <p className="text-white/60 text-xs mb-2">{info.description}</p>
                            <Badge variant="primary">{info.available}</Badge>
                          </div>
                        </div>
                      </a>
                    </SimpleCard>
                  )
                })}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white/90">Connect With Me</h3>

                <div className="space-y-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <SimpleCard key={index} className="group">
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-4 p-4"
                        >
                          <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                            <Icon size={18} className="text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white text-sm">{social.name}</p>
                            <p className="text-white/60 text-xs">{social.username}</p>
                          </div>
                        </a>
                      </SimpleCard>
                    )
                  })}
                </div>
              </div>

              {/* Quick Info */}
              <SimpleCard className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock size={20} className="text-blue-400" />
                    <h3 className="font-semibold text-white">Response Time</h3>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">
                    I typically respond within 24 hours. For urgent matters,
                    feel free to mention it in your message.
                  </p>
                </div>
              </SimpleCard>
            </div>

            {/* Contact Form - Main Content */}
            <div className="lg:col-span-3">
              <SimpleCard className="p-8">
                <div className="space-y-8">

                  {/* Form Header */}
                  <div className="flex items-center space-x-3 pb-6 border-b border-white/10">
                    <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg">
                      <MessageCircle size={24} className="text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-white">Send Message</h2>
                      <p className="text-white/60 text-sm">Fill out the form below and I&apos;ll get back to you soon</p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="space-y-6">

                    {/* Name and Email */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium text-white/80">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 text-white placeholder-white/40"
                            placeholder="Your full name"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-white/80">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 text-white placeholder-white/40"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-sm font-medium text-white/80">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 text-white placeholder-white/40"
                        placeholder="What would you like to discuss?"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-sm font-medium text-white/80">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 text-white placeholder-white/40 resize-none"
                        placeholder="Tell me about your project, ideas, or how I can help you..."
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className={`w-full flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-medium transition-all duration-300 ${isSubmitting
                            ? 'opacity-70 cursor-not-allowed'
                            : 'hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02]'
                          }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <Send size={20} />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-green-400">Message sent successfully!</p>
                            <p className="text-sm text-green-300/80">I&apos;ll get back to you within 24 hours.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <AlertCircle size={20} className="text-red-400 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-red-400">Failed to send message</p>
                            <p className="text-sm text-red-300/80">Please try again or contact me directly via email.</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </SimpleCard>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-light text-white/90 mb-4">
              Frequently Asked <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-white/60">Quick answers to common questions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <SimpleCard key={index} className="p-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-blue-400">{faq.q}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </SimpleCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}