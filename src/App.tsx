import { useState } from "react";
import {
  Monitor,
  Keyboard,
  Cpu,
  BatteryCharging,
  Fan,
  MessageCircle,
  Facebook,
  Mail,
  Phone,
  ChevronRight,
  Wrench,
  Shield,
  Clock,
  Star,
  Menu,
  X,
} from "lucide-react";
import { cn } from "./utils/cn";

type Section = "home" | "services" | "contact";

const services = [
  {
    icon: Monitor,
    title: "Screen Repair",
    description:
      "Fixing broken or cracked screens with high-quality replacements. Ensure your screen is as good as new.",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    icon: Keyboard,
    title: "Keyboard Replacement",
    description:
      "If your laptop keys are sticking, missing, or malfunctioning, we offer complete keyboard replacements.",
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
  {
    icon: Cpu,
    title: "Motherboard Repair",
    description:
      "We repair and restore your motherboard for improved performance, even for complex issues.",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
  },
  {
    icon: BatteryCharging,
    title: "Battery Replacement",
    description:
      "If your battery is draining too quickly or not charging, we offer battery replacements for better power retention.",
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
  },
  {
    icon: Fan,
    title: "Laptop Fan Repair",
    description:
      "Prevent your laptop from overheating by repairing or replacing the fan to keep it running cool.",
    color: "from-rose-500 to-rose-600",
    bgColor: "bg-rose-50",
    textColor: "text-rose-600",
  },
];

const features = [
  {
    icon: Wrench,
    title: "Expert Technicians",
    description: "Skilled professionals with years of experience",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "All repairs come with a satisfaction guarantee",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick repairs so you get your laptop back sooner",
  },
  {
    icon: Star,
    title: "Affordable Prices",
    description: "Competitive pricing without compromising quality",
  },
];

export function App() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; section: Section }[] = [
    { label: "Home", section: "home" },
    { label: "Services", section: "services" },
    { label: "Contact Us", section: "contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Roboto', sans-serif" }}>
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 md:py-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-sm rounded-2xl mb-4 border border-white/20">
            <Monitor className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
            Shibambu<span className="text-blue-300">Cares</span>
          </h1>
          <p className="text-base md:text-xl text-blue-200 max-w-xl mx-auto">
            We are the solution to all your laptop repair needs!
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          {/* Desktop nav */}
          <div className="hidden md:flex justify-center gap-2 py-2">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => setActiveSection(item.section)}
                className={cn(
                  "px-6 py-2.5 rounded-lg text-base font-medium transition-all duration-200",
                  activeSection === item.section
                    ? "bg-blue-900 text-white shadow-lg shadow-blue-900/20"
                    : "text-blue-900 hover:bg-blue-50"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile nav */}
          <div className="md:hidden flex items-center justify-between py-3">
            <span className="font-bold text-blue-900 text-lg">ShibambuCares</span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-blue-900 hover:bg-blue-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() => {
                    setActiveSection(item.section);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2.5 rounded-lg text-base font-medium transition-all",
                    activeSection === item.section
                      ? "bg-blue-900 text-white"
                      : "text-blue-900 hover:bg-blue-50"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
          {/* Home Section */}
          {activeSection === "home" && (
            <div className="space-y-12 animate-fadeIn">
              {/* Hero */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="md:flex">
                  <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-4 w-fit">
                      Trusted Repair Service
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      Welcome to{" "}
                      <span className="text-blue-800">ShibambuCares!</span>
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                      Your one-stop solution for all laptop repair needs, including screen, battery,
                      motherboard, and more. We offer expert services to get your laptop running
                      like new again.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setActiveSection("services")}
                        className="inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20"
                      >
                        Our Services
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveSection("contact")}
                        className="inline-flex items-center gap-2 border-2 border-blue-900 text-blue-900 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors"
                      >
                        Contact Us
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 bg-gradient-to-br from-blue-900 to-indigo-900 p-8 md:p-12 flex items-center justify-center min-h-[250px]">
                    <div className="text-center text-white">
                      <div className="w-24 h-24 md:w-32 md:h-32 mx-auto bg-white/10 rounded-3xl flex items-center justify-center mb-4 border border-white/20">
                        <Wrench className="w-12 h-12 md:w-16 md:h-16 text-blue-300" />
                      </div>
                      <p className="text-xl md:text-2xl font-bold">"We are the solution"</p>
                      <p className="text-blue-300 mt-1">Professional laptop repairs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-8">
                  Why Choose Us?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {features.map((feature) => (
                    <div
                      key={feature.title}
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center group"
                    >
                      <div className="w-14 h-14 mx-auto bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-900 transition-colors">
                        <feature.icon className="w-7 h-7 text-blue-900 group-hover:text-white transition-colors" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-500">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Banner */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold mb-3">
                    Need Your Laptop Fixed?
                  </h3>
                  <p className="text-blue-200 mb-6 max-w-lg mx-auto">
                    Get in touch today for a quick diagnosis and affordable repair quote.
                  </p>
                  <button
                    onClick={() => setActiveSection("contact")}
                    className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    Get in Touch
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Services Section */}
          {activeSection === "services" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center mb-8">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-3">
                  What We Offer
                </span>
                <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
                  Our Laptop Repair Services
                </h2>
                <p className="text-gray-500 mt-2 max-w-lg mx-auto">
                  Professional repair services for all major laptop brands and models
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <div
                    key={service.title}
                    className={cn(
                      "bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group",
                      index === 0 && "md:col-span-2 lg:col-span-1"
                    )}
                  >
                    <div className={cn("h-2 bg-gradient-to-r", service.color)} />
                    <div className="p-6 md:p-8">
                      <div
                        className={cn(
                          "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                          service.bgColor
                        )}
                      >
                        <service.icon className={cn("w-7 h-7", service.textColor)} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-500 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="bg-white rounded-2xl shadow-md p-8 md:p-10 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Don't see your issue listed?
                </h3>
                <p className="text-gray-500 mb-6 max-w-lg mx-auto">
                  We handle a wide range of laptop problems. Reach out to us and describe your issue
                  — we'll find a solution!
                </p>
                <button
                  onClick={() => setActiveSection("contact")}
                  className="inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contact Us Now
                </button>
              </div>
            </div>
          )}

          {/* Contact Section */}
          {activeSection === "contact" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center mb-8">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-3">
                  Get In Touch
                </span>
                <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Contact Us</h2>
                <p className="text-gray-500 mt-2 max-w-lg mx-auto">
                  Reach out through any of the channels below — we're here to help!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* WhatsApp */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 group">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors">
                    <MessageCircle className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">WhatsApp</h3>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/0731643350"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-green-600 hover:text-green-700 font-medium transition-colors group/link"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="group-hover/link:underline">073 164 3350</span>
                    </a>
                    <a
                      href="https://wa.me/0810748011"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-green-600 hover:text-green-700 font-medium transition-colors group/link"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="group-hover/link:underline">081 074 8011</span>
                    </a>
                  </div>
                </div>

                {/* Facebook */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 group">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                    <Facebook className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Facebook</h3>
                  <a
                    href="https://facebook.com/WeFixTheIssueYouHave"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-blue-600 hover:text-blue-700 font-medium transition-colors group/link"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span className="group-hover/link:underline">We Fix The Issue You Have</span>
                  </a>
                </div>

                {/* Email */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 group">
                  <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-500 transition-colors">
                    <Mail className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Email</h3>
                  <a
                    href="mailto:gift.shibambu@outlook.com"
                    className="flex items-center gap-3 text-sky-600 hover:text-sky-700 font-medium transition-colors group/link"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span className="group-hover/link:underline">gift.shibambu@outlook.com</span>
                  </a>
                </div>
              </div>

              {/* Slogan Card */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-10 md:p-14 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto bg-white/15 rounded-2xl flex items-center justify-center mb-5 border border-white/20">
                    <Wrench className="w-8 h-8 text-blue-300" />
                  </div>
                  <p className="text-3xl md:text-4xl font-bold mb-2">
                    "We are the solution"
                  </p>
                  <p className="text-blue-300 text-lg">
                    ShibambuCares — Professional Laptop Repair Services
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Monitor className="w-5 h-5 text-blue-300" />
              <span className="font-bold text-lg">
                Shibambu<span className="text-blue-300">Cares</span>
              </span>
            </div>
            <p className="text-blue-300 text-sm">
              &copy; 2026 ShibambuCares. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/0731643350"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/WeFixTheIssueYouHave"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="mailto:gift.shibambu@outlook.com"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
