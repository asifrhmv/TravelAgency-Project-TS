import { Heart, Shield, DollarSign, Users } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Heart,
    title: 'Personalized Itineraries',
    description: 'Every trip is tailored to your unique preferences and dreams',
    color: 'var(--color-coral)',
  },
  {
    icon: Shield,
    title: '24/7 Support',
    description: 'Round-the-clock assistance wherever your journey takes you',
    color: 'var(--color-ocean)',
  },
  {
    icon: DollarSign,
    title: 'Best Price Guarantee',
    description: 'Competitive pricing with no hidden fees or surprises',
    color: 'var(--color-sunshine)',
  },
  {
    icon: Users,
    title: 'Local Experts',
    description: 'Insider knowledge from guides who call your destination home',
    color: 'var(--color-jungle)',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-ocean)]/5 to-[var(--color-jungle)]/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="mb-4">Why Choose Agentliyin Adı?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're not just a travel agency—we're your partners in creating unforgettable experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 sm:p-8 h-full shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: feature.color }} />
                  </div>
                  <h3 className="mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
