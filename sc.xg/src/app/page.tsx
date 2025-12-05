'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Video, 
  Cpu, 
  Rocket,
  Home,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function LandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const getTransformStyle = () => {
    return {
      transform: 'translateX(-' + (currentTestimonial * 100) + '%)'
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black text-white">
      {/* Top Navigation - iOS Style */}
      <header className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-4xl bg-black/80 backdrop-blur-xl z-50 rounded-2xl border border-white/10 shadow-2xl">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center">
            {/* Logo and Platform Name */}
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">SC</span>
              </div>
              <span className="text-sm font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                sc.xg
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1"
              >
                <Home className="h-3 w-3 ml-1" />
                الرئيسية
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1"
                asChild
              >
                <a href="/s1">
                  S1
                </a>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1"
                asChild
              >
                <a href="/whatsapp-agent">
                  <MessageCircle className="h-3 w-3 ml-1" />
                  WhatsApp Agent
                </a>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1"
                asChild
              >
                <a href="/telegram-agent">
                  <MessageCircle className="h-3 w-3 ml-1" />
                  Telegram Agent
                </a>
              </Button>
            </nav>

            {/* Mobile Menu - Horizontal Items with Names */}
            <nav className="md:hidden flex items-center space-x-1 overflow-x-auto">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1 whitespace-nowrap"
              >
                <Home className="h-3 w-3 ml-1" />
                الرئيسية
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1 whitespace-nowrap"
                asChild
              >
                <a href="/s1">
                  S1
                </a>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1 whitespace-nowrap"
                asChild
              >
                <a href="/whatsapp-agent">
                  <MessageCircle className="h-3 w-3 ml-1" />
                  WhatsApp
                </a>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-2 py-1 whitespace-nowrap"
                asChild
              >
                <a href="/telegram-agent">
                  <MessageCircle className="h-3 w-3 ml-1" />
                  Telegram
                </a>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32">
        <div className="container mx-auto text-center px-4">
          {/* Top Heading */}
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white/90">
              AI-Powered Solutions
            </h2>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block text-white">
              Develop <span className="font-black text-blue-400">AI tools</span>
            </span>
            <span className="block text-white">
              & <span className="font-black text-blue-400">automation</span> effortlessly
            </span>
          </h1>

          {/* Description Paragraph */}
          <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto mb-8 leading-relaxed">
            Powerful AI agents and automation systems built with cutting-edge technology. 
            From unrestricted AI models to intelligent WhatsApp bots and YouTube automation - 
            we build solutions that solve real problems.
          </p>

          {/* Small Stats Bar */}
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-white/10 p-6 max-w-3xl mx-auto mb-8">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">78+</div>
                <div className="text-slate-300 text-sm">Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">43+</div>
                <div className="text-slate-300 text-sm">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">99%</div>
                <div className="text-slate-300 text-sm">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Arrows pointing to CTA button */}
          <div className="relative mb-6">
            <div className="flex justify-center items-center space-x-8">
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-400/60 animate-bounce"></div>
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-400/60 animate-bounce" style={{animationDelay: '0.3s'}}></div>
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-400/60 animate-bounce" style={{animationDelay: '0.6s'}}></div>
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-400/60 animate-bounce" style={{animationDelay: '0.9s'}}></div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mb-8">
            <Button 
              asChild 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
            >
              <a href="https://t.me/Piaazwbot" target="_blank" rel="noopener noreferrer">
                Explore Services
              </a>
            </Button>
          </div>

          {/* Trust Line */}
          <div>
            <p className="text-lg text-slate-400">
              Trusted by <span className="text-blue-400 font-semibold">78+</span> satisfied clients
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-slate-300">Cutting-edge AI solutions for your business</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* P1 - Unrestricted AI */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 cursor-pointer group">
              <a href="/s1" className="block">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-400 flex items-center gap-2 group-hover:text-blue-300 transition-colors">
                    <Rocket className="h-6 w-6" />
                    S1 - Advanced AI
                  </CardTitle>
                  <CardDescription className="text-slate-300 text-base">
                    Enhanced AI capabilities with double the token limit, faster response times, and advanced intelligence for complex tasks. $25/month with 1M tokens.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        S1 AI Model 🚀
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        Enhanced Capabilities
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        🔒 Enterprise Security
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        ⚡ Lightning Fast
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </a>
            </Card>

            {/* WhatsApp Agent */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 cursor-pointer group">
              <a href="/whatsapp-agent" className="block">
                <CardHeader>
                  <CardTitle className="text-2xl text-green-400 flex items-center gap-2 group-hover:text-green-300 transition-colors">
                    <MessageCircle className="h-6 w-6" />
                    WhatsApp Agent
                  </CardTitle>
                  <CardDescription className="text-slate-300 text-base">
                    Intelligent WhatsApp bot for customer support and technical assistance. Available 24/7 with smart auto-replies and customer management.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold inline-block border border-green-500/30">
                      <MessageCircle className="inline h-4 w-4 mr-2" />
                      WhatsApp Bot 🤖
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30 text-xs px-3 py-1">
                        24/7 Support
                      </Badge>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30 text-xs px-3 py-1">
                        Smart Replies
                      </Badge>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30 text-xs px-3 py-1">
                        Customer Management
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </a>
            </Card>

            {/* Telegram Agent */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 cursor-pointer group">
              <a href="/telegram-agent" className="block">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-400 flex items-center gap-2 group-hover:text-blue-300 transition-colors">
                    <MessageCircle className="h-6 w-6" />
                    Telegram Agent
                  </CardTitle>
                  <CardDescription className="text-slate-300 text-base">
                    Advanced Telegram bot for community management and automated responses. Perfect for businesses and communities.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold inline-block border border-blue-500/30">
                      <MessageCircle className="inline h-4 w-4 mr-2" />
                      Telegram Bot 🤖
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        Community Management
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        Auto Responses
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs px-3 py-1">
                        Analytics
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </a>
            </Card>

            {/* YouTube Automation */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl text-red-400 flex items-center gap-2">
                  <Video className="h-6 w-6" />
                  YouTube Automation
                </CardTitle>
                <CardDescription className="text-slate-300 text-base">
                  Complete YouTube automation system for content creation, scheduling, and optimization. Grow your channel automatically.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-full text-sm font-semibold inline-block border border-red-500/30">
                    <Video className="inline h-4 w-4 mr-2" />
                    YouTube Bot 🤖
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-red-500/20 text-red-300 border-red-500/30 text-xs px-3 py-1">
                      Content Creation
                    </Badge>
                    <Badge variant="secondary" className="bg-red-500/20 text-red-300 border-red-500/30 text-xs px-3 py-1">
                      Scheduling
                    </Badge>
                    <Badge variant="secondary" className="bg-red-500/20 text-red-300 border-red-500/30 text-xs px-3 py-1">
                      Analytics
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">What our clients say</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Real experiences from businesses using our AI and automation solutions to transform their operations
            </p>
          </div>
          
          {/* Testimonials Carousel */}
          <div className="relative max-w-6xl mx-auto">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={getTransformStyle()}
              >
                
                {/* Testimonial 1 - WhatsApp Agent */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                          <MessageCircle className="h-6 w-6 text-blue-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "WhatsApp Agent increased our customer inquiries handling by <span className="text-blue-400 font-semibold">3x</span>. 
                        Instant responses and best investment our company has made for customer service automation."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">Ahmed Al-Rashid</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@ahmedtech</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Testimonial 2 - YouTube Automation */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                          <Video className="h-6 w-6 text-red-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "YouTube Automation setup was a <span className="text-red-400 font-semibold">game changer</span>. 
                        One-time configuration and now we have daily automatic content production with clear channel growth."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">Sarah Johnson</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@sarahbiz</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Testimonial 3 - P1 AI */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                          <Cpu className="h-6 w-6 text-purple-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "P1 model never says no. <span className="text-purple-400 font-semibold">Unlimited power</span> with 
                        proper privacy for our research projects. Perfect for development and testing without restrictions."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">Mohammed Hassan</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@modev</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Testimonial 4 - Pro WhatsApp */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                          <MessageCircle className="h-6 w-6 text-green-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "Pro WhatsApp plan solved our <span className="text-green-400 font-semibold">old customer service problems</span>. 
                        Advanced analytics and automated responses created <span className="text-green-400 font-semibold">99% satisfaction</span> rate."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">Fatima Khan</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@fatimacodes</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Testimonial 5 - Ultra Plan */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
                          <Rocket className="h-6 w-6 text-yellow-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "Ultra plan features are <span className="text-yellow-400 font-semibold">incredible</span>. 
                        Custom AI agent development and priority support made our automation dreams come true."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">David Chen</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@davidbuilds</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Testimonial 6 - Custom AI Agent */}
                <div className="min-w-full px-4">
                  <Card className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <CardContent className="pt-8 pb-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
                          <Cpu className="h-6 w-6 text-cyan-400" />
                        </div>
                      </div>
                      
                      {/* Testimonial Text */}
                      <blockquote className="text-lg text-slate-200 mb-6 text-center leading-relaxed">
                        "Custom AI agent built specifically for our business needs. 
                        <span className="text-cyan-400 font-semibold">Revolutionary impact</span> on our workflow and customer engagement."
                      </blockquote>
                      
                      {/* Customer Name */}
                      <div className="text-center">
                        <div className="text-xl font-semibold text-white mb-1">Layla Ibrahim</div>
                        <div className="text-sm text-slate-400 flex items-center justify-center gap-1">
                          <span>@laylatech</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-between mt-8 px-4">
              <button
                onClick={() => setCurrentTestimonial(currentTestimonial > 0 ? currentTestimonial - 1 : 5)}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                <ChevronUp className="h-5 w-5 text-white rotate-[-90deg]" />
              </button>
              <button
                onClick={() => setCurrentTestimonial(currentTestimonial < 5 ? currentTestimonial + 1 : 0)}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                <ChevronDown className="h-5 w-5 text-white rotate-90" />
              </button>
            </div>

            {/* Indicator Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentTestimonial === index 
                      ? 'bg-blue-400 w-8' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* CTA Box Container */}
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-blue-500/20 p-12 md:p-16 relative overflow-hidden">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-blue-600/5"></div>
              
              {/* Content Container */}
              <div className="relative z-10 text-center">
                {/* Main Headline */}
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                  Build. Automate. Scale Effortlessly.
                </h2>
                
                {/* Subtitle */}
                <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                  AI-powered solutions that work for you 24/7.
                </p>
                
                {/* Decorative Arrows */}
                <div className="flex justify-center items-center space-x-6 mb-8">
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-blue-400 animate-pulse"></div>
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-blue-400 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-blue-400 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-blue-400 animate-pulse" style={{animationDelay: '0.6s'}}></div>
                </div>
                
                {/* CTA Button with Rotating Circle */}
                <div className="relative inline-block">
                  {/* Rotating Circle Background */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-blue-400/30 animate-spin" style={{animationDuration: '15s'}}></div>
                  </div>
                  
                  {/* Rotating Glow Effect */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl animate-spin" style={{animationDuration: '20s'}}></div>
                  </div>
                  
                  {/* Button */}
                  <Button 
                    asChild 
                    size="lg" 
                    className="relative z-10 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:scale-105 border border-blue-500/30"
                  >
                    <a href="https://t.me/SC_XG" target="_blank" rel="noopener noreferrer">
                      Get started
                      <span className="ml-2 text-yellow-300">✶</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-300">Everything you need to know about our services</p>
          </div>
          
          <div className="space-y-4">
            {[
              "What is P1 and how is it different?",
              "How does the WhatsApp Agent work?",
              "What's included in YouTube Automation?",
              "Can you build custom AI solutions?",
              "What kind of support do you provide?"
            ].map((question, index) => (
              <Card key={index} className="bg-black/50 border-blue-500/20">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-blue-500/10 transition-colors"
                >
                  <span className="text-lg font-medium text-white">{question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </button>
                {expandedFaq === index && (
                  <CardContent className="px-6 pb-4">
                    <p className="text-slate-300">
                      {index === 0 && "P1 is our unrestricted AI model that never says no. It provides unlimited power, absolute privacy, and instant responses. Unlike other AI models, P1 has no content restrictions or censorship. Available for $18/month with 1M tokens included."}
                      {index === 1 && "The WhatsApp Agent works by integrating directly with your WhatsApp Business account. It uses AI to understand customer inquiries, provides intelligent auto-replies, manages customer data, and can handle complex conversations 24/7. Setup includes custom workflows and CRM integration."}
                      {index === 2 && "YouTube Automation is a complete system for generating ASMR videos using AI and automatically uploading them to YouTube Shorts. For $85 one-time payment, you get the full source code, private server setup, API integrations, comprehensive setup guide, and 30 days of technical support."}
                      {index === 3 && "We specialize in developing custom AI agents, automation systems, and applications tailored to your specific needs. We don't just build tools - we build solutions that solve real problems. Contact us to discuss your project requirements."}
                      {index === 4 && "All our services include 24/7 support. WhatsApp Agent plans come with priority support, YouTube Automation includes 30 days of dedicated technical support, and custom projects receive ongoing support as part of the development process. We're committed to ensuring your success."}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-blue-500/20">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">SC</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              sc.xg
            </span>
          </div>
          <p className="text-slate-400">
            © 2024 sc.xg. Building the future of automation.
          </p>
        </div>
      </footer>
    </div>
  );
}