"use client";

import { useState } from "react";

// Logo Component - Stylized L as light beam
const LumiLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lumiGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFB800" />
        <stop offset="50%" stopColor="#FF6B35" />
        <stop offset="100%" stopColor="#FF8E53" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Light rays emanating */}
    <path d="M24 4L26 12L24 10L22 12L24 4Z" fill="url(#lumiGradient)" opacity="0.6"/>
    <path d="M36 8L32 14L34 13L33 16L36 8Z" fill="url(#lumiGradient)" opacity="0.4"/>
    <path d="M12 8L16 14L14 13L15 16L12 8Z" fill="url(#lumiGradient)" opacity="0.4"/>
    {/* Main L shape forming light beam */}
    <path 
      d="M16 14V38H36V34H22V14H16Z" 
      fill="url(#lumiGradient)"
      filter="url(#glow)"
    />
    {/* Inner highlight */}
    <path 
      d="M18 16V36H34V36H20V16H18Z" 
      fill="white"
      opacity="0.3"
    />
  </svg>
);

// Navigation
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-lumi-white/80 backdrop-blur-xl border-b border-lumi-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <LumiLogo className="w-10 h-10 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold text-lumi-charcoal">Lumi</span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">About</a>
            <a href="#products" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">Products</a>
            <a href="#team" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">Team</a>
            <a href="#contact" className="btn-primary text-sm !py-3 !px-6">Get Started</a>
          </div>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-lumi-charcoal transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-lumi-charcoal transition-all ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-lumi-charcoal transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pt-6 pb-4 flex flex-col gap-4">
            <a href="#about" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">About</a>
            <a href="#products" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">Products</a>
            <a href="#team" className="text-lumi-gray hover:text-lumi-gold transition-colors font-medium">Team</a>
            <a href="#contact" className="btn-primary text-sm !py-3 text-center">Get Started</a>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => (
  <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
    {/* Background Effects */}
    <div className="absolute inset-0 bg-lumi-radial" />
    <div className="absolute top-20 left-10 w-72 h-72 bg-lumi-gold/20 rounded-full blur-3xl animate-float" />
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-lumi-orange/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
    
    <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
      <div className="text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lumi-gold/10 border border-lumi-gold/20 mb-8">
          <span className="w-2 h-2 bg-lumi-gold rounded-full animate-pulse" />
          <span className="text-sm font-medium text-lumi-charcoal">Now launching ReviewShield AI</span>
        </div>
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
          <span className="text-lumi-charcoal">Illuminate</span>
          <br />
          <span className="text-gradient">Your Reputation</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-lumi-gray max-w-2xl mx-auto mb-10 leading-relaxed">
          AI-powered reputation management that protects, enhances, and illuminates your brand&apos;s digital presence.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary text-lg">
            Start Free Trial
          </button>
          <button className="btn-secondary text-lg flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Watch Demo
          </button>
        </div>
        
        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-60">
          <span className="text-sm font-medium text-lumi-gray">Trusted by innovative teams at</span>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-12 items-center opacity-40">
          {['TechCorp', 'Innovate', 'Scale AI', 'NextGen', 'Quantum'].map((company) => (
            <span key={company} className="text-xl font-bold text-lumi-charcoal">{company}</span>
          ))}
        </div>
      </div>
    </div>
    
    {/* Scroll Indicator */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
      <span className="text-xs text-lumi-gray">Scroll to explore</span>
      <svg className="w-6 h-6 text-lumi-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
);

// About Section
const About = () => (
  <section id="about" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <span className="text-lumi-gold font-semibold text-sm uppercase tracking-wider">About Lumi</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-lumi-charcoal">
            We believe every brand deserves to <span className="text-gradient">shine</span>
          </h2>
          <p className="text-lg text-lumi-gray leading-relaxed mb-6">
            Founded with a simple vision: harness the power of artificial intelligence to help businesses manage, protect, and enhance their online reputation. In today&apos;s digital-first world, your reputation is everything.
          </p>
          <p className="text-lg text-lumi-gray leading-relaxed mb-8">
            Lumi combines cutting-edge AI with deep expertise in brand management to deliver tools that don&apos;t just monitor—they illuminate opportunities, shield against threats, and amplify what makes you great.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '10M+', label: 'Reviews Analyzed' },
              { value: '500+', label: 'Brands Protected' },
              { value: '99.9%', label: 'Uptime SLA' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-lumi-gray mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Visual */}
        <div className="relative">
          <div className="gradient-border p-8 bg-lumi-white">
            <div className="aspect-square rounded-2xl bg-lumi-gradient-subtle flex items-center justify-center">
              <LumiLogo className="w-48 h-48 animate-float" />
            </div>
          </div>
          {/* Floating Elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-lumi-gold/20 rounded-2xl blur-xl" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-lumi-orange/20 rounded-full blur-xl" />
        </div>
      </div>
    </div>
  </section>
);

// Products Section
const Products = () => (
  <section id="products" className="section-padding bg-lumi-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-lumi-gold font-semibold text-sm uppercase tracking-wider">Our Products</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-lumi-charcoal">
          AI-Powered Tools That <span className="text-gradient">Deliver Results</span>
        </h2>
        <p className="text-lg text-lumi-gray">
          Our suite of products work together to give you complete control over your brand&apos;s digital narrative.
        </p>
      </div>
      
      {/* Featured Product - ReviewShield AI */}
      <div className="card mb-12 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lumi-gold/10 text-lumi-gold text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-lumi-gold rounded-full" />
              Flagship Product
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-lumi-charcoal">
              ReviewShield AI
            </h3>
            <p className="text-lg text-lumi-gray mb-6 leading-relaxed">
              The most advanced AI-powered review monitoring and response system. ReviewShield continuously scans 100+ platforms, detects sentiment shifts instantly, and generates perfect, on-brand responses—all while you sleep.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Real-time monitoring across 100+ review platforms',
                'AI-powered sentiment analysis & threat detection',
                'Automated response generation in your brand voice',
                'Competitive intelligence & benchmarking',
                'Actionable insights dashboard',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-lumi-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lumi-gray">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="btn-primary">
              Try ReviewShield Free
            </button>
          </div>
          
          {/* Product Visual */}
          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-lumi-charcoal to-lumi-gray p-6 shadow-2xl">
              {/* Mock Dashboard */}
              <div className="rounded-xl bg-lumi-charcoal p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-3">
                  <div className="h-8 bg-lumi-gold/20 rounded-lg w-3/4" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 bg-lumi-gold/30 rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">4.8</span>
                    </div>
                    <div className="h-20 bg-lumi-orange/30 rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">+12%</span>
                    </div>
                    <div className="h-20 bg-lumi-peach/30 rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">847</span>
                    </div>
                  </div>
                  <div className="h-32 bg-gradient-to-r from-lumi-gold/20 to-lumi-orange/20 rounded-lg" />
                </div>
              </div>
            </div>
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-lumi-gradient opacity-20 blur-3xl -z-10 scale-110" />
          </div>
        </div>
      </div>
      
      {/* Coming Soon Products */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            name: 'Lumi Insights',
            desc: 'Deep analytics and trend forecasting for your brand perception.',
            icon: '📊',
            status: 'Coming Q2 2026',
          },
          {
            name: 'Lumi Respond',
            desc: 'AI agents that handle customer inquiries across all channels.',
            icon: '💬',
            status: 'Coming Q3 2026',
          },
          {
            name: 'Lumi Shield Pro',
            desc: 'Enterprise-grade brand protection and crisis management.',
            icon: '🛡️',
            status: 'Coming Q4 2026',
          },
        ].map((product) => (
          <div key={product.name} className="card group hover:scale-105">
            <div className="text-4xl mb-4">{product.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-lumi-charcoal">{product.name}</h3>
            <p className="text-lumi-gray mb-4">{product.desc}</p>
            <span className="text-sm text-lumi-gold font-medium">{product.status}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Team Section
const Team = () => (
  <section id="team" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-lumi-gold font-semibold text-sm uppercase tracking-wider">Our Team</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-lumi-charcoal">
          The Minds Behind <span className="text-gradient">Lumi</span>
        </h2>
        <p className="text-lg text-lumi-gray">
          A diverse team of AI researchers, brand strategists, and product builders united by a mission to illuminate.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { name: 'Alex Chen', role: 'CEO & Co-founder', initial: 'AC' },
          { name: 'Sarah Williams', role: 'CTO & Co-founder', initial: 'SW' },
          { name: 'Marcus Johnson', role: 'Head of AI', initial: 'MJ' },
          { name: 'Emma Rodriguez', role: 'Head of Product', initial: 'ER' },
        ].map((member) => (
          <div key={member.name} className="group text-center">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-lumi-gradient p-1 group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-lumi-white flex items-center justify-center">
                <span className="text-3xl font-bold text-gradient">{member.initial}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-lumi-charcoal">{member.name}</h3>
            <p className="text-lumi-gray">{member.role}</p>
          </div>
        ))}
      </div>
      
      {/* Join Us CTA */}
      <div className="mt-16 text-center">
        <div className="inline-block gradient-border p-8 bg-lumi-white">
          <h3 className="text-2xl font-bold mb-4 text-lumi-charcoal">Join Our Team</h3>
          <p className="text-lumi-gray mb-6 max-w-md">
            We&apos;re always looking for brilliant minds who want to shape the future of reputation management.
          </p>
          <button className="btn-secondary">
            View Open Positions
          </button>
        </div>
      </div>
    </div>
  </section>
);

// Contact Section
const Contact = () => (
  <section id="contact" className="section-padding bg-lumi-charcoal relative overflow-hidden">
    {/* Background Effects */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-lumi-gold/10 rounded-full blur-3xl" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-lumi-orange/10 rounded-full blur-3xl" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Content */}
        <div>
          <span className="text-lumi-gold font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-white">
            Ready to <span className="text-gradient">illuminate</span> your brand?
          </h2>
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            Whether you&apos;re ready to get started or just have questions, we&apos;d love to hear from you. Our team typically responds within 24 hours.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: '📧', label: 'Email', value: 'hello@lumi.ai' },
              { icon: '📍', label: 'Location', value: 'San Francisco, CA' },
              { icon: '🌐', label: 'Social', value: '@lumi_ai' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-sm text-gray-500">{item.label}</div>
                  <div className="text-white font-medium">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-lumi-gold focus:outline-none transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-lumi-gold focus:outline-none transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-lumi-gold focus:outline-none transition-colors"
                placeholder="john@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Company</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-lumi-gold focus:outline-none transition-colors"
                placeholder="Your Company"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-lumi-gold focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your needs..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-lumi-charcoal border-t border-white/10 py-12 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <LumiLogo className="w-8 h-8" />
          <span className="text-xl font-bold text-white">Lumi</span>
        </div>
        
        <div className="flex gap-8">
          <a href="#" className="text-gray-400 hover:text-lumi-gold transition-colors">Privacy</a>
          <a href="#" className="text-gray-400 hover:text-lumi-gold transition-colors">Terms</a>
          <a href="#" className="text-gray-400 hover:text-lumi-gold transition-colors">Careers</a>
        </div>
        
        <p className="text-gray-500 text-sm">
          © 2026 Lumi. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

// Main Page Component
export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
