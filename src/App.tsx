import {
  MessageCircle,
  Download,
  Building2,
  Users,
  TrendingUp,
  Target,
  Home,
  Briefcase,
  CheckCircle,
  Zap,
  Clock,
  HeartHandshake,
  CreditCard,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  FileSpreadsheet,
  Instagram,
  Search,
} from 'lucide-react';
import { useEffect } from 'react';
import { useState } from 'react';

const WHATSAPP_LINK = "https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20bulk%20leads";
const INSTAGRAM_LINK = "https://instagram.com/bulkleads";

function App() {
  useEffect(() => {
    // Add JSON-LD structured data for SEO
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Bulk Leads - Business Contact Database",
      "description": "Verified B2B business leads with phone numbers delivered in Google Sheets. City-wise and category-wise business contact data for digital marketing agencies, freelancers, and sales teams.",
      "provider": {
        "@type": "Organization",
        "name": "Bulk Leads",
        "logo": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&q=80",
        "sameAs": ["https://instagram.com/bulkleads"]
      },
      "areaServed": "IN",
      "offers": {
        "@type": "Offer",
        "description": "Bulk business leads packages",
        "priceCurrency": "INR",
        "price": "499"
      },
      "priceRange": "₹499 - ₹5999"
    });
    document.head.appendChild(schemaScript);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* What We Provide */}
      <WhatWeProvide />
      
      {/* Who Is This For */}
      <WhoIsThisFor />
      
      {/* Pricing Section */}
      <PricingSection />
      
      {/* How It Works */}
      <HowItWorks />
      
      {/* Why Choose Us */}
      <WhyChooseUs />
      
      {/* FAQ Section */}
      <FAQSection />
      
      {/* Final CTA */}
      <FinalCTA />
      
      {/* Footer */}
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Bulk Leads</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search business leads..."
                className="w-full px-4 py-2 pl-10 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-white transition">Features</a>
            <a href="#pricing" className="text-slate-300 hover:text-white transition">Pricing</a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white transition">How It Works</a>
            <a href="#faq" className="text-slate-300 hover:text-white transition">FAQ</a>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
          
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-white transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-white transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-slate-300 hover:text-white transition">Features</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition">Pricing</a>
              <a href="#how-it-works" className="text-slate-300 hover:text-white transition">How It Works</a>
              <a href="#faq" className="text-slate-300 hover:text-white transition">FAQ</a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition w-fit"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-blue-300">Trusted by 500+ Digital Marketing Agencies & Freelancers - Bulk Business Leads in India</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Bulk Business Leads & B2B Business Contact Database{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
            Ready to Use
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-3xl mx-auto">
          Verified business owner data with phone numbers and contact details. City-wise & category-wise business leads delivered in Google Sheets.
          <br className="hidden md:block" />
          Perfect for digital marketing agencies, freelancers, SMMA, and sales teams. Ready business database for WhatsApp marketing & cold calling.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg shadow-blue-500/25"
          >
            <Download className="w-5 h-5" />
            Get Free Sample
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg shadow-green-500/25"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us Now
          </a>
        </div>
        
        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '50K+', label: 'Leads Delivered' },
            { number: '500+', label: 'Happy Clients' },
            { number: '100+', label: 'Cities Covered' },
            { number: '30 Min', label: 'Delivery Time' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">{stat.number}</div>
              <div className="text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeProvide() {
  const features = [
    { icon: Building2, text: 'Business Name' },
    { icon: Target, text: 'Category (City-wise & Category-wise)' },
    { icon: Phone, text: 'Phone Number (Business Owner Contact)' },
    { icon: MapPin, text: 'City (Ready Business Directory Data)' },
    { icon: Home, text: 'Address (Complete Contact Details)' },
    { icon: MapPin, text: 'Google Maps Link (Google Business Listing Data)' },
  ];
  
  return (
    <section id="features" className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What You Get in Our Business Contact Database</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Clean & filtered business owner data with verified phone numbers and addresses. Google Business Profile data ready for outreach.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/50 transition"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-lg font-medium">{feature.text}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-6 py-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-300">Clean & verified business phone numbers & addresses - Perfect for WhatsApp marketing & cold calling</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoIsThisFor() {
  const audiences = [
    { icon: Building2, title: 'Digital Marketing Agencies', desc: 'Scale your client acquisition with verified B2B business leads' },
    { icon: Users, title: 'Freelancers & SMMA', desc: 'Find local business leads faster - affordable bulk leads' },
    { icon: TrendingUp, title: 'Sales Teams', desc: 'Fill your pipeline instantly with ready-to-use business contact database' },
    { icon: Target, title: 'SMMA Owners', desc: 'City-wise business leads for WhatsApp marketing & cold calling' },
    { icon: Home, title: 'Real Estate Marketers', desc: 'Builder & property dealer leads - verified business owner data' },
    { icon: Briefcase, title: 'Lead Generation Experts', desc: 'Offer Google Business leads to your clients - download in Google Sheet' },
  ];
  
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Who Should Buy Bulk Business Leads in India?</h2>
          <p className="text-slate-400">Perfect for professionals who need verified business owner contacts & phone numbers</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition group"
            >
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition">
                <audience.icon className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{audience.title}</h3>
              <p className="text-slate-400">{audience.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: 'Starter Pack',
      leads: '1,000 Business Leads',
      price: '₹499',
      popular: false,
    },
    {
      name: 'Growth Pack - Most Popular',
      leads: '5,000 City-wise Business Leads',
      price: '₹1,499',
      popular: true,
    },
    {
      name: 'Agency Pack',
      leads: '10,000 Verified Business Contacts',
      price: '₹1,999',
      popular: false,
    },
    {
      name: 'Custom B2B Leads',
      leads: 'Category-wise Business Data',
      price: 'Starting ₹5,999',
      popular: false,
    },
  ];
  
  return (
    <section id="pricing" className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Affordable Business Leads Pricing - Buy Bulk Leads Online</h2>
          <p className="text-slate-400">No hidden fees. Download ready-to-use business leads in Google Sheets format.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-slate-800/50 border rounded-2xl p-6 ${
                plan.popular
                  ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                  : 'border-slate-700/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-slate-400 mb-4">{plan.leads}</p>
              <div className="text-3xl font-bold text-white mb-6">{plan.price}</div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-3 rounded-xl font-medium transition ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition"
          >
            <Download className="w-5 h-5" />
            Get Free Sample of Business Leads Before Purchase - Verify Data Quality
          </a>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { step: '01', title: 'Choose City & Business Category', desc: 'Select your target location and business type from our database' },
    { step: '02', title: 'Get Free Sample - Verified Data', desc: 'Receive sample business leads with phone numbers to verify quality' },
    { step: '03', title: 'Secure Payment', desc: 'Simple UPI/Bank transfer - download links shared immediately' },
    { step: '04', title: 'Access Google Sheet', desc: 'Business contact list delivered in Google Sheets within 30 minutes' },
  ];
  
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Get Business Leads - Simple 4-Step Process</h2>
          <p className="text-slate-400">Download verified B2B business contact data in minutes</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 h-full">
                <div className="text-4xl font-bold text-blue-500/30 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-slate-400">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-slate-700"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    { icon: CheckCircle, text: 'Verified phone numbers & business addresses' },
    { icon: Zap, text: 'Fast 30-minute delivery in Google Sheets' },
    { icon: CreditCard, text: 'Affordable pricing - pay per leads' },
    { icon: HeartHandshake, text: 'Human support via WhatsApp' },
    { icon: Clock, text: 'No subscription - one-time payment' },
  ];
  
  return (
    <section className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-slate-800/30 border border-slate-700/30 rounded-xl p-5"
            >
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <reason.icon className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-lg">{reason.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: 'Is this verified business data & phone numbers?',
      answer: 'Yes! We provide clean, filtered & verified publicly available business data from Google Business Profiles. All data is sourced from public directories and formatted in Google Sheets for instant use.',
    },
    {
      question: 'How are the business leads delivered?',
      answer: 'All business leads are delivered as a Google Sheets link within 30 minutes after payment confirmation. You can download, share, and import the data directly.',
    },
    {
      question: 'Can I get a free sample of business leads?',
      answer: 'Absolutely! We provide free sample city-wise business leads to verify data quality before purchase. Just message on WhatsApp to request your free sample.',
    },
    {
      question: 'What cities and categories do you cover?',
      answer: 'We cover 100+ cities across India with multiple business categories. Need specific cities or categories? Contact us on WhatsApp and we can provide custom city-wise or category-wise business leads.',
    },
    {
      question: 'Can I get custom business leads data?',
      answer: 'Yes! We provide custom B2B business leads for any city or category. Just share your requirements (city, category, location) on WhatsApp and we\'ll prepare custom business contact lists.',
    },
  ];
  
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  return (
    <section id="faq" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-slate-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Start Growing Your Business Today - Get Verified Bulk Business Leads
        </h2>
        <p className="text-xl text-slate-400 mb-8">
          Download city-wise & category-wise business contact lists in Google Sheets. Perfect for cold calling, WhatsApp marketing & telecalling.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-whatsapp hover:bg-green-600 text-white px-10 py-5 rounded-xl font-semibold text-xl transition shadow-lg shadow-green-500/25"
        >
          <MessageCircle className="w-6 h-6" />
          Get Free Business Leads Sample on WhatsApp
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Bulk Leads</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 hover:bg-whatsapp rounded-lg flex items-center justify-center transition"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p className="mb-2">
            We provide publicly available business contact data sourced from Google Business Profiles & local business directories for marketing & B2B outreach purposes.
          </p>
          <p>
            Bulk Leads is an independent service provider. We are not affiliated with Google, Google Maps, or any other platform. We provide clean business lead lists for agencies, freelancers & sales teams.
          </p>
          <p className="mt-4">
            © {new Date().getFullYear()} Bulk Leads. All rights reserved. | Buy Bulk Business Leads Online | City-wise Business Contact Database | B2B Business Leads in India
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition hover:scale-110"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
}

export default App;
