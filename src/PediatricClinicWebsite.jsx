import { useState } from "react";
import drAteeqPhoto from "./assets/dr-ateeq.png";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#doctor", label: "Doctor" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
];

export default function PediatricClinicWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      title: "Newborn Care",
      description:
        "Comprehensive neonatal and newborn care including growth monitoring, feeding guidance, and early health screening.",
      icon: "👶",
    },
    {
      title: "Vaccination",
      description:
        "Complete immunization services following international pediatric vaccination schedules.",
      icon: "💉",
    },
    {
      title: "Child Nutrition",
      description:
        "Expert nutritional guidance for infants, toddlers, and growing children.",
      icon: "🥗",
    },
    {
      title: "Parent Guidance",
      description:
        "Trusted advice for parenting, developmental milestones, sleep, feeding, and child wellness.",
      icon: "❤️",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Ahmed",
      review:
        "The doctor explained everything so clearly and treated our baby with great care. Highly recommended!",
    },
    {
      name: "Ali Khan",
      review:
        "Excellent pediatric consultation and very professional staff. Booking appointments was easy.",
    },
    {
      name: "Fatima Noor",
      review:
        "Amazing experience. We also loved the parenting guidance articles on the website.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-blue-700 truncate">
                Dr. Ateeq Pediatrics
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 truncate">
                Child Health • Neonatal Care • Parenting Guidance
              </p>
            </div>

            <nav
              className="hidden md:flex items-center gap-8 text-sm font-medium shrink-0"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-blue-600 transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                data-mobile-menu-toggle
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-blue-200 text-blue-700 hover:bg-blue-50 transition"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileMenuOpen((open) => !open)}
              >
                {mobileMenuOpen ? "✕" : "☰"}
              </button>

              <button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-full shadow-lg transition text-sm sm:text-base whitespace-nowrap"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              id="mobile-menu"
              className="md:hidden mt-4 pb-2 flex flex-col gap-3 text-sm font-medium border-t border-blue-100 pt-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-blue-600 transition py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-100">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Trusted Pediatric & Neonatal Care
            </span>

            <h2 className="text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              Caring For Your Child’s Health & Happiness
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Modern pediatric care with compassionate support for newborns,
              children, and parents. Book online appointments and access
              trusted child health guidance anytime.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-2xl font-semibold shadow-xl transition"
              >
                Book Appointment
              </button>

              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-2xl font-semibold shadow-xl transition"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-300 blur-3xl opacity-30 rounded-full"></div>

            <div className="relative bg-white rounded-[2rem] shadow-2xl p-8 border border-blue-100">
              <img
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop"
                alt="Pediatrician"
                className="w-full h-[500px] object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile */}
      <section id="doctor" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src={drAteeqPhoto}
              alt="Dr. Ateeq Ur Rehman"
              className="rounded-[2rem] shadow-2xl w-full aspect-[4/5] object-cover object-top"
            />
          </div>

          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Meet Your Pediatrician
            </span>

            <h3 className="text-4xl font-bold mt-4 text-slate-900">
              Dr. Ateeq Ur Rehman
            </h3>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Experienced pediatrician and neonatologist dedicated to providing
              evidence-based child healthcare. Passionate about newborn care,
              child nutrition, developmental monitoring, and parent education.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-8">
              <div className="bg-blue-50 rounded-2xl p-5">
                <h4 className="text-3xl font-bold text-blue-700">10+</h4>
                <p className="text-slate-600 mt-2">Years Experience</p>
              </div>

              <div className="bg-cyan-50 rounded-2xl p-5">
                <h4 className="text-3xl font-bold text-cyan-700">5000+</h4>
                <p className="text-slate-600 mt-2">Patients Treated</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Our Services
            </span>

            <h3 className="text-4xl font-bold mt-4 text-slate-900">
              Complete Pediatric & Child Wellness Services
            </h3>

            <p className="mt-5 text-lg text-slate-600">
              Personalized care for infants, children, and parents with a
              compassionate and modern approach.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] p-8 shadow-lg hover:shadow-2xl transition duration-300 border border-blue-100"
              >
                <div className="text-5xl mb-5">{service.icon}</div>
                <h4 className="text-2xl font-bold text-slate-900">
                  {service.title}
                </h4>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-blue-600 font-semibold uppercase tracking-wider">
                Parenting Blog
              </span>

              <h3 className="text-4xl font-bold mt-4 text-slate-900">
                Child Health & Parenting Guidance
              </h3>
            </div>

            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold transition"
            >
              Read All Articles
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              {
                title: "Newborn Feeding Guide",
                description:
                  "Essential breastfeeding and newborn feeding tips for first-time parents.",
              },
              {
                title: "Vaccination Schedule",
                description:
                  "Understand the importance of childhood vaccines and timing.",
              },
              {
                title: "Child Growth Milestones",
                description:
                  "Track your child’s physical and developmental milestones.",
              },
            ].map((post, index) => (
              <div
                key={index}
                className="rounded-[2rem] overflow-hidden bg-blue-50 shadow-lg"
              >
                <div className="h-52 bg-gradient-to-br from-blue-200 to-cyan-100"></div>

                <div className="p-7">
                  <h4 className="text-2xl font-bold text-slate-900">
                    {post.title}
                  </h4>

                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {post.description}
                  </p>

                  <button
                    type="button"
                    className="mt-6 text-blue-600 font-semibold hover:text-blue-800 transition"
                  >
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-24 bg-gradient-to-br from-blue-50 to-cyan-100"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Testimonials
          </span>

          <h3 className="text-4xl font-bold mt-4 text-slate-900">
            What Parents Say About Us
          </h3>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] p-8 shadow-xl text-left"
              >
                <div className="text-yellow-400 text-2xl">★★★★★</div>

                <p className="mt-5 text-slate-600 leading-relaxed italic">
                  “{testimonial.review}”
                </p>

                <h4 className="mt-6 font-bold text-slate-900 text-lg">
                  {testimonial.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-4xl lg:text-5xl font-bold leading-tight">
            Schedule Your Child’s Appointment Today
          </h3>

          <p className="mt-6 text-lg text-blue-100 leading-relaxed">
            Compassionate pediatric care with online appointment booking and
            personalized support for every family.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            <button
              type="button"
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-2xl font-bold transition shadow-lg"
            >
              Book Appointment
            </button>

            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold transition shadow-lg"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-5">
          <div>
            <h4 className="text-2xl font-bold text-white">
              Dr. Ateeq Pediatrics
            </h4>
            <p className="mt-2 text-slate-400">
              Modern Pediatric & Neonatal Care
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#doctor" className="hover:text-white transition">
              About
            </a>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a
              href="https://wa.me/923142227878"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-5 shadow-2xl text-2xl z-50 transition"
        aria-label="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  );
}
