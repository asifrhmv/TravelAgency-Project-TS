import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowRight, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const collections = [
  {
    id: 1,
    title: 'Weekend Getaways',
    tagline: 'Quick escapes for busy souls',
    image: 'https://images.unsplash.com/photo-1725806760874-96040618865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldXJvcGVhbiUyMGNpdHklMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzYwNTYwMDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $299',
    duration: '2-3 Days',
    location: 'Europe',
    tag: 'Popular',
  },
  {
    id: 2,
    title: 'Tropical Paradises',
    tagline: 'Sun, sand, and serenity',
    image: 'https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzYwNTQ1MjAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $899',
    duration: '7 Days',
    location: 'Maldives',
    tag: 'Hot Deal',
  },
  {
    id: 3,
    title: 'Adventure Trails',
    tagline: 'For the thrill seekers',
    image: 'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjA1MjY2ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $1,299',
    duration: '10 Days',
    location: 'Nepal',
    tag: 'Adventure',
  },
  {
    id: 4,
    title: 'Honeymoon Specials',
    tagline: 'Romance in paradise',
    image: 'https://images.unsplash.com/photo-1695686017637-cbba70d6d5a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob25leW1vb24lMjByb21hbnRpY3xlbnwxfHx8fDE3NjA1NjAwMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $2,499',
    duration: '14 Days',
    location: 'Santorini',
    tag: 'Romantic',
  },
  {
    id: 5,
    title: 'Cultural Journeys',
    tagline: 'Immerse in ancient wonders',
    image: 'https://images.unsplash.com/photo-1674573112312-9eef29fc6fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHRlbXBsZSUyMGFzaWF8ZW58MXx8fHwxNzYwNTU0Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $1,599',
    duration: '12 Days',
    location: 'Asia',
    tag: 'Cultural',
  },
  {
    id: 6,
    title: 'Safari Adventures',
    tagline: 'Wildlife encounters',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMGFmcmljYXxlbnwxfHx8fDE3NjA1NDc1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'From $3,299',
    duration: '8 Days',
    location: 'Tanzania',
    tag: 'Exclusive',
  },
];

export function CuratedCollections() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="mb-4">Curated Travel Collections</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Handpicked destinations and experiences designed to inspire your next adventure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredCard(collection.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredCard === collection.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Tag */}
                  <Badge className="absolute top-4 left-4 bg-[var(--color-coral)] text-white border-0">
                    {collection.tag}
                  </Badge>

                  {/* View Trip Button - Shows on Hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: hoveredCard === collection.id ? 1 : 0,
                      y: hoveredCard === collection.id ? 0 : 10
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Button className="bg-white text-[var(--color-ocean)] hover:bg-white/90 rounded-full">
                      View Trip
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="mb-2">{collection.title}</h3>
                  <p className="text-muted-foreground mb-4">{collection.tagline}</p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{collection.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{collection.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[var(--color-ocean)]" style={{ fontWeight: 600 }}>
                      {collection.price}
                    </span>
                    <Button variant="ghost" className="text-[var(--color-ocean)] hover:bg-[var(--color-ocean)]/10">
                      Learn More
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
