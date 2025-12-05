'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap,
  Shield,
  Cpu,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight
} from 'lucide-react';

export default function S1Page() {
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
              <a href="/s1" className="text-blue-400 font-medium text-sm">
                S1
              </a>
              <a href="/whatsapp-agent" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                WhatsApp Agent
              </a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                Contact
              </a>
            </nav>

            {/* CTA Button */}
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
              Buy Now
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="container mx-auto text-center px-4">
          <div className="mb-6">
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-4 py-2 text-sm">
              Advanced AI Power
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-white mb-2">
              S1 - Advanced
            </span>
            <span className="block text-blue-400">
              AI Power
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Enhanced capabilities. Smarter responses. Ultimate performance.
          </p>

          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25 inline-flex items-center gap-2"
          >
            Get S1 Now
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Advanced Intelligence */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Cpu className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">Advanced Intelligence</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Powered by cutting-edge AI technology for superior understanding and responses.
                </p>
              </CardContent>
            </Card>

            {/* Lightning Fast */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Zap className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">Lightning Fast</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Get instant responses with optimized performance and speed.
                </p>
              </CardContent>
            </Card>

            {/* Secure & Private */}
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Shield className="h-8 w-8 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-blue-400">Secure & Private</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-300">
                  Enterprise-grade security ensures your data stays protected.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-black/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 text-sm font-semibold shadow-lg">
                  S1 Premium
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <div className="mb-6">
                  <div className="text-6xl font-bold text-white mb-2">
                    $25
                    <span className="text-xl text-slate-400 font-normal">/month</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300">1,000,000 tokens per month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300">Advanced AI with enhanced capabilities</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300">Priority response speed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300">Enterprise-grade security</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <span className="text-slate-300">24/7 premium support</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white mt-6 font-semibold py-3 text-lg shadow-lg">
                  Subscribe Now
                </Button>
                <p className="text-sm text-slate-400 text-center">Cancel anytime • Instant activation</p>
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
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "What makes S1 different from P1?",
                answer: "S1 offers enhanced AI capabilities with double the token limit, faster response times, and advanced intelligence for more complex tasks."
              },
              {
                question: "Is my data secure with S1?",
                answer: "Yes! S1 uses enterprise-grade encryption and security protocols. Your conversations are completely private and never shared."
              },
              {
                question: "Can I switch between P1 and S1?",
                answer: "You can upgrade or downgrade your subscription at any time. Changes take effect immediately."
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
            Ready for Advanced AI?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Experience the power of S1 today.
          </p>
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25 inline-flex items-center gap-2"
          >
            Get S1 Now - $25/month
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
                  <a href="/s1" className="text-blue-400 text-sm">
                    S1
                  </a>
                </li>
                <li>
                  <a href="/whatsapp-agent" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    WhatsApp Agent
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