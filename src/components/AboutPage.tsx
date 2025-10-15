import { motion } from 'motion/react';
import { Heart, Globe, Award, Users } from 'lucide-react';

const stats = [
  { label: 'Happy Travelers', value: '50,000+', icon: Users },
  { label: 'Destinations', value: '100+', icon: Globe },
  { label: 'Years Experience', value: '15+', icon: Award },
  { label: 'Customer Rating', value: '4.9/5', icon: Heart },
];

const team = [
  {
    name: 'Emma Watson',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: 'Travel enthusiast with 20+ years exploring the globe',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Expert in logistics and seamless travel experiences',
  },
  {
    name: 'Sofia Rodriguez',
    role: 'Lead Travel Designer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    bio: 'Crafting personalized journeys for over a decade',
  },
  {
    name: 'James Wilson',
    role: 'Customer Experience',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'Dedicated to making every journey unforgettable',
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="relative h-[40vh] sm:h-[50vh] bg-gradient-to-br from-[var(--color-ocean)] to-[var(--color-jungle)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200"
            alt="About us"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl"
          >
            <h1 className="text-white mb-4">Our Story</h1>
            <p className="text-xl text-white/90">
              Creating unforgettable journeys and memories since 2009
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[var(--color-ocean)]/10 to-[var(--color-jungle)]/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--color-ocean)]" />
                  </div>
                  <div className="text-3xl sm:text-4xl mb-2" style={{ fontWeight: 700 }}>
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="mb-6">We're More Than a Travel Agency</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Founded in 2009 by a group of passionate travelers, Agentliyin Adı was born from a simple belief: 
                travel should be more than just visiting places—it should transform you.
              </p>
              <p>
                We started with a small team and big dreams, organizing trips for friends and family. 
                Word spread about our personalized approach and genuine care for every traveler's experience. 
                Today, we've helped over 50,000 people discover the world in ways they never imagined.
              </p>
              <p>
                Our secret? We don't just book trips; we craft experiences. Each journey is designed with 
                your unique interests, pace, and dreams in mind. We work with local experts who share our 
                passion for authentic, meaningful travel.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-[var(--color-ocean)]/5 to-[var(--color-jungle)]/5 rounded-3xl p-8 sm:p-12"
          >
            <h3 className="mb-6 text-center">Our Values</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[var(--color-ocean)]/10 flex items-center justify-center">
                  <Heart className="w-7 h-7 text-[var(--color-ocean)]" />
                </div>
                <h4 className="mb-2">Passion</h4>
                <p className="text-muted-foreground">We love what we do and it shows in every detail</p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[var(--color-jungle)]/10 flex items-center justify-center">
                  <Globe className="w-7 h-7 text-[var(--color-jungle)]" />
                </div>
                <h4 className="mb-2">Authenticity</h4>
                <p className="text-muted-foreground">Real experiences with genuine local connections</p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[var(--color-coral)]/10 flex items-center justify-center">
                  <Award className="w-7 h-7 text-[var(--color-coral)]" />
                </div>
                <h4 className="mb-2">Excellence</h4>
                <p className="text-muted-foreground">Uncompromising quality in everything we create</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Team */}
      <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-ocean)]/5 to-[var(--color-jungle)]/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Passionate travel experts dedicated to making your journey extraordinary
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="mb-1">{member.name}</h4>
                    <p className="text-[var(--color-ocean)] mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
