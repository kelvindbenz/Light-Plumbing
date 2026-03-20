import { motion } from 'motion/react';
import { Check, Info, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const pricingPlans = [
  {
    name: "Basic Repair",
    price: "₦5,000",
    period: "Starting from",
    description: "Ideal for minor leaks, faucet repairs, or simple fixture replacements.",
    features: [
      "Initial inspection",
      "Minor leak fixing",
      "Faucet/Tap repair",
      "Basic cleanup",
      "30-day warranty"
    ],
    popular: false
  },
  {
    name: "Standard Service",
    price: "₦15,000",
    period: "Starting from",
    description: "Perfect for toilet repairs, drain cleaning, or water heater maintenance.",
    features: [
      "Detailed diagnosis",
      "Toilet system repair",
      "Drain unclogging",
      "Water heater checkup",
      "60-day warranty",
      "Priority scheduling"
    ],
    popular: true
  },
  {
    name: "Full Installation",
    price: "Custom",
    period: "Quote required",
    description: "Complete plumbing systems for new buildings or full house repiping.",
    features: [
      "Full project design",
      "Premium materials",
      "Main line installation",
      "Multi-point testing",
      "1-year warranty",
      "Dedicated project lead"
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Transparent Pricing
          </motion.h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We believe in honest, upfront pricing with no hidden costs. Choose a plan or contact us for a custom quote.
          </p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-10 rounded-[40px] border transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-slate-900 text-white border-blue-600 shadow-2xl scale-105 z-10' 
                    : 'bg-white text-slate-900 border-slate-100 hover:border-blue-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-blue-400' : 'text-blue-600'}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                    <span className={`text-sm ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed ${plan.popular ? 'text-slate-400' : 'text-slate-600'}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <div className={`p-1 rounded-full ${plan.popular ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                        <Check className="w-4 h-4" />
                      </div>
                      <span className={plan.popular ? 'text-slate-300' : 'text-slate-600'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/booking"
                  className={`w-full py-4 rounded-2xl font-bold text-center transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ/Info Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Info className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Important Information</h2>
            </div>
            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">How do you determine the final price?</h4>
                <p className="text-slate-600 leading-relaxed">
                  The prices listed above are starting points. The final cost depends on the complexity of the issue, the materials required, and the time spent. We always provide a firm quote after our initial inspection before starting any work.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Do you charge for emergency calls?</h4>
                <p className="text-slate-600 leading-relaxed">
                  Emergency calls outside of our standard working hours (after 5 PM or on Sundays) may incur a small additional emergency dispatch fee.
                </p>
              </div>
              <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-slate-500 text-sm italic">
                  Need a custom quote for a large project?
                </p>
                <a
                  href="tel:08153548468"
                  className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Call for a Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
