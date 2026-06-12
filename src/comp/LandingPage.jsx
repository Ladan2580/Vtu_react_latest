import React from 'react';
import { 
  Wifi, 
  Zap, 
  Tv, 
  Lightbulb, 
  Shield, 
  Clock, 
  Users, 
  ChevronRight, 
  LogIn, 
  UserPlus,
  Smartphone,
  TrendingUp,
  CheckCircle,
  Leaf,
  Gift,
  Award,
  Headphones,
  Database,
  Rocket,
  Globe,
  CreditCard,
  RefreshCw,
  BarChart3,
  PhoneCall,
  Menu,
  X,
  Sparkles,
  Star,
  ThumbsUp,
  Coins,
  Wallet,
  Zap as FastIcon,
  Lock,
  Building,
  Home
} from 'lucide-react';

const GreenVtuLandingPage = () => {
  // Service data with enhanced details
  const services = [
    {
      id: 'data',
      title: 'Data Bundles',
      description: 'Affordable data plans for all networks. MTN, Glo, Airtel, 9mobile. Instant activation, eco-friendly pricing.',
      longDescription: 'Choose from daily, weekly, or monthly plans across all major Nigerian networks. Get the best value with our exclusive data packages designed for heavy internet users, streamers, and businesses.',
      icon: Wifi,
      color: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50',
      popular: true,
      features: ['All networks supported', 'Auto-renewal option', 'Rollover data available', 'Bulk purchase discounts']
    },
    {
      id: 'airtime',
      title: 'Airtime Topup',
      description: 'Recharge any Nigerian mobile number instantly. GreenVTU gives you the best rates with zero waste.',
      longDescription: 'Send airtime to friends, family, or business associates instantly. Support for all telcos with competitive rates and zero hidden fees. Available 24/7.',
      icon: Zap,
      color: 'from-amber-500 to-amber-600',
      bgLight: 'bg-amber-50',
      popular: false,
      features: ['Instant delivery', 'Scheduled top-ups', 'Multi-line support', 'Transaction history']
    },
    {
      id: 'cabletv',
      title: 'Cable TV Subscription',
      description: 'DStv, GOtv, Startimes — renew your packages instantly. No paper, no queues, just green digital solutions.',
      longDescription: 'Never miss your favorite shows again. Subscribe to all major cable TV providers with instant activation. Manage multiple subscriptions from one dashboard.',
      icon: Tv,
      color: 'from-teal-500 to-teal-600',
      bgLight: 'bg-teal-50',
      popular: true,
      features: ['All packages available', 'Auto-renewal', 'Multi-device viewing', 'Add-on channels']
    },
    {
      id: 'electricity',
      title: 'Electricity Bills',
      description: 'Pay prepaid/postpaid bills for Ikeja Electric, Eko Electric, Kano, Abuja DISCO & more. Power up responsibly.',
      longDescription: 'Pay electricity bills for all Nigerian DISCOs instantly. Support for both prepaid and postpaid meters. Never get disconnected with our timely payment reminders.',
      icon: Lightbulb,
      color: 'from-lime-500 to-lime-600',
      bgLight: 'bg-lime-50',
      popular: false,
      features: ['All DISCOs supported', 'Meter token delivery', 'Bill history', 'Payment receipts']
    }
  ];

  // Extended key features
  const features = [
    {
      icon: <Rocket className="w-6 h-6 text-emerald-600" />,
      title: 'Lightning Fast',
      description: 'Transactions completed in under 5 seconds. No waiting, no delays.',
      stat: '< 5s'
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-600" />,
      title: 'Bank-Grade Security',
      description: '256-bit SSL encryption with PCI DSS compliance. Your data is safe.',
      stat: '256-bit'
    },
    {
      icon: <Headphones className="w-6 h-6 text-emerald-600" />,
      title: 'Premium Support',
      description: '24/7 customer support via chat, phone, and email. Real humans, not bots.',
      stat: '24/7'
    },
    {
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
      title: 'Green Initiative',
      description: 'We plant a tree for every 100 transactions. Digital bills save paper.',
      stat: '5K+ trees'
    },
    {
      icon: <Gift className="w-6 h-6 text-emerald-600" />,
      title: 'Rewards Program',
      description: 'Earn points on every transaction. Redeem for discounts and free data.',
      stat: '5% back'
    },
    {
      icon: <Users className="w-6 h-6 text-emerald-600" />,
      title: 'Referral Bonuses',
      description: 'Invite friends and earn ₦1,000 per successful referral. Unlimited earnings.',
      stat: '₦1K/ref'
    }
  ];

  // How it works steps
  const steps = [
    { number: '01', title: 'Create Account', description: 'Sign up for free in under 2 minutes', icon: UserPlus },
    { number: '02', title: 'Fund Wallet', description: 'Add funds via card, bank transfer, or USSD', icon: Wallet },
    { number: '03', title: 'Select Service', description: 'Choose data, airtime, bills, or cable TV', icon: Smartphone },
    { number: '04', title: 'Confirm & Go', description: 'Instant delivery to your desired number', icon: CheckCircle }
  ];

  // Testimonials
  const testimonials = [
    { name: 'Oluwaseun A.', role: 'Business Owner', content: 'GreenVTU has transformed how I manage my business airtime and data expenses. The bulk purchase feature is a lifesaver!', rating: 5 },
    { name: 'Fatima B.', role: 'Student', content: 'Best VTU platform out there. Great rates, instant delivery, and I love that they plant trees. Highly recommended!', rating: 5 },
    { name: 'Michael O.', role: 'Freelancer', content: 'The interface is beautiful and intuitive. Never had any failed transaction. Support team responds within minutes.', rating: 5 },
  ];

  // Stats section
  const stats = [
    { number: '50K+', label: 'Happy Customers', icon: Users },
    { number: '120K+', label: 'Transactions/Month', icon: Database },
    { number: '99.9%', label: 'Success Rate', icon: TrendingUp },
    { number: '5K+', label: 'Trees Planted', icon: Leaf },
    { number: '₦10M+', label: 'Customer Savings', icon: Coins },
    { number: '24/7', label: 'Support Available', icon: Headphones }
  ];

  // FAQ items
  const faqs = [
    { q: 'How long does delivery take?', a: 'All transactions are processed instantly, typically within 5-10 seconds after payment confirmation.' },
    { q: 'Is my payment information secure?', a: 'Absolutely. We use 256-bit SSL encryption and never store your card details on our servers.' },
    { q: 'What payment methods are accepted?', a: 'We accept bank transfers, debit/credit cards, USSD, and mobile money from all major Nigerian banks.' },
    { q: 'Can I schedule recurring payments?', a: 'Yes! Set up auto-renewal for data, airtime, and cable TV subscriptions to never miss a payment.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <a href="/" className="flex items-center space-x-2 group cursor-pointer">
              <div className="bg-gradient-to-r from-emerald-600 to-green-600 p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
                Green<span className="text-emerald-600">VTU</span>
              </span>
            </a>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-gray-600 hover:text-emerald-600 transition font-medium">Services</a>
              <a href="#features" className="text-gray-600 hover:text-emerald-600 transition font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-emerald-600 transition font-medium">How It Works</a>
              <a href="#testimonials" className="text-gray-600 hover:text-emerald-600 transition font-medium">Reviews</a>
            </div>
            
            {/* Desktop Auth Buttons - navigate to /login */}
            <div className="hidden md:flex items-center gap-3">
              <a 
                href="/login" 
                className="flex items-center gap-2 px-5 py-2 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-all duration-200 border border-transparent hover:border-emerald-200"
              >
                <LogIn className="w-4 h-4" />
                Login
              </a>
              <a 
                href="/login" 
                className="flex items-center gap-2 px-5 py-2 bg-emerald-600 text-white font-semibold rounded-xl shadow-md hover:bg-emerald-700 transition-all duration-200 hover:shadow-lg"
              >
                <UserPlus className="w-4 h-4" />
                Register
              </a>
            </div>

            {/* Mobile menu buttons - also navigate to /login */}
            <div className="md:hidden flex gap-2">
              <a href="/login" className="p-2 text-emerald-600 border border-gray-200 rounded-xl">
                <LogIn className="w-5 h-5" />
              </a>
              <a href="/login" className="p-2 bg-emerald-600 text-white rounded-xl shadow">
                <UserPlus className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Enhanced */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/40 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-green-300 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-100/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-800 text-sm font-medium">Trusted by 50,000+ users</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Go Green with </span>
                <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">Smart Bills & Data</span>
              </h1>
              <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                GreenVTU helps you buy data, airtime, pay electricity bills, and subscribe to cable TV seamlessly. 
                <span className="block text-emerald-600 font-medium mt-2">Fast, secure, and kind to the planet — one digital transaction at a time.</span>
              </p>
              
              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-gray-600">PCI Compliant</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-gray-600">Instant Delivery</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Users className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-gray-600">24/7 Support</span>
                </div>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                <a href="#services" className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:bg-emerald-700 transition-all flex items-center gap-2">
                  Explore Services <ChevronRight className="w-4 h-4" />
                </a>
                <a href="/login" className="px-8 py-3 border-2 border-emerald-200 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-all">
                  Get Started Free
                </a>
              </div>
            </div>
            
            {/* Hero visual */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-green-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white/40 backdrop-blur-sm rounded-3xl shadow-2xl p-6 border border-white/50">
                  <div className="grid grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div key={service.id} className={`${service.bgLight} rounded-xl p-3 text-center shadow-sm hover:scale-105 transition-transform duration-200`}>
                        <service.icon className={`w-8 h-8 mx-auto text-emerald-700`} />
                        <p className="text-xs font-semibold mt-1 text-gray-700">{service.title.split(' ')[0]}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl p-3 text-white text-center text-sm font-medium shadow-lg">
                    🌱 100% Digital — Zero Paper Waste
                  </div>
                  <div className="mt-3 flex justify-center gap-4 text-xs text-gray-500">
                    <span>✅ Instant</span>
                    <span>🔒 Secure</span>
                    <span>🌍 Eco-friendly</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Enhanced with more details */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-sm font-semibold">What We Offer</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Core Services</h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Everything you need to stay connected and powered up — all in one green platform.
            <span className="block text-emerald-600 text-sm mt-1">Instant delivery • Best rates • 24/7 availability</span>
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-md mb-5 group-hover:scale-110 transition duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                {service.popular && (
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Popular</span>
                )}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              
              {/* Feature tags */}
              <div className="mt-4 flex flex-wrap gap-1">
                {service.features.slice(0, 2).map((feat, idx) => (
                  <span key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{feat}</span>
                ))}
              </div>
              
              <div className="mt-4 flex items-center text-emerald-600 text-sm font-medium gap-1 group-hover:gap-2 transition-all">
                Learn more <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Service highlights banner */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-100">
          <div className="flex flex-wrap justify-around gap-4 text-center">
            <div><span className="font-bold text-emerald-700">100+</span><p className="text-xs text-gray-500">Data Plans</p></div>
            <div><span className="font-bold text-emerald-700">4</span><p className="text-xs text-gray-500">Network Providers</p></div>
            <div><span className="font-bold text-emerald-700">3</span><p className="text-xs text-gray-500">Cable TV Providers</p></div>
            <div><span className="font-bold text-emerald-700">11+</span><p className="text-xs text-gray-500">Electricity DISCOs</p></div>
          </div>
        </div>
      </section>

      {/* 🌿 SINGLE COMPONENT: "Why GreenVTU" - Comprehensive Info Hub */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8" id="why-us">
        <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50/50 rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-8 md:p-12">
            <div className="space-y-5">
              <div className="inline-flex bg-emerald-100 rounded-full px-4 py-1.5 text-emerald-700 text-sm font-semibold">
                <Leaf className="w-4 h-4 mr-1" /> Why GreenVTU?
              </div>
              <h2 className="text-3xl font-bold text-gray-800">The Smart, Sustainable Way to Handle Bills & Recharges</h2>
              <p className="text-gray-500 leading-relaxed">
                No more hidden charges, delayed activation, or unreliable vendors. We provide enterprise-grade infrastructure 
                to deliver your services in under 5 seconds — while offsetting our carbon footprint.
              </p>
              <ul className="space-y-3 mt-4">
                {[
                  "✅ Competitive rates with zero markup on data plans — save up to 20%",
                  "✅ 24/7 automated system — public holidays included, never offline",
                  "✅ Bulk purchase & referral bonuses up to ₦5,000 per referral",
                  "✅ Transaction history & e-receipts for every payment, downloadable PDF",
                  "🌱 We plant a tree for every 100 transactions — over 5,000 trees planted",
                  "🔒 Bank-grade security with PCI DSS Level 1 compliance",
                  "📱 Multi-platform access — Web, Mobile, and USSD codes"
                ].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a href="/login" className="inline-flex mt-4 px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                Start Saving Today →
              </a>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="font-bold text-xl text-gray-800">Growing Green Community</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2">
                {stats.slice(0, 4).map((stat, i) => (
                  <div key={i} className="text-center p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition">
                    <div className="text-2xl font-extrabold text-emerald-700">{stat.number}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-emerald-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-gray-500">Customer Satisfaction</span>
                  <span className="text-sm font-bold text-emerald-700">98%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full w-[98%]"></div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-gray-400">⭐ Rated 4.9/5 on Trustpilot</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid - Enhanced */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 rounded-full px-4 py-1.5 mb-4">
            <Award className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-sm font-semibold">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Powerful Features You'll Love</h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">Reliability, speed, transparency, and sustainability — all in one platform</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                {feature.icon}
              </div>
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-800 text-lg">{feature.title}</h3>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{feature.stat}</span>
              </div>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-gradient-to-r from-emerald-900 to-green-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How GreenVTU Works</h2>
            <p className="text-emerald-200 mt-3">Get started in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
                  <step.icon className="w-8 h-8 text-emerald-300" />
                </div>
                <div className="text-emerald-300 text-sm font-mono mb-2">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-emerald-200 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 rounded-full px-4 py-1.5 mb-4">
            <ThumbsUp className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-sm font-semibold">Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Customers Say</h2>
          <p className="text-gray-500 mt-3">Join thousands of satisfied users across Nigeria</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition">
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">"{testimonial.content}"</p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-xs text-gray-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white/50 rounded-3xl my-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-2">Got questions? We've got answers</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                  <span className="text-emerald-600 text-xs">?</span>
                </div>
                {faq.q}
              </h3>
              <p className="text-gray-500 text-sm pl-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action with Login/Register Buttons - navigate to /login */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
        <div className="bg-gradient-to-r from-emerald-700 to-green-700 rounded-3xl shadow-2xl p-8 md:p-12 text-center text-white">
          <Leaf className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold">Ready to go green with GreenVTU?</h2>
          <p className="text-emerald-100 mt-3 max-w-2xl mx-auto">
            Join thousands of eco-conscious users who pay bills and buy data with zero stress — and help the planet.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a href="/login" className="px-8 py-3 bg-white text-emerald-700 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              Login to your account
            </a>
            <a href="/login" className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-400 transition border border-emerald-400 flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Create free account
            </a>
          </div>
          <p className="text-emerald-200 text-sm mt-6">No registration fees • Instant dashboard access • 100% digital</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-200 bg-white/80 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-5 h-5 text-emerald-600" />
                <span className="font-bold text-gray-800 text-lg">GreenVTU</span>
              </div>
              <p className="text-xs text-gray-500">Eco-friendly VTU platform for data, airtime, bills & cable TV. Plant a tree with every transaction.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#services" className="hover:text-emerald-600">Services</a></li>
                <li><a href="#features" className="hover:text-emerald-600">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-emerald-600">How It Works</a></li>
                <li><a href="#testimonials" className="hover:text-emerald-600">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="/login" className="hover:text-emerald-600">Help Center</a></li>
                <li><a href="/login" className="hover:text-emerald-600">Contact Us</a></li>
                <li><a href="/login" className="hover:text-emerald-600">FAQs</a></li>
                <li><a href="/login" className="hover:text-emerald-600">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><PhoneCall className="w-3 h-3" /> support@greenvtu.com</li>
                <li className="flex items-center gap-2"><Smartphone className="w-3 h-3" /> +234 800 123 4567</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-xs text-gray-400">© 2025 GreenVTU. Eco-friendly VTU Platform. All rights reserved.</span>
            <div className="flex gap-6 text-xs text-gray-400">
              <span>🌱 5,000+ trees planted</span>
              <span>🔒 Secure payments</span>
              <span>⭐ 4.9/5 rating</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GreenVtuLandingPage;