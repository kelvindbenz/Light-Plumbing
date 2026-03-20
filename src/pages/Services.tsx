import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Droplets, Wrench, Thermometer, Home, Settings, Zap, ShieldAlert, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    description: "Using advanced acoustic and thermal imaging to find hidden leaks in walls, floors, and underground.",
    features: ["Acoustic leak detection", "Thermal imaging", "Pipe patching", "Pressure testing"]
  },
  {
    icon: Wrench,
    title: "Pipe Repair & Replacement",
    description: "Expert handling of burst pipes, corroded lines, and full house repiping using modern materials.",
    features: ["Burst pipe repair", "Copper & PEX repiping", "Main line repair", "Valve replacement"]
  },
  {
    icon: Thermometer,
    title: "Water Heater Services",
    description: "Installation, repair, and maintenance of electric and gas water heaters for consistent hot water.",
    features: ["New installations", "Element replacement", "Tank flushing", "Thermostat repair"]
  },
  {
    icon: Home,
    title: "New House Plumbing",
    description: "Complete plumbing design and installation for new residential and commercial construction projects.",
    features: ["System design", "Rough-in plumbing", "Fixture installation", "Final inspections"]
  },
  {
    icon: Settings,
    title: "Fixture Installation",
    description: "Professional installation of sinks, toilets, faucets, showers, and other plumbing accessories.",
    features: ["Toilet installation", "Faucet upgrades", "Shower head repair", "Sink replacement"]
  },
  {
    icon: Zap,
    title: "Drain Cleaning",
    description: "Clearing stubborn clogs and maintaining healthy drainage systems for your kitchen and bathroom.",
    features: ["Snaking", "Hydro-jetting", "Root removal", "Preventative maintenance"]
  },
  {
    icon: ShieldAlert,
    title: "Emergency Services",
    description: "Available 24/7 for urgent plumbing disasters that require immediate professional attention.",
    features: ["24/7 Availability", "Rapid response", "Temporary fixes", "Damage mitigation"]
  }
];

export default function Services() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-blue-600 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Droplets className="w-64 h-64 absolute -top-20 -left-20 rotate-12" />
          <Wrench className="w-64 h-64 absolute -bottom-20 -right-20 -rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Our Services
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            From emergency repairs to full system installations, we provide a wide range of professional plumbing solutions.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:border-blue-100 transition-all"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/20">
                  <service.icon className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
                >
                  Book this service <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">How We Work</h2>
            <h3 className="text-4xl font-bold tracking-tight">Our 4-Step Process</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Booking", desc: "Schedule your service online or via phone." },
              { step: "02", title: "Inspection", desc: "We arrive on time to assess the situation." },
              { step: "03", title: "Repair", desc: "Professional execution of the plumbing work." },
              { step: "04", title: "Cleanup", desc: "We leave your space cleaner than we found it." }
            ].map((item, index) => (
              <div key={item.step} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-xl border-4 border-slate-900 shadow-xl">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
