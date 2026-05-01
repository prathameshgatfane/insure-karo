import { useState, useEffect } from "react";
import Ballpit from "../components/ui/BallPit";
import { ShieldCheck, Heart, Car, Bike, ArrowRight, Star, Users, CheckCircle2, X, ChevronLeft, ChevronRight, MessageSquare, PlusCircle, Timer, Smile, Headphones, Layers, CreditCard, FileText, ChevronDown} from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const Home = () => {
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      text: "I recently switched to this Insurance and I'm thoroughly impressed! Their app is incredibly user-friendly, making it easy to purchase and manage policies. The claims process is also seamless and hassle-free.",
      author: "Sahil Roy",
      role: "Customer",
      rating: 5
    },
    {
      text: "The 7-minute claim settlement is not just a marketing gimmick. I actually got my car repair claim approved in less than 10 minutes. Unbelievable efficiency!",
      author: "Ananya Sharma",
      role: "Policy Holder",
      rating: 5
    },
    {
      text: "Excellent support team. They guided me through my health insurance renewal at 2 AM. Truly 24/7 service that cares about customers.",
      author: "Rahul Mehta",
      role: "Health Insured",
      rating: 5
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const [activePartnerFilter, setActivePartnerFilter] = useState("General");

  const partnerCategories = ["General", "Car", "Bike", "Health", "Term", "Life", "Investment", "Business", "Travel"];

  const partnersByCategory = {
    General: [
      { name: "Bajaj General Insurance", logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BAGIC_logo_R1.svg" },
      { name: "HDFC ERGO Insurance", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "New India Assurance", logo: "https://www.newindia.co.in/assets/images/NIA_logo.png" },
      { name: "Tata AIG Insurance", logo: "https://www.tataaig.com/TataAigLogoNew.svg" },
      { name: "ICICI Lombard", logo: "https://www.icicilombard.com/docs/default-source/assets/home-revamp/images/il-logo.png?ver=03012025" },
      { name: "Cholamandalam Insurance", logo: "https://www.cholainsurance.com/o/chola-corporate-theme/images/logo.png" },
    ],
    Car: [
      { name: "HDFC ERGO", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "ICICI Lombard", logo: "https://www.icicilombard.com/docs/default-source/assets/home-revamp/images/il-logo.png?ver=03012025" },
      { name: "Bajaj Allianz", logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BAGIC_logo_R1.svg" },
      { name: "Tata AIG", logo: "https://www.tataaig.com/TataAigLogoNew.svg" },
      { name: "Acko Insurance", logo: "https://acko-brand.ackoassets.com/brand/vector-svg/gradient/gradient-horizontal.svg" },
    ],
    Bike: [
      { name: "Bajaj Allianz", logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BAGIC_logo_R1.svg" },
      { name: "HDFC ERGO", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "New India Assurance", logo: "https://www.newindia.co.in/assets/images/NIA_logo.png" },
      { name: "Acko Insurance", logo: "https://acko-brand.ackoassets.com/brand/vector-svg/gradient/gradient-horizontal.svg" },
    ],
    Health: [
      { name: "Star Health", logo: "https://d28c6jni2fmamz.cloudfront.net/star_health_new_logo_4a65bab316.svg" },
      { name: "Niva Bupa", logo: "https://www.nivabupa.com/home-page-images/logo-bar-images/Niva-Bupa-Logo.svg" },
      { name: "Care Health", logo: "https://www.careinsurance.com/images/care_health_insurance_logo.svg" },
      { name: "HDFC ERGO Health", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "ICICI Lombard Health", logo: "https://www.icicilombard.com/docs/default-source/assets/home-revamp/images/il-logo.png?ver=03012025" },
    ],
    Term: [
      { name: "LIC of India", logo: "https://licindia.in/documents/d/guest/lic_log_updated" },
      { name: "HDFC Life", logo: "https://www.hdfclife.com/content/dam/hdfclifeinsurancecompany/HDFCLife25Yearslogo-min.png" },
      { name: "ICICI Prudential", logo: "https://www.iciciprulife.com/content/dam/aem-production-artifact/header/logo1.png" },
      { name: "Max Life", logo: "https://www.axismaxlife.com/static-page/assets/homepage/axis-max-life-insurance-logo.svg" },
    ],
    Life: [
      { name: "LIC of India", logo: "https://licindia.in/documents/d/guest/lic_log_updated" },
      { name: "SBI Life", logo: "https://www.sbilife.co.in/sites/SBILife/NewHomePage/images/SBI_Logo.png" },
      { name: "HDFC Life", logo: "https://www.hdfclife.com/content/dam/hdfclifeinsurancecompany/HDFCLife25Yearslogo-min.png" },
      { name: "Tata AIA Life", logo: "https://www.tataaia.com/content/dam/tataaialifeinsurancecompanylimited/navigations/new-navigation-icon/Mobile-25-logo.svg" },
    ],
    Investment: [
      { name: "HDFC Life", logo: "https://www.hdfclife.com/content/dam/hdfclifeinsurancecompany/HDFCLife25Yearslogo-min.png" },
      { name: "ICICI Prudential", logo: "https://www.iciciprulife.com/content/dam/aem-production-artifact/header/logo1.png" },
      { name: "SBI Life", logo: "https://www.sbilife.co.in/sites/SBILife/NewHomePage/images/SBI_Logo.png" },
    ],
    Business: [
      { name: "HDFC ERGO", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "Bajaj Allianz", logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BAGIC_logo_R1.svg" },
      { name: "Tata AIG", logo: "https://www.tataaia.com/content/dam/tataaialifeinsurancecompanylimited/navigations/new-navigation-icon/Mobile-25-logo.svg" },
      { name: "New India Assurance", logo: "https://www.newindia.co.in/assets/images/NIA_logo.png" },
    ],
    Travel: [
      { name: "Bajaj Allianz", logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BAGIC_logo_R1.svg" },
      { name: "HDFC ERGO", logo: "https://www.hdfcergo.com/images/default-source/car/logo_hdfc.png" },
      { name: "ICICI Lombard", logo: "https://www.iciciprulife.com/content/dam/aem-production-artifact/header/logo1.png" },
      { name: "Tata AIG", logo: "https://www.tataaig.com/TataAigLogoNew.svg" },
    ],
  };

  const currentPartners = partnersByCategory[activePartnerFilter] || [];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0 opacity-80">
          <Ballpit
            count={110}
            minSize={0.6}
            maxSize={1.4}
            colors={[0x3b22b2, 0xffffff, 0x111111, 0x555555, 0x8888ff]}
            ambientColor={0xffffff}
            ambientIntensity={1}
            lightIntensity={300}
            materialParams={{
              metalness: 0.6,
              roughness: 0.4,
              clearcoat: 1,
              clearcoatRoughness: 0.1
            }}
          />
        </div>

        <div className={`container mx-auto px-4 relative z-10 flex flex-col items-center text-center transition-all duration-700 ${showQuoteForm ? 'scale-90 opacity-40 blur-sm pointer-events-none' : 'scale-100 opacity-100'}`}>
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="text-xs font-bold text-white/70 tracking-tight uppercase">Top Ranker</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight mb-8 max-w-5xl">
            Lets Find You The Best <span className="text-primary italic">Insurance</span>, <br className="hidden md:block" />
            Quick, Easy and Hassle Free
          </h1>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setShowQuoteForm(true)}
              className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-primary hover:text-white transition-all shadow-xl shadow-white/5 active:scale-95"
            >
              Get a Quote
            </button>
            <button className="bg-white/5 text-white border border-white/10 backdrop-blur-md px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Glassy Quote Form Modal */}
        {showQuoteForm && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in zoom-in duration-300 px-6">
            <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 shadow-2xl overflow-hidden relative">
              <button
                onClick={() => setShowQuoteForm(false)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-10">
                <div className="mb-8">
                  <h2 className="text-3xl font-black text-white tracking-tighter mb-2">Get a Quote</h2>
                  <p className="text-white/60 font-medium">Fill in the details to get started.</p>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-4">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-4">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-4">Insurance Type</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white appearance-none focus:outline-none focus:border-primary focus:bg-white/10 transition-all">
                      <option className="bg-black">Health Insurance</option>
                      <option className="bg-black">Car Insurance</option>
                      <option className="bg-black">Life Insurance</option>
                      <option className="bg-black">Bike Insurance</option>
                    </select>
                  </div>

                  <button className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg mt-6 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95">
                    Search Best Plans
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* New Products Section - Inspired by Screenshot */}
      <section className="py-24 bg-white relative z-10 overflow-hidden">
        {/* Further Lightened Background Glows */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-50 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[180px] rounded-full pointer-events-none opacity-40" />

        <div className="container mx-auto px-6 relative">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 tracking-tighter leading-[1] max-w-3xl">
              Have an award-winning <br />
              <span className="text-primary italic">insurer</span> by your side
            </h2>

            <div className="flex flex-wrap gap-8 md:gap-12">
              {/* Award 1 */}
              <div className="flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 p-2 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500 overflow-hidden relative backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/11200/11200057.png"
                    alt="India's #1"
                    className="w-full h-full object-contain relative z-10 filter"
                  />
                </div>
                <div>
                  <p className="text-gray-900 font-black text-base tracking-tight leading-none mb-1">India's #1*</p>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Insurance Website</p>
                </div>
              </div>
              {/* Award 2 */}
              <div className="flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 p-2 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500 overflow-hidden relative backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/11200/11200021.png"
                    alt="Best Insurer"
                    className="w-full h-full object-contain relative z-10 filter"
                  />
                </div>
                <div>
                  <p className="text-gray-900 font-black text-base tracking-tight leading-none mb-1">Best Direct</p>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Insurer 2025</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Life Insurance Card */}
            <div className="lg:col-span-5 group relative bg-white-80 backdrop-blur-xl rounded-[3.5rem] border border-gray-100 p-12 transition-all duration-700 hover:border-primary/30 hover:bg-primary/5 min-h-[550px] flex flex-col justify-between overflow-hidden shadow-2xl shadow-gray-200/50">
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000"
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-700 group-hover:scale-105"
                  alt="Family"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-white/10 to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-5 py-2.5 rounded-full mb-8">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-xs font-black text-primary uppercase tracking-widest">Coverage from ₹25 L to ₹100 Cr</span>
                </div>

                <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-6 leading-[1.1]">
                  Protect your <br />
                  family with our <br />
                  <span className="text-primary italic">pure life insurance</span>
                </h3>
                <p className="text-gray-750 font-medium text-lg tracking-tight mb-6">Not mixed with any returns or jargons.</p>
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <button className="w-16 h-16 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-primary hover:text-white transition-all group/btn shadow-xl shadow-black/5 active:scale-90">
                  <ArrowRight className="w-7 h-7 -rotate-45 group-hover/btn:rotate-0 transition-transform" />
                </button>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-primary flex items-center justify-center text-[10px] font-black text-white">
                    10M+
                  </div>
                </div>
              </div>
            </div>

          {/* Grid of smaller cards */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Car Insurance */}
              <div className="group relative bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-gray-100 p-8 transition-all duration-500 hover:border-primary/30 hover:bg-primary/5 flex flex-col justify-between overflow-hidden min-h-[300px]">
                
                {/* Background Image */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800"
                    alt="Car"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-white/30 to-transparent" />
                </div>

                <div className="absolute top-0 right-0 w-48 h-48 -mr-16 -mt-16 bg-primary/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-all" />

                <div className="relative z-10">
                  <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Car insurance</h4>
                  <p className="text-primary text-xs font-black uppercase tracking-widest mb-6">Simple prices. Super fast claims.</p>

                  <div className="inline-flex items-center gap-2 bg-white border border-gray-100 px-4 py-2 rounded-full mb-6 group-hover:bg-primary/10 transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] font-black text-gray-620">Starting at just ₹2094*</span>
                  </div>
                </div>

                <button className="relative z-10 w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </button>
              </div>


              {/* Health Insurance */}
              <div className="group relative bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-gray-100 p-8 transition-all duration-500 hover:border-red-500/30 hover:bg-red-50 flex flex-col justify-between overflow-hidden min-h-[300px]">

                <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800"
                    alt="Health"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-white/30 to-transparent" />
                </div>

                <div className="absolute top-0 right-0 w-48 h-48 -mr-16 -mt-16 bg-red-400/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-red-500/10 transition-all" />

                <div className="relative z-10">
                  <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Health insurance</h4>
                  <p className="text-primary text-xs font-black uppercase tracking-widest mb-6">100% hospital bill payments</p>

                  <div className="inline-flex items-center gap-2 bg-white border border-gray-100 px-4 py-2 rounded-full mb-6 group-hover:bg-red-50 transition-colors">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
                    <span className="text-[10px] font-black text-gray-500">From ₹600/month</span>
                  </div>
                </div>

                <button className="relative z-10 w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center hover:bg-red-500 hover:text-white hover:border-red-500 transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </button>
              </div>


              {/* Bike Insurance */}
              <div className="group relative bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-gray-100 p-8 transition-all duration-500 hover:border-primary/30 hover:bg-primary/5 flex flex-col justify-between overflow-hidden min-h-[300px]">

                <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800"
                    alt="Bike"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-white/30 to-transparent" />
                </div>

                <div className="absolute top-0 right-0 w-48 h-48 -mr-16 -mt-16 bg-primary/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-all" />

                <div className="relative z-10">
                  <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Bike insurance</h4>
                  <p className="text-gray-620 text-[11px] font-medium leading-relaxed mb-6">Insure your bike or scooter in just 1 minute</p>
                </div>

                <button className="relative z-10 w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </button>
              </div>


              {/* Travel Insurance */}
              <div className="group relative bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-gray-100 p-8 transition-all duration-500 hover:border-primary/30 hover:bg-primary/5 flex flex-col justify-between overflow-hidden min-h-[300px]">

                <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
                    alt="Travel"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-white/30 to-transparent" />
                </div>

                <div className="absolute top-0 right-0 w-48 h-48 -mr-16 -mt-16 bg-yellow-500/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-yellow-500/20 transition-all" />

                <div className="relative z-10">
                  <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Traveling soon?</h4>
                  <p className="text-primary text-xs font-black uppercase tracking-widest mb-4">Travel Insurance</p>
                  <p className="text-gray-620 text-[11px] font-medium">with emergency medical coverage in 150+ countries</p>
                </div>

                <button className="relative z-10 w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Trust & Claims Section */}
      <section className="py-24 bg-[#0a0a0a] relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 animate-slide-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight mb-6">
              Your trust isn't assumed, its <span className="text-primary italic">earned</span>
            </h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 max-w-5xl mx-auto">
              <div className="flex flex-col items-center group">
                <span className="text-5xl lg:text-6xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">7 mins</span>
                <p className="text-white/60 font-bold text-sm tracking-tight">Fastest claim settlement</p>
                <div className="h-1 w-0 bg-primary group-hover:w-12 transition-all mt-4" />
              </div>
              <div className="flex flex-col items-center group border-x border-white/10 h-full">
                <span className="text-5xl lg:text-6xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">98.8%</span>
                <p className="text-white/60 font-bold text-sm tracking-tight">Claims settled in 1 week</p>
                <div className="h-1 w-0 bg-primary group-hover:w-12 transition-all mt-4" />
              </div>
              <div className="flex flex-col items-center group">
                <span className="text-5xl lg:text-6xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">24x7</span>
                <p className="text-white/60 font-bold text-sm tracking-tight">Instant claims support</p>
                <div className="h-1 w-0 bg-primary group-hover:w-12 transition-all mt-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Claims Card (Phone Mockup) */}
            <div className="bg-white/[0.30] rounded-[3.5rem] p-12 flex flex-col items-center text-center overflow-hidden border border-white/10 group">
              <h3 className="text-3xl font-black text-white tracking-tighter mb-10">Claims shouldn't be hard</h3>

              {/* Phone Frame */}
              <div className="relative w-72 h-[500px] bg-black rounded-[3rem] border-8 border-[#1a1a1a] shadow-2xl overflow-hidden group-hover:translate-y-4 transition-transform duration-700">
                <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 flex justify-center pt-1.5">
                  <div className="w-16 h-3.5 bg-[#1a1a1a] rounded-full" />
                </div>

                <div className="absolute inset-0 bg-white p-6 pt-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Claim</p>
                      <p className="text-sm font-black text-gray-900 leading-none">File a claim</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3 text-left w-4/5 animate-fade-in">
                      <p className="text-[11px] font-medium text-gray-600">Tell us what happened</p>
                    </div>
                    <div className="bg-primary rounded-2xl rounded-tr-none p-3 text-right w-4/5 ml-auto text-white shadow-lg shadow-primary/20 animate-slide-up">
                      <p className="text-[11px] font-bold">My car got damaged in an accident</p>
                    </div>
                    <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3 text-left w-4/5 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                      <p className="text-[11px] font-medium text-gray-600">Upload photos of your car</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div className="aspect-video bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center">
                        <PlusCircle className="w-4 h-4 text-gray-300" />
                      </div>
                      <div className="aspect-video bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center">
                        <PlusCircle className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-6 inset-x-6">
                    <button className="w-full bg-primary text-white py-3 rounded-xl font-black text-xs shadow-lg shadow-primary/30">
                      Submit Claim
                    </button>
                  </div>
                </div>
              </div>
            </div>

          {/* Promises Card (Carousel) */}
<div className="bg-white/[0.30] rounded-[3.5rem] p-12 flex flex-col justify-between border border-white/10 group relative">
  <div className="text-center">
    <h3 className="text-3xl font-black text-white tracking-tighter mb-16">
      Promises made. Promises kept.
    </h3>

    <div className="relative overflow-hidden min-h-[300px] flex items-center">
      {testimonials.map((item, index) => {

        const images = [
          "https://randomuser.me/api/portraits/men/32.jpg",
          "https://randomuser.me/api/portraits/women/44.jpg",
          "https://randomuser.me/api/portraits/men/76.jpg"
        ];

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 flex flex-col items-center ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="flex gap-1 mb-6">
              {[...Array(item.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-500 fill-yellow-500"
                />
              ))}
            </div>

            <p className="text-lg md:text-xl font-medium text-white/80 leading-relaxed italic mb-8 max-w-md">
              "{item.text}"
            </p>

            <div className="flex items-center gap-4">
              
              {/* Profile Image */}
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                <img
                  src={images[index]}
                  alt={item.author}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>

              <div className="text-left">
                <p className="font-black text-white">{item.author}</p>
                <p className="text-xs font-bold text-primary uppercase tracking-widest">
                  {item.role}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>

  <div className="flex items-center justify-center gap-10 mt-12 pb-4">
    <button
      onClick={prevSlide}
      className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:border-white hover:text-black transition-all shadow-sm"
    >
      <ChevronLeft className="w-6 h-6" />
    </button>

    <div className="bg-white text-black px-8 py-3 rounded-full font-black text-sm cursor-pointer hover:bg-primary hover:text-white transition-colors shadow-xl">
      View more
    </div>

    <button
      onClick={nextSlide}
      className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:border-white hover:text-black transition-all shadow-sm"
    >
      <ChevronRight className="w-6 h-6" />
    </button>
  </div>

  {/* Decorative elements */}
  <div className="absolute top-10 right-10 opacity-5">
    <MessageSquare className="w-32 h-32 text-primary" />
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white relative z-10 border-t border-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-6">
              Benefits of <span className="text-primary italic">InsureKaro</span>
            </h2>
            <p className="text-gray-500 font-medium text-lg">
              Understand your Insurance policy options. Identify the best value. Enjoy peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Benefit 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-3xl bg-purple-50 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:rotate-6 transition-all duration-500">
                <Timer className="w-10 h-10 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">5 Minutes Policy Issuance*</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium px-4">
                Say no to spending hours and days in queues doing the paperwork for your Insurance policy. Get your Insurance issued instantly with InsureKaro. The entire process from selecting the best insurance policy to getting it issued takes just 5 minutes on InsureKaro.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-3xl bg-blue-50 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:-rotate-6 transition-all duration-500">
                <Smile className="w-10 h-10 text-blue-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">Over 15 Mn+ Happy Customers</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium px-4">
                InsureKaro is becoming a household name in India. Till now we have been successful in providing a delightful experience to more than 15 Mn+ customers with the help of our transparent and quick process, a dedicated support team along with the availability of numerous insurers.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-3xl bg-emerald-50 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:rotate-6 transition-all duration-500">
                <Headphones className="w-10 h-10 text-emerald-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">Dedicated Support Team</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium px-4">
                Our dedicated support team is available for your assistance all the 7 days. Feel free to reach out to us in case of any confusion - be it related to the purchase of an insurance policy or assistance during the settlement of a claim, our team of experts is at your service all days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-[#0a0a0a] relative z-10 border-t border-white/5 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-4">
              Our Insurance Partners
            </h2>
            <p className="text-white/60 font-medium text-sm">
              We're associated with indias popular insurance companies.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {partnerCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActivePartnerFilter(category)}
                className={`pb-2 -mb-2 border-b-2 font-bold text-sm transition-colors ${activePartnerFilter === category ? 'border-primary text-primary' : 'border-transparent text-white/40 hover:text-white'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Marquee Row */}
        <div className="relative w-full pb-8">
          {/* Gradient Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

          {/* Infinite Scroll Container */}
          <div className="flex w-fit animate-marquee">
            {/* Duplicate array for seamless looping */}
            {[...currentPartners, ...currentPartners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 w-64 bg-white/[0.90] border border-white/10 rounded-2xl mx-3 p-6 flex flex-col items-center justify-between group hover:shadow-xl hover:border-white/20 transition-all cursor-pointer h-40"
              >
                <div className="flex-1 flex items-center justify-center w-full mb-4">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-12 max-w-[80%] object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
                <p className="text-xs font-bold text-black/80 text-center w-full truncate">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter">
              How <span className="text-primary italic">InsureKaro</span> Works?
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-center gap-12 lg:gap-0 max-w-6xl mx-auto relative">
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center text-center relative z-10 px-6">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-xl shadow-black/5 flex items-center justify-center mb-8 border border-gray-100 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-black text-gray-900 mb-3 tracking-tight">Fill in Your Details</h4>
              <p className="text-gray-500 text-xs font-bold leading-relaxed px-4">
                Fill in your details and get insurance policy premium quotes from top-rated insurers instantly.
              </p>
            </div>

            {/* Arrow 1 */}
            <div className="hidden lg:flex flex-[0.5] items-center justify-center pt-10">
              <svg width="100" height="20" viewBox="0 0 100 20" fill="none" className="text-primary/20">
                <path d="M5 10Q50 20 95 10" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M90 5L95 10L90 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center text-center relative z-10 px-6">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-xl shadow-black/5 flex items-center justify-center mb-8 border border-gray-100 group-hover:scale-110 transition-transform">
                <Layers className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-black text-gray-900 mb-3 tracking-tight">Select a Plan</h4>
              <p className="text-gray-500 text-xs font-bold leading-relaxed px-4">
                From numerous available quotes, choose the one that best suits your requirements and budget.
              </p>
            </div>

            {/* Arrow 2 */}
            <div className="hidden lg:flex flex-[0.5] items-center justify-center pt-10">
              <svg width="100" height="20" viewBox="0 0 100 20" fill="none" className="text-primary/20">
                <path d="M5 10Q50 0 95 10" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M90 5L95 10L90 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center text-center relative z-10 px-6">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-xl shadow-black/5 flex items-center justify-center mb-8 border border-gray-100 group-hover:scale-110 transition-transform">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-black text-gray-900 mb-3 tracking-tight">Make Payment and Sit Back</h4>
              <p className="text-gray-500 text-xs font-bold leading-relaxed px-4">
                Pay online and get your policy right away in your inbox.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Help / FAQ Section */}
      <section className="py-24 bg-[#0a0a0a] relative z-10 overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">

          {/* Top Half: Orb & Chat Now */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-16">

            {/* Left Graphics (Orb) */}
            <div className="flex-1 relative flex items-center justify-center min-h-[300px]">
              {/* Orb */}
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 shadow-[0_0_80px_rgba(109,40,217,0.5)] relative flex items-center justify-center animate-pulse">
                {/* Eyes */}
                <div className="flex gap-4 mb-4">
                  <div className="w-4 h-7 bg-white rounded-full"></div>
                  <div className="w-4 h-7 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Floating Bubbles */}
              <div className="absolute top-10 -left-6 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold py-2 px-4 rounded-xl rounded-br-none max-w-[140px] shadow-xl">
                Need to make changes to your policy?
              </div>
              <div className="absolute top-4 right-0 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold py-2 px-4 rounded-xl rounded-bl-none max-w-[120px] shadow-xl">
                Do you want to raise a claim?
              </div>
              <div className="absolute bottom-10 -left-4 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold py-2 px-4 rounded-xl rounded-tr-none max-w-[140px] shadow-xl">
                Can I switch my current policy to InsureKaro?
              </div>
              <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold py-2 px-4 rounded-xl rounded-tl-none max-w-[140px] shadow-xl">
                Check network hospitals near you
              </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">
                How can we help?
              </h2>
              <button className="bg-white text-black px-12 py-4 rounded-2xl font-black text-lg hover:bg-primary hover:text-white transition-all shadow-xl hover:scale-105 active:scale-95 mb-6">
                Chat now
              </button>
              <div className="flex items-center gap-2 text-xs font-bold text-white/60 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Available 24 x 7 <span className="mx-2">|</span>
                <Timer className="w-4 h-4" /> Quick replies
              </div>
            </div>
          </div>

          {/* Bottom Half: Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Action Card 1 */}
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-between group hover:bg-white/[0.05] transition-all">
              <div>
                <h3 className="text-2xl font-black text-white mb-8">Policy quick actions</h3>

                <div className="space-y-2 mb-8">
                  {[
                    { icon: ShieldCheck, text: "Raise a claim" },
                    { icon: Timer, text: "Get update on existing claims" },
                    { icon: FileText, text: "Make changes to policy" },
                    { icon: CheckCircle2, text: "Renew policy" },
                    { icon: FileText, text: "Download policy or e-cards" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/10 group/item">
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5 text-white/50 group-hover/item:text-primary transition-colors" />
                        <span className="text-sm font-bold text-white/80 group-hover/item:text-white">{item.text}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover/item:translate-x-1 group-hover/item:text-white transition-all" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex items-center justify-between gap-4 mt-auto">
                <input
                  type="text"
                  placeholder="Ask something else..."
                  className="bg-transparent border-none outline-none text-white text-sm w-full px-4 placeholder:text-white/30"
                />
                <button className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Card 2 */}
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-between group hover:bg-white/[0.05] transition-all">
              <div>
                <h3 className="text-2xl font-black text-white mb-8">Explore insurance</h3>

                <div className="space-y-2 mb-8">
                  {[
                    { icon: CheckCircle2, text: "Check disease coverages" },
                    { icon: Layers, text: "Compare plans and prices" },
                    { icon: ArrowRight, text: "Switch to InsureKaro" },
                    { icon: FileText, text: "Learn how cashless claims work" },
                    { icon: Heart, text: "Check network hospitals" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/10 group/item">
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5 text-white/50 group-hover/item:text-primary transition-colors" />
                        <span className="text-sm font-bold text-white/80 group-hover/item:text-white">{item.text}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover/item:translate-x-1 group-hover/item:text-white transition-all" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex items-center justify-between gap-4 mt-auto">
                <input
                  type="text"
                  placeholder="Ask something else..."
                  className="bg-transparent border-none outline-none text-white text-sm w-full px-4 placeholder:text-white/30"
                />
                <button className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Calculators Section */}
      <section className="py-24 bg-white relative z-10 border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-[#1a1a1a] tracking-tight mb-4">Popular calculators</h2>
            <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-medium">
              Discover our user-friendly calculators tailored to help you make informed financial decisions. Our diverse range of insurance calculators ensures you find the perfect fit for your needs. Explore the options below to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Investment Calculators */}
            <div className="rounded-xl border border-gray-200 overflow-hidden flex flex-col bg-white hover:shadow-lg transition-shadow cursor-pointer">
              <div className="bg-[#fcedeb] p-6 flex justify-between items-center h-32 relative overflow-hidden">
                <h3 className="text-xl font-bold text-[#1a1a1a] max-w-[120px] leading-tight z-10">Investment calculators</h3>
                <img src="https://cdn-icons-png.flaticon.com/512/3135/3135679.png" alt="Investment" className="w-24 absolute right-0 bottom-0 opacity-90 drop-shadow-md translate-x-4 translate-y-4" />
              </div>
              <div className="flex flex-col">
                {['SIP Calculator', 'Income Tax Calculator', 'ULIP Calculator', 'NPS Calculator'].map((calc) => (
                  <div key={calc} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">{calc}</span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>

            {/* Health & Wellness */}
            <div className="rounded-xl border border-gray-200 overflow-hidden flex flex-col bg-white hover:shadow-lg transition-shadow cursor-pointer">
              <div className="bg-[#e4fcda] p-6 flex justify-between items-center h-32 relative overflow-hidden">
                <h3 className="text-xl font-bold text-[#1a1a1a] max-w-[140px] leading-tight z-10">Health & Wellness calculators</h3>
                <img src="https://cdn-icons-png.flaticon.com/512/2966/2966327.png" alt="Health" className="w-24 absolute right-0 bottom-0 opacity-90 drop-shadow-md translate-x-4 translate-y-2" />
              </div>
              <div className="flex flex-col">
                {['BMI Calculator', 'Ideal Weight Calculator', 'Calorie Calculator', 'Body Fat Calculator'].map((calc) => (
                  <div key={calc} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">{calc}</span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>

            {/* Term Insurance */}
            <div className="rounded-xl border border-gray-200 overflow-hidden flex flex-col bg-white hover:shadow-lg transition-shadow cursor-pointer">
              <div className="bg-[#e0f7fa] p-6 flex justify-between items-center h-32 relative overflow-hidden">
                <h3 className="text-xl font-bold text-[#1a1a1a] max-w-[140px] leading-tight z-10">Term Insurance calculators</h3>
                <img src="https://cdn-icons-png.flaticon.com/512/3233/3233483.png" alt="Term" className="w-24 absolute right-0 bottom-0 opacity-90 drop-shadow-md translate-x-2 translate-y-4" />
              </div>
              <div className="flex flex-col">
                {['Life Insurance Calculator', 'Term Insurance Calculator', 'Human Life Value Calculator', 'NRI Term Insurance Calculator'].map((calc) => (
                  <div key={calc} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">{calc}</span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="text-xs font-bold text-primary border border-primary rounded-full px-6 py-2.5 hover:bg-blue-50 transition-colors">
              View all health calculators ›
            </button>
            <button className="text-xs font-bold text-primary border border-primary rounded-full px-6 py-2.5 hover:bg-blue-50 transition-colors">
              View all financial calculators ›
            </button>
          </div>
        </div>
      </section>

      {/* Comprehensive Mega Footer */}
      <footer className="bg-[#111111] text-white pt-20 pb-10 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Top Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
            <div>
              <h4 className="font-extrabold text-sm mb-6 tracking-wide">Products</h4>
              <ul className="space-y-4 text-[13px] font-medium text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Car insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bike insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Health insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Life insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise solutions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-extrabold text-sm mb-6 tracking-wide">Company</h4>
              <ul className="space-y-4 text-[13px] font-medium text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Board of directors</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-extrabold text-sm mb-6 tracking-wide">Brand Hub</h4>
              <ul className="space-y-4 text-[13px] font-medium text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">All resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Customer stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Media Kit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Articles</a></li>
                <li><a href="#" className="hover:text-white transition-colors">E-books</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-extrabold text-sm mb-6 tracking-wide">Legal</h4>
              <ul className="space-y-4 text-[13px] font-medium text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Financials & disclosures</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & conditions</a></li>
              </ul>
            </div>
          </div>

          {/* Accordion Rows */}
          <div className="space-y-3 mb-16">
            {[
              "Auto products and services",
              "Health, life, and other services",
              "Travel",
              "Enterprise"
            ].map((title) => (
              <div key={title} className="bg-white/[0.03] hover:bg-white/[0.05] transition-colors border border-white/5 rounded-xl px-6 py-5 flex items-center justify-between cursor-pointer group">
                <span className="font-bold text-sm tracking-wide text-white/90">{title}</span>
                <ChevronDown className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" />
              </div>
            ))}
          </div>

          {/* Bottom Area */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 border-t border-white/10 pt-10">
            <div className="max-w-md">
              <div className="font-black text-2xl italic tracking-tighter mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                InsureKaro
              </div>
              <p className="font-bold text-sm mb-2 text-white/90">InsureKaro Technology & Services Private Limited</p>
              <p className="text-white/50 text-[11px] leading-relaxed font-medium">
                #36/5, Hustlehub One East, Somasandrapalya<br />
                27th Main Rd, Sector 2, HSR Layout, Bengaluru,<br />
                Karnataka 560102
              </p>
            </div>
            
            <div className="flex gap-4">
              {[FaInstagram, FaLinkedin, FaTwitter, FaYoutube, FaFacebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/[0.03] hover:bg-white/10 flex items-center justify-center transition-all border border-white/10 group">
                  <Icon className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Very bottom disclaimer */}
          <div className="mt-16 text-[9px] font-medium text-white/30 tracking-wider">
            <p className="mb-2">CIN: U74110KA2016PTC120161</p>
            <p>The use of images and brands are only for the purpose of indication and illustration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;