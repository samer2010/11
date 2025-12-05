'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Check,
  Star,
  Users,
  Zap,
  Globe,
  Clock,
  BarChart3,
  Settings,
  HeadphonesIcon,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function TelegramAgentPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black text-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                sc.xg
              </span>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                Home
              </a>
              <a href="/s1" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                S1
              </a>
              <a href="/whatsapp-agent" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                WhatsApp Agent
              </a>
              <a href="/telegram-agent" className="text-blue-400 font-medium text-sm">
                Telegram Agent
              </a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                Contact
              </a>
            </nav>

            {/* CTA Button */}
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="container mx-auto text-center px-4">
          <div className="mb-6">
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-4 py-2 text-sm">
              AI-Powered Community Management
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-white mb-2">
              Telegram
            </span>
            <span className="block text-blue-400">
              Agent
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Advanced Telegram bot for community management and automated responses. Perfect for businesses and communities.
          </p>

          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25 inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Key Features</h2>
            <p className="text-xl text-slate-300">Everything you need for automated community management</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Community Management */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Users className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">Community Management</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Manage large communities efficiently with automated moderation and member engagement tools.
                </p>
              </CardContent>
            </Card>

            {/* Auto Responses */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <MessageCircle className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">Auto Responses</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Intelligent automated responses that understand context and provide accurate answers instantly.
                </p>
              </CardContent>
            </Card>

            {/* 24/7 Availability */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Clock className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">24/7 Availability</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Your AI agent works around the clock to provide instant support anytime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Pricing Plans</h2>
            <p className="text-xl text-slate-300">Choose plan that fits your business</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 relative group hover:transform hover:scale-105">
              <CardHeader className="text-center p-4 md:p-6">
                <CardTitle className="text-lg md:text-xl text-white mb-2">Basic</CardTitle>
                <CardDescription className="text-slate-400 mb-6 text-sm">Perfect for small communities</CardDescription>
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    $14.99
                    <span className="text-sm md:text-base text-slate-400 font-normal">/month</span>
                  </div>
                  <div className="text-xs md:text-sm text-blue-400 font-medium">Save $15 yearly</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 p-4 md:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">500K tokens/month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">1,000 members</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Basic auto responses</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">24/7 email support</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4 font-semibold py-2 text-sm">
                  Get Started
                </Button>
                <p className="text-xs text-slate-400 text-center">No credit card required</p>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-black/50 border-blue-500/40 hover:border-blue-500/60 transition-all duration-300 relative scale-105 shadow-2xl shadow-blue-500/20 group hover:transform hover:scale-110">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 text-xs font-semibold shadow-lg">
                  MOST POPULAR
                </Badge>
              </div>
              <CardHeader className="text-center p-4 md:p-6 pt-8">
                <CardTitle className="text-lg md:text-xl text-white mb-2">Pro</CardTitle>
                <CardDescription className="text-slate-400 mb-6 text-sm">Ideal for growing communities</CardDescription>
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    $34.99
                    <span className="text-sm md:text-base text-slate-400 font-normal">/month</span>
                  </div>
                  <div className="text-xs md:text-sm text-blue-400 font-medium">Save $45 yearly</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 p-4 md:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">2M tokens/month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">5,000 members</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Advanced auto responses</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Analytics dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Priority 24/7 support</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white mt-4 font-semibold py-2 text-sm shadow-lg">
                  Get Started
                </Button>
                <p className="text-xs text-slate-400 text-center">14-day money-back guarantee</p>
              </CardContent>
            </Card>

            {/* Ultra Plan */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 relative group hover:transform hover:scale-105">
              <CardHeader className="text-center p-4 md:p-6">
                <CardTitle className="text-lg md:text-xl text-white mb-2">Ultra</CardTitle>
                <CardDescription className="text-slate-400 mb-6 text-sm">For large enterprises</CardDescription>
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    $69.99
                    <span className="text-sm md:text-base text-slate-400 font-normal">/month</span>
                  </div>
                  <div className="text-xs md:text-sm text-blue-400 font-medium">Save $90 yearly</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 p-4 md:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">5M tokens/month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Unlimited members</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Enterprise auto responses</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Advanced analytics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Dedicated support</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4 font-semibold py-2 text-sm">
                  Contact Sales
                </Button>
                <p className="text-xs text-slate-400 text-center">Custom pricing available</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">FAQ</h2>
            <p className="text-xl text-slate-300">Common questions about Telegram Agent</p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "How does it work?",
                answer: "Our AI agent integrates with your Telegram account and uses advanced NLP to understand and respond to community inquiries in real-time."
              },
              {
                question: "Can it handle multiple channels?",
                answer: "Yes! The agent supports multiple Telegram channels and groups simultaneously with unified management."
              },
              {
                question: "How quickly can I get started?",
                answer: "Setup is instant! After subscribing, you'll receive instructions via Telegram and be up and running within 10 minutes."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-black/50 border-blue-500/20">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-blue-500/10 transition-colors"
                >
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </button>
                {expandedFaq === index && (
                  <CardContent className="px-6 pb-4">
                    <p className="text-slate-300">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Automate Your Community?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join communities using Telegram Agent to scale engagement effortlessly.
          </p>
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25 inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-4 border-t border-blue-500/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SC</span>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  sc.xg
                </span>
              </div>
              <p className="text-slate-400 text-sm">
                © 2025 sc.xg. All rights reserved.
              </p>
            </div>
            
            {/* Navigation */}
            <div>
              <h3 className="text-white font-semibold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/s1" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    S1
                  </a>
                </li>
                <li>
                  <a href="/telegram-agent" className="text-blue-400 text-sm">
                    Telegram Agent
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Support */}
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}