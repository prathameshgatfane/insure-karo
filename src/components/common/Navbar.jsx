import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ChevronDown, 
  Menu, 
  X, 
  ShieldCheck, 
  Heart, 
  Car, 
  Bike, 
  Briefcase, 
  Plane, 
  TrendingUp, 
  User, 
  PhoneCall, 
  FileText, 
  Search, 
  Download, 
  HelpCircle,
  MessageSquare,
  Newspaper,
  LogIn,
  MapPin
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      title: "Insurance",
      icon: <ShieldCheck className="w-4 h-4" />,
      items: [
        { name: "Health Insurance", icon: <Heart className="w-4 h-4 text-red-500" />, path: "/plans/health" },
        { name: "Car Insurance", icon: <Car className="w-4 h-4 text-blue-500" />, path: "/plans/car" },
        { name: "Bike Insurance", icon: <Bike className="w-4 h-4 text-purple-500" />, path: "/plans/bike" },
        { name: "Life Insurance", icon: <User className="w-4 h-4 text-green-500" />, path: "/plans/life" },
        { name: "Term Insurance", icon: <FileText className="w-4 h-4 text-orange-500" />, path: "/plans/term" },
        { name: "Investment", icon: <TrendingUp className="w-4 h-4 text-emerald-500" />, path: "/plans/investment" },
        { name: "Business Insurance", icon: <Briefcase className="w-4 h-4 text-indigo-500" />, path: "/plans/business" },
        { name: "Travel Insurance", icon: <Plane className="w-4 h-4 text-cyan-500" />, path: "/plans/travel" },
      ],
    },
    {
      title: "Insurance Advisors",
      icon: <User className="w-4 h-4" />,
      items: [
        { name: "Advisors in Maharashtra", icon: <MapPin className="w-4 h-4" /> },
        { name: "Advisors in Delhi", icon: <MapPin className="w-4 h-4" /> },
        { name: "Advisors in Gurgaon", icon: <MapPin className="w-4 h-4" /> },
        { name: "Advisors in Noida", icon: <MapPin className="w-4 h-4" /> },
        { name: "Advisors in Bangalore", icon: <MapPin className="w-4 h-4" /> },
        { name: "Advisors in Hyderabad", icon: <MapPin className="w-4 h-4" /> },
      ],
    },
    { title: "Renew", path: "/renew" },
    {
      title: "Support",
      icon: <HelpCircle className="w-4 h-4" />,
      items: [
        { name: "Renew Policy", icon: <FileText className="w-4 h-4" /> },
        { name: "Track Policy", icon: <Search className="w-4 h-4" /> },
        { name: "Download Policy", icon: <Download className="w-4 h-4" /> },
        { name: "Call us: +91 9876543210", icon: <PhoneCall className="w-4 h-4" /> },
      ],
    },
    {
      title: "Claim",
      icon: <ShieldCheck className="w-4 h-4" />,
      items: [
        { name: "File a new claim", icon: <FileText className="w-4 h-4" /> },
        { name: "Claim is already filed", icon: <MessageSquare className="w-4 h-4" /> },
        { name: "Know more about filing", icon: <HelpCircle className="w-4 h-4" /> },
        { name: "Track existing claim", icon: <Search className="w-4 h-4" /> },
      ],
    },
    {
      title: "News or Blog",
      icon: <Newspaper className="w-4 h-4" />,
      items: [
        { name: "Car Insurance News", path: "/blog/car" },
        { name: "Bike Insurance News", path: "/blog/bike" },
        { name: "Health Insurance News", path: "/blog/health" },
        { name: "Life Insurance News", path: "/blog/life" },
        { name: "Investment News", path: "/blog/investment" },
        { name: "Business News", path: "/blog/business" },
      ],
    },
  ];

  const expertOptions = [
    { name: "Helpline for new policy", icon: <PhoneCall className="w-4 h-4" /> },
    { name: "Helpline for existing policy", icon: <PhoneCall className="w-4 h-4" /> },
    { name: "Helpline for claim", icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <nav 
      className={`fixed top-4 inset-x-0 mx-auto z-50 transition-all duration-300 w-[95%] max-w-7xl px-6 py-3 rounded-full border border-white/10 ${
        scrolled ? "bg-black/60 backdrop-blur-xl shadow-2xl" : "bg-black/40 backdrop-blur-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform duration-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white">
              Insure<span className="text-primary italic">Karo</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <div 
                key={idx} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.items ? (
                  <button className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-white/80 hover:text-primary transition-colors rounded-lg">
                    {link.title}
                    <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === idx ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link to={link.path} className="px-3 py-2 text-xs font-bold text-white/80 hover:text-primary transition-colors rounded-lg">
                    {link.title}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {link.items && (
                  <div className={`absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top-left ${
                    activeDropdown === idx ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                  }`}>
                    <div className="p-2 grid gap-1">
                      {link.items.map((item, itemIdx) => (
                        <Link 
                          key={itemIdx}
                          to={item.path || "#"}
                          className="flex items-center gap-3 p-3 text-sm font-medium text-gray-600 hover:text-primary hover:bg-purple-50 rounded-xl transition-all group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                            {item.icon || <ChevronDown className="w-4 h-4 opacity-20" />}
                          </div>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Talk to Expert */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('expert')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/25">
                Talk to Expert
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'expert' ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top-right ${
                activeDropdown === 'expert' ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}>
                <div className="p-3 bg-primary/5 border-b border-primary/10">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider">Need Help?</p>
                </div>
                <div className="p-2 grid gap-1">
                  {expertOptions.map((opt, i) => (
                    <button key={i} className="flex items-center gap-3 p-3 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-purple-50 rounded-xl transition-all">
                      <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary">
                        {opt.icon}
                      </div>
                      {opt.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button className="px-4 py-2 text-xs font-bold text-white/80 hover:text-primary transition-colors flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              Sign In
            </button>

            <button className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-white/20">
              <User className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white border-t border-gray-100 p-4 shadow-xl">
          <div className="grid gap-2">
            {navLinks.map((link, idx) => (
              <div key={idx} className="grid gap-1">
                {link.items ? (
                  <>
                    <button 
                      onClick={() => setActiveDropdown(activeDropdown === idx ? null : idx)}
                      className="flex items-center justify-between p-3 text-lg font-bold text-gray-800 rounded-xl hover:bg-gray-50"
                    >
                      <span className="flex items-center gap-2">
                        {link.icon}
                        {link.title}
                      </span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${activeDropdown === idx ? "rotate-180" : ""}`} />
                    </button>
                    {activeDropdown === idx && (
                      <div className="grid grid-cols-2 gap-2 p-2 bg-gray-50 rounded-2xl mb-2">
                        {link.items.map((item, i) => (
                          <Link key={i} to={item.path || "#"} className="flex flex-col gap-1 p-3 text-xs font-bold text-gray-600 hover:text-primary">
                            {item.icon}
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link to={link.path} className="p-3 text-lg font-bold text-gray-800 rounded-xl hover:bg-gray-50 flex items-center gap-2">
                    {link.icon}
                    {link.title}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 mt-2 border-t border-gray-100 grid gap-3">
              <button className="w-full bg-black text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-black/10">
                Talk to Expert
              </button>
              <button className="w-full border-2 border-primary text-primary py-4 rounded-2xl font-black text-lg">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;